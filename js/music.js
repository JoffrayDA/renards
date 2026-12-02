/* Musique du Café Frimousse, partagée par les trois pages. Tout est synthétisé (Web Audio) : aucun fichier, aucune licence.
   Chaque page dit quel morceau elle veut (MUSIC.want) ; il démarre au premier toucher (règle des navigateurs).
   Un bouton [data-sound] coupe ou remet le son, choix mémorisé dans localStorage « renards-son ».
   Morceaux : boite (accueil), ukulele (carte du café), service (en jeu), foret (Clairière), fantomes (Halloween), piazza, tarantella et polka (Petite Italie), musette et galop (Paris), torii, matsuri et taiko (Kyoto : la carte, la fête, les tambours de guerre), lofi (en réserve). */
const MUSIC=(()=>{
  // Un jeu ouvert dans l'accueil (iframe) n'a pas son propre son : il pilote la musique de l'accueil, qui a déjà eu
  // son toucher de départ et continue de jouer d'une page à l'autre. Le bouton maison referme le jeu.
  let host=null;try{if(window.parent!==window&&window.parent.MUSIC&&window.parent.openGame)host=window.parent}catch(e){}
  if(host){
    const H=host.MUSIC;
    // l'accueil reste ouvert pendant qu'on joue : il peut tourner avec une ancienne liste de morceaux (téléphone pas redémarré
    // depuis la mise à jour). Un morceau qu'il ne connaît pas = silence (18/11/2026, Joffray : musique muette un jour sur deux) :
    // on prend alors son cousin, ou on garde ce qui joue.
    const OLD={rush:"service",swing:"galop"};
    const fit=id=>!H.tracks||!id||H.tracks[id]||String(id).startsWith("jingle")?id:H.tracks[OLD[id]]?OLD[id]:H.current||"service";
    const paint=()=>document.querySelectorAll("[data-sound]").forEach(b=>{b.innerHTML=H.icon();b.setAttribute("aria-label",H.on?"Couper la musique":"Remettre la musique")});
    document.addEventListener("click",e=>{if(e.target.closest("[data-sound]")){H.setOn(!H.on);paint()}
      const a=e.target.closest("a.home");if(a){e.preventDefault();host.closeGame()}});
    const st=document.createElement("style");st.textContent=H.css;document.head.appendChild(st);
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint);else paint();
    return{want:id=>H.want(fit(id)),again:id=>H.again?H.again(fit(id)):H.want(fit(id)),setOn:v=>{H.setOn(v);paint()},paint,play:id=>H.want(fit(id)),stop(){},volume(){},jingle:id=>H.jingle&&H.jingle(id),note:m=>H.note&&H.note(m),sfx:(k,n)=>H.sfx&&H.sfx(k,n),jingleEnd:()=>H.jingleEnd&&H.jingleEnd(),get on(){return H.on},get current(){return H.current}};
  }
  let C=null,master,rev,bus=null,timer=null,cur=null,noise,vol=.7;
  const MUSIC_GREL="B"; // le grelot choisi par Joffray (sfx, plus bas)
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function init(){
    if(C)return;
    // sur Android, un tampon un peu plus long : avec le plus court (« interactive », par défaut), la musique grésillait
    // dès que le jeu chargeait le téléphone (Kyoto, 09/11/2026, Joffray) ; les bruitages arrivent à peine plus tard
    const AC=window.AudioContext||window.webkitAudioContext;
    try{C=/Android/i.test(navigator.userAgent)?new AC({latencyHint:"playback"}):new AC()}catch(e){C=new AC()}
    const comp=C.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;
    master=C.createGain();master.gain.value=vol;master.connect(comp);comp.connect(C.destination);
    rev=C.createConvolver();const n=C.sampleRate*2.6,b=C.createBuffer(2,n,C.sampleRate);
    for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}
    rev.buffer=b;const rg=C.createGain();rg.gain.value=.32;rev.connect(rg);rg.connect(master);
    noise=C.createBuffer(1,C.sampleRate,C.sampleRate);const nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  }
  // chaque morceau a son bus : on peut le faire taire en fondu sans couper la réverbération des autres
  function newBus(){const dry=C.createGain(),send=C.createGain();dry.connect(master);send.connect(rev);return{dry,send}}
  function out(node,wet=.3){node.connect(bus.dry);const s=C.createGain();s.gain.value=wet;node.connect(s);s.connect(bus.send)}
  function osc(type,f,t,end,detune=0){const o=C.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=detune;o.start(t);o.stop(end);return o}
  function gain(t,a,peak,d,floor=.0001){const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(floor,t+a+d);return g}
  function noiseSrc(t,end){const s=C.createBufferSource();s.buffer=noise;s.loop=true;s.start(t);s.stop(end);return s}
  function filt(type,f,q=.7){const x=C.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q;return x}

  /* ---------- instruments ---------- */
  const I={
    // boîte à musique : une lame métallique (fondamentale + partiels aigus qui s'éteignent vite)
    box(m,t,v=.22,d=1.8){const f=hz(m),g=gain(t,.004,v,d);[[1,1],[4,.16],[5.4,.06]].forEach(([k,a])=>{const gg=gain(t,.003,a,d/(k>1?3:1));osc("sine",f*k,t,t+d+.1).connect(gg);gg.connect(g)});out(g,.45)},
    // piano électrique doux
    keys(m,t,v=.12,d=1.6){const f=hz(m),g=gain(t,.01,v,d);osc("sine",f,t,t+d+.1).connect(g);const g2=gain(t,.01,v*.35,d*.5);osc("triangle",f*2,t,t+d+.1,4).connect(g2);g2.connect(g);out(g,.3)},
    // corde pincée (ukulélé, harpe) : dent de scie filtrée qui se referme vite
    pluck(m,t,v=.12,d=.7,bright=3200){const f=hz(m),lp=filt("lowpass",bright,1.2);lp.frequency.setValueAtTime(bright,t);lp.frequency.exponentialRampToValueAtTime(500,t+d*.6);const g=gain(t,.003,v,d);osc("sawtooth",f,t,t+d+.1).connect(lp);lp.connect(g);out(g,.35)},
    harp(m,t,v=.13){const f=hz(m),g=gain(t,.003,v,1.6);osc("triangle",f,t,t+1.7).connect(g);const g2=gain(t,.003,v*.4,.5);osc("sine",f*2,t,t+.6).connect(g2);g2.connect(g);out(g,.5)},
    pizz(m,t,v=.2){const f=hz(m),lp=filt("lowpass",1400),g=gain(t,.003,v,.22);osc("triangle",f,t,t+.3).connect(lp);lp.connect(g);out(g,.25)},
    // sifflement / flûte : vibrato qui arrive après l'attaque, un souffle léger
    flute(m,t,dur,v=.1,breath=.02){const f=hz(m),o=osc("sine",f,t,t+dur+.2),lfo=osc("sine",5.4,t,t+dur+.2),lg=C.createGain();lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+.25);lfo.connect(lg);lg.connect(o.frequency);
      const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v,t+Math.max(.07,dur-.08));g.gain.linearRampToValueAtTime(0,t+dur+.12);o.connect(g);
      if(breath){const bp=filt("bandpass",f*2,4),bg=C.createGain();bg.gain.setValueAtTime(0,t);bg.gain.linearRampToValueAtTime(breath,t+.05);bg.gain.linearRampToValueAtTime(0,t+dur);noiseSrc(t,t+dur+.1).connect(bp);bp.connect(bg);bg.connect(g)}
      out(g,.4)},
    bass(m,t,dur,v=.22){const f=hz(m),lp=filt("lowpass",520),g=gain(t,.01,v,Math.max(.2,dur));osc("triangle",f,t,t+dur+.3).connect(lp);lp.connect(g);out(g,.05)},
    pad(ns,t,dur,v=.035){const lp=filt("lowpass",900),g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.9);g.gain.setValueAtTime(v,t+dur-.6);g.gain.linearRampToValueAtTime(0,t+dur+.6);
      ns.forEach(m=>[-7,7].forEach(dt=>osc("sawtooth",hz(m),t,t+dur+.7,dt).connect(lp)));lp.connect(g);out(g,.6)},
    kick(t,v=.5){const o=osc("sine",120,t,t+.3);o.frequency.exponentialRampToValueAtTime(42,t+.14);const g=gain(t,.002,v,.26);o.connect(g);out(g,0)},
    snare(t,v=.18){const bp=filt("bandpass",1900,.8),g=gain(t,.002,v,.16);noiseSrc(t,t+.2).connect(bp);bp.connect(g);out(g,.2)},
    hat(t,v=.05){const hp=filt("highpass",7000),g=gain(t,.001,v,.045);noiseSrc(t,t+.08).connect(hp);hp.connect(g);out(g,.05)},
    shaker(t,v=.04){const hp=filt("highpass",5000),g=gain(t,.01,v,.07);noiseSrc(t,t+.1).connect(hp);hp.connect(g);out(g,.1)},
    clap(t,v=.1){[0,.012,.025].forEach(o=>{const bp=filt("bandpass",1300,1),g=gain(t+o,.001,v,.08);noiseSrc(t+o,t+o+.12).connect(bp);bp.connect(g);out(g,.3)})},
    wood(t,v=.12){const g=gain(t,.001,v,.07);osc("sine",880,t,t+.1).connect(g);const g2=gain(t,.001,v*.5,.04);osc("sine",1420,t,t+.08).connect(g2);g2.connect(g);out(g,.2)},
    // cuivres (le thème de la bande) : deux dents de scie, le filtre s'ouvre à l'attaque
    // ka : la baguette qui claque sur le bord en bois du taiko ; kane : l'atarigane, petite cloche plate en laiton qu'on frappe ;
    // fue : la flûte de bambou aiguë, avec un petit ornement (la note du dessus, très vite) au début des notes longues
    ka(t,v=.12){const bp=filt("bandpass",2600,5),g=gain(t,.001,v,.035);noiseSrc(t,t+.06).connect(bp);bp.connect(g);out(g,.12);const g2=gain(t,.001,v*.5,.03);osc("sine",1900,t,t+.06).connect(g2);out(g2,.08)},
    kane(t,v=.06){[1,2.76,5.4].forEach((k,i)=>{const g=gain(t,.001,v/(i+1),.18/(i+1));osc("square",1180*k,t,t+.25).connect(g);const hp=filt("highpass",2000);g.connect(hp);out(hp,.1)})},
    fue(m,t,dur,v=.07,up=2){if(dur>.3)I.flute(m+up,t,.05,v*.7,.01);I.flute(m,t+(dur>.3?.05:0),dur*.95,v,.05)},
    // taiko (Kyoto, 08/11/2026, Joffray : « des gros tambours comme si c'était la guerre ») : le fût grave qui résonne, et le coup de baguette
    taiko(t,v=.5,f=62,d=.7){const o=osc("sine",f*2.2,t,t+d+.2);o.frequency.exponentialRampToValueAtTime(f,t+.09);const g=gain(t,.002,v,d);o.connect(g);out(g,.18);
      const o2=osc("triangle",f*3.1,t,t+.25);o2.frequency.exponentialRampToValueAtTime(f*1.4,t+.12);const g2=gain(t,.002,v*.35,.18);o2.connect(g2);out(g2,.1);
      const lp=filt("lowpass",900),g3=gain(t,.001,v*.55,.06);noiseSrc(t,t+.1).connect(lp);lp.connect(g3);out(g3,.15)},
    brass(m,t,dur,v=.07){const f=hz(m),lp=filt("lowpass",700,2);lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(2800,t+.04);lp.frequency.exponentialRampToValueAtTime(1300,t+.25);
      const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.025);g.gain.setValueAtTime(v*.8,t+Math.max(.05,dur-.05));g.gain.linearRampToValueAtTime(0,t+dur+.06);
      [-8,8].forEach(dt=>osc("sawtooth",f,t,t+dur+.1,dt).connect(lp));lp.connect(g);out(g,.15)},
    // marimba : bois chaud, très court
    marimba(m,t,v=.2){const f=hz(m),g=gain(t,.002,v,.35);osc("sine",f,t,t+.4).connect(g);const g2=gain(t,.002,v*.35,.08);osc("sine",f*4,t,t+.12).connect(g2);g2.connect(g);out(g,.25)},
    // accord plaqué, cuivré et bref
    stab(ns,t,v=.05){const lp=filt("lowpass",2400,1),g=gain(t,.004,v,.16);ns.forEach(m=>[-6,6].forEach(dt=>osc("sawtooth",hz(m),t,t+.25,dt).connect(lp)));lp.connect(g);out(g,.2)},
    openhat(t,v=.04){const hp=filt("highpass",6000),g=gain(t,.002,v,.16);noiseSrc(t,t+.2).connect(hp);hp.connect(g);out(g,.1)},
    // mandoline : corde pincée claire, trémolo (on gratte vite et en continu) sur les notes longues
    mando(m,t,dur,v=.06){const step=.068,n=dur<.3?1:Math.max(2,Math.round(dur/step));
      for(let i=0;i<n;i++){const tt=t+i*step,a=i===0?1:(i%2?.55:.7);I.pluck(m,tt,v*a,i===n-1?.4:.16,3800);I.pluck(m+12,tt+.004,v*a*.25,.12,4200)}},
    // accordéon : deux anches légèrement désaccordées, un battement doux
    accord(ns,t,dur,v=.03){const lp=filt("lowpass",1800,.8),g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.setValueAtTime(v*.85,t+Math.max(.03,dur-.04));g.gain.linearRampToValueAtTime(0,t+dur+.05);
      ns.forEach(m=>[-9,9].forEach(dt=>osc("square",hz(m),t,t+dur+.1,dt).connect(lp)));lp.connect(g);out(g,.2)},
    bird(t,v=.05){[0,.13].forEach(o=>{const s=osc("sine",2600,t+o,t+o+.1);s.frequency.exponentialRampToValueAtTime(4300,t+o+.08);const g=gain(t+o,.005,v,.08);s.connect(g);out(g,.5)})},
    // grelots de traîneau (Noël, 02/12/2026) : trois petites cloches de synthé (comme le grelot B) secouées ensemble
    jb(t,v=.03){for(let i=0;i<3;i++){const tt=t+i*.011+Math.random()*.006,f=2700+Math.random()*900,car=osc("sine",f,tt,tt+.22),mod=osc("sine",f*1.41,tt,tt+.22),mg=C.createGain();
      mg.gain.setValueAtTime(f*2,tt);mg.gain.exponentialRampToValueAtTime(f*.1,tt+.14);mod.connect(mg);mg.connect(car.frequency);const g=gain(tt,.002,v*(.6+Math.random()*.4),.11);car.connect(g);out(g,.25)}},
    // craquement de vinyle (ambiance lo-fi) : petits clics au hasard
    crackle(t,dur){for(let i=0;i<dur*7;i++){const tt=t+Math.random()*dur,g=gain(tt,.001,.02+Math.random()*.03,.01),hp=filt("highpass",2500);noiseSrc(tt,tt+.02).connect(hp);hp.connect(g);out(g,0)}}
  };
  const chord=(root,iv)=>iv.map(x=>root+x);

  /* ---------- morceaux ---------- */
  // mel : [note MIDI ou null, durée en temps] mesure par mesure
  function melody(inst,bars,bar,t0,beat,extra){let t=t0;for(const [m,d] of bars[bar])  {if(m!=null)inst(m,t,d*beat,extra);t+=d*beat}}
  const TRACKS={
    boite:{name:"Boîte à musique",bpm:96,beats:3,bars:8,
      ch:[[53,57,60],[50,53,57],[46,50,53],[48,52,55],[53,57,60],[50,53,57],[43,46,50],[48,52,55]],
      mel:[[[77,1],[76,.5],[74,.5],[72,1]],[[74,1.5],[72,.5],[69,1]],[[70,1],[74,1],[77,1]],[[76,2],[72,1]],[[77,1],[79,.5],[77,.5],[76,1]],[[74,1],[77,1],[74,1]],[[70,1],[72,.5],[74,.5],[76,1]],[[76,3]]],
      bar(b,t,B){const c=this.ch[b];[c[0]+12,c[1]+12,c[2]+12,c[0]+24,c[2]+12,c[1]+12].forEach((m,i)=>I.box(m,t+i*B/2,.07,1.2));
        melody((m,tt)=>I.box(m+12,tt,.2,1.8),this.mel,b,t,B);I.bass(c[0]-12,t,B*2.5,.14);I.pad(c.map(x=>x+12),t,B*3,.02)}},
    lofi:{name:"Café lo-fi",bpm:76,beats:4,bars:8,crackle:true,
      ch:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59],[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],
      mel:[[[null,1],[76,.5],[79,.5],[81,1],[79,1]],[[76,1.5],[74,.5],[72,2]],[[null,1],[74,.5],[76,.5],[77,1],[76,1]],[[72,2],[null,2]],
           [[null,.5],[81,.5],[84,1],[81,.5],[79,.5],[76,1]],[[79,2],[76,2]],[[74,1],[77,1],[76,1],[74,1]],[[72,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b],sw=x=>x%1?x+.16:x; // léger swing sur les croches
        [0,1.5].forEach(x=>c.forEach(m=>I.keys(m+12,t+sw(x)*B,.06,x?1.4:1.9)));
        I.bass(c[0]-12,t,B*1.4,.24);I.bass(c[0]-12,t+sw(2.5)*B,B*.9,.18);
        [0,2.5].forEach(x=>I.kick(t+sw(x)*B,.42));[1,3].forEach(x=>I.snare(t+x*B,.12));
        for(let i=0;i<8;i++)I.hat(t+sw(i/2)*B,i%2?.025:.04);
        melody((m,tt,d)=>I.keys(m+12,tt,.09,Math.max(.6,d*1.2)),this.mel,b,t,B)}},
    ukulele:{name:"Pique-nique ukulélé",bpm:116,beats:4,bars:8,
      ch:[[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]],
      mel:[[[76,1],[79,1],[79,.5],[81,.5],[79,1]],[[74,1],[79,1],[77,.5],[76,.5],[74,1]],[[72,1],[76,1],[81,1],[79,1]],[[77,1],[76,.5],[74,.5],[72,2]],
           [[84,1],[83,.5],[81,.5],[79,1],[76,1]],[[74,1],[76,.5],[77,.5],[79,2]],[[81,1],[79,1],[76,1],[72,1]],[[74,1.5],[76,.5],[72,2]]],
      bar(b,t,B){const c=this.ch[b];
        [[0,1],[1,.7],[1.5,.6],[2.5,.6],[3,.8]].forEach(([x,v])=>c.forEach((m,i)=>I.pluck(m,t+x*B+i*.012,.05*v,.45,2600)));
        I.bass(c[0]-12,t,B*.9,.2);I.bass(c[0]-5,t+2*B,B*.9,.16);
        for(let i=0;i<8;i++)I.shaker(t+i*B/2,i%2?.025:.04);[1,3].forEach(x=>I.clap(t+x*B,.05));
        melody((m,tt,d)=>I.flute(m,tt,d,.07,0),this.mel,b,t,B)}},
    foret:{name:"Forêt enchantée",bpm:68,beats:4,bars:8,birds:true,
      ch:[[62,66,69,73],[55,59,62,66],[59,62,66,69],[57,61,64,69],[62,66,69,73],[55,59,62,66],[59,62,66,69],[57,61,64,69]],
      mel:[[[78,2],[81,2]],[[79,3],[78,1]],[[74,2],[76,1],[78,1]],[[76,4]],[[81,2],[83,1],[81,1]],[[79,2],[78,2]],[[76,1],[78,1],[74,2]],[[76,4]]],
      bar(b,t,B){const c=this.ch[b];
        for(let i=0;i<8;i++)I.harp(c[i%4]+(i>=4?12:0),t+i*B/2,.08);
        I.pad(c,t,B*4,.03);I.bass(c[0]-12,t,B*3.5,.14);
        melody((m,tt,d)=>I.flute(m,tt,d,.075,.025),this.mel,b,t,B);
        if(Math.random()<.5)I.bird(t+(1+Math.random()*2)*B,.035)}},
    // la Petite Italie (js/cafe/italie.js), mélodies originales : une valse de terrasse sur la carte (mandoline, accordéon)…
    piazza:{name:"Valse de la piazza",bpm:150,beats:3,bars:16,
      ch:[[55,59,62],[55,59,62],[50,54,57,60],[50,54,57,60],[50,54,57,60],[50,54,57,60],[55,59,62],[55,59,62],
          [55,59,62,65],[55,59,62,65],[48,52,55],[48,52,55],[57,60,64],[50,54,57,60],[55,59,62],[55,59,62]],
      mel:[[[74,1],[79,1],[83,1]],[[83,1.5],[81,.5],[79,1]],[[78,1],[81,1],[84,1]],[[84,2],[83,1]],
           [[81,1],[78,1],[74,1]],[[76,1.5],[78,.5],[81,1]],[[79,1],[78,1],[79,1]],[[83,2],[null,1]],
           [[83,1],[84,1],[86,1]],[[86,1.5],[84,.5],[83,1]],[[84,1],[88,1],[84,1]],[[83,1],[81,1],[79,1]],
           [[81,1.5],[83,.5],[84,1]],[[86,1],[84,1],[78,1]],[[79,1],[83,1],[86,1]],[[79,2],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        I.bass((b%2?c[2]-12:c[0]-12),t,B*.8,.26);[1,2].forEach(x=>I.accord(c.map(m=>m+12),t+x*B,B*.45,.04));
        I.shaker(t,.035);[1,2].forEach(x=>I.shaker(t+x*B,.02));
        melody((m,tt,d)=>I.mando(m,tt,d*.95,.1),this.mel,b,t,B);
        if(b===7||b===15)I.accord([c[0]+24],t+2*B,B*.9,.02)}},
    // … et une tarentelle pour le service (6/8, la mineur), au même entrain que « Coup de feu »
    tarantella:{name:"Tarentelle du Caffè",bpm:380,beats:6,bars:8,
      ch:[[45,48,52],[50,53,57],[52,56,59],[45,48,52],[45,48,52],[50,53,57],[52,56,59,62],[45,48,52]],
      mel:[[[76,1],[72,1],[76,1],[81,2],[76,1]],[[77,1],[74,1],[77,1],[81,2],[77,1]],[[76,1],[75,1],[76,1],[80,1],[83,1],[80,1]],[[81,3],[76,3]],
           [[84,1],[83,1],[81,1],[83,1],[81,1],[79,1]],[[77,1],[81,1],[77,1],[74,3]],[[76,1],[80,1],[83,1],[86,1],[83,1],[80,1]],[[81,2],[76,1],[69,3]]],
      bar(b,t,B){const c=this.ch[b],r=c[0]-12;
        I.bass(r,t,B*1.6,.22);I.bass(r+7,t+3*B,B*1.6,.18);[0,3].forEach(x=>I.kick(t+x*B,.34));
        [1,2,4,5].forEach(x=>I.accord(c.map(m=>m+12),t+x*B,B*.55,.02));
        for(let i=0;i<6;i++){I.shaker(t+i*B,i%3?.022:.045);if(i%3===0)I.hat(t+i*B,.03)}
        if(b===7)[3,4,5].forEach((x,i)=>I.snare(t+x*B,.05+i*.025));
        melody((m,tt,d)=>{I.mando(m,tt,d*.9,.06);if(d>.3)I.accord([m],tt,d*.8,.012)},this.mel,b,t,B)}},
    // autres propositions pour la Petite Italie (tools/italie-musique.html), originales : barcarolle de gondole (6/8, ré mineur)…
    barcarola:{name:"Barcarolle du canal",bpm:200,beats:6,bars:8,
      ch:[[50,53,57],[50,53,57],[45,49,52,55],[50,53,57],[43,46,50],[50,53,57],[45,49,52,55],[50,53,57]],
      mel:[[[69,3],[74,2],[72,1]],[[69,2],[65,1],[67,2],[69,1]],[[73,3],[76,2],[73,1]],[[74,6]],
           [[70,3],[74,2],[79,1]],[[77,2],[74,1],[69,3]],[[76,2],[73,1],[71,2],[73,1]],[[74,4],[null,2]]],
      bar(b,t,B){const c=this.ch[b],r=c[0];
        [r,r+7,r+12,c[1]+12,r+12,r+7].forEach((m,i)=>I.harp(m,t+i*B,.07));I.bass(r-12,t,B*5,.18);I.pad(c.map(m=>m+12),t,B*6,.018);
        melody((m,tt,d)=>{I.accord([m],tt,d*.92,.04);I.mando(m+12,tt,.1,.02)},this.mel,b,t,B)}},
    // … un petit swing de scooter (do majeur), contrebasse qui marche, balais…
    vespa:{name:"Swing en Vespa",bpm:120,beats:4,bars:8,
      ch:[[48,52,55],[45,49,52,55],[50,53,57],[43,47,50,53],[48,52,55],[45,49,52,55],[50,53,57],[43,47,50,53]],
      mel:[[[76,1],[79,.5],[76,.5],[72,1],[76,1]],[[73,1.5],[76,.5],[81,2]],[[77,1],[81,.5],[77,.5],[74,1],[77,1]],[[79,3],[null,1]],
           [[84,1],[83,.5],[81,.5],[79,1],[76,1]],[[81,1],[79,.5],[76,.5],[73,2]],[[74,1],[77,1],[81,1],[79,1]],[[77,1],[74,1],[71,1],[67,1]]],
      bar(b,t,B){const c=this.ch[b],sw=x=>x%1?x+.16:x;
        [c[0],c[1],c[2],c[1]].forEach((m,i)=>I.bass(m-12,t+i*B,B*.85,.22));
        for(let i=0;i<8;i++)I.shaker(t+sw(i/2)*B,i%2?.02:.035);[1,3].forEach(x=>{I.snare(t+x*B,.05);I.accord(c.map(m=>m+12),t+x*B,B*.3,.03)});
        melody((m,tt,d)=>{I.mando(m,tt,d*.9,.07);I.accord([m],tt,d*.85,.015)},this.mel,b,t,B)}},
    // … et une polka qui file pour le service (sol majeur, oum-pa)
    polka:{name:"Polka du cornetto",bpm:280,beats:4,bars:8,
      ch:[[55,59,62],[55,59,62],[50,54,57,60],[55,59,62],[48,52,55],[55,59,62],[50,54,57,60],[55,59,62]],
      mel:[[[71,1],[74,1],[79,1],[74,1]],[[83,1],[81,1],[79,2]],[[78,1],[81,1],[84,1],[81,1]],[[79,2],[74,2]],
           [[76,1],[79,1],[84,1],[79,1]],[[83,1],[79,1],[74,2]],[[81,1],[78,1],[74,1],[78,1]],[[79,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        I.bass(c[0]-12,t,B*.8,.24);I.bass(c[2]-12,t+2*B,B*.8,.2);[0,2].forEach(x=>I.kick(t+x*B,.34));
        [1,3].forEach(x=>{I.accord(c.map(m=>m+12),t+x*B,B*.5,.03);I.clap(t+x*B,.04)});for(let i=0;i<4;i++)I.shaker(t+i*B,.03);
        if(b===7)[2,2.5,3,3.5].forEach((x,i)=>I.snare(t+x*B,.05+i*.02));
        melody((m,tt,d)=>{I.mando(m,tt,d*.9,.07);I.box(m+12,tt,.05,.5)},this.mel,b,t,B)}},
    // Paris (js/cafe/paris.js), mélodies originales : une valse musette à l'accordéon sur la carte (la mineur)…
    musette:{name:"Valse musette",bpm:168,beats:3,bars:16,
      ch:[[57,60,64],[57,60,64],[50,53,57],[50,53,57],[52,56,59,62],[52,56,59,62],[57,60,64],[57,61,64,67],
          [50,53,57],[50,53,57],[57,60,64],[57,60,64],[47,51,54,57],[52,56,59,62],[57,60,64],[57,60,64]],
      mel:[[[76,1],[75,.5],[76,.5],[81,1]],[[79,1.5],[77,.5],[76,1]],[[77,1],[76,.5],[77,.5],[81,1]],[[74,2],[null,1]],
           [[71,1],[74,1],[77,1]],[[80,1.5],[79,.5],[77,1]],[[76,1],[72,1],[69,1]],[[76,2],[null,1]],
           [[77,1],[79,.5],[81,.5],[82,1]],[[81,1.5],[79,.5],[77,1]],[[76,1],[77,.5],[79,.5],[81,1]],[[84,2],[81,1]],
           [[78,1],[81,1],[83,1]],[[80,1],[83,.5],[81,.5],[80,1]],[[81,1],[76,1],[72,1]],[[69,2],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        I.bass((b%2?c[2]-12:c[0]-12),t,B*.8,.26);[1,2].forEach(x=>I.accord(c.map(m=>m+12),t+x*B,B*.4,.035));
        I.shaker(t,.03);[1,2].forEach(x=>I.shaker(t+x*B,.018));
        melody((m,tt,d)=>{I.accord([m],tt,d*.92,.05);I.accord([m+12],tt,d*.85,.012)},this.mel,b,t,B)}},
    // autres propositions pour la carte de Paris (tools/paris-musique.html ; la musette en la mineur « fait Halloween », Joffray), toutes en majeur :
    // une valse de Montmartre, claire et dansante (fa majeur)…
    montmartre:{name:"Valse de Montmartre",bpm:176,beats:3,bars:16,
      ch:[[53,57,60],[53,57,60],[48,52,55,58],[48,52,55,58],[48,52,55,58],[48,52,55,58],[53,57,60],[53,57,60],
          [58,62,65],[58,62,65],[53,57,60],[50,53,57],[55,58,62],[48,52,55,58],[53,57,60],[53,57,60]],
      mel:[[[72,1],[77,1],[81,1]],[[81,1.5],[79,.5],[77,1]],[[76,1],[79,1],[84,1]],[[82,2],[79,1]],
           [[79,1],[81,.5],[79,.5],[76,1]],[[72,1],[76,1],[79,1]],[[77,1],[76,1],[77,1]],[[81,2],[null,1]],
           [[82,1],[81,1],[82,1]],[[86,1.5],[84,.5],[82,1]],[[81,1],[79,1],[81,1]],[[84,2],[81,1]],
           [[79,1],[81,.5],[82,.5],[84,1]],[[86,1],[84,1],[79,1]],[[77,1],[81,1],[84,1]],[[89,2],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        I.bass((b%2?c[2]-12:c[0]-12),t,B*.8,.24);[1,2].forEach(x=>I.accord(c.map(m=>m+12),t+x*B,B*.38,.03));
        [1,2].forEach(x=>I.pluck(c[0]+24,t+x*B,.03,.3,3000));I.shaker(t,.028);
        melody((m,tt,d)=>{I.accord([m],tt,d*.9,.045);I.box(m+12,tt,.03,.6)},this.mel,b,t,B)}},
    // … une promenade sur les quais, petit swing de guitare manouche et sifflet (sol majeur)…
    quais:{name:"Promenade sur les quais",bpm:112,beats:4,bars:8,
      ch:[[55,59,62,66],[52,55,59,62],[57,60,64,67],[50,54,57,60],[55,59,62,66],[52,55,59,62],[57,60,64,67],[50,54,57,60]],
      mel:[[[74,1],[79,.5],[78,.5],[79,1],[83,1]],[[81,1.5],[79,.5],[76,2]],[[72,1],[76,.5],[79,.5],[81,1],[79,1]],[[78,3],[null,1]],
           [[74,1],[79,.5],[81,.5],[83,1],[86,1]],[[84,1],[83,.5],[81,.5],[79,2]],[[76,1],[79,1],[81,1],[78,1]],[[79,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b],sw=x=>x%1?x+.16:x;
        [0,1,2,3].forEach(x=>{I.bass(c[x%2?2:0]-12,t+x*B,B*.7,.2);c.forEach((m,i)=>I.pluck(m+12,t+x*B+i*.008,x%2?.04:.03,.18,2400))});
        for(let i=0;i<8;i++)I.shaker(t+sw(i/2)*B,i%2?.015:.025);
        melody((m,tt,d)=>I.flute(m,tt,d*.95,.07,.015),this.mel,b,t,B)}},
    // Kyoto (js/cafe/kyoto.js, 08/11/2026), mélodies originales sur la gamme pentatonique japonaise (ré, mi, sol, la, si) :
    // le chemin des torii sur la carte (koto et flûte de bambou), le Matsuri et les tambours taiko pendant le service
    torii:{name:"Le chemin des torii",bpm:84,beats:4,bars:8,
      ch:[[50,57,62],[55,62,67],[52,59,64],[50,57,62],[55,62,67],[57,64,69],[52,59,64],[50,57,62]],
      mel:[[[74,1.5],[76,.5],[79,2]],[[81,1],[79,1],[76,2]],[[74,1],[76,1],[71,1],[69,1]],[[74,3],[null,1]],
           [[79,1.5],[81,.5],[83,2]],[[81,1],[79,.5],[76,.5],[74,2]],[[76,1],[79,1],[81,1],[76,1]],[[74,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        [c[0]+12,c[1]+12,c[2]+12,c[1]+12,c[0]+24,c[2]+12,c[1]+12,c[2]+12].forEach((m,i)=>{I.pluck(m,t+i*B/2,.045,1,2600);I.harp(m+12,t+i*B/2,.018)});
        I.bass(c[0]-12,t,B*3.5,.14);I.pad(c.map(x=>x+12),t,B*4,.018);
        melody((m,tt,d)=>I.flute(m,tt,d*.95,.07,.04),this.mel,b,t,B)}},
    // le Matsuri, refait le 08/11/2026 (Joffray : « tu peux l'améliorer ») : la fête de quartier, flûte qui sautille (sol majeur pentatonique),
    // cloche « chan-chiki » sur les contretemps, tambour, battements de mains, shamisen qui gratte en doubles croches, question-réponse
    matsuri:{name:"Matsuri",bpm:150,beats:4,bars:8,
      ch:[[55,62,67],[52,59,64],[55,62,67],[50,57,62],[55,62,67],[52,59,64],[50,57,62],[55,62,67]],
      mel:[[[79,.5],[81,.5],[83,.5],[81,.5],[79,1],[76,1]],[[74,.5],[76,.5],[79,1],[76,.5],[74,.5],[71,1]],
           [[79,.5],[81,.5],[83,.5],[86,.5],[88,1],[86,1]],[[83,1],[81,.5],[79,.5],[81,2]],
           [[86,.5],[88,.5],[86,.5],[83,.5],[81,1],[79,1]],[[76,.5],[79,.5],[81,1],[83,1],[81,1]],
           [[79,.5],[76,.5],[74,.5],[76,.5],[79,1],[81,.5],[83,.5]],[[79,2],[null,1],[74,.5],[76,.5]]],
      bar(b,t,B){const c=this.ch[b];
        [0,1.5,2,2.75].forEach((x,i)=>I.taiko(t+x*B,i?.26:.36,82,.35));[1,3].forEach(x=>I.clap(t+x*B,.07));
        [.5,1.5,2.5,3.5].forEach(x=>{I.box(100,t+x*B,.05,.25);I.box(96,t+x*B+B/4,.03,.2)});
        for(let i=0;i<8;i++){const m=[c[0],c[2],c[1],c[2]][i%4]+12;I.pluck(m,t+i*B/2,.04,.16,4600);I.pluck(m+12,t+i*B/2+B/4,.02,.1,5000)}
        I.bass(c[0]-12,t,B*.45,.24);I.bass(c[0]-12,t+B,B*.45,.2);I.bass(c[2]-12,t+2*B,B*.45,.22);I.bass(c[1]-12,t+3*B,B*.45,.2);
        melody((m,tt,d)=>{I.flute(m,tt,d*.9,.075,.02);if(d>=1)I.flute(m+12,tt+.03,.08,.02,.01)},this.mel,b,t,B)}},
    // les tambours de guerre, refaits le 08/11/2026 (Joffray : « trop lent ! mets des gros tambours comme si c'était la guerre ») : 168 bpm,
    // gamme miyako-bushi (ré, mi bémol, sol, la, si bémol), gros taiko, roulements, shamisen en ostinato, flûte et cuivres à l'unisson
    // les tambours (Kyoto), trois propositions du 08/11/2026 (Joffray : « au départ, boum… boum… boum boum… et après ça part,
    // dynamique, qu'on ressente la pression ») : même intro, jouée une fois ; puis A la guerre, B la charge, C le duel
    taiko:{name:"A · Les tambours de guerre",bpm:168,beats:4,bars:8,intro:6,introBar(i,t,B){const H=[[0],[0],[0,1],[0,1],[0,.75,1.5],[0,.5,1,1.5]][i];
        H.forEach(x=>I.taiko(t+x*B,.7,48,1.4));I.pad([38,45,50],t,B*4,.012+i*.006);
        if(i===5){for(let k=0;k<8;k++)I.taiko(t+(2+k/4)*B,.18+k*.06,90+k*8,.25);I.brass(62,t+3.5*B,B*.5,.06);I.brass(50,t+3.5*B,B*.5,.06)}},
      ch:[[50,57,62],[50,57,62],[46,53,58],[50,57,62],[55,62,67],[46,53,58],[48,55,63],[50,57,62]],
      mel:[[[74,1],[75,.5],[74,.5],[70,1],[69,1]],[[67,1.5],[69,.5],[70,1],[74,1]],[[75,1],[74,.5],[70,.5],[69,1],[67,1]],[[62,3],[null,1]],
           [[74,.5],[75,.5],[79,1],[81,1],[82,1]],[[81,1],[79,.5],[75,.5],[74,2]],[[70,1],[69,.5],[67,.5],[69,1],[70,1]],[[74,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b],fill=b===3||b===7;
        [0,1.5,2,3].forEach((x,i)=>I.taiko(t+x*B,i===0||i===2?.62:.45,52,.9));
        for(let i=0;i<8;i++)I.taiko(t+i*B/2,i%2?.09:.14,150,.12);
        [1,3].forEach(x=>{I.snare(t+x*B,.12);I.clap(t+x*B,.05)});
        if(fill)[3,3.25,3.5,3.75].forEach((x,i)=>I.taiko(t+x*B,.3+i*.1,70+i*12,.4));
        for(let i=0;i<8;i++)I.pluck([c[0],c[0],c[2],c[0]][i%4]+12,t+i*B/2,.05,.14,3600);
        I.bass(c[0]-12,t,B*1.8,.26);I.bass(c[0]-12,t+2*B,B*1.8,.24);I.pad(c,t,B*4,.02);
        melody((m,tt,d)=>{I.flute(m,tt,d*.92,.07,.05);I.brass(m-12,tt,d*.85,.05)},this.mel,b,t,B)}},
    // B : la charge des samouraïs, plus rapide ; les tambours roulent en continu (don-doko), les cuivres martèlent, la mélodie héroïque monte
    taiko2:{name:"B · La charge des samouraïs",bpm:178,beats:4,bars:8,intro:6,introBar(i,t,B){const H=[[0],[0],[0,1],[0,1],[0,.75,1.5],[0,.5,1,1.5]][i];
        H.forEach(x=>I.taiko(t+x*B,.7,48,1.4));I.pad([38,45,50],t,B*4,.012+i*.006);
        if(i===5){for(let k=0;k<8;k++)I.taiko(t+(2+k/4)*B,.18+k*.06,90+k*8,.25);I.brass(62,t+3.5*B,B*.5,.06);I.brass(50,t+3.5*B,B*.5,.06)}},
      ch:[[50,57,62],[46,53,58],[48,55,60],[50,57,62],[50,57,62],[46,53,58],[43,50,55],[45,52,57]],
      mel:[[[62,.5],[65,.5],[69,1],[67,.5],[65,.5],[62,1]],[[70,1.5],[69,.5],[67,2]],[[72,.5],[70,.5],[69,1],[67,1],[65,1]],[[69,3],[null,1]],
           [[74,.5],[72,.5],[74,1],[77,1],[76,1]],[[74,1],[72,.5],[70,.5],[69,2]],[[67,.5],[69,.5],[70,1],[72,1],[74,1]],[[69,2],[73,1],[74,1]]],
      bar(b,t,B){const c=this.ch[b];
        for(let i=0;i<16;i++){const x=i/4,k=i%4;if(k===0||k===3||k===2&&i%8===6)I.taiko(t+x*B,k===0?(i%8?.42:.66):.3,k===0?50:64,.6)}
        for(let i=0;i<8;i++)I.taiko(t+i*B/2+B/4,.08,170,.08);[1,3].forEach(x=>I.snare(t+x*B,.14));
        [0,1.5,2.5].forEach(x=>{I.brass(c[0],t+x*B,B*.35,.045);I.brass(c[1],t+x*B,B*.35,.035)});
        for(let i=0;i<16;i++)I.pluck(c[i%2?2:0]+12,t+i*B/4,.03,.08,3800);
        I.bass(c[0]-12,t,B*.9,.26);I.bass(c[0]-12,t+B*1.5,B*.4,.2);I.bass(c[0]-12,t+2*B,B*.9,.24);I.bass(c[1]-12,t+3.5*B,B*.4,.2);
        melody((m,tt,d)=>{I.brass(m+12,tt,d*.9,.06);I.flute(m+12,tt,d*.9,.05,.03)},this.mel,b,t,B)}},
    // C : le duel ; rythme boiteux 3-3-2 des gros fûts, les petits tambours qui répondent, une note tenue qui monte la tension
    taiko3:{name:"C · Le duel",bpm:162,beats:4,bars:8,intro:6,introBar(i,t,B){const H=[[0],[0],[0,1],[0,1],[0,.75,1.5],[0,.5,1,1.5]][i];
        H.forEach(x=>I.taiko(t+x*B,.7,48,1.4));I.pad([38,45,50],t,B*4,.012+i*.006);
        if(i===5){for(let k=0;k<8;k++)I.taiko(t+(2+k/4)*B,.18+k*.06,90+k*8,.25);I.brass(62,t+3.5*B,B*.5,.06);I.brass(50,t+3.5*B,B*.5,.06)}},
      ch:[[50,57,62],[50,57,62],[51,58,63],[50,57,62],[46,53,58],[48,55,60],[51,58,63],[45,52,57]],
      mel:[[[74,3],[75,1]],[[74,2],[70,1],[69,1]],[[75,3],[79,1]],[[74,4]],[[70,2],[74,1],[75,1]],[[72,2],[70,1],[67,1]],[[75,2],[74,1],[70,1]],[[69,2],[73,2]]],
      bar(b,t,B){const c=this.ch[b],lift=b>=4;
        [0,.75,1.5,2,2.75,3.5].forEach((x,i)=>I.taiko(t+x*B,[.66,.42,.5,.62,.42,.5][i],50,.8));
        [1,1.25,3,3.25,3.625].forEach((x,i)=>I.taiko(t+x*B,.16+i*.02,lift?190:160,.1));
        if(b%2)[3,3.25,3.5,3.75].forEach((x,i)=>I.taiko(t+x*B,.22+i*.08,80+i*14,.3));
        for(let i=0;i<8;i++)I.pluck(c[0]+24,t+i*B/2,i%2?.025:.045,.1,4400);
        I.bass(c[0]-12,t,B*3.8,.24);I.pad([c[0]+12,c[2]+12,c[1]+24],t,B*4,lift?.03:.02);
        melody((m,tt,d)=>{I.flute(m,tt,d*.96,.08,.06);I.brass(m-12,tt,d*.9,.035)},this.mel,b,t,B)}},
    // trois autres tambours (09/11/2026, Joffray : « j'adore le début jusqu'à ce que ça parte, mais après ça fait pas très Japon ») :
    // même intro, puis du vrai kumi-daiko, sans cuivres, sans caisse claire ni basse : gros fût (don), bord en bois (ka), petits tambours
    // shime tendus, cloche atarigane, flûte shinobue, shamisen ; D la fête des tambours, E le grand odaiko, F l'assaut
    taiko4:{name:"D · La fête des tambours",bpm:156,beats:4,bars:8,intro:6,introBar(i,t,B){const H=[[0],[0],[0,1],[0,1],[0,.75,1.5],[0,.5,1,1.5]][i];
        H.forEach(x=>I.taiko(t+x*B,.7,48,1.4));I.pad([38,45,50],t,B*4,.012+i*.006);
        if(i===5){for(let k=0;k<8;k++)I.taiko(t+(2+k/4)*B,.18+k*.06,90+k*8,.25);I.brass(62,t+3.5*B,B*.5,.06);I.brass(50,t+3.5*B,B*.5,.06)}},
      ch:[[50,57,62],[50,57,62],[55,62,67],[50,57,62],[50,57,62],[55,62,67],[57,64,69],[50,57,62]],
      mel:[[[74,1],[76,.5],[79,.5],[81,1],[79,1]],[[76,.5],[74,.5],[71,1],[74,2]],[[79,1],[81,.5],[83,.5],[86,1],[83,1]],[[81,1],[79,1],[76,2]],
           [[74,.5],[76,.5],[79,1],[76,.5],[74,.5],[71,1]],[[69,1],[71,.5],[74,.5],[76,2]],[[79,.5],[81,.5],[79,.5],[76,.5],[74,1],[76,1]],[[74,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        // don . don-don . ka don . ; les shime en croches « tsu-ku tsu-ku », la cloche « chan-chiki »
        [[0,.6],[1,.42],[1.5,.42],[3,.5]].forEach(([x,v])=>I.taiko(t+x*B,v,56,.8));[2.5,3.5].forEach(x=>I.ka(t+x*B,.14));
        for(let i=0;i<8;i++)I.taiko(t+i*B/2,i%2?.1:.16,210,.07);
        [0,1,2,3].forEach(x=>{I.kane(t+x*B,.05);I.kane(t+x*B+B*.75,.03)});
        if(b%2)[3,3.25,3.5,3.75].forEach((x,i)=>I.taiko(t+x*B,.2+i*.07,210,.07));
        [0,2].forEach(x=>c.forEach((m,k)=>I.pluck(m+12,t+x*B+k*.02,.04,.25,4200)));
        melody((m,tt,d)=>I.fue(m+12,tt,d,.06),this.mel,b,t,B)}},
    taiko5:{name:"E · Le grand odaiko",bpm:158,beats:4,bars:8,intro:6,introBar(i,t,B){const H=[[0],[0],[0,1],[0,1],[0,.75,1.5],[0,.5,1,1.5]][i];
        H.forEach(x=>I.taiko(t+x*B,.7,48,1.4));I.pad([38,45,50],t,B*4,.012+i*.006);
        if(i===5){for(let k=0;k<8;k++)I.taiko(t+(2+k/4)*B,.18+k*.06,90+k*8,.25);I.brass(62,t+3.5*B,B*.5,.06);I.brass(50,t+3.5*B,B*.5,.06)}},
      ch:[[50,57,62],[50,57,62],[51,58,63],[50,57,62],[46,53,58],[50,57,62],[51,58,63],[50,57,62]],
      mel:[[[74,2],[75,1],[74,1]],[[70,2],[69,2]],[[75,1.5],[74,.5],[70,1],[69,1]],[[67,3],[null,1]],
           [[62,1],[63,1],[67,1],[69,1]],[[70,2],[74,2]],[[75,1],[74,1],[70,1],[67,1]],[[69,3],[null,1]]],
      bar(b,t,B){const lift=b>=4;
        // le grand fût sur chaque temps, énorme ; les shime en doubles croches qui enflent toutes les deux mesures ; le ka qui répond
        [0,1,2,3].forEach(x=>I.taiko(t+x*B,x%2?.5:.72,44,1.1));I.taiko(t+3.5*B,.45,50,.7);
        for(let i=0;i<16;i++)I.taiko(t+i*B/4,(.05+(b%2?i:0)*.012)*(lift?1.3:1),220,.06);
        [.5,1.5,2.75].forEach(x=>I.ka(t+x*B,.13));if(b===3||b===7)[2,2.5,3,3.25,3.5,3.75].forEach((x,i)=>I.taiko(t+x*B,.3+i*.06,80+i*10,.4));
        melody((m,tt,d)=>{I.flute(m,tt,d*.96,.075,.07);if(lift)I.fue(m+12,tt,d,.035)},this.mel,b,t,B)}},
    taiko6:{name:"F · L'assaut",bpm:162,beats:4,bars:8,intro:6,introBar(i,t,B){const H=[[0],[0],[0,1],[0,1],[0,.75,1.5],[0,.5,1,1.5]][i];
        H.forEach(x=>I.taiko(t+x*B,.7,48,1.4));I.pad([38,45,50],t,B*4,.012+i*.006);
        if(i===5){for(let k=0;k<8;k++)I.taiko(t+(2+k/4)*B,.18+k*.06,90+k*8,.25);I.brass(62,t+3.5*B,B*.5,.06);I.brass(50,t+3.5*B,B*.5,.06)}},
      ch:[[50,57,62],[51,58,63],[50,57,62],[46,53,58],[50,57,62],[51,58,63],[55,62,67],[50,57,62]],
      mel:[[[74,.5],[75,.5],[74,.5],[70,.5],[69,1],[70,1]],[[74,.5],[75,.5],[79,1],[75,1],[74,1]],[[82,.5],[81,.5],[79,.5],[75,.5],[74,1],[75,1]],[[74,2],[null,1],[70,.5],[69,.5]],
           [[67,.5],[69,.5],[70,.5],[74,.5],[75,1],[74,1]],[[79,.5],[81,.5],[82,1],[81,.5],[79,.5],[75,1]],[[74,.5],[75,.5],[74,.5],[70,.5],[69,.5],[70,.5],[67,1]],[[62,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        // les fûts s'entremêlent : le gros (don), le moyen en syncopes, les shime en doubles croches, le ka sur les contretemps
        [[0,.66],[2,.58],[2.75,.4]].forEach(([x,v])=>I.taiko(t+x*B,v,50,.9));[[.75,.38],[1.5,.42],[3.25,.38],[3.5,.42]].forEach(([x,v])=>I.taiko(t+x*B,v,96,.35));
        for(let i=0;i<16;i++)I.taiko(t+i*B/4,i%4===0?.14:.07,230,.05);[1,3].forEach(x=>{I.ka(t+x*B,.16);I.ka(t+x*B+B/4,.09)});
        I.kane(t,.05);I.kane(t+2*B,.05);
        // le shamisen gratte vite, à la manière du nord du Japon
        for(let i=0;i<16;i++)I.pluck([c[0],c[2],c[1],c[2]][i%4]+12,t+i*B/4,i%4?.025:.045,.1,5000);
        melody((m,tt,d)=>I.fue(m+12,tt,d,.065,1),this.mel,b,t,B)}},
    // les trois Matsuri (08/11/2026, Joffray : « pas mal, garde celle-là, mais tu peux faire mieux, un poil plus rapide ») :
    // A la même, plus rapide et plus serrée ; B le Matsuri du soir, nouvel air ; C la danse du Bon odori, balancée
    matsuri2:{name:"A · Matsuri, plus rapide",bpm:162,beats:4,bars:8,
      ch:[[55,62,67],[52,59,64],[55,62,67],[50,57,62],[55,62,67],[52,59,64],[50,57,62],[55,62,67]],
      mel:[[[79,.5],[81,.5],[83,.5],[81,.5],[79,1],[76,1]],[[74,.5],[76,.5],[79,1],[76,.5],[74,.5],[71,1]],
           [[79,.5],[81,.5],[83,.5],[86,.5],[88,1],[86,1]],[[83,1],[81,.5],[79,.5],[81,2]],
           [[86,.5],[88,.5],[86,.5],[83,.5],[81,1],[79,1]],[[76,.5],[79,.5],[81,1],[83,1],[81,1]],
           [[79,.5],[76,.5],[74,.5],[76,.5],[79,1],[81,.5],[83,.5]],[[79,2],[null,1],[74,.5],[76,.5]]],
      bar(b,t,B){const c=this.ch[b];
        [0,1,1.5,2,2.75,3].forEach((x,i)=>I.taiko(t+x*B,[.4,.22,.28,.36,.24,.26][i],82,.32));[1,3].forEach(x=>{I.clap(t+x*B,.08);I.snare(t+x*B,.05)});
        [.5,1.5,2.5,3.5].forEach(x=>{I.box(100,t+x*B,.05,.22);I.box(96,t+x*B+B/4,.03,.18)});
        for(let i=0;i<16;i++){const m=[c[0],c[2],c[1],c[2]][i%4]+12;I.pluck(i%2?m+12:m,t+i*B/4,i%2?.022:.04,.12,4800)}
        I.bass(c[0]-12,t,B*.45,.26);I.bass(c[0]-12,t+B,B*.45,.2);I.bass(c[2]-12,t+2*B,B*.45,.24);I.bass(c[1]-12,t+3*B,B*.45,.2);
        melody((m,tt,d)=>{I.flute(m,tt,d*.9,.08,.02);I.pluck(m,tt,.03,.2,5000)},this.mel,b,t,B)}},
    matsuri3:{name:"B · Le Matsuri du soir",bpm:160,beats:4,bars:8,
      ch:[[50,57,62],[55,62,67],[52,59,64],[57,64,69],[50,57,62],[55,62,67],[57,64,69],[50,57,62]],
      mel:[[[74,.5],[76,.5],[78,.5],[81,.5],[83,1],[81,1]],[[79,.5],[81,.5],[79,.5],[76,.5],[74,2]],[[76,.5],[78,.5],[81,1],[83,.5],[86,.5],[83,1]],[[81,3],[null,1]],
           [[86,.5],[83,.5],[81,.5],[83,.5],[86,1],[88,1]],[[86,.5],[83,.5],[81,1],[78,1],[76,1]],[[74,.5],[76,.5],[78,.5],[81,.5],[83,.5],[81,.5],[78,1]],[[74,2],[null,2]]],
      bar(b,t,B){const c=this.ch[b];
        [0,.75,1.5,2,2.5,3].forEach((x,i)=>I.taiko(t+x*B,[.42,.2,.3,.4,.22,.28][i],78,.3));[1,3].forEach(x=>I.clap(t+x*B,.08));
        for(let i=0;i<8;i++)I.box(i%2?98:103,t+i*B/2,i%2?.025:.045,.2);
        [.5,1.5,2.5,3.5].forEach(x=>c.forEach((m,k)=>I.pluck(m+12,t+x*B+k*.012,.04,.2,4400)));
        I.bass(c[0]-12,t,B*.4,.26);I.bass(c[2]-12,t+B*.75,B*.3,.18);I.bass(c[0]-12,t+2*B,B*.4,.24);I.bass(c[1]-12,t+3*B,B*.4,.2);
        melody((m,tt,d)=>{I.flute(m,tt,d*.9,.08,.025);if(d<=.5)I.marimba(m+12,tt,.05)},this.mel,b,t,B)}},
    matsuri4:{name:"C · La danse du Bon odori",bpm:150,beats:4,bars:8,
      ch:[[55,62,67],[55,62,67],[52,59,64],[50,57,62],[55,62,67],[52,59,64],[50,57,62],[55,62,67]],
      mel:[[[79,.66],[81,.34],[83,.66],[86,.34],[83,2]],[[81,.66],[79,.34],[76,.66],[79,.34],[81,2]],[[83,.66],[86,.34],[88,.66],[86,.34],[83,.66],[81,.34],[79,1]],[[76,3],[null,1]],
           [[74,.66],[76,.34],[79,.66],[81,.34],[83,2]],[[86,.66],[83,.34],[81,.66],[79,.34],[76,2]],[[79,.66],[81,.34],[83,.66],[81,.34],[79,.66],[76,.34],[74,1]],[[79,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b],sw=x=>x%1?Math.floor(x)+.66:x;
        [0,2].forEach(x=>I.taiko(t+x*B,.44,74,.4));[1,3].forEach(x=>{I.taiko(t+x*B,.26,120,.15);I.clap(t+x*B,.07)});[.5,1.5,2.5,3.5].forEach(x=>I.taiko(t+sw(x)*B,.14,180,.08));
        for(let i=0;i<8;i++)I.box(i%2?97:101,t+sw(i/2)*B,i%2?.025:.04,.2);
        for(let i=0;i<8;i++)I.pluck([c[0],c[1],c[2],c[1]][i%4]+12,t+sw(i/2)*B,.045,.2,4400);
        I.bass(c[0]-12,t,B*.8,.26);I.bass(c[2]-12,t+B,B*.6,.2);I.bass(c[0]-12,t+2*B,B*.8,.24);I.bass(c[1]-12,t+3*B,B*.6,.2);
        melody((m,tt,d)=>{I.flute(m,tt,d*.9,.08,.03);I.pluck(m+12,tt,.025,.2,5000)},this.mel,b,t,B)}},
    // … et « Bonjour Paris », une chanson qui sautille : piano, accordéon en réponse (ré majeur)
    bonjour:{name:"Bonjour Paris",bpm:132,beats:4,bars:8,
      ch:[[50,54,57],[55,59,62],[57,61,64],[50,54,57],[55,59,62],[50,54,57],[52,55,59],[57,61,64,67]],
      mel:[[[78,1],[81,1],[78,1],[74,1]],[[76,1],[79,1],[83,2]],[[81,1],[79,1],[76,1],[73,1]],[[74,3],[null,1]],
           [[79,1],[83,1],[86,1],[83,1]],[[81,1],[78,1],[74,2]],[[76,1],[79,1],[78,1],[76,1]],[[73,1],[76,1],[81,2]]],
      bar(b,t,B){const c=this.ch[b];
        I.bass(c[0]-12,t,B*.8,.22);I.bass(c[2]-12,t+2*B,B*.8,.18);[1,3].forEach(x=>c.forEach(m=>I.keys(m+12,t+x*B,.05,.5)));
        [1,3].forEach(x=>I.clap(t+x*B,.03));for(let i=0;i<4;i++)I.shaker(t+i*B,.022);
        melody((m,tt,d)=>I.keys(m+12,tt,.1,Math.max(.4,d*1.1)),this.mel,b,t,B);
        if(b%2)I.accord([c[2]+12,c[0]+24],t+3.5*B,B*.45,.03)}},
    // deuxième série (Joffray : « 3 autres ») : une boîte à musique qui tourne en haut de la tour (do majeur)…
    tourbox:{name:"La boîte à musique de la tour",bpm:104,beats:3,bars:8,
      ch:[[48,52,55],[53,57,60],[55,59,62],[48,52,55],[57,60,64],[53,57,60],[55,59,62,65],[48,52,55]],
      mel:[[[76,1],[79,1],[84,1]],[[81,1.5],[79,.5],[77,1]],[[74,1],[79,1],[83,1]],[[84,2],[79,1]],
           [[81,1],[84,1],[88,1]],[[86,1],[84,1],[81,1]],[[79,1],[83,1],[86,1]],[[84,3]]],
      bar(b,t,B){const c=this.ch[b];[c[0]+12,c[1]+12,c[2]+12,c[1]+12,c[2]+12,c[0]+24].forEach((m,i)=>I.harp(m,t+i*B/2,.05));
        I.bass(c[0]-12,t,B*2.5,.14);I.pad(c.map(x=>x+12),t,B*3,.018);
        melody((m,tt)=>{I.box(m+12,tt,.18,1.6);I.accord([m],tt,B*.8,.012)},this.mel,b,t,B)}},
    // … un pique-nique au Champ-de-Mars, cordes pincées et flûte qui gambade (la majeur)…
    picnic:{name:"Pique-nique au Champ-de-Mars",bpm:124,beats:4,bars:8,
      ch:[[57,61,64],[62,66,69],[64,68,71],[57,61,64],[62,66,69],[57,61,64],[64,68,71,74],[57,61,64]],
      mel:[[[76,.5],[78,.5],[81,1],[78,.5],[76,.5],[73,1]],[[74,1],[78,1],[81,2]],[[80,.5],[81,.5],[83,1],[80,1],[76,1]],[[81,3],[null,1]],
           [[78,1],[81,.5],[83,.5],[86,1],[83,1]],[[81,1],[78,.5],[76,.5],[73,2]],[[76,1],[80,1],[83,1],[86,1]],[[85,2],[81,2]]],
      bar(b,t,B){const c=this.ch[b];
        [[0,1],[1,.7],[1.5,.6],[2.5,.6],[3,.8]].forEach(([x,v])=>c.forEach((m,i)=>I.pluck(m,t+x*B+i*.012,.045*v,.4,2800)));
        I.bass(c[0]-12,t,B*.9,.2);I.bass(c[2]-12,t+2*B,B*.9,.16);for(let i=0;i<8;i++)I.shaker(t+i*B/2,i%2?.02:.032);
        melody((m,tt,d)=>I.flute(m,tt,d*.95,.075,.01),this.mel,b,t,B)}},
    // … et la valse des lampadaires, le soir sur les quais : lente, harpe et accordéon tout doux (si bémol majeur)
    lampadaires:{name:"Valse des lampadaires",bpm:126,beats:3,bars:16,
      ch:[[46,50,53],[46,50,53],[51,55,58],[51,55,58],[53,57,60,63],[53,57,60,63],[46,50,53],[46,50,53],
          [43,46,50],[43,46,50],[51,55,58],[51,55,58],[48,52,55,58],[53,57,60,63],[46,50,53],[46,50,53]],
      mel:[[[74,2],[77,1]],[[82,2],[81,1]],[[79,2],[75,1]],[[79,3]],[[77,1],[81,1],[84,1]],[[82,2],[81,1]],[[77,2],[74,1]],[[77,3]],
           [[74,1],[77,1],[79,1]],[[82,2],[79,1]],[[79,1],[82,1],[87,1]],[[86,3]],[[84,1],[82,1],[79,1]],[[81,1],[84,1],[87,1]],[[86,2],[82,1]],[[82,3]]],
      bar(b,t,B){const c=this.ch[b];[c[0],c[1]+12,c[2]+12].forEach((m,i)=>I.harp(m+(i?0:12),t+i*B,.06));
        I.bass(c[0]-12,t,B*2.6,.14);I.pad(c.map(x=>x+12),t,B*3,.02);
        melody((m,tt,d)=>{I.accord([m],tt,d*.95,.035);I.keys(m+12,tt,.04,d*1.2)},this.mel,b,t,B)}},
    // … et un galop endiablé pour le service (fa majeur), au même entrain que la tarentelle
    galop:{name:"Galop du Café Frimousse",bpm:300,beats:4,bars:8,
      ch:[[53,57,60],[48,52,55,58],[53,57,60],[53,57,60],[46,50,53],[53,57,60],[48,52,55,58],[53,57,60]],
      mel:[[[72,1],[77,1],[81,1],[77,1]],[[79,1],[76,1],[72,2]],[[72,1],[77,1],[81,1],[84,1]],[[86,1],[84,1],[81,2]],
           [[82,1],[81,1],[79,1],[77,1]],[[81,1],[79,1],[77,1],[76,1]],[[74,1],[76,1],[79,1],[82,1]],[[77,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b];
        I.bass(c[0]-12,t,B*.8,.24);I.bass(c[2]-12,t+2*B,B*.8,.2);[0,2].forEach(x=>I.kick(t+x*B,.34));
        [1,3].forEach(x=>{I.accord(c.map(m=>m+12),t+x*B,B*.45,.03);I.snare(t+x*B,.05)});for(let i=0;i<4;i++)I.hat(t+i*B,.025);
        if(b===7)[2,2.5,3,3.5].forEach((x,i)=>I.snare(t+x*B,.05+i*.02));
        melody((m,tt,d)=>{I.accord([m],tt,d*.85,.045);I.box(m+12,tt,.04,.4)},this.mel,b,t,B)}},
    // deuxième morceau du service au premier café (18/11/2026, Joffray : « une, ce n'est pas assez ») : sautillant,
    // glockenspiel et guitare à contretemps (sol majeur), en alternance avec « Coup de feu » une journée sur deux
    rush:{name:"Le rush du goûter",bpm:150,beats:4,bars:8,
      ch:[[55,59,62],[52,55,59],[48,52,55],[50,54,57],[55,59,62],[52,55,59],[45,48,52],[50,54,57,60]],
      mel:[[[79,.5],[83,.5],[86,1],[83,.5],[86,.5],[88,1]],[[86,.5],[83,.5],[79,1],[76,1],[null,1]],[[76,.5],[79,.5],[84,1],[83,.5],[81,.5],[79,1]],[[78,.5],[81,.5],[86,1],[84,.5],[83,.5],[81,1]],
           [[83,.5],[83,.5],[86,.5],[83,.5],[91,1],[86,1]],[[88,.5],[86,.5],[83,.5],[79,.5],[76,1],[79,1]],[[81,.5],[84,.5],[88,.5],[84,.5],[81,1],[78,1]],[[79,1.5],[null,.5],[74,.5],[78,.5],[81,1]]],
      bar(b,t,B){const c=this.ch[b],r=c[0]-12;
        [[0,0],[1,7],[2,0],[3,7]].forEach(([x,o])=>I.bass(r+o,t+x*B,B*.6,.21));
        [0,2].forEach(x=>I.kick(t+x*B,.32));[1,3].forEach(x=>{I.snare(t+x*B,.07);I.clap(t+x*B,.03)});
        for(let i=0;i<8;i++)I.shaker(t+i*B/2,i%2?.03:.018);
        [.5,1.5,2.5,3.5].forEach(x=>c.forEach((m,i)=>I.pluck(m+12,t+x*B+i*.008,.035,.22,3000)));
        if(b%4===3)[3,3.5].forEach(x=>I.wood(t+x*B,.08));
        melody((m,tt,d)=>{I.box(m,tt,.15,Math.max(.6,d*1.4));I.pizz(m-12,tt,.06)},this.mel,b,t,B)}},
    // deuxième morceau du service à Paris (18/11/2026) : swing manouche en majeur, guitare en pompe, contrebasse qui marche,
    // accordéon au chant (sol majeur), en alternance avec le galop une journée sur deux
    swing:{name:"Swing du petit noir",bpm:184,beats:4,bars:8,
      ch:[[55,59,62,64],[52,56,59,62],[57,60,64],[50,54,57,60],[55,59,62],[55,59,62,65],[48,52,55],[50,54,57,60]],
      mel:[[[74,.67],[76,.33],[79,1],[83,1],[81,.67],[79,.33]],[[80,1.5],[76,.5],[74,1],[71,1]],[[72,.67],[76,.33],[81,1],[84,1],[83,.67],[81,.33]],[[78,1],[81,1],[84,1],[null,1]],
           [[83,.67],[81,.33],[79,.67],[76,.33],[74,1],[79,1]],[[77,1],[83,.67],[81,.33],[79,1],[77,1]],[[76,.67],[79,.33],[84,1],[88,1],[86,.67],[84,.33]],[[81,1],[78,.67],[74,.33],[72,1],[78,1]]],
      bar(b,t,B){const c=this.ch[b],nx=this.ch[(b+1)%8][0]-12,w=[c[0]-12,c[1]-12,c[2]-12,nx-1];
        w.forEach((m,i)=>I.bass(m,t+i*B,B*.85,.2));
        [0,1,2,3].forEach(x=>c.forEach((m,i)=>I.pluck(m,t+x*B+i*.01,x%2?.05:.028,x%2?.14:.1,2600)));
        [1,3].forEach(x=>I.snare(t+x*B,.035));[0,.67,1,1.67,2,2.67,3,3.67].forEach((x,i)=>I.hat(t+x*B,i%2?.016:.026));
        melody((m,tt,d)=>{I.accord([m],tt,d*.9,.04);I.flute(m+12,tt,d*.9,.018,0)},this.mel,b,t,B)}},
    // le service : punchy et funky, pour garder le rythme
    service:{name:"Coup de feu",bpm:132,beats:4,bars:8,
      ch:[[53,57,60],[57,60,64],[58,62,65],[60,64,67],[53,57,60],[57,60,64],[58,62,65],[60,64,67]],
      mel:[[[77,.5],[77,.5],[79,.5],[81,.5],[84,1],[81,.5],[79,.5]],[[81,.5],[79,.5],[77,.5],[76,.5],[77,1],[null,1]],[[74,.5],[77,.5],[82,.5],[81,.5],[79,.5],[77,.5],[79,1]],[[76,.5],[79,.5],[84,1],[82,.5],[81,.5],[79,1]],
           [[84,.5],[84,.5],[81,.5],[84,.5],[86,1],[84,1]],[[81,.5],[84,.5],[81,.5],[79,.5],[76,1],[79,1]],[[77,.5],[79,.5],[81,.5],[82,.5],[84,1],[86,1]],[[88,1],[84,.5],[79,.5],[76,1],[null,1]]],
      bar(b,t,B){const c=this.ch[b],r=c[0]-12;
        [[0,0],[.75,12],[1.5,0],[2,12],[2.75,0],[3.5,12]].forEach(([x,o])=>I.bass(r+o,t+x*B,B*.4,.2));
        for(let i=0;i<4;i++)I.kick(t+i*B,.36);[1,3].forEach(x=>{I.snare(t+x*B,.1);I.clap(t+x*B,.045)});
        for(let i=0;i<16;i++)I.hat(t+i*B/4,i%2?.018:.03);[.5,1.5,2.5,3.5].forEach(x=>I.openhat(t+x*B,.02));
        [1.5,3.5].forEach(x=>I.stab(c.map(m=>m+12),t+x*B,.04));
        melody((m,tt)=>I.marimba(m+12,tt,.17),this.mel,b,t,B)}},
    // les petits jeux de la Clairière (js/clairiere/games.js) : guilleret, pizzicati et marimba
    jeu:{name:"Petit jeu",bpm:128,beats:4,bars:8,
      ch:[[48,52,55],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[45,48,52],[41,45,48],[43,47,50]],
      mel:[[[72,.5],[76,.5],[79,.5],[76,.5],[77,1],[74,1]],[[72,.5],[74,.5],[76,1],[69,2]],[[69,.5],[72,.5],[77,.5],[76,.5],[74,1],[72,1]],[[71,1],[74,1],[79,2]],
           [[79,.5],[77,.5],[76,.5],[74,.5],[76,1],[72,1]],[[72,.5],[76,.5],[81,1],[79,1],[76,1]],[[77,.5],[76,.5],[74,.5],[72,.5],[74,1],[77,1]],[[79,1],[74,1],[72,2]]],
      bar(b,t,B){const c=this.ch[b];
        [0,1,2,3].forEach(x=>I.pizz((x%2?c[2]:c[0])-12,t+x*B,.16));for(let i=0;i<8;i++)I.shaker(t+i*B/2,i%2?.02:.035);
        [.5,1.5,2.5,3.5].forEach(x=>c.forEach(m=>I.pluck(m+12,t+x*B,.025,.25,2200)));
        melody((m,tt)=>I.marimba(m+12,tt,.15),this.mel,b,t,B)}},
    // les Nuits de Noël (js/cafe/noelnuits.js) : le refrain de Jingle Bells (domaine public), grelots de traîneau
    noel:{name:"Nuits de Noël",bpm:142,beats:4,bars:8,
      ch:[[48,52,55],[48,52,55],[48,52,55],[48,52,55],[53,57,60],[48,52,55],[50,55,59],[55,59,62]],
      mel:[[[64,1],[64,1],[64,2]],[[64,1],[64,1],[64,2]],[[64,1],[67,1],[60,1.5],[62,.5]],[[64,4]],
           [[65,1],[65,1],[65,1.5],[65,.5]],[[65,1],[64,1],[64,1],[64,.5],[64,.5]],[[64,1],[62,1],[62,1],[64,1]],[[62,2],[67,2]]],
      bar(b,t,B){const c=this.ch[b];
        // plus de punch pour le Café (Joffray, 03/11/2026) : grosse caisse à chaque temps, claps, basse qui rebondit, accords cuivrés
        for(let i=0;i<8;i++)I.shaker(t+i*B/2,i%2?.035:.055);for(let i=0;i<4;i++)I.kick(t+i*B,.4);[1,3].forEach(x=>{I.snare(t+x*B,.1);I.clap(t+x*B,.05)});
        for(let i=0;i<8;i++)I.openhat(t+i*B/2+B/4,.012);
        [[0,0],[.5,12],[1,7],[1.5,12],[2,0],[2.5,12],[3,7],[3.5,12]].forEach(([x,o])=>I.bass(c[0]-12+o,t+x*B,B*.4,.2));
        [.5,1.5,2.5,3.5].forEach(x=>I.stab(c.map(m=>m+12),t+x*B,.035));
        if(b===7)[3,3.25,3.5,3.75].forEach((x,i)=>I.snare(t+x*B,.05+i*.02));
        melody((m,tt,d)=>{I.box(m+12,tt,.15,1);I.brass(m+12,tt,Math.min(d*.9,.8),.045)},this.mel,b,t,B)}},
    // la bande de Balafre débarque (Noël, Clairière) : les méchants sont là, cuivres et basse qui sautille, mi mineur
    bande:{name:"La bande",bpm:150,beats:4,bars:8,
      ch:[[52,55,59],[52,55,59],[48,52,55],[47,51,54],[52,55,59],[52,55,59],[45,48,52],[47,51,54]],
      mel:[[[64,.5],[null,.5],[64,.5],[67,.5],[66,1],[63,1]],[[64,.5],[71,.5],[70,.5],[69,.5],[67,2]],[[72,.5],[null,.5],[72,.5],[71,.5],[69,1],[67,1]],[[71,1.5],[70,.5],[71,2]],
           [[64,.5],[null,.5],[64,.5],[67,.5],[66,1],[63,1]],[[64,.5],[67,.5],[71,.5],[76,.5],[75,1],[74,1]],[[72,.5],[71,.5],[69,.5],[67,.5],[66,1],[63,1]],[[64,2],[null,1],[59,.5],[63,.5]]],
      bar(b,t,B){const c=this.ch[b],r=c[0]-12;
        for(let i=0;i<8;i++)I.pizz(r+(i%2?12:0),t+i*B/2,.2);I.bass(r,t,B*.45,.2);I.bass(r,t+2*B,B*.45,.18);
        [0,2].forEach(x=>I.kick(t+x*B,.38));[1,3].forEach(x=>I.snare(t+x*B,.11));for(let i=0;i<8;i++)I.hat(t+i*B/2,i%2?.02:.035);
        if(b===7)[3,3.25,3.5,3.75].forEach((x,i)=>I.snare(t+x*B,.05+i*.025));
        [1.5,3.5].forEach(x=>I.stab(c.map(m=>m+12),t+x*B,.035));
        melody((m,tt,d)=>{I.brass(m+12,tt,Math.min(d,.9),.06);I.pizz(m+24,tt,.05)},this.mel,b,t,B)}},
    // Noël à la Clairière : propositions pour Joffray (03/11/2026), à écouter sur tools/noel-musique.html. Mélodies du domaine public
    // (Douce nuit, Gruber 1818 ; Deck the Halls et We Wish You a Merry Christmas, traditionnels) ou originale (la forêt sous la neige)
    foretneige:{name:"La forêt sous la neige",bpm:66,beats:4,bars:8,
      ch:[[62,66,69,73],[55,59,62,66],[59,62,66,69],[57,61,64,69],[62,66,69,73],[55,59,62,66],[59,62,66,69],[57,61,64,69]],
      mel:[[[78,2],[81,2]],[[79,3],[78,1]],[[74,2],[76,1],[78,1]],[[76,4]],[[81,2],[83,1],[81,1]],[[79,2],[78,2]],[[76,1],[78,1],[74,2]],[[76,4]]],
      bar(b,t,B){const c=this.ch[b];
        for(let i=0;i<8;i++)I.box(c[i%4]+(i>=4?24:12),t+i*B/2,.05,1.1);
        I.pad(c,t,B*4,.028);I.bass(c[0]-12,t,B*3.5,.12);
        for(let i=0;i<4;i++)I.shaker(t+i*B+B/2,.025);
        melody((m,tt,d)=>{I.box(m,tt,.16,Math.max(1.2,d*1.4));I.flute(m-12,tt,d,.03,.012)},this.mel,b,t,B)}},
    doucenuit:{name:"Douce nuit",bpm:84,beats:3,bars:24,
      ch:[[48,52,55],[48,52,55],[48,52,55],[48,52,55],[43,47,50],[43,47,50],[48,52,55],[48,52,55],[53,57,60],[53,57,60],[48,52,55],[48,52,55],[53,57,60],[53,57,60],[48,52,55],[48,52,55],[43,47,50],[43,47,53],[48,52,55],[48,52,55],[48,52,55],[43,47,53],[48,52,55],[48,52,55]],
      mel:[[[67,1.5],[69,0.5],[67,1]],[[64,3]],[[67,1.5],[69,0.5],[67,1]],[[64,3]],[[74,2],[74,1]],[[71,3]],[[72,2],[72,1]],[[67,3]],[[69,2],[69,1]],[[72,1.5],[71,0.5],[69,1]],[[67,1.5],[69,0.5],[67,1]],[[64,3]],[[69,2],[69,1]],[[72,1.5],[71,0.5],[69,1]],[[67,1.5],[69,0.5],[67,1]],[[64,3]],[[74,2],[74,1]],[[77,1.5],[74,0.5],[71,1]],[[72,3]],[[76,3]],[[72,1.5],[67,0.5],[64,1]],[[67,1.5],[65,0.5],[62,1]],[[60,3]],[[null,3]]],
      bar(b,t,B){const c=this.ch[b];
        [0,1,2].forEach(x=>I.harp(c[x%3]+12+(x===2?12:0),t+x*B,.06));I.pad(c.map(x=>x+12),t,B*3,.024);I.bass(c[0]-12,t,B*2.6,.12);
        melody((m,tt,d)=>I.box(m+12,tt,.17,Math.max(1.4,d*1.2)),this.mel,b,t,B)}},
    deck:{name:"Deck the Halls",bpm:116,beats:4,bars:16,
      ch:[[48,52,55],[48,52,55],[43,47,50],[48,52,55],[48,52,55],[48,52,55],[43,47,50],[48,52,55],[43,47,50],[48,52,55],[50,54,60],[43,47,50],[48,52,55],[48,52,55],[53,57,60],[48,52,55]],
      mel:[[[67,1.5],[65,0.5],[64,1],[62,1]],[[60,1],[62,1],[64,1],[60,1]],[[62,0.5],[64,0.5],[65,0.5],[62,0.5],[64,1.5],[62,0.5]],[[60,1],[59,1],[60,2]],[[67,1.5],[65,0.5],[64,1],[62,1]],[[60,1],[62,1],[64,1],[60,1]],[[62,0.5],[64,0.5],[65,0.5],[62,0.5],[64,1.5],[62,0.5]],[[60,1],[59,1],[60,2]],[[62,1.5],[64,0.5],[65,1],[62,1]],[[64,1.5],[65,0.5],[67,1],[62,1]],[[64,0.5],[66,0.5],[67,1],[69,0.5],[71,0.5],[72,1]],[[71,1],[69,1],[67,2]],[[67,1.5],[65,0.5],[64,1],[62,1]],[[60,1],[62,1],[64,1],[60,1]],[[69,0.5],[69,0.5],[69,0.5],[69,0.5],[67,1.5],[65,0.5]],[[64,1],[62,1],[60,2]]],
      bar(b,t,B){const c=this.ch[b];
        for(let i=0;i<8;i++)I.shaker(t+i*B/2,i%2?.025:.045);[0,2].forEach(x=>I.kick(t+x*B,.26));
        [1,3].forEach(x=>c.forEach(m=>I.pluck(m+12,t+x*B,.035,.35,2400)));I.bass(c[0]-12,t,B*1.8,.17);I.bass(c[0]-5,t+2*B,B*1.8,.14);
        melody((m,tt)=>I.box(m+12,tt,.15,1.1),this.mel,b,t,B)}},
    wewish:{name:"We Wish You a Merry Christmas",bpm:138,beats:3,bars:8,
      ch:[[48,52,55],[53,57,60],[50,54,60],[43,47,50],[52,56,62],[45,48,52],[43,47,50],[48,52,55]],
      mel:[[[72,1],[72,0.5],[74,0.5],[72,0.5],[71,0.5]],[[69,1],[69,1],[69,1]],[[74,1],[74,0.5],[76,0.5],[74,0.5],[72,0.5]],[[71,1],[67,1],[67,1]],[[76,1],[76,0.5],[77,0.5],[76,0.5],[74,0.5]],[[72,1],[69,1],[67,0.5],[67,0.5]],[[69,1],[74,1],[71,1]],[[72,2],[67,1]]],
      bar(b,t,B){const c=this.ch[b];
        I.pizz(c[0]-12,t,.2);[1,2].forEach(x=>c.forEach(m=>I.pluck(m+12,t+x*B,.03,.3,2400)));for(let i=0;i<6;i++)I.shaker(t+i*B/2,i%2?.022:.04);
        melody((m,tt)=>{I.marimba(m+12,tt,.15);I.box(m+24,tt,.04,.6)},this.mel,b,t,B)}},
    // ---------- Noël, propositions du 02/12/2026 (Joffray : « l'actuelle me brise la tête », il en veut deux) ----------
    // à écouter sur tools/noel-musique2.html ; xm1 à xm5 calmes (la carte de Noël), xm6 à xm11 rythmées (le service des Nuits).
    // Originales, ou mélodies du domaine public (Mon beau sapin, Carol of the Bells de Leontovych, God Rest Ye, Jingle Bells)
    xm1:{name:"Le chalet de Barbe-Neige",bpm:120,beats:3,bars:16,
      ch:[[53,57,60],[53,57,60],[48,52,55,58],[48,52,55,58],[46,50,53],[53,57,60],[48,52,55,58],[53,57,60],[53,57,60,63],[53,57,60,63],[46,50,53],[46,49,53],[53,57,60],[50,54,57,60],[43,47,50,53],[53,57,60]],
      mel:[[[72,1],[77,1],[81,1]],[[84,2],[81,1]],[[79,1],[76,1],[79,1]],[[82,2],[79,1]],[[77,1],[74,1],[77,1]],[[81,2],[77,1]],[[76,1],[79,1],[82,1]],[[81,3]],
           [[84,1],[86,1],[84,1]],[[87,2],[84,1]],[[86,1],[82,1],[77,1]],[[85,2],[82,1]],[[81,1],[77,1],[72,1]],[[78,1],[81,1],[84,1]],[[79,1],[83,1],[82,1]],[[77,3]]],
      bar(b,t,B){const c=this.ch[b];I.bass(c[0]-12,t,B*.9,.16);[1,2].forEach(x=>I.accord(c.map(m=>m+12),t+x*B,B*.5,.016));I.jb(t,.016);
        melody((m,tt,d)=>{I.box(m,tt,.13,Math.max(.8,d*1.2));I.flute(m-12,tt,d*.9,.018,.008)},this.mel,b,t,B)}},
    xm2:{name:"Chocolat chaud",bpm:92,beats:4,bars:8,
      ch:[[48,52,55,59],[45,48,52,55],[50,53,57,60],[43,47,50,53],[52,55,59,62],[45,49,52,55],[50,53,57,60],[48,52,55,59]],
      mel:[[[76,1],[79,.67],[76,.33],[74,1],[72,1]],[[69,1.5],[72,.5],[76,2]],[[77,.67],[76,.33],[74,.67],[72,.33],[69,1],[72,1]],[[71,3],[null,1]],
           [[79,1],[83,.67],[79,.33],[78,1],[76,1]],[[73,1.5],[76,.5],[79,2]],[[77,.67],[76,.33],[74,.67],[77,.33],[71,1],[74,1]],[[72,4]]],
      bar(b,t,B){const c=this.ch[b],nx=this.ch[(b+1)%8][0]-12;[c[0]-12,c[1]-12,c[2]-12,nx-1].forEach((m,i)=>I.bass(m,t+i*B,B*.85,.17));
        [0,2.67].forEach(x=>c.forEach((m,i)=>I.keys(m+12,t+x*B+i*.012,.03,B*1.2)));[0,.67,1,1.67,2,2.67,3,3.67].forEach((x,i)=>I.shaker(t+x*B,i%2?.012:.02));
        [1,3].forEach(x=>{I.snare(t+x*B,.025);I.jb(t+x*B,.01)});
        melody((m,tt,d)=>{I.keys(m,tt,.09,d*1.3);I.box(m+12,tt,.025,.7)},this.mel,b,t,B)}},
    xm3:{name:"Mon beau sapin",bpm:100,beats:3,bars:12,
      ch:[[55,59,62],[55,59,62],[50,54,57,60],[55,59,62],[55,59,62],[48,52,55],[50,54,57,60],[55,59,62],[55,59,62],[55,59,62],[50,54,57,60],[55,59,62]],
      mel:[[[67,.75],[67,.25],[67,1.5],[69,.5]],[[71,.75],[71,.25],[71,1.5],[71,.5]],[[69,.5],[71,.5],[72,1],[66,1]],[[69,1],[67,1.5],[62,.5]],
           [[74,1],[71,.5],[76,1.5]],[[74,.5],[72,.5],[72,1.5],[72,.5]],[[72,1],[69,.5],[74,1.5]],[[72,.5],[71,.5],[71,1.5],[62,.5]],
           [[67,.75],[67,.25],[67,1.5],[69,.5]],[[71,.75],[71,.25],[71,1.5],[71,.5]],[[69,.5],[71,.5],[72,1],[66,1]],[[69,1],[67,1.5],[62,.5]]],
      bar(b,t,B){const c=this.ch[b];[0,1,2].forEach(x=>I.harp(c[x%c.length]+12+(x===2?12:0),t+x*B,.05));I.bass(c[0]-12,t,B*2.5,.12);I.pad(c.map(x=>x+12),t,B*3,.018);
        [0,1,2].forEach(x=>I.jb(t+x*B,x?.01:.018));
        melody((m,tt,d)=>I.box(m+12,tt,.16,Math.max(1.1,d*1.3)),this.mel,b,t,B)}},
    xm4:{name:"Flocons qui dansent",bpm:104,beats:4,bars:8,
      ch:[[50,54,57],[47,50,54],[43,47,50],[45,49,52],[50,54,57],[42,45,49],[43,47,50],[45,49,52,55]],
      mel:[[[81,.5],[78,.5],[74,.5],[78,.5],[81,1],[86,1]],[[83,.5],[81,.5],[78,.5],[74,.5],[78,2]],[[79,.5],[83,.5],[86,.5],[83,.5],[79,1],[78,1]],[[76,.5],[78,.5],[79,.5],[81,.5],[76,2]],
           [[81,.5],[78,.5],[74,.5],[78,.5],[81,1],[86,1]],[[85,.5],[81,.5],[78,.5],[81,.5],[85,2]],[[86,.5],[83,.5],[79,.5],[83,.5],[81,.5],[79,.5],[76,1]],[[74,3],[null,1]]],
      bar(b,t,B){const c=this.ch[b];[0,2].forEach(x=>I.pizz(c[0]-12,t+x*B,.17));[1,3].forEach(x=>I.pizz(c[2]-12,t+x*B,.12));
        [.5,1.5,2.5,3.5].forEach(x=>c.forEach(m=>I.pizz(m+12,t+x*B,.04)));I.pad(c.map(x=>x+12),t,B*4,.014);[1,3].forEach(x=>I.jb(t+x*B,.014));
        melody((m,tt,d)=>I.box(m,tt,.15,Math.max(.6,d)),this.mel,b,t,B)}},
    xm5:{name:"Le grand sapin s'illumine",bpm:76,beats:4,bars:8,
      ch:[[48,52,55,59],[53,57,60,64],[45,48,52,55],[50,53,57,60],[48,52,55,59],[53,57,60,64],[50,53,57,60],[43,47,50,53]],
      mel:[[[79,2],[76,1],[79,1]],[[81,3],[77,1]],[[76,2],[72,1],[76,1]],[[74,4]],[[79,2],[83,1],[84,1]],[[86,3],[84,1]],[[81,1],[79,1],[77,1],[74,1]],[[79,4]]],
      bar(b,t,B){const c=this.ch[b];for(let i=0;i<8;i++)I.box(c[i%4]+(i>=4?24:12),t+i*B/2,.04,1);I.pad(c,t,B*4,.03);I.bass(c[0]-12,t,B*3.6,.12);
        melody((m,tt,d)=>{I.keys(m,tt,.08,d*1.5);I.flute(m,tt,d*.95,.03,.012)},this.mel,b,t,B)}},
    xm6:{name:"Carol of the Bells",bpm:168,beats:3,bars:16,
      ch:[[43,46,50],[41,45,48],[39,43,46],[38,42,45]],
      up:[null,null,null,null,[[74,1],[72,.5],[74,.5],[70,1]],[[74,1],[72,.5],[74,.5],[70,1]],[[74,1],[72,.5],[74,.5],[70,1]],[[74,1],[72,.5],[74,.5],[70,1]],
          [[79,.5],[79,.5],[79,.5],[77,.5],[75,.5],[74,.5]],[[72,.5],[72,.5],[72,.5],[74,.5],[72,.5],[70,.5]],[[69,.5],[69,.5],[69,.5],[70,.5],[69,.5],[67,.5]],[[62,.5],[64,.5],[66,.5],[67,.5],[69,.5],[70,.5]],
          [[79,1],[77,.5],[79,.5],[74,1]],[[79,1],[77,.5],[79,.5],[74,1]],[[79,1],[77,.5],[79,.5],[74,1]],[[78,3]]],
      bar(b,t,B){const c=this.ch[b%4];I.bass(c[0]-12,t,B*2.5,.2);I.kick(t,.36);if(b>=4){I.kick(t+1.5*B,.22);I.snare(t+2*B,.08)}
        [[70,1],[69,.5],[70,.5],[67,1]].reduce((tt,[m,d])=>{I.pizz(m,tt,.17);I.box(m+12,tt,.05,.5);return tt+d*B},t);
        for(let i=0;i<6;i++)I.hat(t+i*B/2,i%2?.016:.028);if(b>=8)for(let i=0;i<3;i++)I.jb(t+i*B,.016);
        if(this.up[b])melody((m,tt,d)=>{I.brass(m+12,tt,Math.min(d*.9,.7),.04);I.box(m+12,tt,.1,.6)},this.up,b,t,B)}},
    xm7:{name:"La course du traîneau",bpm:168,beats:4,bars:8,
      ch:[[48,52,55],[48,52,55],[43,47,50,53],[48,52,55],[53,57,60],[48,52,55],[43,47,50,53],[48,52,55]],
      mel:[[[72,.5],[76,.5],[79,.5],[84,.5],[83,.5],[84,.5],[79,1]],[[76,.5],[79,.5],[77,.5],[76,.5],[74,.5],[76,.5],[72,1]],[[74,.5],[77,.5],[81,.5],[79,.5],[77,.5],[76,.5],[74,1]],[[76,.5],[72,.5],[79,.5],[76,.5],[84,2]],
           [[81,.5],[81,.5],[84,.5],[81,.5],[77,1],[81,1]],[[79,.5],[79,.5],[84,.5],[79,.5],[76,1],[79,1]],[[77,.5],[76,.5],[74,.5],[77,.5],[83,.5],[81,.5],[79,.5],[77,.5]],[[76,1],[79,1],[72,1],[null,1]]],
      bar(b,t,B){const c=this.ch[b];[0,2].forEach(x=>{I.bass(c[0]-12,t+x*B,B*.6,.21);I.kick(t+x*B,.32)});[1,3].forEach(x=>{I.bass(c[2]-12,t+x*B,B*.6,.16);I.snare(t+x*B,.07)});
        [.5,1.5,2.5,3.5].forEach(x=>I.accord(c.map(m=>m+12),t+x*B,B*.35,.022));for(let i=0;i<8;i++)I.jb(t+i*B/2,i%2?.012:.02);
        if(b===7)[2,2.5,3,3.5].forEach((x,i)=>I.snare(t+x*B,.04+i*.02));
        melody((m,tt,d)=>{I.brass(m,tt,Math.min(d*.85,.6),.035);I.box(m+12,tt,.05,.5)},this.mel,b,t,B)}},
    xm8:{name:"God Rest Ye Merry Gentlemen",bpm:150,beats:4,bars:8,
      ch:[[40,43,47],[47,51,54,57],[50,54,57],[47,51,54],[40,43,47],[45,48,52],[48,52,55],[40,43,47]],
      mel:[[[64,1],[64,1],[71,1],[71,1]],[[69,1],[67,1],[66,1],[64,1]],[[62,1],[64,1],[66,1],[67,1]],[[69,1],[71,3]],
           [[71,1],[72,1],[71,1],[69,1]],[[67,1],[66,1],[64,1],[67,.5],[66,.5]],[[64,1],[69,1],[67,.5],[69,.5],[71,.5],[72,.5]],[[74,.5],[71,.5],[69,.5],[67,.5],[66,1],[64,1]]],
      bar(b,t,B){const c=this.ch[b];for(let i=0;i<8;i++)I.bass(c[0]+(i===3||i===7?7:0),t+i*B/2,B*.4,.19);
        [0,1.5,2].forEach(x=>I.kick(t+x*B,.34));[1,3].forEach(x=>{I.snare(t+x*B,.09);I.clap(t+x*B,.03)});for(let i=0;i<8;i++)I.hat(t+i*B/2,i%2?.018:.03);
        [.5,1.5,2.5,3.5].forEach(x=>I.jb(t+x*B,.014));[1.5,3.5].forEach(x=>I.stab(c.map(m=>m+12),t+x*B,.03));
        if(b===7)[3,3.25,3.5,3.75].forEach((x,i)=>I.snare(t+x*B,.04+i*.02));
        melody((m,tt,d)=>{I.brass(m+12,tt,Math.min(d*.9,.8),.045);I.marimba(m+12,tt,.08)},this.mel,b,t,B)}},
    xm9:{name:"Jingle Bells en swing",bpm:168,beats:4,bars:16,
      ch:[[48,52,55,57],[48,52,55,57],[48,52,55,57],[53,57,60,62],[53,57,60,62],[43,47,50,53],[43,47,50,53],[48,52,55,57],[48,52,55,57],[48,52,55,57],[48,52,55,57],[48,52,55,57],[53,57,60,62],[48,52,55,57],[43,47,50,53],[48,52,55,57]],
      mel:[[[67,1],[76,1],[74,1],[72,1]],[[67,3],[67,.67],[67,.33]],[[67,1],[76,1],[74,1],[72,1]],[[69,4]],[[69,1],[77,1],[76,1],[74,1]],[[71,4]],[[79,1],[79,1],[77,1],[74,1]],[[76,4]],
           [[76,1],[76,1],[76,2]],[[76,1],[76,1],[76,2]],[[76,1],[79,1],[72,1.5],[74,.5]],[[76,4]],[[77,1],[77,1],[77,1.5],[77,.5]],[[77,1],[76,1],[76,1],[76,.67],[76,.33]],[[79,1],[79,1],[77,1],[74,1]],[[72,4]]],
      bar(b,t,B){const c=this.ch[b],nx=this.ch[(b+1)%16][0]-12;[c[0]-12,c[1]-12,c[2]-12,nx-1].forEach((m,i)=>I.bass(m,t+i*B,B*.85,.18));
        [1,3].forEach(x=>{c.forEach((m,i)=>I.keys(m+12,t+x*B+i*.01,.026,B*.6));I.snare(t+x*B,.03);I.jb(t+x*B,.016)});
        [0,.67,1,1.67,2,2.67,3,3.67].forEach((x,i)=>I.hat(t+x*B,i%2?.014:.024));
        melody((m,tt,d)=>{I.flute(m+12,tt,d*.85,.04,.01);I.box(m+12,tt,.06,.6)},this.mel,b,t,B)}},
    xm10:{name:"L'atelier des lutins",bpm:124,beats:4,bars:8,
      ch:[[55,59,62],[52,55,59],[48,52,55],[50,54,57],[55,59,62],[52,55,59],[45,48,52],[50,54,57,60]],
      mel:[[[79,.5],[null,.5],[79,.5],[81,.5],[83,.5],[81,.5],[79,1]],[[76,.5],[79,.5],[83,.5],[86,.5],[84,1],[83,1]],[[84,.5],[null,.5],[84,.5],[83,.5],[81,.5],[79,.5],[76,1]],[[78,.5],[81,.5],[84,.5],[81,.5],[78,1],[74,1]],
           [[79,.5],[null,.5],[79,.5],[81,.5],[83,.5],[86,.5],[88,1]],[[86,.5],[83,.5],[79,.5],[76,.5],[79,1],[83,1]],[[81,.5],[84,.5],[88,.5],[84,.5],[81,.5],[79,.5],[78,.5],[76,.5]],[[74,.5],[78,.5],[81,.5],[84,.5],[83,1],[null,1]]],
      bar(b,t,B){const c=this.ch[b],r=c[0]-12;[[0,0],[.75,12],[1.5,0],[2,7],[2.75,12],[3.5,0]].forEach(([x,o])=>I.bass(r+o,t+x*B,B*.4,.19));
        for(let i=0;i<4;i++)I.kick(t+i*B,.3);[1,3].forEach(x=>{I.snare(t+x*B,.07);I.clap(t+x*B,.035)});for(let i=0;i<8;i++)I.jb(t+i*B/2,i%2?.01:.016);
        [1.5,3.5].forEach(x=>c.forEach(m=>I.pluck(m+12,t+x*B,.03,.2,2600)));
        melody((m,tt)=>{I.marimba(m,tt,.16);I.box(m+12,tt,.05,.5)},this.mel,b,t,B)}},
    xm11:{name:"Patins sur la mare",bpm:184,beats:3,bars:16,
      ch:[[48,52,55],[48,52,55],[43,47,50,53],[43,47,50,53],[43,47,50,53],[43,47,50,53],[48,52,55],[48,52,55],[48,52,55],[48,52,55],[53,57,60],[53,57,60],[48,52,55],[43,47,50,53],[48,52,55],[48,52,55]],
      mel:[[[67,1],[72,1],[76,1]],[[79,2],[76,1]],[[77,1],[74,1],[71,1]],[[74,2],[71,1]],[[67,1],[71,1],[74,1]],[[77,2],[74,1]],[[76,1],[72,1],[67,1]],[[72,3]],
           [[79,1],[84,1],[88,1]],[[91,2],[88,1]],[[89,1],[84,1],[81,1]],[[77,2],[81,1]],[[79,1],[76,1],[72,1]],[[74,1],[77,1],[71,1]],[[72,3]],[[null,2],[67,1]]],
      bar(b,t,B){const c=this.ch[b];I.pizz(c[0]-12,t,.22);I.bass(c[0]-12,t,B*.8,.14);[1,2].forEach(x=>I.accord(c.map(m=>m+12),t+x*B,B*.4,.02));
        I.jb(t,.02);for(let i=0;i<3;i++)I.hat(t+i*B,.02);
        melody((m,tt,d)=>{I.box(m+12,tt,.12,.7);I.flute(m,tt,d*.85,.03,.01)},this.mel,b,t,B)}},
    fantomes:{name:"Petits fantômes",bpm:104,beats:4,bars:8,
      ch:[[57,60,64],[53,57,60],[50,53,57],[52,56,59],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],
      mel:[[[76,.5],[77,.5],[76,.5],[75,.5],[76,1],[72,1]],[[77,1],[76,.5],[74,.5],[72,1],[69,1]],[[74,.5],[77,.5],[81,1],[80,.5],[81,.5],[77,1]],[[76,2],[68,1],[71,1]],
           [[81,.5],[83,.5],[84,.5],[83,.5],[81,1],[76,1]],[[77,1],[81,.5],[77,.5],[74,1],[77,1]],[[76,.5],[74,.5],[72,.5],[71,.5],[69,1],[72,1]],[[71,2],[64,2]]],
      bar(b,t,B){const c=this.ch[b];
        for(let i=0;i<4;i++)I.pizz((i%2?c[2]:c[0])-12,t+i*B,.2);
        [.5,1.5,2.5,3.5].forEach(x=>I.wood(t+x*B,.06));
        I.pad(c.map(x=>x+12),t,B*4,.018);
        melody((m,tt)=>I.box(m+12,tt,.15,1),this.mel,b,t,B)}}
  };

  /* ---------- jingles : courtes musiques calées sur une animation, puis le morceau voulu reprend ---------- */
  // voix de fantôme (thérémine) : glisse d'une note à l'autre avec un vibrato
  function glide(m1,m2,t,dur,v=.08){const o=osc("sine",hz(m1),t,t+dur+.3);o.frequency.setValueAtTime(hz(m1),t);o.frequency.exponentialRampToValueAtTime(hz(m2),t+dur*.45);
    const lfo=osc("sine",6,t,t+dur+.3),lg=C.createGain();lg.gain.value=hz(m2)*.012;lfo.connect(lg);lg.connect(o.frequency);
    const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.25);g.gain.setValueAtTime(v,t+dur-.3);g.gain.linearRampToValueAtTime(0,t+dur+.2);o.connect(g);out(g,.6)}
  // vent : bruit filtré dont la bande monte puis redescend
  function wind(t,dur,v=.05){const bp=filt("bandpass",400,5);bp.frequency.setValueAtTime(380,t);bp.frequency.linearRampToValueAtTime(950,t+dur*.5);bp.frequency.linearRampToValueAtTime(450,t+dur);
    const g=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.3);g.gain.linearRampToValueAtTime(0,t+dur);noiseSrc(t,t+dur+.1).connect(bp);bp.connect(g);out(g,.5)}
  const JINGLES={
    // Nuit des citrouilles (js/cafe/hwintro.js) : les temps suivent ceux de l'animation
    hwintro:{len:10,play(t){
      const B=60/104;
      I.pad([45,52,57,60],t,4.6,.03);wind(t,2.6);wind(t+1.9,2.2,.035);                       // nuit, vent
      [69,72,76,81].forEach((m,i)=>I.box(m,t+.3+i*.3,.13,1.6));                               // la lune se lève
      [76,79,83,88].forEach((m,i)=>{I.marimba(m,t+1.6+i*.3,.2);I.wood(t+1.6+i*.3,.05)});      // les citrouilles s'allument
      for(let i=0;i<14;i++)I.pizz(84-(i%7)*2+(i>6?1:0),t+2+i*.11,.09);                        // l'essaim de chauves-souris
      wind(t+2,1.6,.04);
      glide(69,76,t+3.3,1.5);glide(76,72,t+4.8,.6,.05);                                        // Feu Follet : « ouuuh »
      [4.2,4.35,4.5].forEach((x,i)=>{I.marimba([64,67,71][i],t+x,.18);I.wood(t+x,.08)});        // les invités sautent
      const T=t+5.3;                                                                            // le titre
      I.kick(T,.45);I.openhat(T,.06);I.stab([57,60,64,69],T,.06);I.bass(45,T,1.4,.24);
      melody((m,tt)=>I.box(m+12,tt,.15,1.1),[[[76,.5],[77,.5],[76,.5],[75,.5],[76,1],[72,1]]],0,T+.3,B);
      melody((m,tt)=>I.box(m+12,tt,.15,1.1),[[[71,1],[72,.5],[74,.5],[76,2]]],0,T+.3+4*B,B);
      for(let i=0;i<8;i++)I.box(93-i*2+(i%2?3:0),T+.35+i*.11,.05,.6);                           // pluie de bonbons
      for(let i=0;i<4;i++)I.pizz([45,52,48,52][i],T+.3+i*B,.18);
      [[53,57,60],[52,56,59]].forEach((c,i)=>I.pad(c,T+.3+i*2*B,2*B,.022));
      const E=T+.3+6*B;I.pad([45,52,57,59,64],E,2.2,.03);I.box(81,E,.12,2.4);I.box(88,E+.15,.08,2.4);I.bass(33,E,2.2,.2)  // accord final
    }}
    ,
    // la bande de Balafre apparaît : « dan, dan, daaaan », puis le thème de la bande
    bande:{len:2.6,play(t){
      [0,.32].forEach(x=>{I.kick(t+x,.5);I.stab([52,55,59,64],t+x,.07);I.brass(64,t+x,.2,.09);I.bass(40,t+x,.25,.25)});
      I.kick(t+.7,.55);I.brass(70,t+.7,1.3,.09);I.brass(58,t+.7,1.3,.07);I.stab([46,52,58],t+.7,.06);I.bass(34,t+.7,1.4,.26);I.openhat(t+.7,.08);
      for(let i=0;i<12;i++)I.snare(t+.9+i*.07,.03+i*.006);
      [59,60,61,62,63].forEach((m,i)=>I.pizz(m,t+1.9+i*.08,.18))}}
    ,
    // Nuits de Noël (js/cafe/noelintro.js) : grelots, la lune, le traîneau qui passe, les lumières du sapin, le refrain au titre
    noelintro:{len:10,play(t){
      const B=60/118;
      I.pad([48,52,55,60],t,4.6,.028);wind(t,2.4,.03);
      [72,76,79,84].forEach((m,i)=>I.box(m,t+.3+i*.3,.12,1.6));                                // la lune se lève
      for(let i=0;i<20;i++)I.shaker(t+2.2+i*.09,.05);for(let i=0;i<6;i++)I.box(96-i*2,t+2.3+i*.16,.06,.5);  // le traîneau passe
      [79,83,86,91,95].forEach((m,i)=>I.box(m,t+3.4+i*.18,.1,1));                              // les lumières du sapin
      [4.2,4.35,4.5].forEach((x,i)=>{I.marimba([67,71,74][i],t+x,.18);I.wood(t+x,.07)});        // les invités sautent
      const T=t+5.3;I.kick(T,.4);I.openhat(T,.05);I.stab([60,64,67,72],T,.05);I.bass(36,T,1.4,.22);
      melody((m,tt)=>I.box(m+12,tt,.16,1.1),[[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4]]],0,T+.3,B);
      for(let i=0;i<24;i++)I.shaker(T+.3+i*B/2,i%2?.03:.05);
      const E=T+.3+12*B;I.pad([48,55,60,64],E,2,.03);I.box(84,E,.12,2.4);I.bass(36,E,2,.2)}}
  };
  let jtimer=null;
  function jingle(id){const J=JINGLES[id];if(!J||!on||!unlocked)return;init();if(C.state!=="running")C.resume();
    stop();cur="jingle:"+id;bus=newBus();J.play(C.currentTime+.08);
    clearTimeout(jtimer);jtimer=setTimeout(()=>{jtimer=null;if(cur==="jingle:"+id){cur=null;if(on&&wanted)play(wanted)}},J.len*1000)}
  // l'animation est passée avant la fin : fondu, puis le morceau voulu
  // une note de piano toute douce (les flaques de Plouf), par-dessus la musique
  function note(m){if(!on||!unlocked)return;init();if(C.state!=="running")C.resume();const t=C.currentTime+.01;
    const g=gain(t,.006,.16,1.1);g.connect(master);const s=C.createGain();s.gain.value=.25;g.connect(s);s.connect(rev);
    osc("triangle",hz(m),t,t+1.3).connect(g);const g2=gain(t,.004,.07,.4);g2.connect(g);osc("sine",hz(m)*2,t,t+.6).connect(g2)}
  // les bruitages des petits jeux (games.js), par-dessus la musique ; n : un rang, pour monter la note (ricochets, pierres…)
  function sfx(k,n=0){if(!on||!unlocked)return;init();if(C.state!=="running")C.resume();const t=C.currentTime+.01;
    const o=(g,w=.12)=>{g.connect(master);const s=C.createGain();s.gain.value=w;g.connect(s);s.connect(rev)};
    const tone=(type,f1,f2,d,v,at=0)=>{const g=gain(t+at,.004,v,d),x=osc(type,f1,t+at,t+at+d+.05);x.frequency.setValueAtTime(f1,t+at);x.frequency.exponentialRampToValueAtTime(f2,t+at+d);x.connect(g);o(g)};
    const nz=(f,q,d,v,at=0,f2)=>{const bp=filt("bandpass",f,q);if(f2){bp.frequency.setValueAtTime(f,t+at);bp.frequency.exponentialRampToValueAtTime(f2,t+at+d)}const g=gain(t+at,.005,v,d);noiseSrc(t+at,t+at+d+.05).connect(bp);bp.connect(g);o(g,.05)};
    const bell=(m,v,at=0,d=.6)=>{const f=hz(m),g=gain(t+at,.003,v,d);osc("sine",f,t+at,t+at+d+.1).connect(g);const g2=gain(t+at,.003,v*.3,d/3);osc("sine",f*4,t+at,t+at+d/3).connect(g2);g2.connect(g);o(g,.3)};
    if(k==="good"){bell(76+n,.16);bell(83+n,.12,.07)}
    else if(k==="bad"){tone("triangle",330,170,.28,.14)}
    else if(k==="tap"){tone("sine",900,600,.05,.08);nz(2400,2,.03,.05)}
    else if(k==="pop"){tone("sine",500,1300,.08,.12)}
    else if(k==="plic"){tone("sine",2200,1100,.06,.05)}
    else if(k==="splash"){nz(1400,1.2,.18,.12);tone("sine",700,220,.12,.06)}
    else if(k==="bite"){tone("sine",420,120,.16,.16);nz(900,1,.12,.06)}
    else if(k==="rustle"){nz(3000,.8,.14,.06);nz(1800,.8,.12,.04,.05)}
    else if(k==="swap"){nz(700,1.3,.2,.07,0,2600);tone("sine",520,780,.06,.04,.14)}
    else if(k==="whoosh"){nz(300,1.4,.9,.12,0,1400)}
    else if(k==="snowhit"){tone("sine",200,60,.14,.24);nz(600,.6,.16,.22);nz(2600,1.2,.07,.1,.01)} // une boule de neige qui touche : « pouf »
    // « Oh oh oh ! » : une grosse voix ronde (deux dents de scie un peu désaccordées, filtrées sur les formants du « o », un fond grave),
    // un souffle « h » avant chaque syllabe, la hauteur qui monte un peu puis redescend doucement, la dernière plus longue ;
    // la première version descendait trop et trop vite : on aurait dit qu'il était malade (Joffray)
    else if(k==="hohoho"){[[0,.24,112],[.34,.24,108],[.68,.5,100]].forEach(([a,d,f0])=>{const t0=t+.08+a; // .08 : le souffle « h » part avant la syllabe
        const hb=filt("bandpass",1300,1.2),hg=C.createGain();hg.gain.setValueAtTime(0,t0-.05);hg.gain.linearRampToValueAtTime(.16,t0-.02);hg.gain.linearRampToValueAtTime(0,t0+.05);noiseSrc(t0-.06,t0+.08).connect(hb);hb.connect(hg);o(hg,.2);
        const g=C.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.5,t0+.05);g.gain.setValueAtTime(.46,t0+d-.06);g.gain.linearRampToValueAtTime(0,t0+d+.06);
        const vib=osc("sine",5.5,t0,t0+d+.1),vg=C.createGain();vg.gain.value=f0*.012;vib.connect(vg);
        [-7,7].forEach(dt=>{const v=osc("sawtooth",f0,t0,t0+d+.1,dt);v.frequency.setValueAtTime(f0,t0);v.frequency.linearRampToValueAtTime(f0*1.06,t0+d*.3);v.frequency.linearRampToValueAtTime(f0*.94,t0+d);vg.connect(v.frequency);
          [[480,7,1],[820,9,.55],[2700,10,.1]].forEach(([fr,q,amp])=>{const bp=filt("bandpass",fr,q),ga=C.createGain();ga.gain.value=amp;v.connect(bp);bp.connect(ga);ga.connect(g)})});
        const ch=osc("sine",f0,t0,t0+d+.1),cg=C.createGain();cg.gain.value=.35;ch.frequency.setValueAtTime(f0,t0);ch.frequency.linearRampToValueAtTime(f0*.94,t0+d);ch.connect(cg);cg.connect(g);o(g,.3)})}
    // l'ancienne voix (la première, « malade »), gardée pour comparer sur tools/noel-musique.html
    else if(k==="hohoho1"){[0,.34,.68].forEach((a,i)=>{const t0=t+a,f0=i===2?118:128,src=osc("sawtooth",f0,t0,t0+.34);src.frequency.setValueAtTime(f0,t0);src.frequency.exponentialRampToValueAtTime(f0*.82,t0+.3);
        const g=C.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.55,t0+.03);g.gain.setValueAtTime(.5,t0+(i===2?.24:.16));g.gain.linearRampToValueAtTime(0,t0+(i===2?.34:.24));
        [[430,6,1],[780,7,.5],[2400,8,.12]].forEach(([fr,q,v])=>{const bp=filt("bandpass",fr,q),gv=C.createGain();gv.gain.value=v;src.connect(bp);bp.connect(gv);gv.connect(g)});o(g,.25)})}
    // le grelot (Joffray trouvait les premiers « bizarres ») : trois façons, à comparer sur tools/noel-musique.html ; GREL dit laquelle sert
    // A : un petit bruit qui fait sonner des résonateurs étroits (le métal qui vibre)
    // B : modulation de fréquence (le timbre « cloche » des synthés)
    // C : un bruit très aigu et très court, comme le grelot du Jingle Bells du Café
    const grelA=(at,f,v)=>{const src=noiseSrc(t+at,t+at+.03),eg=gain(t+at,.001,1,.02);src.connect(eg);
        [[1,1],[1.42,.8],[1.83,.6],[2.37,.45],[2.9,.3]].forEach(([r,a])=>{const bp=filt("bandpass",f*r,38),g=gain(t+at,.001,v*a*9,.18+Math.random()*.08);eg.connect(bp);bp.connect(g);o(g,.3)})};
    const grelB=(at,f,v)=>{const car=osc("sine",f,t+at,t+at+.3),mod=osc("sine",f*1.41,t+at,t+at+.3),mg=C.createGain();mg.gain.setValueAtTime(f*2.2,t+at);mg.gain.exponentialRampToValueAtTime(f*.1,t+at+.2);
        mod.connect(mg);mg.connect(car.frequency);const g=gain(t+at,.002,v*.8,.16);car.connect(g);o(g,.3)};
    const grelC=(at,f,v)=>{nz(7600,1.1,.06,v*1.4,at);nz(10500,1.4,.035,v,at+.006)};
    const GREL={A:grelA,B:grelB,C:grelC};let grelK=MUSIC_GREL;
    const shake=(at,f,v,n,spread=.05,g=GREL[grelK])=>{for(let i=0;i<n;i++)g(at+i*spread/n+Math.random()*.01,f*(1+(Math.random()-.5)*.06),v*(.6+Math.random()*.4))};
    const sleighBad=g=>{let a=0;for(let i=0;i<16;i++){shake(a,2600+Math.random()*1400,.05,3+Math.floor(Math.random()*4),.04+Math.random()*.08,g);a+=.08+Math.random()*.22}
      [.7,1.6].forEach((a,i)=>{tone("square",900+i*300,650,.05,.04,a);tone("sine",2400+i*300,1600,.09,.05,a)});
      {const a=1.15,x=osc("sine",180,t+a,t+a+.5);x.frequency.setValueAtTime(180,t+a);[.08,.16,.24,.32,.4].forEach((d,j)=>x.frequency.linearRampToValueAtTime(j%2?160:420-j*40,t+a+d));const gg=gain(t+a,.01,.07,.45);x.connect(gg);o(gg,.2)}
      nz(300,1.2,2.6,.05,0,1100)};
    // le traîneau qui va mal : grelots secoués n'importe comment, deux boulons qui sautent (clonk), un ressort, le vent ; réparé : en rythme
    if(k==="sleighbad")sleighBad(GREL[grelK]);
    else if(k==="sleighok"){for(let i=0;i<12;i++)shake(i*.2,3000,i%2?.04:.06,4,.05)}
    // le petit grelot de Grelot (Noël) : quelques secousses légères, les grelots B
    else if(k==="gling"){[0,.32,.5,.9].forEach((a,i)=>shake(a,3400+i*120,.045,3,.04))}
    else if(/^grel[ABC]$/.test(k)){for(let i=0;i<8;i++)shake(i*.22,3000,i%2?.04:.06,4,.05,GREL[k[4]])}
    else if(/^bad[ABC]$/.test(k))sleighBad(GREL[k[3]]);
    // sonné, façon dessin animé : des petits oiseaux qui gazouillent en tournant, et un tintement de clochettes
    else if(k==="dizzy"){[0,.18,.36,.54].forEach((a,i)=>{const f1=i%2?2900:2300,x=osc("sine",f1,t+a,t+a+.16);x.frequency.setValueAtTime(f1,t+a);x.frequency.linearRampToValueAtTime(f1*1.35,t+a+.06);x.frequency.linearRampToValueAtTime(f1*.95,t+a+.13);
        const g=gain(t+a,.005,.07,.13);x.connect(g);o(g,.35)});[88,91,95].forEach((m,i)=>bell(m,.045,.1+i*.22,.35))}
    // un gros boum (le traîneau qui s'écrase)
    else if(k==="boom"){tone("sine",110,28,.7,.6);nz(380,.7,.6,.45);nz(1600,1,.12,.22);tone("triangle",60,30,.5,.3,.05)}
    else if(k==="knock"){tone("sine",180,70,.12,.25);nz(1200,1.5,.05,.08)}
    else if(k==="flip"){nz(3200,1,.04,.06);tone("sine",1200,1500,.05,.05)}
    else if(k==="cheer"){[0,4,7,12].forEach((d,i)=>bell(84+d,.1,i*.06,.5))}
    else if(k==="win"){[72,76,79,84,88].forEach((m,i)=>bell(m,.14,i*.09,.9));[0,.1,.2].forEach(a=>nz(6000,.7,.4,.03,.45+a))}
    else if(k==="lose"){[67,64,60].forEach((m,i)=>tone("triangle",hz(m),hz(m)*.98,.3,.11,i*.18))}
    // bruitages doux des deux jeux (06/11/2026, Joffray : « bruitages oui »), à écouter sur tools/bruitages.html
    else if(k==="coin"){bell(91+n,.07,0,.35);bell(98+n,.06,.06,.45)} // une pièce (n monte avec le combo)
    else if(k==="purr"){for(let i=0;i<6;i++)tone("sine",92,80,.07,.045,i*.085);nz(260,.7,.5,.03);bell(86,.04,.4,.5)} // le câlin : petit ronron, un tintement
    else if(k==="acorn"){tone("sine",950,520,.045,.1);tone("triangle",1350,800,.035,.06,.07);tone("sine",700,420,.04,.05,.13)} // des glands qui s'entrechoquent
    else if(k==="shutter"){nz(4200,1,.025,.14);tone("square",320,180,.03,.035);nz(2600,1,.035,.1,.08);tone("square",260,160,.03,.03,.08)} // l'appareil photo
    else if(k==="door"){tone("sine",170,95,.16,.18);nz(700,1,.08,.05);bell(88,.045,.12,.5);bell(95,.035,.2,.5)} // la porte et sa clochette
    else if(k==="kibble"){for(let i=0;i<8;i++)tone("sine",1300+Math.random()*900,700,.025,.04,i*.04+Math.random()*.02)} // la gamelle qu'on remplit
    else if(k==="ding"){bell(93,.1,0,.8);bell(100,.05,.01,.6)} // c'est prêt (le four)
    else if(k==="burn"){nz(5200,.5,.7,.07);tone("triangle",300,140,.4,.07,.1)} // ça a brûlé
    else if(k==="angry"){tone("triangle",280,200,.16,.07);tone("triangle",240,160,.22,.07,.14)} // un client part fâché
    else if(k==="toss"){nz(500,1.2,.2,.07,0,2200)} // à la poubelle
    // un pas de sumo (Kyoto, 09/11/2026, Joffray : « d'énormes bruits de pas ») : un boum très grave, la poussière du plancher
    else if(k==="stomp"){tone("sine",110,34,.5,.5);tone("triangle",70,30,.3,.22);nz(220,.8,.18,.35)}
    else if(k==="buy"){[0,4,7].forEach((d,i)=>bell(84+d,.07,i*.07,.5));bell(91,.06,.21,.6)} // un achat
  }
  function jingleEnd(){if(!jtimer)return;clearTimeout(jtimer);jtimer=null;if(cur&&cur.startsWith("jingle:")){stop();if(on&&wanted)play(wanted)}}

  function play(id){
    clearTimeout(jtimer);jtimer=null;
    init();if(C.state!=="running")C.resume();
    stop();const tr=TRACKS[id];if(!tr)return;cur=id;bus=newBus();
    const B=60/tr.bpm,len=tr.beats*B;let next=C.currentTime+.1,bar=0;
    const ni=tr.intro||0; // l'intro (Kyoto, les tambours : boum… boum… boum boum…) ne se joue qu'une fois, puis la boucle
    const tick=()=>{while(next<C.currentTime+.35){if(bar<ni)tr.introBar(bar,next,B);else tr.bar((bar-ni)%tr.bars,next,B);if(tr.crackle)I.crackle(next,len);next+=len;bar++}};
    tick();timer=setInterval(tick,60);
  }
  function stop(){
    if(timer)clearInterval(timer);timer=null;cur=null;
    if(bus){const b=bus,t=C.currentTime;[b.dry,b.send].forEach(g=>{g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.4)});setTimeout(()=>{b.dry.disconnect();b.send.disconnect()},600);bus=null}
  }
  function volume(v){vol=v;if(master)master.gain.value=v}

  /* ---------- contrôle commun aux pages ---------- */
  const SKEY="renards-son";
  let on=true,wanted=null,unlocked=false;
  try{on=localStorage.getItem(SKEY)!=="0"}catch(e){}
  function want(id){wanted=id;if(unlocked&&on&&cur!==id)play(id)}
  // relancer depuis le début, même si ce morceau joue déjà (une nouvelle journée du Café, Joffray : « la musique ne se relance pas »)
  function again(id){wanted=id;if(unlocked&&on)play(id)}
  // le son n'est permis qu'après un vrai toucher (doigt relevé, clic ou touche) : pas sur « pointerdown » au doigt
  // iPhone (06/11/2026, la copine de Joffray n'avait aucun son) : en mode silencieux, iOS coupe le Web Audio ;
  // la session « playback » le laisse passer (iOS 16.4+), sinon un petit <audio> muet joué au toucher fait pareil.
  // Le contexte est créé et réveillé pendant le toucher (après, iOS le laisse endormi), et iOS peut le mettre en « interrupted ».
  const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  let tag=null;
  function wake(){
    try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
    init();if(C.state!=="running")C.resume();
    try{const s=C.createBufferSource();s.buffer=C.createBuffer(1,1,22050);s.connect(C.destination);s.start(0)}catch(e){}
    if(IOS&&!navigator.audioSession&&!tag){tag=new Audio("data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==");tag.loop=true;tag.setAttribute("playsinline","");try{const r=tag.play();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
  }
  const unlock=()=>{if(on)wake();if(unlocked)return;unlocked=true;if(on&&wanted)play(wanted)};
  ["pointerup","touchend","click","keydown"].forEach(ev=>addEventListener(ev,unlock,{capture:true}));
  document.addEventListener("visibilitychange",()=>{if(!C)return;if(document.hidden){C.suspend();if(tag)tag.pause()}else{C.resume();if(tag&&on)tag.play().catch(()=>{})}});
  const ICON_ON='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 8 H6 L10 4.5 V15.5 L6 12 H3Z" fill="#5b4250"/><path d="M13 7 Q15 10 13 13 M15.5 5 Q19 10 15.5 15" fill="none" stroke="#5b4250" stroke-width="2" stroke-linecap="round"/></svg>';
  const ICON_OFF='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 8 H6 L10 4.5 V15.5 L6 12 H3Z" fill="#5b4250"/><path d="M13 7.5 L18 12.5 M18 7.5 L13 12.5" fill="none" stroke="#5b4250" stroke-width="2" stroke-linecap="round"/></svg>';
  const icon=()=>on?ICON_ON:ICON_OFF;
  function paint(){document.querySelectorAll("[data-sound]").forEach(b=>{b.innerHTML=icon();b.setAttribute("aria-label",on?"Couper la musique":"Remettre la musique");b.setAttribute("aria-pressed",on?"false":"true")})}
  function setOn(v){on=v;try{localStorage.setItem(SKEY,v?"1":"0")}catch(e){}unlocked=true;if(!v)stop();else if(wanted)play(wanted);paint()}
  document.addEventListener("click",e=>{if(e.target.closest("[data-sound]"))setOn(!on)});
  const st=document.createElement("style");
  const css=".snd{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#fffaf2;border:2px solid #ead9cc;box-shadow:0 3px 0 #ead9cc;flex:none;cursor:pointer;padding:0;touch-action:manipulation}.snd svg{display:block}";
  st.textContent=css;document.head.appendChild(st);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint);else paint();
  return{play,stop,volume,want,again,setOn,paint,icon,css,unlock,jingle,jingleEnd,note,sfx,tracks:TRACKS,get current(){return cur},get on(){return on}};
})();
// visible par les jeux ouverts dans le cadre de l'accueil (une const n'est pas une propriété de window)
window.MUSIC=MUSIC;
