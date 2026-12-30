const $=s=>document.querySelector(s),R=Math.PI/180;
const ic=d=>`<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`,BACK='M15 4l-8 8 8 8 2-2-6-6 6-6z',PLAY='M7 4l13 8-13 8z',PAUSE='M6 4h4v16H6zM14 4h4v16h-4z';
const img={};[9,10,11,12,13,14,24,25,26,27,28,29,30,31,32].forEach(n=>{img[n]=new Image;img[n].src=`av/p${n}.png`});

// patrón: [vista, inclinación, poseA, poseB, pasos, error]
// lateral s: [torso, hombro, codo, cadera, rodilla, elevación] · frontal f: [hombro, codo, bajada, inclinación]
const P={
press:['s',-90,[0,0,90,45,100],[0,90,0,45,100],'Acuéstate con pies firmes|Mancuernas a los lados del pecho|Empuja hasta casi extender|Baja lento','Abrir de más los codos o rebotar'],
incl:['s',-50,[0,15,115,45,90],[0,130,0,45,90],'Banco a 30–45°|Mancuernas junto al pecho|Empuja vertical|Baja controlando','Demasiada inclinación'],
decl:['s',-105,[0,-15,90,45,90],[0,75,0,45,90],'Asegura los pies en el banco|Mancuernas junto al pecho|Empuja vertical|Baja lento','Peso sin control'],
floor:['s',-90,[0,10,80,45,100],[0,90,0,45,100],'Acuéstate en el suelo|Baja hasta que los brazos toquen suave|Pausa|Empuja','Golpear los codos contra el suelo'],
fly:['s',-90,[0,5,20,45,100],[0,92,15,45,100],'Brazos sobre el pecho, codos algo flexionados|Abre en arco|Frena antes de forzar el hombro|Cierra','Convertirlo en press'],
pull:['s',-90,[0,180,15,45,100],[0,90,15,45,100],'Una mancuerna sobre el pecho|Llévala atrás de la cabeza|Regresa en arco','Arquear la zona lumbar'],
ohp:['f',0,[80,100,0,0],[165,15,0,0],'Mancuernas a la altura de hombros|Aprieta abdomen|Empuja arriba|Baja lento','Arquear la espalda'],
lat:['f',0,[6,0,0,0],[90,5,0,0],'De pie, mancuernas a los lados|Eleva hasta la altura de hombros|Baja lento','Usar impulso'],
upr:['f',0,[5,0,0,0],[75,-80,0,0],'Mancuernas al frente|Sube con los codos guiando|Baja','Subir sobre la altura cómoda'],
shrug:['f',0,[5,0,8,0],[5,0,-22,0],'Brazos estirados|Sube los hombros|Sostén 1 s|Baja','Girar los hombros'],
side:['f',0,[5,0,0,0],[5,0,0,18],'Mancuerna en la mano|Inclina el tronco lateral|Vuelve usando oblicuos','Girar o inclinar al frente'],
curl:['s',0,[0,0,8,0,0],[0,5,135,0,0],'Codos pegados al torso|Flexiona sin mover el hombro|Aprieta|Baja completo','Balancear el torso'],
front:['s',0,[0,0,5,0,0],[0,90,5,0,0],'De pie|Eleva al frente hasta el hombro|Baja lento','Balancearte'],
ohx:['s',0,[0,170,135,0,0],[0,175,5,0,0],'Brazos sobre la cabeza|Baja por detrás doblando codos|Extiende','Abrir los codos'],
kick:['s',0,[70,0,90,25,35],[70,0,5,25,35],'Bisagra con espalda neutra|Brazo pegado al torso|Extiende el codo|Regresa','Bajar el codo'],
skull:['s',-90,[0,105,115,45,100],[0,95,0,45,100],'Acostado, brazos arriba|Baja hacia la frente doblando codos|Extiende','Mover los hombros'],
row:['s',0,[70,70,5,30,40],[70,-5,100,30,40],'Bisagra con espalda recta|Tira el codo hacia la cadera|Junta escápulas|Baja','Redondear la espalda'],
rfly:['s',0,[75,75,15,30,40],[75,5,15,30,40],'Inclínate, codos suaves|Abre los brazos|Baja lento','Peso excesivo'],
hinge:['s',0,[0,0,0,0,0],[80,80,0,30,30],'Rodillas suaves|Lleva la cadera atrás|Mancuernas pegadas a las piernas|Sube apretando glúteos','Redondear la espalda'],
swing:['s',0,[60,30,5,40,50],[0,90,5,0,0],'Mancuerna entre las piernas|Extiende la cadera con fuerza|Deja subir los brazos','Tirar con los brazos'],
squat:['s',0,[0,0,0,0,0],[35,35,0,90,115],'Pies al ancho de hombros|Cadera atrás y abajo|Talones apoyados|Sube','Rodillas hacia dentro'],
gob:['s',0,[0,25,135,0,0],[25,50,130,90,115],'Mancuerna al pecho|Baja entre las piernas|Torso firme|Sube','Perder el pecho arriba'],
lunge:['s',0,[0,0,0,0,0],[10,10,0,60,80],'Da un paso largo|Baja la rodilla trasera|Empuja con el pie delantero','Rodilla delantera sin control'],
thr:['s',0,[20,40,140,85,110],[0,175,5,0,0],'Sentadilla con mancuernas al hombro|Sube con fuerza|Termina en press','Separar el press del impulso'],
calf:['s',0,[0,0,0,0,0,0],[0,0,0,0,0,45],'Pies al ancho de cadera|Sube los talones|Pausa arriba|Baja completo','Rebotar'],
bridge:['s',-90,[0,20,0,45,105],[-22,20,0,10,95],'Boca arriba, mancuerna en la cadera|Sube la cadera|Aprieta glúteos|Baja','Hiperextender la lumbar'],
crunch:['s',-90,[0,30,120,55,105],[40,30,120,55,105],'Mancuerna al pecho|Despega los hombros|Baja lento','Jalar el cuello'],
wrist:['s',0,[10,20,75,90,90],[10,20,105,90,90],'Sentado, antebrazos apoyados|Mueve solo la muñeca|Recorrido completo','Levantar los antebrazos'],
carry:['f',0,[8,0,0,-2],[8,0,14,2],'Mancuernas a los lados|Pecho alto|Camina con pasos cortos','Inclinarte'],
};
// Familia: nombre,patrón,nivel; músculos principal/secundario de la familia o propios
const L=['B','0','A'],D={
'Pecho|pec|tri del':'Press plano,press,0;Press inclinado,incl,0;Press declinado,decl,1;Floor press,floor,0;Aperturas planas,fly,1;Aperturas inclinadas,fly,1;Aperturas declinadas,fly,2;Press agarre neutro,press,0;Press mancuernas juntas,press,2;Press alternado,press,1;Press unilateral,press,2;Press con pausa,press,1;Press parcial,press,2;Press excéntrico,press,2;Squeeze press,press,2;Pullover,pull,1,pec,dor tri;Aperturas en suelo,fly,0;Press en puente,press,2,pec,glu tri',
'Espalda|dor|bic tra':'Remo inclinado,row,0;Remo a una mano,row,0;Remo en banco inclinado,row,1;Remo Kroc,row,2;Pullover dorsal,pull,1,dor,pec tri;Encogimientos,shrug,0,tra,ant;Pájaros,rfly,1,del,tra',
'Hombros|del|tri tra':'Press militar,ohp,0;Press Arnold,ohp,1;Press sentado,ohp,0;Elevación lateral,lat,0;Elevación frontal,front,0;Remo al mentón,upr,1,del,tra bic',
'Bíceps|bic|ant':'Curl de bíceps,curl,0;Curl martillo,curl,0;Curl alternado,curl,0;Curl Zottman,curl,2;Curl concentrado,curl,1',
'Tríceps|tri|del':'Extensión sobre la cabeza,ohx,0;Patada de tríceps,kick,0;Rompecráneos,skull,1;Press cerrado,press,1,tri,pec del',
'Antebrazo|ant|bic':'Curl de muñeca,wrist,0;Extensión de muñeca,wrist,0;Paseo del granjero,carry,0,ant,tra abs',
'Core|abs|obl':'Crunch con mancuerna,crunch,0;Inclinación lateral,side,0,obl,lum;Paseo maleta,carry,1,obl,ant abs',
'Piernas|cua|glu isq':'Sentadilla goblet,gob,0;Sentadilla,squat,0;Zancada,lunge,1;Sentadilla búlgara,lunge,2;Subida al banco,lunge,1',
'Glúteos|glu|isq lum':'Peso muerto rumano,hinge,1,isq,glu lum;Peso muerto,hinge,1;Puente de glúteos,bridge,0;Hip thrust,bridge,1',
'Gemelos|gem|':'Elevación de talones,calf,0;Talones a una pierna,calf,1',
'Cuerpo completo|glu|del cua':'Thruster,thr,2;Swing con mancuerna,swing,1;Clean and press,thr,2',
};
const X=[];for(const k in D){const[f,m,s]=k.split('|');for(const r of D[k].split(';')){const[n,p,l,pm,ps]=r.split(',');X.push({id:f.slice(0,3).toUpperCase()+'-'+String(X.filter(e=>e.f==f).length+1).padStart(3,'0'),f,n,p,l:+l,m:pm||m,s:(ps??s).split(' ').filter(Boolean)})}}
const N={pec:'Pectoral',del:'Deltoides',bic:'Bíceps',tri:'Tríceps',ant:'Antebrazo',abs:'Abdomen',obl:'Oblicuos',tra:'Trapecio',dor:'Dorsal',lum:'Lumbar',glu:'Glúteos',cua:'Cuádriceps',isq:'Isquiotibiales',gem:'Gemelos'};

// mapa muscular: [vista 0 frente 1 espalda, x, y, rx, ry], se espeja
const M={pec:[0,40,48,10,8],del:[0,27,44,7,8,1,27,44,7,8],bic:[0,22,62,5,11],tri:[1,22,62,5,11],ant:[0,17,88,4,13,1,17,88,4,13],abs:[0,46,73,4,16],obl:[0,37,76,4,13],tra:[1,43,42,8,12],dor:[1,39,64,9,15],lum:[1,46,84,4,9],glu:[1,42,103,9,9],cua:[0,40,130,8,22],isq:[1,41,132,7,19],gem:[1,40,173,6,15]};
const body='<path d="M50 4a13 13 0 017 25l18 8q7 4 7 18l6 48-8 2-10-42-4 33 5 13-3 48-4 40H54l-2-50-2-35-2 35-2 50H36l-4-40-3-48 5-13-4-33-10 42-8-2 6-48q0-14 7-18l18-8a13 13 0 017-25z" fill="#cdd1dc"/>';
function map(e){return`<svg id="map" viewBox="0 0 100 410">${[0,1].map(v=>`<g transform="translate(0 ${v*208})">${body}${Object.entries(M).map(([id,a])=>{const c=id==e.m?'#e8333c':e.s.includes(id)?'#f2b705':0;if(!c)return'';let o='';for(let i=0;i<a.length;i+=5)if(a[i]==v)for(const x of[a[i+1],100-a[i+1]])o+=`<ellipse cx="${x}" cy="${a[i+2]}" rx="${a[i+3]}" ry="${a[i+4]}" fill="${c}"/>`;return o}).join('')}<text x="50" y="202" text-anchor="middle" font-size="10">${v?'Espalda':'Frente'}</text></g>`).join('')}</svg>`}

// rig
const rot=([x,y],a)=>[x*Math.cos(a*R)-y*Math.sin(a*R),x*Math.sin(a*R)+y*Math.cos(a*R)];
const at=(p0,p,a,q)=>{const v=rot([q[0]-p0[0],q[1]-p0[1]],a);return[p[0]+v[0],p[1]+v[1]]};
function part(g,n,x,y,p0,p,a){g.save();g.translate(...p);g.rotate(a*R);g.translate(-p0[0],-p0[1]);g.drawImage(img[n],x,y);g.restore()}
function bell(g,[x,y],a){g.save();g.translate(x,y);g.rotate(a*R);g.fillStyle='#8b90a0';g.fillRect(-45,-7,90,14);g.fillStyle='#2747d6';g.fillRect(-55,-30,22,60);g.fillRect(33,-30,22,60);g.restore()}
function side(g,[t,s,e,h,k,up=0]){
  const an=[1000,890],kn=[1015,715],hp=[1005,545],sh=[985,320],el=[988,420],ha=[1022,515];
  const A=[an[0],an[1]-up],K=at(an,A,k-h,kn),H=at(kn,K,-h,hp),S=at(hp,H,t,sh),E=at(sh,S,t-s,el),W=at(el,E,t-s-e,ha);
  part(g,14,917,685,an,A,k-h);part(g,9,942,505,hp,H,-h);
  g.save();g.translate(...H);g.rotate(t*R);g.fillStyle='#1d1d21';g.beginPath();g.ellipse(-12,-180,38,70,0,0,7);g.fill();g.restore();
  part(g,10,925,257,hp,H,t);part(g,13,884,7,hp,H,t);part(g,11,928,283,sh,S,t-s);part(g,12,950,410,el,E,t-s-e);bell(g,W,t-s-e);
}
function front(g,[a,e,dy,ln]){
  const hp=[210,525],H=[210,525+dy],T=q=>at(hp,H,ln,q);
  g.drawImage(img[29],13,684);g.drawImage(img[30],252,683);part(g,28,73,487,hp,H,0);part(g,25,76,257,hp,H,ln);
  for(const[d,u,ux,uy,f,fx,fy,sh,el,ha]of[[1,27,37,290,26,26,395,[100,312],[68,420],[52,540]],[-1,32,301,284,31,320,386,[320,308],[348,417],[364,540]]]){
    const S=T(sh),E=at(sh,S,ln+d*a,el),W=at(el,E,ln+d*(a+e),ha);part(g,u,ux,uy,sh,S,ln+d*a);part(g,f,fx,fy,el,E,ln+d*(a+e));bell(g,W,ln+d*(a+e))}
  part(g,24,79,0,hp,H,ln);
}
let raf,play=true,speed=1;
function anim(e){
  const[v,lie,a,b]=P[e.p],c=$('canvas'),g=c.getContext('2d');let t=0,last=0;c.width=900;c.height=1200;
  const step=now=>{if(play&&last)t+=(now-last)/1000*speed;last=now;
    const u=(1-Math.cos(t*2.2))/2,q=a.map((x,i)=>x+((b[i]??0)-x)*u);
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,900,1200);
    if(v=='f'){g.translate(240,170);front(g,q)}
    else if(lie){g.translate(450,620);g.scale(.78,.78);if(e.p!='floor'&&e.p!='bridge'&&e.p!='crunch'){g.save();g.rotate((lie+90)*R);g.fillStyle='#14161c';g.fillRect(-430,85,620,45);g.fillRect(-300,130,30,200);g.fillRect(70,130,30,200);g.restore()}g.rotate(lie*R);g.translate(-1005,-500);side(g,q)}
    else{g.translate(-550,170);if(e.p=='wrist'){g.fillStyle='#14161c';g.fillRect(790,720,230,40)}side(g,q)}
    raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);
}
let fam='Todos',q='';
const col=['#2747d6','#f2b705','#e8333c'],lv=['Básico','Intermedio','Avanzado'];
function list(){const k=q.toLowerCase();$('#list').innerHTML=X.filter(e=>(fam=='Todos'||e.f==fam)&&(e.n+N[e.m]).toLowerCase().includes(k)).map(e=>`<button class="row" style="--c:${col[e.l]}" onclick="location.hash='${e.id}'"><i></i><span><b>${e.n}</b><small>${e.id}, ${lv[e.l].toLowerCase()}</small></span></button>`).join('')||'<p>Sin resultados. Prueba otro nombre o músculo.</p>'}
function route(){
  cancelAnimationFrame(raf);const e=X.find(e=>e.id==decodeURIComponent(location.hash.slice(1)));scrollTo(0,0);
  if(!e){$('#app').innerHTML=`<h1>Atlas Fit</h1><input id="q" placeholder="Buscar ejercicio o músculo" value="${q}"><div id="chips">${['Todos',...new Set(X.map(e=>e.f))].map(f=>`<button class="${f==fam?'on':''}">${f}</button>`).join('')}</div><div id="list"></div>`;
    $('#q').oninput=v=>{q=v.target.value;list()};$('#chips').onclick=v=>{if(v.target.tagName=='BUTTON'){fam=v.target.textContent;route()}};return list()}
  const p=P[e.p];play=true;
  $('#app').innerHTML=`<header><button onclick="history.back()" aria-label="Volver">${ic(BACK)}</button><h2>${e.n}</h2></header><div id="stage"><canvas></canvas>${map(e)}</div>
  <div id="ctl"><button id="pp" aria-label="Pausa">${ic(PAUSE)}</button><input type="range" min=".3" max="2" step=".1" value="${speed}" aria-label="Velocidad"></div>
  <p><b style="color:var(--red)">● ${N[e.m]}</b> ${e.s.map(s=>`<span>● ${N[s]} </span>`).join('')}</p>
  <h3>Ejecución</h3><ol>${p[4].split('|').map(s=>`<li>${s}</li>`).join('')}</ol><h3>Respiración</h3><p>Exhala en el esfuerzo, inhala al volver.</p>
  <h3>Error común</h3><p>${p[5]}</p><h3>Series orientativas</h3><p>${e.l>1?'2–3':'2–4'} series de 8–12 repeticiones.</p>`;
  $('#pp').onclick=()=>{play=!play;$('#pp').innerHTML=ic(play?PAUSE:PLAY)};$('#ctl input').oninput=v=>speed=+v.target.value;anim(e);
}
onhashchange=route;route();
