/* Quatro oficinas curtas. Cada rodada tem pista visual, voz repetível e tentativa livre. */
function instalarOficinas({GAMES, G15, current, body, shuffle, setLine, success, retry, SFX, paused}) {
  const picture = (name, alt='') => '<img draggable="false" class="toy" alt="'+alt+'" src="'+(typeof Objetos==='undefined'?'assets/atividades/'+name+'.webp':Objetos.url(name))+'">';
  const wordBank = [
    ['BO','LA','brinquedo_bola'], ['CA','MA','cama'], ['BO','LO','bolo'],
    ['PA','TO','brinquedo_pato'], ['LU','A','lua'], ['GA','TO','convidado_gato'],
    ['VA','SO','vaso'], ['PI','ÃO','brinquedo_piao'], ['PE','RA','pera'],
  ];
  const categories = [
    ['BRINQUEDOS','caixa_brinquedos',[['brinquedo_robo','robô'],['brinquedo_boneca','boneca'],['brinquedo_trem','trem'],['brinquedo_carrinho','carrinho']]],
    ['FRUTAS','cesta',[['banana','banana'],['maca','maçã'],['laranja','laranja'],['pera','pera']]],
    ['COZINHA','bandeja',[['colher','colher'],['xicara','xícara'],['bule','bule'],['tigela','tigela']]]
  ];
  function register(id, name, desc, icon, rounds, thanks, next) {
    G15[id]=[name,desc,3];
    GAMES[id]={name,icon,rounds,thanks,next(){
      const session=current();
      const step=session.round;
      const active=()=>session===current() && step===session.round && !session.lock && !paused();
      const area=body();
      area.innerHTML='<section class="workshop"><button class="say" id="sayLine" type="button"></button><div class="sample"></div><div class="choices"></div><div class="clue" aria-live="polite"></div></section>';
      const sample=area.querySelector('.sample'), choices=area.querySelector('.choices');
      const hint=message=>{area.querySelector('.clue').textContent=message;};
      function answers(list, correct, explain, win, feedback) {
        shuffle(list).forEach(([key,html,label])=>{
          const button=document.createElement('button');
          button.type='button';button.innerHTML=html;
          button.setAttribute('aria-label',label||String(key));
          choices.appendChild(button);
          button.onclick=()=>{
            if(!active())return;
            if(key!==correct){
              hint(explain);retry(button,explain);
              return;
            }
            button.classList.add('right');
            if(feedback)feedback();
            hint(win);success(win,button);
          };
        });
      }
      next({step,session,sample,choices,hint,active,answers});
    }};
  }
  register('silabas','SÍLABAS','Junte os sons da palavra','brinquedo_bola',4,'Você juntou as sílabas!',({step,session,sample,answers})=>{
    if(!step)session.words=shuffle(wordBank).slice(0,4);
    const [a,b,icon]=session.words[step], word=a+b;
    const parts=[a,b], missing=step<1?1:0;
    const choices=shuffle([...new Set(wordBank.map(w=>w[missing]))].filter(w=>w!==parts[missing])).slice(0,step<2?1:2);
    choices.push(parts[missing]);
    const paint=done=>{
      sample.innerHTML=picture(icon,word)+'<div class="word">'+parts.map((p,i)=>'<b class="'+(i===missing&&!done?'gap':'')+'">'+(i===missing&&!done?'?':p)+'</b>').join('')+'</div>';
    };
    paint(false);
    setLine('Complete a palavra', 'Qual pedacinho falta em '+word.toLowerCase()+'?');
    answers(choices.map(v=>[v,v]),parts[missing],'Olhe a dica. '+a+' + '+b,'Muito bem! '+word+'!',()=>paint(true));
  });
  register('contas','CONTINHAS','Junte e tire até cinco','maca',5,'Você contou direitinho!',({step,sample,answers})=>{
    const minus=step===1||step===2||step===4;
    const [a,b]=shuffle([[[1,1],[1,2]],[[3,2],[4,1],[5,2]],[[2,1],[3,2]],[[2,3],[4,1]],[[5,2],[4,3],[3,3]]][step])[0];
    const result=minus?a-b:a+b;
    const fruit=['maca','pera','banana','laranja','maca'][step];
    const icon=fruit;
    const pile=(n,cut=false)=>'<div class="pile'+(cut?' removed':'')+'">'+picture(icon).repeat(n)+'</div>';
    sample.innerHTML='<div class="fruit">'+(minus?pile(result)+pile(b,true):pile(a)+'<span>+</span>'+pile(b))+'</div>';
    setLine(a+(minus?' − ':' + ')+b+' = ?',minus?'Tinha '+a+'. Tirei '+b+'. Quanto sobrou?':'Junte os dois grupos. Quantas frutas temos?');
    const values=shuffle([0,1,2,3,4,5].filter(n=>n!==result && (result===0||n>0))).slice(0,step?2:1).concat(result);
    answers(values.map(n=>[n,'<strong>'+n+'</strong><small>'+('●'.repeat(n)||'–')+'</small>']), result,
      minus?'Conte só as frutas sem risco.':'Conte todas as frutas, uma por vez.',a+(minus?' menos ':' mais ')+b+' é igual a '+result+'!');
  });
  register('guardar','CADA COISA','Separe por categoria','caixa_brinquedos',5,'Tudo em seu lugar!',({step,session,sample,answers})=>{
    if(!step)session.order=shuffle([0,1,2]).concat(shuffle([0,1,2]).slice(0,2));
    const index=session.order[step];
    const [icon,name]=shuffle(categories[index][2].filter(([icon])=>!session.used.includes(icon)))[0];
    session.used.push(icon);
    sample.innerHTML=picture(icon,name)+'<strong>'+name.toUpperCase()+'</strong>';
    setLine('Onde guardar?', 'Onde é o lugar deste objeto? '+name+'.');
    const choices=shuffle([0,1,2].filter(i=>i!==index)).slice(0,step<2?1:2).concat(index);
    answers(choices.map(i=>[i,picture(categories[i][1])+'<small>'+categories[i][0]+'</small>',categories[i][0]]),index,
      'Procure o grupo '+categories[index][0].toLowerCase()+'.','Isso! '+categories[index][0].toLowerCase()+'!');
  });
  register('cultivar','MEU JARDIM','Espere a flor crescer','flor',3,'Que lindo jardim!',({step,sample,choices,hint,active})=>{
    sample.innerHTML='<div class="sprout">'+picture('flor')+picture('vaso')+'</div>';
    const water=document.createElement('button');
    choices.appendChild(water);
    water.innerHTML=picture('agua')+'<small>REGAR</small>';
    setLine('Cuide da flor', 'Toque na água para regar.');
    let phase='seed';
    water.onclick=()=>{
      if(!active())return;
      if(phase==='bloom'){
        hint('Você esperou a flor crescer!');
        success('Você cuidou da flor com carinho!',water);
      } else if(phase==='seed'){
        phase='growing'; SFX.water();
        setLine('A flor está crescendo', 'Vamos esperar a flor abrir.');
        water.innerHTML='<span class="sand">⌛</span><small>ESPERE</small>';
        const duration=(3+step)*1000;
        let previous=performance.now(), elapsed=0;
        const tick=now=>{
          if(!sample.isConnected)return;
          if(active()&&!document.hidden)elapsed+=Math.min(100,now-previous);
          previous=now;
          const progress=Math.min(1,elapsed/duration);
          sample.style.setProperty('--growth',String(progress));
          if(progress<1){requestAnimationFrame(tick);return;}
          phase='bloom';SFX.magic(); hint('');
          water.innerHTML=picture('flor')+'<small>COLHER</small>';water.classList.add('right');
          setLine('A flor abriu!', 'Agora você pode colher a flor.');
        };
        requestAnimationFrame(tick);
      } else {
        hint('Devagarinho… ela já vai abrir.');
      }
    };
  });
}
