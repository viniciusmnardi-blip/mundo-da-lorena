// Relógio do aparelho. Tudo fica neste perfil, inclusive o controle familiar.
const Rotina = (() => {
  const key = 'lorena.rotina.v1';
  const initial = {enabled:false, bed:'20:30', wake:'07:00'};
  const validTime = value => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  const valid = r => r && typeof r.enabled === 'boolean' && validTime(r.bed) && validTime(r.wake) && r.bed !== r.wake;
  const minutes = time => Number(time.slice(0,2))*60 + Number(time.slice(3));
  function sleeping(r, date = new Date()) {
    if (!valid(r) || !r.enabled) return false;
    const start = minutes(r.bed), end = minutes(r.wake);
    const now = date.getHours()*60 + date.getMinutes();
    return start < end ? now >= start && now < end : now >= start || now < end;
  }
  function read() {
    try {
      const r = JSON.parse(localStorage.getItem(key));
      if (valid(r)) return r;
    } catch {}
    return {...initial};
  }
  async function check(pin) {
    if (!/^\d{6}$/.test(pin)) return false;
    const data = new TextEncoder().encode('rotina-lorena-v1|' + pin);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2,'0')).join('') ===
      'a3194ff871f238d9651e6504a88086baf6228c7a9c8cbe3ef3ca4abee523566d';
  }
  function mount({pause, resume, draw, saved}) {
    const night = document.querySelector('#night');
    const panel = document.querySelector('#parents');
    const canvas = night.querySelector('canvas');
    const context = canvas.getContext('2d');
    const status = night.querySelector('h2');
    const query = s => panel.querySelector(s);
    let settings = read(), locked = false, preview = false, start = 0, wakeAt = null;
    let frameTime = -Infinity, until = 0, failures = 0, timeout, session = 0;
    function hidePanel() {
      session++;
      clearTimeout(timeout);
      panel.close();
      panel.innerHTML = '';
    }
    function showNight(demo) {
      hidePanel();
      locked = true;
      preview = demo;
      start = performance.now();
      wakeAt = null;
      frameTime = -Infinity;
      pause();
      night.querySelector('.return').textContent = demo ? 'Prévia da rotina' : 'Acorda às ' + settings.wake;
      night.querySelector('button').textContent = demo ? 'Encerrar prévia' : '🔒 Responsáveis';
      if (!night.open) night.showModal();
      frame(start);
    }
    function sync() {
      if (locked && !night.open) night.showModal();
      if (sleeping(settings)) {
        if (!locked || preview) showNight(false);
        night.querySelector('.return').textContent = 'Acorda às ' + settings.wake;
        wakeAt = null;
      } else if (locked && !preview && wakeAt === null) {
        wakeAt = performance.now();
      }
    }
    function frame(now) {
      if (!locked) return;
      const sec = Math.max(0, (now-start)/1000);
      if (preview && sec >= 9 && wakeAt === null) wakeAt = now;
      const waking = wakeAt !== null;
      const elapsed = waking ? (now-wakeAt)/1000 : 0;
      if (elapsed >= 1.25) {
        sync();
        if (wakeAt === null) return;
        hidePanel();
        locked = preview = false;
        night.close();
        resume();
        return;
      }
      if (now-frameTime < (sec > 6 && !waking ? 240 : 40)) return;
      frameTime = now;
      const text = waking ? 'Bom dia, Lorena!' : sec < 1.9 ? 'Aaaah… que soninho!' :
        sec < 5.5 ? 'Hora de ir para a cama' : 'Bons sonhos, Lorena!';
      if (status.textContent !== text) status.textContent = text;
      draw(context, sec, waking ? elapsed : null);
    }
    function edit() {
      panel.innerHTML = `<form><h2>Hora de dormir</h2>
        <label class="allow"><input type="checkbox" ${settings.enabled?'checked':''}> Ativar rotina diária</label>
        <div class="times"><label>Dormir<input type="time" required value="${settings.bed}"></label>
        <label>Acordar<input type="time" required value="${settings.wake}"></label></div>
        <p>Vale neste aparelho, pelo horário local. O jogo fica em pausa até a hora de acordar.</p>
        <p role="alert"></p><button class="primary">Salvar horários</button>
        ${locked?'':'<button type="button" id="preview">Ver a cena sem salvar</button>'}
        <button type="button" class="back">Cancelar</button></form>`;
      query('.back').onclick = hidePanel;
      if (!locked) query('#preview').onclick = () => showNight(true);
      query('form').onsubmit = e => {
        e.preventDefault();
        const [bed, wake] = panel.querySelectorAll('input[type=time]');
        const next = {enabled:query('input').checked,bed:bed.value,wake:wake.value};
        if (!valid(next)) {
          query('[role=alert]').textContent = 'Escolha dois horários diferentes.';
          return;
        }
        try { localStorage.setItem(key, JSON.stringify(next)); }
        catch {
          query('[role=alert]').textContent = 'Não foi possível salvar neste aparelho.';
          return;
        }
        settings = next;
        hidePanel();
        sync();
        if (!locked) saved(settings);
      };
      timeout = setTimeout(hidePanel, 90000);
    }
    function open() {
      if (panel.open) return;
      const id = ++session;
      panel.innerHTML = `<form autocomplete="off"><h2>Área dos responsáveis</h2>
        <label>Senha de 6 números<input id="pin" type="password" inputmode="numeric" maxlength="6" required autocomplete="off"></label>
        <p role="alert"></p><button class="primary">Entrar</button>
        <button type="button" class="back">Voltar</button></form>`;
      panel.showModal();
      const field = query('#pin'), error = query('[role=alert]');
      field.focus();
      query('.back').onclick = hidePanel;
      query('form').onsubmit = async e => {
        e.preventDefault();
        const pin = field.value;
        field.value = '';
        if (Date.now() < until) {error.textContent = 'Espere alguns segundos e tente de novo.';return;}
        const submit = query('.primary');
        submit.disabled = true;
        try {
          const ok = await check(pin);
          if (id !== session) return;
          if (ok) {failures = 0; edit();return;}
          if (++failures % 5 === 0) until = Date.now()+30000;
          error.textContent = 'Senha incorreta.';
          field.focus();
        } catch {error.textContent = 'Abra o jogo em uma conexão segura.';}
        finally {submit.disabled = false;}
      };
    }
    // Alguns navegadores fecham diálogos abertos ao iniciar sem um evento cancelável.
    window.addEventListener('keydown', e => {
      if (locked && !panel.open && e.key === 'Escape') e.preventDefault();
    }, true);
    night.oncancel = e => e.preventDefault();
    night.onclose = () => {
      if (locked && !night.open) night.showModal();
    };
    panel.oncancel = e => { e.preventDefault(); hidePanel(); };
    night.querySelector('button').onclick = () => {
      if (preview) wakeAt ??= performance.now();
      else open();
    };
    window.addEventListener('storage', e => {
      if (e.key !== key && e.key !== null) return;
      settings = read();
      hidePanel();
      sync();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) hidePanel();
      else sync();
    });
    for (const event of ['focus','pageshow']) window.addEventListener(event, sync);
    setInterval(sync, 1000);
    sync();
    return {open,frame,get paused(){return locked;},get editing(){return panel.open;}};
  }
  return {mount,valid,sleeping,check};
})();
if (typeof module !== 'undefined') module.exports = Rotina;
