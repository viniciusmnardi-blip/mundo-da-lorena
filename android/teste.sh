#!/usr/bin/env bash
# Teste em emulador descartável do GitHub, sem alterar aparelhos conectados.
set -euo pipefail
cd "$(dirname "$0")/.."
test "${GITHUB_ACTIONS:-}" = true
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
export ANDROID_SERIAL=emulator-5572
export ANDROID_USER_HOME="$HOME/.android"
export ANDROID_AVD_HOME="$ANDROID_USER_HOME/avd"
mkdir -p "$ANDROID_AVD_HOME"
image='system-images;android-35;google_apis;x86_64'
if [ ! -w /dev/kvm ]; then
  sudo setfacl -m "u:$(id -un):rw" /dev/kvm
fi
sdkmanager "$image" "emulator" >/dev/null
echo no | avdmanager create avd -n testeLorena -k "$image" --device pixel_5 --force
if [ ! -f "$ANDROID_AVD_HOME/testeLorena.ini" ]; then
  ini="$(find "$HOME" -name testeLorena.ini -type f -print -quit)"
  test -n "$ini" || { avdmanager list avd; exit 1; }
  ANDROID_AVD_HOME="$(dirname "$ini")"
fi
emulator -list-avds
adb start-server
emulator -avd testeLorena -port 5572 -no-window -memory 4096 -cores 3 -no-audio -no-boot-anim -no-snapshot -camera-back none -gpu swiftshader > "$RUNNER_TEMP/lorena-emulator.log" 2>&1 &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
for i in {1..100}; do
  if ! kill -0 "$pid"; then tail -25 "$RUNNER_TEMP/lorena-emulator.log"; exit 1; fi
  if [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ]; then break; fi
  sleep 3
done
# O renderizador do emulador é por software. Manter 360 × 720 dp sem
# ampliar o canvas deixa CPU para os eventos e a árvore de acessibilidade.
adb shell wm size 360x720
adb shell wm density 160
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
adb shell svc power stayon true
adb shell svc wifi disable
adb shell svc data disable
adb install --no-incremental build/Mundo-da-Lorena-teste.apk
adb shell am start -W -n br.lorena.mundo.v421/br.lorena.mundo.MainActivity
python3 -u - <<'PY'
import re,subprocess as sp,time,xml.etree.ElementTree as ET
def adb(*args):
    return sp.check_output(['adb','shell',*args],timeout=30,text=True).strip()
def press(node,repeat=False):
    x,y,r,b=map(int,re.findall(r'\d+',node.get('bounds')))
    if x>=r or y>=b: return
    point=(str((x+r)//2),str((y+b)//2))
    if repeat: adb('input','swipe',*point,*point,'95')
    else: adb('input','tap',*point)
def find(text,click=False,retry=None):
    for attempt in range(10):
        time.sleep(2)
        try:
            path='/sdcard/lorena-%d.xml'%attempt
            adb('rm','-f',path)
            info=adb('uiautomator','dump',path)
            if 'dumped' not in info.lower():
                print('Aguardando a árvore de acessibilidade',attempt+1)
                continue
            root=ET.fromstring(adb('cat',path))
        except (ET.ParseError, sp.CalledProcessError, sp.TimeoutExpired):
            continue
        labels=[]
        for node in root.iter('node'):
            label=node.get('text') or node.get('content-desc') or ''
            if label: labels.append(label[:60])
            if text.casefold() not in label.casefold() or node.get('package')!='br.lorena.mundo.v421': continue
            print('OK',text,node.get('bounds'))
            if text=='Menu' and any('Cômodos' in t for t in labels):
                print('Tela no castelo',root[0].get('bounds'))
            if click: press(node)
            return root
        if retry and attempt in (0,2,5):
            for node in root.iter('node'):
                if (node.get('package')=='br.lorena.mundo.v421' and
                    retry in (node.get('text') or node.get('content-desc') or '')):
                    print('Repetindo toque em',retry,node.get('bounds'))
                    press(node,attempt==0)
                    break
        print('Rótulos visíveis',labels[:23])
    print('Janela', [s for s in adb('dumpsys','window').splitlines() if 'mCurrentFocus' in s or 'mFocusedApp' in s][:4])
    sp.run(['adb','logcat','-d','-t','800','AndroidRuntime:E','chromium:W','ActivityManager:W','*:S'])
    raise SystemExit('Controle ausente: '+text)
# Amostra a tela composta do emulador, inclusive as barras e o WebView.
# Nenhuma captura sai do teste. Detecta apagamento/tela lisa e saltos globais de brilho.
def stable(where):
    import struct
    means=[]
    for _ in range(10):
        raw=sp.check_output(['adb','exec-out','screencap'],timeout=20)
        w,h,fmt=struct.unpack_from('<III',raw)
        assert 300<=w<=3000 and 300<=h<=3000 and fmt in (1,2,5), (w,h,fmt)
        px=memoryview(raw)[-w*h*4:]
        green=[px[(y*w+x)*4+1] for y in range(h//5,h*4//5,8) for x in range(w//6,w*5//6,8)]
        means.append(round(sum(green)/len(green),1))
        assert max(green)-min(green)>35, ('Imagem sem cenário',where,means)
    assert max(means)-min(means)<32, ('Mudança de brilho em repouso',where,means)
    print('Quadros estáveis',where,means)
time.sleep(8)
print(adb('dumpsys','meminfo','br.lorena.mundo.v421')[:850])
find('JOGAR',True)
# Pode haver boas-vindas na primeira partida. A atividade principal já está desenhada.
find('TOQUE ONDE QUER IR')
find('Vamos brincar',True)
find('Menu')
stable('praça')
find('Menu',True)
find('AJUSTES',True,retry='Menu')
find('CONTROLE NA TELA')
adb('input','keyevent','4')
find('Menu',True)
find('JOGOS',True)
find('AVENTURAS',True,retry='JOGOS')
find('BORBOLETAS',True,retry='AVENTURAS')
find('Laranja',retry='BORBOLETAS')
find('AVENTURAS',True)
find('A casa nova',True,retry='AVENTURAS')
find('TIJOLO POR TIJOLO',retry='A casa nova')
find('JOGAR · NÍVEL 1',True,retry='TIJOLO POR TIJOLO')
find('Complete a fileira',retry='JOGAR · NÍVEL 1')
# Usa a área real do tabuleiro no WebView, com as barras do Android descontadas.
board=find('Monte o muro')
node=next(n for n in board.iter('node') if 'Monte o muro' in (n.get('text') or n.get('content-desc') or ''))
left,top,right,bottom=map(int,re.findall(r'\d+',node.get('bounds')))
assert abs((right-left)/(bottom-top)-1.5)<.08, node.get('bounds')
for u,v in [(204,274),(360,274),(516,274),(165,183),(282,183),(438,183),(555,183)]:
    adb('input','swipe',str(round((left+right)/2)),str(round(top+(bottom-top)*405/480)),
        str(round(left+(right-left)*u/720)),str(round(top+(bottom-top)*v/480)),'390')
    time.sleep(.38)
for label in ['Passe cimento sobre','Alise o reboco','Escolha uma cor e passe']:
    find(label)
    for v in [183,274]:
        y=str(round(top+(bottom-top)*v/480))
        adb('input','swipe',str(round(left+(right-left)*155/720)),y,str(round(left+(right-left)*567/720)),y,'680')
        time.sleep(.35)
find('Subir nível',True)
find('NÍVEL 2',retry='Subir nível')
find('Complete a fileira')
adb('input','keyevent','4')
# Repete o caminho de uma criança no catálogo, sem injetar estado no jogo.
find('Menu',True)
find('JOGOS',True,retry='Menu')
find('Cuidar',True,retry='JOGOS')
find('BANHO DOS CÃES',True,retry='Cuidar')
find('JOGAR · NÍVEL 1',True,retry='BANHO DOS CÃES')
find('Passe a esponja nas manchas',retry='JOGAR · NÍVEL 1')
board=find('Passe a esponja, tire')
node=next(n for n in board.iter('node') if 'Passe a esponja, tire' in (n.get('text') or n.get('content-desc') or ''))
left,top,right,bottom=map(int,re.findall(r'\d+',node.get('bounds')))
assert abs((right-left)/(bottom-top)-1.5)<.08, node.get('bounds')
def bath_point(u,v):
    return str(round(left+(right-left)*u/720)),str(round(top+(bottom-top)*v/480))
for label in ['Passe o chuveirinho','Passe a toalha','Subir nível']:
    for v in [211,308]:
        adb('input','swipe',*bath_point(264,v),*bath_point(578,v),'700')
        time.sleep(.4)
    find(label)
print('Banho completo com seis gestos no Android.')
adb('input','keyevent','4')
find('Menu',True)
find('JOGOS',True,retry='Menu')
find('Cuidar',True,retry='JOGOS')
find('BANHO DA LOLO',True,retry='Cuidar')
find('JOGAR · NÍVEL 1',True,retry='BANHO DA LOLO')
board=find('Encha a banheira',retry='JOGAR · NÍVEL 1')
node=next(n for n in board.iter('node') if 'Encha a banheira' in (n.get('text') or n.get('content-desc') or ''))
left,top,right,bottom=map(int,re.findall(r'\d+',node.get('bounds')))
assert abs((right-left)/(bottom-top)-1.5)<.08, node.get('bounds')
adb('input','tap',*bath_point(120,182))
find('Leve o patinho')
adb('input','swipe',*bath_point(360,410),*bath_point(203,272),'640')
for label in ['esponja nas estrelinhas','ducha sobre a espuma','gotinhas com a toalha','Deslize o pente']:
    find(label)
    adb('input','swipe',*bath_point(278,109),*bath_point(444,109),'720')
find('Subir nível',True)
find('NÍVEL 2',retry='Subir nível')
find('Toque na torneira')
print('A Lolo completou as seis etapas e liberou o segundo nível.')
adb('input','keyevent','4')
find('Menu',True)
find('MOCHILA',True,retry='Menu')
find('MOCHILA DA LOLO',retry='MOCHILA')
find('Ouvir a dica')
adb('input','keyevent','4')
# A entrada principal fica diretamente à frente de Lorena na primeira partida.
def tap_scene(root,dx,dy):
    # A câmera centraliza a cena na área livre entre as barras do Android.
    view=next(n for n in root.iter('node') if n.get('class')=='android.webkit.WebView')
    x,y,r,b=map(int,re.findall(r'\d+',view.get('bounds')))
    print('Área do jogo',x,y,r,b)
    adb('input','tap',str((x+r)//2+dx),str((y+b)//2+dy))
tap_scene(find('Menu'),19,2)
# Janela à esquerda do trono, com o zoom inicial.
tap_scene(find('Cômodos do castelo'),0,-55)
find('MUDAR O CLIMA',True)
# Esperar a nova tela evita tocar na resposta da pergunta anterior
# quando a árvore de acessibilidade ainda reflete o quadro antigo.
find('CLIMA POR 1 MINUTO',retry='MUDAR O CLIMA')
find('Clima: Chuva',True)
find('Ouvir a pergunta',retry='Clima: Chuva')
find('Resposta: Chuva',True)
find('gotinhas',retry='Resposta: Chuva')
adb('input','keyevent','4')
find('Cômodos do castelo')
stable('castelo com chuva')
adb('wm','size','720x360')
time.sleep(3)
stable('castelo após rotação')
find('Menu',True)
find('OLHAR O CÉU',True,retry='Menu')
find('Ouvir a pergunta',retry='OLHAR O CÉU')
adb('input','keyevent','4')
find('Menu')
# Foram registrados chuva e tutorial. Elimina o processo do emulador sem
# limpar os dados e confirma que uma partida nova lê o álbum anterior.
adb('wm','size','360x720')
time.sleep(3)
adb('am','force-stop','br.lorena.mundo.v421')
adb('am','start','-W','-n','br.lorena.mundo.v421/br.lorena.mundo.MainActivity')
time.sleep(6)
find('JOGAR',True)
find('Direção')
find('Menu',True)
find('AJUSTES',True,retry='Menu')
find('PROGRESSO',True,retry='AJUSTES')
find('1 de 5 climas',retry='PROGRESSO')
print('A partida conservou o álbum depois de fechar o processo e reabrir sem rede.')
# Na imagem de teste o seletor abre em Downloads. Usar o arquivo escolhido
# como um responsável faria. Nunca autorizar a substituição aqui.
def document_button(action):
    for attempt in range(6):
        time.sleep(2)
        path='/sdcard/doc-lorena.xml'
        try:
            adb('uiautomator','dump',path)
            root=ET.fromstring(adb('cat',path))
        except (ET.ParseError, sp.CalledProcessError, sp.TimeoutExpired):
            continue
        labels=[]
        for node in root.iter('node'):
            if not node.get('package','').endswith('documentsui'): continue
            label=node.get('text','')
            if label: labels.append(label[:42])
            if action=='save':
                if label.casefold() not in ('save','salvar') and not node.get('resource-id','').endswith(':id/button1'): continue
            elif not label.startswith('Lorena-') or node.get('class','').endswith('EditText'): continue
            if node.get('enabled')!='true': continue
            print('Documento',action,node.get('bounds'))
            press(node)
            return
        print('Seletor de arquivos',action,labels[:16])
    raise SystemExit('Seletor de documentos não completou a ação '+action)
find('GUARDAR CÓPIA',True)
document_button('save')
find('Cópia guardada')
find('ABRIR CÓPIA',True)
document_button('open')
find('RESTAURAR?')
find('CANCELAR',True)
find('1 de 5 climas')
print('Cópia exportada, aberta e conferida sem trocar a partida.')
print('Jogo iniciado sem rede. Menu, ajustes, jogos e botão Voltar testados.')
PY
