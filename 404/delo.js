/* 404 в «Нуаре»: ночной кабинет сыщика.
   Комната посчитана заранее как 3D-сцена, каждый источник света лежит отдельным слоем. Здесь слои складываются,
   сверху добавляются фонарик с тенями, снег за окном, пар над кружкой и неон, который моргает по буквам. */
(() => {
const N4 = window.N4, root = document.documentElement, $ = (s, r = document) => r.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, base = N4.base;
const KARTA = {"wn":{"w":1920,"h":1080,"lo":0.32218,"hi":0.51216,"sc":[0.13081,0.6029,0.29033,0.05648,0.03793,0.04448,0.03967,0.04913],"cam":{"tx":0.60086,"ty":0.33798},"neon":[[0.4806,0.3283,0.5219,0.4591],[0.5216,0.3282,0.5633,0.4589],[0.5625,0.3282,0.6047,0.4588],[0.4745,0.4759,0.4974,0.5176],[0.5104,0.4759,0.6052,0.5176]],"budilnik":[0.8709,0.6444,0.915,0.7305],"foto":[0.8397,0.2762,0.9095,0.4131],"glaza":[[0.7006,0.5056,2.688],[0.7149,0.508,2.6865]],"hvost":[[0.7313,0.7245,2.7223],[0.7156,0.7586,2.7346],[0.7095,0.7511,2.7336]],"knigi":[0.863,0.7391,0.9475,0.8181],"komok":[0.3721,0.831,0.4097,0.9016],"kot":[0.6721,0.458,0.7333,0.6503],"kruzhka":[0.5892,0.7417,0.6285,0.8128],"lampa":[0.2829,0.603,0.389,0.6922],"list":[0.4485,0.5975,0.52,0.7292],"mashinka":[0.4404,0.7479,0.5753,0.8926],"okno":[[0.3865,0.5962,2.9181],[0.7381,0.2611,2.8436]],"papka":[0.6229,0.8429,0.7226,0.9552],"par":[[0.6089,0.7576,2.6279],[0.6177,0.7536,2.65]],"shlyapa":[0.8355,0.7851,1.0134,0.9467],"telefon":[0.7418,0.7242,0.8171,0.8555]},"wb":{"w":1920,"h":1080,"lo":0.32218,"hi":0.51216,"sc":[0.12665,0.63121,0.28725,0.0563],"cam":{"tx":0.60086,"ty":0.33798},"neon":[[0.4806,0.3283,0.5219,0.4591],[0.5216,0.3282,0.5633,0.4589],[0.5625,0.3282,0.6047,0.4588],[0.4745,0.4759,0.4974,0.5176],[0.5104,0.4759,0.6052,0.5176]],"budilnik":[0.8709,0.6444,0.915,0.7305],"foto":[0.8397,0.2762,0.9095,0.4131],"glaza":[[0.7006,0.5056,2.688],[0.7149,0.508,2.6865]],"hvost":[[0.7313,0.7245,2.7223],[0.7156,0.7586,2.7346],[0.7095,0.7511,2.7336]],"knigi":[0.863,0.7391,0.9475,0.8181],"komok":[0.3721,0.831,0.4097,0.9016],"kot":[0.6721,0.458,0.7333,0.6503],"kruzhka":[0.5892,0.7417,0.6285,0.8128],"lampa":[0.2829,0.603,0.389,0.6922],"list":[0.4485,0.5975,0.52,0.7292],"mashinka":[0.4404,0.7479,0.5753,0.8926],"okno":[[0.3865,0.5962,2.9181],[0.7381,0.2611,2.8436]],"papka":[0.6229,0.8429,0.7226,0.9552],"par":[[0.6089,0.7576,2.6279],[0.6177,0.7536,2.65]],"shlyapa":[0.8355,0.7851,1.0134,0.9467],"telefon":[0.7418,0.7242,0.8171,0.8555]},"tn":{"w":960,"h":1152,"lo":0.36698,"hi":0.61698,"sc":[0.11285,1.75989,0.4613,0.05959,0.07893,0.0871,0.07715,0.11127],"cam":{"tx":0.34922,"ty":0.41906},"neon":[[0.3604,0.3281,0.4344,0.4409],[0.4357,0.328,0.5111,0.4408],[0.5109,0.328,0.5878,0.4407],[0.35,0.4566,0.3927,0.4905],[0.4156,0.4566,0.5906,0.4905]],"foto":[0.7548,0.2315,0.8733,0.3447],"glaza":[[0.7849,0.4915,2.2967],[0.8137,0.4938,2.295]],"hvost":[[0.8437,0.6943,2.3556],[0.8122,0.7251,2.3724],[0.8003,0.7182,2.3707]],"komok":[0.1048,0.8316,0.1941,0.9061],"kot":[0.7309,0.4436,0.8519,0.6251],"kruzhka":[0.548,0.7109,0.625,0.7809],"lampa":[0.0138,0.5773,0.2284,0.6656],"list":[0.2588,0.5802,0.4047,0.7036],"mashinka":[0.2431,0.7188,0.4995,0.8685],"okno":[[0.1701,0.5684,2.5476],[0.8697,0.2562,2.4205]],"papka":[0.5649,0.8168,0.7755,0.9497],"par":[[0.5864,0.7279,2.2679],[0.605,0.7234,2.2894]],"telefon":[0.7605,0.6918,0.9135,0.8215]},"tb":{"w":960,"h":1152,"lo":0.36698,"hi":0.61698,"sc":[0.10954,1.75986,0.46121,0.05939],"cam":{"tx":0.34922,"ty":0.41906},"neon":[[0.3604,0.3281,0.4344,0.4409],[0.4357,0.328,0.5111,0.4408],[0.5109,0.328,0.5878,0.4407],[0.35,0.4566,0.3927,0.4905],[0.4156,0.4566,0.5906,0.4905]],"foto":[0.7548,0.2315,0.8733,0.3447],"glaza":[[0.7849,0.4915,2.2967],[0.8137,0.4938,2.295]],"hvost":[[0.8437,0.6943,2.3556],[0.8122,0.7251,2.3724],[0.8003,0.7182,2.3707]],"komok":[0.1048,0.8316,0.1941,0.9061],"kot":[0.7309,0.4436,0.8519,0.6251],"kruzhka":[0.548,0.7109,0.625,0.7809],"lampa":[0.0138,0.5773,0.2284,0.6656],"list":[0.2588,0.5802,0.4047,0.7036],"mashinka":[0.2431,0.7188,0.4995,0.8685],"okno":[[0.1701,0.5684,2.5476],[0.8697,0.2562,2.4205]],"papka":[0.5649,0.8168,0.7755,0.9497],"par":[[0.5864,0.7279,2.2679],[0.605,0.7234,2.2894]],"telefon":[0.7605,0.6918,0.9135,0.8215]}};
const snd = k => { try { window.SND && SND[k] && SND[k](); } catch (e) {} };

/* ---------- улики и мелочи ---------- */
const ULIKI = [
  ['komok', 'Смятый лист', 'Черновик страницы, на полях пометка «не то, удалить». Версия первая: страницу удалили.'],
  ['mashinka', 'Печатная машинка', ''],
  ['papka', 'Папка с делом', 'Внутри пусто, а название на обложке переписано. Версия вторая: страницу переименовали.'],
  ['kot', 'Кот', 'Свидетель. Сидел на подоконнике и всё видел. Показаний не даёт.'],
  ['foto', 'Хозяин сайта', 'Ни при чём: руки вот, на виду.']];
const MELOCHI = {
  telefon: ['Телефон', 'Длинные гудки. По этому номеру никто не отвечает, а в Telegram отвечает сам Бекдияр.', ['Написать в Telegram', 'https://t.me/knsbai']],
  kruzhka: ['Кофе', 'Ещё горячий. Значит, хозяин где-то рядом.'],
  budilnik: ['Будильник', 'Остановился ровно в 4:04.'],
  knigi: ['Книги сыщика', '«Преступление и кеширование», «Все ссылки ведут в Рим», «Адреса и пароли» и «Справочник опечаток».'],
  shlyapa: ['Шляпа', 'Сыщик вышел за мандаринами, скоро вернётся.', null, 'Сыщик вышел за кофе, скоро вернётся.']};

const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;
uniform sampler2D A,L,G,N,Z;uniform vec4 M,K,Q,C,J,O;uniform vec2 T,D,S,Pr,Tp,Px;uniform float t,asp,ny,ton,foc,lid,eg,sn,ex,ja;uniform float E[5];uniform vec4 R[5];uniform vec3 P0,PD,Ey0,Ey1,Tl;uniform float SC[8];
float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.03+3.1)*.25+vn(p*4.1+7.7)*.125;}
vec2 tl(vec2 u,vec2 c){vec2 h=.5/S;return(clamp(u,h,1.-h)+c)*.5;}
vec3 dc(sampler2D s,vec2 u,vec2 c){vec3 y=pow(texture2D(s,tl(u,c)).rgb,vec3(2.2));return y/max(1.-y,.012);}
float dep(vec2 u){return texture2D(G,tl(u,vec2(0,1))).g;}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
// пятно фонарика: яркая середина, кольцо по краю, слабый ореол
float beam(float a){a*=foc;float r=(a-.128)/.014;return 1.35*exp(-a*a/.0052)+.62*(1.-smoothstep(.128,.158,a))+.12*exp(-r*r)+.085*(1.-smoothstep(.15,.62,a));}
void main(){
 vec2 u=v*M.xy+M.zw;vec2 as=vec2(asp,1.);
 // объём: ближнее и дальнее сдвигаются по-разному, дальше всего вывеска за окном
 vec2 u0=u;for(int i=0;i<3;i++)u=u0+Px*(texture2D(Z,u).r*1.8-1.22);
 // хвост покачивается, задетая вещь вздрагивает
 u.x+=smoothstep(Tl.y,Tl.z,u.y)*exp(-pow((u.x-Tl.x)/.018,2.))*sin(t*1.15)*.0045*C.w;
 if(ja>.001){vec2 jc=(J.xy+J.zw)*.5,jh=(J.zw-J.xy)*.5;vec2 q=abs(u-jc)/jh;u.x+=(1.-smoothstep(.7,1.25,max(q.x,q.y)))*sin(t*62.)*.0022*ja;}
 vec3 al=pow(texture2D(A,clamp(u,.5/S,1.-.5/S)).rgb,vec3(2.2));
 vec3 l0=dc(L,u,vec2(0,0))*SC[0],l1=dc(L,u,vec2(1,0))*SC[1],l2=dc(L,u,vec2(0,1))*SC[2],l3=dc(L,u,vec2(1,1))*SC[3];
 float d=dep(u);vec2 ob=smoothstep(O.xy-.001,O.xy+.001,u)*(1.-smoothstep(O.zw-.001,O.zw+.001,u));float out_=ob.x*ob.y*(1.-smoothstep(.012,.05,d));
 // неон: у каждой цифры и у каждого слова свой ток
 float sa=0.,sb=0.,ha=0.,hb=0.;for(int i=0;i<5;i++){vec4 r=R[i];vec2 q=max(max(r.xy-u,u-r.zw),0.)*as;float dd=dot(q,q);float wi=i<3?1.:i==3?.16:.42;float s=wi/(dd+.0016),h=wi/(dd*dd+2e-10);sa+=s*E[i];sb+=s;ha+=h*E[i];hb+=h;}
 // буквы строки горят слабее цифр, их трубки узнаём внутри своих прямоугольников
 float yl=lum(l1),wr=step(R[3].x-.002,u.x)*step(u.x,R[4].z+.002)*step(R[3].y-.012,u.y)*step(u.y,R[3].w+.003);float tube=max(smoothstep(1.6,3.6,yl),wr*smoothstep(.34,.62,yl));float nw=mix(sa/sb,ha/hb,tube);vec3 nc=mix(vec3(1.,.13,.07),vec3(1.,.36,.24),tube);
 vec3 c=l0*K.x+l1*nc*nw*K.y+l2*vec3(1.,.72,.42)*K.z+l3*vec3(1.,.87,.70)*K.w;
 if(ny>.5){c+=dc(N,u,vec2(0,0))*SC[4]*vec3(1.,.20,.10)*Q.x+dc(N,u,vec2(1,0))*SC[5]*vec3(1.,.62,.16)*Q.y+dc(N,u,vec2(0,1))*SC[6]*vec3(.12,.85,.30)*Q.z+dc(N,u,vec2(1,1))*SC[7]*vec3(.16,.42,1.)*Q.w;}
 // снег за окном
 if(out_>.01&&sn>0.){float s=0.;for(int i=0;i<5;i++){float k=1.+float(i)*.62;vec2 q=u*as*8.5*k;q.y-=t*(1.25+.22*float(i));q.x+=sin(t*.4+float(i)*2.3+q.y*.55)*.3+t*.16+float(i)*3.7;vec2 ce=floor(q),f=q-ce-.5;float h=hs(ce+float(i)*19.);vec2 o=vec2(h-.5,fract(h*7.7)-.5)*.55;float r=mix(.045,.105,fract(h*13.7));s+=smoothstep(r,r*.3,length(f-o))*step(.42,h)/(.7+k*.45);}
  vec2 cn=(R[1].xy+R[1].zw)*.5;float gw=exp(-length((u-cn)*as)*4.2);c+=out_*s*sn*(vec3(.10,.13,.20)*(K.x+.5*K.w)+vec3(1.,.22,.13)*gw*.55*(E[0]+E[1]+E[2])*.33);}
 // фонарик
 vec2 spq=(v-Tp)*C.xy;float sp=length(spq);
 if(ton>.002){float inn=1.-step(.5,out_);float z=1./(D.x+d*(D.y-D.x));vec3 dr=vec3((u.x*2.-1.)*T.x,(1.-u.y*2.)*T.y,1.);vec3 p=dr*z;
  vec3 l=P0-p;float r=length(l);l/=r;float a=acos(clamp(dot(-l,PD),-1.,1.));float b=beam(a);
  if(b>.004){vec3 n=vec3(texture2D(G,tl(u,vec2(0,0))).g,texture2D(G,tl(u,vec2(1,0))).g,0.)*2.-1.;n.z=-sqrt(max(.02,1.-dot(n.xy,n.xy)));n=normalize(n);float gg=texture2D(G,tl(u,vec2(1,1))).g;float me=step(.5,gg);float gs=mix(gg*2.,(gg-.5)*2.,me);
   float s=1.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   if(inn>.5&&b>.03){for(int i=0;i<20;i++){float q=(float(i)+j+.25)/20.;q=q*q*.95+.006;vec3 o=p+l*q;vec2 w=vec2(o.x/(o.z*T.x)*.5+.5,.5-o.y/(o.z*T.y)*.5);if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)break;float dw=dep(w);if(dw>.05){float zt=1./(D.x+dw*(D.y-D.x));float df=o.z-zt;if(df>.014+q*.03&&df<.42)s-=.34;}if(s<=0.)break;}s=clamp(s,0.,1.);}
   float nl=max(dot(n,l),0.);vec3 V=-normalize(p),h=normalize(V+l);float e=exp2(1.5+9.*gs);float sr=pow(max(dot(n,h),0.),e)*(e+6.)*.04;vec3 F=mix(vec3(.05+.03*gs),al,me);
   vec3 li=vec3(1.,.93,.80)*b*ton*8.4/(r*r);vec3 f=(al*(1.-me)*nl*.62+F*min(sr,9.)*step(.001,nl))*li*s;c+=f*mix(.05,1.,inn);
   // отражение фонарика в стекле
   if(inn<.5){float zg=1./D.x;vec3 m=vec3(P0.xy,2.*zg-P0.z);vec2 rf=vec2(m.x/(m.z*T.x)*.5+.5,.5-m.y/(m.z*T.y)*.5);vec2 q=(u-rf)*as;float k=length(q);float ag=acos(clamp(dot(normalize(vec3((rf.x*2.-1.)*T.x,(1.-rf.y*2.)*T.y,1.)*zg-P0),PD),-1.,1.));c+=vec3(1.,.95,.85)*ton*beam(ag)*(.9*exp(-k*k/.00016)+.05*exp(-k*26.)+.05*exp(-abs(q.y)*420.)*exp(-abs(q.x)*18.));}}
  // пыль и дымка в луче
  float hz=beam(sp*.6)*(.5+.9*fb(v*as*3.2+vec2(t*.05,-t*.03)));c+=vec3(1.,.93,.80)*ton*hz*.0085;
  if(C.w>.5){float ds=0.;for(int i=0;i<2;i++){float k=17.+float(i)*13.;vec2 q=v*C.xy*k;q+=vec2(sin(t*.21+float(i))*.8+t*.07,-t*.11+cos(t*.17)*.5);vec2 ce=floor(q),f=q-ce-.5;float h=hs(ce+float(i)*7.);vec2 o=vec2(fract(h*5.3)-.5,fract(h*9.1)-.5)*.7;ds+=smoothstep(.05,.0,length(f-o))*step(.62,h)*(.4+.6*sin(t*1.3+h*40.));}c+=vec3(1.,.94,.82)*max(ds,0.)*beam(sp*.6)*ton*.075;}}
 // глаза кота: светятся в луче, моргают
 for(int i=0;i<2;i++){vec3 e=i==0?Ey0:Ey1;vec2 q=(u-e.xy)*as/e.z;float k=length(q*vec2(1.,1.06));if(k<3.){float ins=1.-smoothstep(.86,1.05,k);float sl=smoothstep(.10,.26,abs(q.x)/(1.02-min(abs(q.y),1.)*.75));vec3 yc=mix(vec3(.62,.86,.10),vec3(1.,.93,.28),1.-min(k,1.));c=mix(c,c+yc*eg*sl*(1.15-.5*k),ins);c+=vec3(.6,.8,.15)*eg*.05*exp(-k*k*.7);float cl=smoothstep(-.06,.06,(lid*2.2-1.1)-q.y);c=mix(c,vec3(.004,.005,.007)+c*.05,ins*cl*step(.01,lid));}}
 // пар над кружкой
 {vec2 q=(u-Pr)*as/C.z;q.y=-q.y;if(q.y>0.&&q.y<5.&&abs(q.x)<2.5){float x=q.x+(fb(vec2(q.y*.8-t*.34,1.7))-.44)*1.9*min(q.y,1.6);float w=.34+.22*q.y;float s=exp(-x*x/(w*w))*smoothstep(0.,.5,q.y)*(1.-smoothstep(1.2,4.6,q.y))*smoothstep(.26,.62,fb(vec2(x*1.7+4.,q.y*1.05-t*.55)));c+=s*C.w*(vec3(.030,.036,.05)*K.x+vec3(.10,.075,.045)*K.z+vec3(.16,.14,.12)*K.w+vec3(1.,.93,.8)*ton*beam(sp*.6)*.075+vec3(.05,.012,.008)*(E[0]+E[1]+E[2])*.33);}}
 vec2 vg=(v-.5)*vec2(1.,.86);c*=1.-dot(vg,vg)*.55*(1.-.5*K.w);c*=ex;
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float gn=hs(gl_FragCoord.xy+fract(t*.37*C.w)*vec2(311.7,173.3))-.5;c+=gn*(.030-.018*lum(c));
 gl_FragColor=vec4(c,1.);}`;

/* ---------- сцена ---------- */
let sec, sc, map, cv, gl, pr, U, tex = {}, set = '', k = null, raf = 0, live = false, ready = false, bad = false, begun = false, seen = true, W = 0, H = 0, box = null, scale = 1, dm = null, imgs = [];
const st = {x: .62, y: .62, tx: .62, ty: .62, px: 0, py: 0, on: 0, onT: 0, foc: 1, focT: 1, street: 1, lamp: 0, lampT: 0, ceil: 0, ceilT: 0, E: [0, 0, 0, 0, 0], ET: [0, 0, 0, 0, 0], eg: 0, last: -1e9, shake: -1e9, jr: [0, 0, 1, 1]};
const found = new Set(); let closed = false, tm = [];
const later = (f, ms) => { const i = setTimeout(f, ms); tm.push(i); return i; };
const lit = () => root.dataset.theme === 'light', isNy = () => root.hasAttribute('data-ny');
const pick = () => (sc.clientWidth / Math.max(1, sc.clientHeight) < 1.22 ? 't' : 'w') + (isNy() ? 'n' : 'b');

const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => Promise.race([i.decode ? i.decode() : 0, new Promise(r => setTimeout(r, 600))]).then(() => ok(i), () => ok(i)); i.onerror = no; i.src = src; });
// с диска, по двойному клику, браузер не пускает картинки в видеокарту: там берём те же картинки из .js
const data = s => location.protocol !== 'file:' ? Promise.resolve(n => `${base}${s}-${n}.webp`) : new Promise((ok, no) => { const w = window.D404 = window.D404 || {}; if (w[s]) return ok(n => w[s][n]); const j = document.createElement('script'); j.src = `${base}${s}.js`; j.onload = () => ok(n => w[s][n]); j.onerror = no; document.head.append(j); });
const up = (n, i) => { const x = tex[n] || (tex[n] = gl.createTexture()); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i);
  [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); };

const compile = () => { if (/[?&]nogl/.test(location.search) || navigator.connection && navigator.connection.saveData) return false; gl = cv.getContext('webgl', {alpha: false, antialias: false, depth: false, powerPreference: 'high-performance'}); if (!gl) return false;
  if (gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096) return false; const hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT); if (!hp || hp.precision < 23) return false;
  const sh = (ty, s) => { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; };
  const a = sh(gl.VERTEX_SHADER, VS), b = sh(gl.FRAGMENT_SHADER, FS); if (!a || !b) return false; pr = gl.createProgram(); gl.attachShader(pr, a); gl.attachShader(pr, b); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  U = {}; const n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const q = gl.getActiveUniform(pr, i).name.replace(/\[0\]$/, ''); U[q] = gl.getUniformLocation(pr, q); } return true; };

// сглаженная карта объёма: по ней картинка чуть сдвигается вслед за взглядом, улица за стеклом сильнее всего
const relief = () => { const {w, h, d} = dm, [a, b] = k.okno, x0 = a[0] * w, x1 = b[0] * w, y0 = b[1] * h, y1 = a[1] * h; let q = d.map((v, i) => { const x = i % w + .5, y = Math.floor(i / w) + .5; return v < .03 && x > x0 && x < x1 && y > y0 && y < y1 ? -.8 : v; });
  for (let n = 0; n < 3; n++) for (const s of [1, w]) q = q.map((v, i) => { const c = s === 1 ? i % w : Math.floor(i / w), m = s === 1 ? w : h, l = c ? q[i - s] : v, r = c < m - 1 ? q[i + s] : v; return (l + v * 2 + r) / 4; });
  const u8 = new Uint8Array(w * h).map((_, i) => Math.round((q[i] + .8) / 1.8 * 255)), x = tex.Z || (tex.Z = gl.createTexture()); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, w, h, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, u8);
  [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); };

let job = 0;
// первая картинка видна сразу: ночь до включения вывески. Вторая (всё освещено) нужна, если видеокарта недоступна
const poster = s => { imgs.forEach((i, n) => { const q = `${base}${s}-${n && closed ? 2 : n}.webp`; if (n && !bad) return; if (i.getAttribute('src') !== q) i.src = q; }); };
const load = async () => { const s = pick(); if (s === set) return; set = s; const my = ++job; k = KARTA[s]; poster(s); lay(); if (bad) return;
  try { const u = await data(s), names = ['a', 'l', 'g'].concat(s[1] === 'n' ? ['n'] : []); const im = await Promise.all(names.map(n => img(u(n)))); if (my !== job || !live) return;
    im.forEach((i, j) => up(names[j].toUpperCase(), i)); if (s[1] !== 'n') { const c = document.createElement('canvas'); c.width = c.height = 2; up('N', c); }
    // глубина в уменьшенном виде: чтобы луч знал, во что упёрся
    const c = document.createElement('canvas'), g = im[2]; c.width = 160; c.height = Math.round(160 * k.h / k.w); const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(g, 0, g.height / 2, g.width / 2, g.height / 2, 0, 0, c.width, c.height); const p = x.getImageData(0, 0, c.width, c.height).data; dm = {w: c.width, h: c.height, d: new Float32Array(c.width * c.height)}; for (let i = 0; i < dm.d.length; i++) dm.d[i] = p[i * 4 + 1] / 255; relief();
    ready = true; size(); sec.classList.add('on'); go(); begin(); } catch (e) { if (my === job) { console.warn('404: сцена без видеокарты,', e && e.message); fail(); } } };
const fail = () => { bad = true; ready = false; sec.classList.add('foto'); sec.classList.remove('on'); cancelAnimationFrame(raf); raf = 0; poster(set || pick()); begin(); };

// где лежит картинка внутри блока: как object-fit: cover
const lay = () => { if (!sc || !k) return; W = sc.clientWidth; H = sc.clientHeight; const ia = k.w / k.h, a = W / Math.max(1, H), tall = set[0] === 't'; let w, h; if (a > ia) { w = W; h = W / ia; } else { h = H; w = H * ia; }
  const col = getComputedStyle(sc).position !== 'absolute', fx = tall ? .5 : col ? .62 : .5, fy = tall ? .84 : .66; box = {x: (W - w) * fx, y: (H - h) * fy, w, h}; const css = `left:${box.x}px;top:${box.y}px;width:${w}px;height:${h}px`; map.style.cssText = css; imgs.forEach(i => { i.style.cssText = css; });
  if (bad) { const n = k.neon, l = Math.min(n[0][0], n[3][0]), r = Math.max(n[2][2], n[4][2]), o = {nx: (l + r) / 2, ny: (n[0][1] + n[4][3]) / 2, nw: (r - l) * 1.15, nh: (n[4][3] - n[0][1]) * 1.2}; for (const q in o) sc.style.setProperty('--' + q, (o[q] * 100).toFixed(1) + '%'); }
  const min = matchMedia('(pointer: coarse)').matches ? 44 : 34;
  Object.entries(btn).forEach(([n, b]) => { let r = k[n]; b.hidden = !r; if (!r) return; r = r.slice(); if (n === 'mashinka' && k.list) r[1] = Math.min(r[1], k.list[1]); const mw = min / w, mh = min / h; if (r[2] - r[0] < mw) { const c = (r[0] + r[2]) / 2; r[0] = c - mw / 2; r[2] = c + mw / 2; } if (r[3] - r[1] < mh) { const c = (r[1] + r[3]) / 2; r[1] = c - mh / 2; r[3] = c + mh / 2; }
    b.style.cssText = `left:${r[0] * 100}%;top:${r[1] * 100}%;width:${(r[2] - r[0]) * 100}%;height:${(r[3] - r[1]) * 100}%`; const cx = (r[0] + r[2]) / 2 * w + box.x; b.dataset.side = cx > W - 90 ? 'l' : cx < 90 ? 'r' : ''; }); thread(); };
const size = () => { lay(); if (!gl || !k) return; const dpr = Math.min(devicePixelRatio || 1, 2) * (+getComputedStyle(document.body).zoom || 1); const q = Math.min(dpr, (k.w * 1.12) / box.w) * scale; const w = Math.max(2, Math.round(W * q)), h = Math.max(2, Math.round(H * q)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); };

/* ---------- неон ---------- */
const flick = (i, end = 1, n = 5) => { if (RM) { st.ET[i] = end; go(); return; } let q = 0; const f = () => { if (!live) return; if (closed && i === 3 && end) { st.ET[3] = 0; return; } q++; if (q > n) { st.ET[i] = end; return; } st.ET[i] = q % 2 ? .08 + Math.random() * .2 : .7 + Math.random() * .4; later(f, 34 + Math.random() * 85); }; f(); };
const idle = () => { if (!live || RM) return; later(() => { const i = [1, 1, 1, 0, 2, 4, 3][Math.floor(Math.random() * 7)]; if (st.ET[i] > .5) flick(i, 1, 2 + 2 * Math.floor(1 + Math.random() * 3)); idle(); }, 1800 + Math.random() * 4200); };
const blink = () => { if (!live || RM) return; later(() => { st.blink = performance.now(); if (Math.random() < .25) later(() => { st.blink = performance.now(); }, 260); blink(); }, 2400 + Math.random() * 4200); };
const torch = () => { if (st.onT) return; st.onT = 1; go(); };
// вывеска зажигается по одной цифре, потом включается фонарик
const begin = () => { if (begun) return; begun = true; sec.classList.add('go');
  if (RM || bad) { st.ET = [1, 1, 1, closed ? 0 : 1, 1]; st.E = st.ET.slice(); st.lamp = st.lampT = 1; st.on = st.onT = 1; go(); hint(); return; }
  [0, 1, 2].forEach(i => later(() => { flick(i, 1, 3 + i * 2); snd('key'); }, 260 + i * 420)); later(() => closed ? 0 : flick(3, 1, 3), 1700); later(() => flick(4, 1, 5), 1950); later(torch, 2500); later(idle, 3800); blink(); hint(); };

/* ---------- кадр ---------- */
const view = (x, y, z) => [(x * 2 - 1) * k.cam.tx * z, (1 - y * 2) * k.cam.ty * z, z];
const depth = (x, y) => { if (!dm) return 2.6; const i = Math.max(0, Math.min(dm.w - 1, Math.floor(x * dm.w))), j = Math.max(0, Math.min(dm.h - 1, Math.floor(y * dm.h))), d = dm.d[j * dm.w + i]; return 1 / (k.lo + Math.max(d, .123) * (k.hi - k.lo)); };
const WAY = [['mashinka', 2600], ['papka', 1900], ['kot', 2100], ['foto', 2300], ['komok', 2100], ['telefon', 1700]]; let way = 0, wayT = 0;
const roam = now => { if (now > wayT) { const [n, d] = WAY[way++ % WAY.length], r = k[n]; if (r) { st.tx = (r[0] + r[2]) / 2 + (Math.random() - .5) * .04; st.ty = (r[1] + r[3]) / 2 + (Math.random() - .5) * .03; } wayT = now + d; } };
let t0 = 0, prev = 0, ms = 16.7, was = 0, full = 1, cap = false, fr = 0, zs = 2.6;
const frame = now => { raf = 0; if (!live || !ready || document.hidden || !seen) return; if (!t0) t0 = prev = now; const dt = Math.min(64, now - prev), f = Math.min(2, dt / 16.7); prev = now; const t = RM ? 3 : (now - t0) / 1000;
  // если видеокарта не успевает, снижаем чёткость, а не плавность. Если не помогло (экран сам держит 30 кадров, например в режиме экономии), возвращаем чёткость
  fr++; ms += (dt - ms) * .08; if (fr > 30 && !cap) { if (was) { if (ms > was * .88) { scale = full; cap = true; } was = 0; fr = 0; size(); } else if (ms > 23 && scale > .43) { was = ms; full = scale; scale = Math.max(.42, scale * .62); fr = 0; size(); } }
  const far = now - st.last > 7000; if (!RM && far && !held) roam(now);
  const m = (a, b, q) => a + (b - a) * (1 - Math.pow(1 - q, f)); st.x = m(st.x, st.tx, far ? .045 : .2); st.y = m(st.y, st.ty, far ? .045 : .2); st.on = m(st.on, st.onT, .16); st.foc = m(st.foc, st.focT, .14); st.lamp = m(st.lamp, st.lampT, .2); st.ceil = m(st.ceil, st.ceilT, .1); for (let i = 0; i < 5; i++) st.E[i] = m(st.E[i], st.ET[i], .55);
  const w0 = RM ? 0 : 1, hx = st.x + (Math.sin(t * 1.7) * .0022 + Math.sin(t * 3.1) * .001) * w0, hy = st.y + Math.cos(t * 1.3) * .0028 * w0; zs = m(zs, depth(hx, hy), .16); const P0 = set[0] === 't' ? [.30, -.20, .32] : [.52, -.30, .30], q = view(hx, hy, zs), dx = q[0] - P0[0], dy = q[1] - P0[1], dz = q[2] - P0[2], dl = Math.hypot(dx, dy, dz);
  // камера чуть смотрит в сторону фонарика
  const bx = -box.x / box.w, by = -box.y / box.h, vx = (hx - bx) * box.w / W, vy = (hy - by) * box.h / H; st.px = m(st.px, (vx - .5) * 2, .05); st.py = m(st.py, (vy - .5) * 2, .05);
  const amp = RM ? 0 : set[0] === 't' ? .0105 : .0072, pxx = (st.px + Math.sin(t * .31) * .22) * amp, pyy = (st.py + Math.cos(t * .23) * .22) * amp * .6;
  const g = k.glaza, gx = (g[0][0] + g[1][0]) / 2, gy = (g[0][1] + g[1][1]) / 2, near = Math.hypot((hx - gx) * k.w / k.h, hy - gy); st.eg = m(st.eg, .10 + st.on * 2.1 * Math.exp(-near * near / .012), .2); const b = (now - (st.blink || -1e9)) / 150, lid = b < 1 ? Math.sin(b * Math.PI) : 0, ja = Math.max(0, 1 - (now - st.shake) / 420);
  const tw = i => { const z = t * .9 + i * 1.7; return RM ? 1 : .55 + .45 * Math.sin(z) + (Math.sin(z * 2.3 + i) > .2 ? .35 : 0); };
  gl.uniform4f(U.M, W / box.w, H / box.h, bx, by); gl.uniform4f(U.K, st.street, 1, st.lamp * 1.5, st.ceil * 6.6); gl.uniform4f(U.Q, tw(0), tw(1), tw(2), tw(3)); gl.uniform4f(U.C, W / box.h, H / box.h, (k.par[1][0] - k.par[0][0]) * k.w / k.h * 1.1, RM ? 0 : 1); gl.uniform4f(U.J, ...st.jr); gl.uniform1f(U.ja, RM ? 0 : ja); gl.uniform2f(U.Px, pxx, pyy); gl.uniform4f(U.O, k.okno[0][0], k.okno[1][1], k.okno[1][0], k.okno[0][1]);
  gl.uniform2f(U.T, k.cam.tx, k.cam.ty); gl.uniform2f(U.D, k.lo, k.hi); gl.uniform2f(U.S, k.w, k.h); gl.uniform2f(U.Pr, k.par[0][0], k.par[0][1]); gl.uniform2f(U.Tp, vx, vy); gl.uniform1f(U.t, t); gl.uniform1f(U.asp, k.w / k.h); gl.uniform1f(U.ny, set[1] === 'n' ? 1 : 0); gl.uniform1f(U.ton, st.on * (1 - .55 * st.ceil)); gl.uniform1f(U.foc, st.foc * (set[0] === 't' ? .86 : 1)); gl.uniform1f(U.lid, lid); gl.uniform1f(U.eg, st.eg); gl.uniform1f(U.sn, set[1] === 'n' ? 1 : 0); gl.uniform1f(U.ex, 1.75);
  gl.uniform1fv(U.E, st.E); gl.uniform4fv(U.R, k.neon.flat()); gl.uniform1fv(U.SC, k.sc.concat(k.sc.length < 8 ? [0, 0, 0, 0] : [])); gl.uniform3f(U.P0, ...P0); gl.uniform3f(U.PD, dx / dl, dy / dl, dz / dl); const er = .0118 / g[0][2] / k.cam.ty / 2; gl.uniform3f(U.Ey0, g[0][0], g[0][1], er); gl.uniform3f(U.Ey1, g[1][0], g[1][1], er); gl.uniform3f(U.Tl, (k.hvost[0][0] + k.hvost[1][0]) / 2, k.hvost[0][1] - .06, k.hvost[1][1]);
  ['A', 'L', 'G', 'N', 'Z'].forEach((n, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[n]); gl.uniform1i(U[n], i); }); gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (!RM || Math.abs(st.tx - st.x) + Math.abs(st.ty - st.y) + Math.abs(st.ceilT - st.ceil) + Math.abs(st.lampT - st.lamp) + Math.abs(st.onT - st.on) + Math.abs(st.focT - st.foc) + Math.abs(st.ET[3] - st.E[3]) > .004) go(); };
const go = () => { if (!raf && live && ready && !document.hidden) raf = requestAnimationFrame(frame); };

/* ---------- управление ---------- */
let btn = {}, card, cnt, th, h1, cur = null, held = false;
const aim = (x, y) => { st.tx = x; st.ty = y; st.last = performance.now(); if (bad) { sc.style.setProperty('--x', (x * 100).toFixed(1) + '%'); sc.style.setProperty('--y', (y * 100).toFixed(1) + '%'); } go(); };
const move = e => { if (!box || !k) return; const q = document.documentElement.clientWidth / W, y = (e.clientY + scrollY) / q; if (y > H + 30) return; held = false; if (begun) torch(); aim((e.clientX / q - box.x) / box.w, (y - box.y) / box.h); };
const mid = n => { const r = k && k[n]; return r ? [(r[0] + r[2]) / 2, n === 'kot' ? r[1] + (r[3] - r[1]) * .3 : (r[1] + r[3]) / 2] : [.6, .6]; };

const show = (title, text, link, num) => { card.replaceChildren(); const h = document.createElement('h2'); if (num) { const i = document.createElement('i'); i.textContent = num; h.append(i); } h.append(title); const p = document.createElement('p'); p.textContent = text; card.append(h, p);
  if (link) { const a = document.createElement('a'); a.textContent = link[0]; a.href = link[1]; if (/^https/.test(link[1])) { a.target = '_blank'; a.rel = 'noopener'; } card.append(a); } sec.classList.add('card'); if (!RM) card.animate([{transform: 'translate(0,14px) rotate(1.5deg)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 260, easing: 'cubic-bezier(.2,.8,.3,1)'}); };
// красная нитка от карточки к находке, как на доске у сыщика
const thread = draw => { if (!th) return; const p = $('path', th); if (!cur || !k || !k[cur] || !sec.classList.contains('card')) { p.setAttribute('d', ''); th.classList.remove('on'); return; } th.classList.add('on'); const [x, y] = mid(cur), ex = box.x + x * box.w, ey = box.y + y * box.h + sc.offsetTop; let l = card.offsetWidth - 14, t = 12, n = card; while (n && n !== sec) { l += n.offsetLeft; t += n.offsetTop; n = n.offsetParent; }
  const dx = Math.abs(ex - l), sag = ey < t ? 8 : Math.min(90, 26 + dx * .1); p.setAttribute('d', `M${l} ${t}Q${(l + ex) / 2} ${(t + ey) / 2 + sag} ${ex} ${ey}`); const c = $('circle', th); c.setAttribute('cx', ex); c.setAttribute('cy', ey);
  if (draw && !RM) { const L = p.getTotalLength(); p.animate([{strokeDasharray: `${L} ${L}`, strokeDashoffset: L}, {strokeDasharray: `${L} ${L}`, strokeDashoffset: 0}], {duration: 620, easing: 'cubic-bezier(.3,.7,.2,1)'}); c.animate([{opacity: 0}, {opacity: 0, offset: .8}, {opacity: 1}], {duration: 700}); } };
const count = () => { cnt.firstElementChild.textContent = `Улики: ${found.size} из ${ULIKI.length}`; [...cnt.querySelectorAll('i')].forEach((e, i) => e.classList.toggle('on', found.has(ULIKI[i][0]))); };
const take = n => { const i = ULIKI.findIndex(u => u[0] === n); held = true; aim(...mid(n)); st.shake = performance.now(); const r = k[n]; st.jr = r.slice(0, 4);
  if (n === 'lampa') { st.lampT = st.lampT ? 0 : 1; snd(st.lampT ? 'lampOn' : 'lampOff'); btn.lampa.setAttribute('aria-pressed', !!st.lampT); held = false; go(); return; }
  cur = n; if (i < 0) { const m = MELOCHI[n]; show(m[0], !isNy() && m[3] || m[1], m[2]); snd(n === 'telefon' ? 'err' : 'open'); thread(true); return; }
  const u = ULIKI[i], nw = !found.has(n); found.add(n); btn[n].classList.add('got'); btn[n].setAttribute('aria-label', `${u[1]}, улика ${i + 1}, найдена`); let link = null, tx = u[2];
  if (n === 'mashinka') { tx = `Одной клавиши не хватает. Версия третья: в адресе ${N4.adr} опечатка.`; if (N4.guess) link = [`Скорее всего, это «${N4.guess[0]}»`, N4.guess[1]]; }
  show(u[1], tx, link, i + 1); thread(true); count(); if (n === 'kot') { st.blink = performance.now() + 350; later(() => { st.blink = performance.now(); }, 900); } if (nw) { snd('ok'); hint(); if (found.size === ULIKI.length) later(finish, RM ? 900 : 3200); } };
const finish = () => { if (closed) return; closed = true; N4.done = true; h1.textContent = 'Дело закрыто'; sec.classList.add('done'); if (bad && set) poster(set); cur = null; card.replaceChildren(); const p = document.createElement('p'); p.textContent = 'Страницу уже не вернуть, зато вывеска за окном сменила показания. Все работы на месте, их никто не удалял.'; card.append(p); sec.classList.add('card'); thread(); if (k) { const g = k.neon[4]; held = false; aim((g[0] + g[2]) / 2 + .13, g[3] + .16); st.last = performance.now() + 2500; } snd('ok');
  later(() => { flick(3, 0, 9); snd('lampOff'); }, 500); later(() => { if (!st.lampT) { st.lampT = 1; snd('lampOn'); go(); } }, 2100); };
let ht = 0; const hint = () => { clearTimeout(ht); Object.values(btn).forEach(b => b.classList.remove('hint')); if (!live || RM || closed) return; ht = later(() => { const u = ULIKI.find(q => !found.has(q[0]) && !btn[q[0]].hidden); if (u) btn[u[0]].classList.add('hint'); }, found.size ? 8000 : 6500); };

const theme = () => { st.ceilT = lit() ? 1 : 0; go(); };
const build = () => { sec = $('#delo'); sec.classList.add('js'); sc = $('.dl-sc', sec); card = $('.dl-card', sec); h1 = $('h1', sec);
  imgs = [0, 1].map(n => { const i = document.createElement('img'); i.alt = ''; i.className = 'dl-p' + n; i.decoding = 'async'; return i; }); cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); map = document.createElement('div'); map.className = 'dl-map'; map.setAttribute('role', 'group'); map.setAttribute('aria-label', 'Кабинет сыщика'); sc.prepend(...imgs, cv); sc.append(map);
  const mk = (n, name, cls, num) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'dl-u ' + cls; b.setAttribute('aria-label', 'Осмотреть: ' + name.toLowerCase()); const s = document.createElement('span'); s.textContent = name; b.append(s); if (num) { const i = document.createElement('i'); i.textContent = num; b.append(i); } btn[n] = b; map.append(b);
    b.addEventListener('click', () => take(n)); b.addEventListener('focus', () => { if (b.matches(':focus-visible')) { torch(); held = true; aim(...mid(n)); st.focT = 1.22; go(); } }); b.addEventListener('blur', () => { st.focT = 1; go(); }); b.addEventListener('pointerenter', () => { st.focT = 1.22; go(); }); b.addEventListener('pointerleave', () => { st.focT = 1; go(); }); return b; };
  Object.entries(MELOCHI).forEach(([n, m]) => mk(n, m[0], 'mel')); const lb = mk('lampa', 'Лампа', 'mel'); lb.setAttribute('aria-label', 'Настольная лампа'); lb.setAttribute('aria-pressed', 'false'); ULIKI.forEach(([n, name], i) => mk(n, name, 'ul', i + 1));
  cnt = $('.dl-cnt', sec); const s = document.createElement('span'), o = document.createElement('div'); o.setAttribute('aria-hidden', 'true'); ULIKI.forEach((u, i) => { const m = document.createElement('i'); m.textContent = i + 1; o.append(m); }); cnt.replaceChildren(s, o); count();
  th = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); th.setAttribute('class', 'dl-th'); th.setAttribute('aria-hidden', 'true'); th.innerHTML = '<path/><circle r="4"/>'; sec.append(th); };

let ro = null, mo = null, io = null;
window.DELO = {st, found, take, frame, get k() { return k; }, get set() { return set; }, get size() { return [cv.width, cv.height]; }};
N4.add('', {on() { if (live) return; live = true; if (!sec) build(); addEventListener('pointermove', move, {passive: true}); addEventListener('pointerdown', move, {passive: true}); document.addEventListener('visibilitychange', go);
  ro = new ResizeObserver(() => { size(); load(); go(); }); ro.observe(sc); mo = new MutationObserver(() => { theme(); load(); }); mo.observe(root, {attributes: true, attributeFilter: ['data-theme', 'data-ny']}); io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; go(); }); io.observe(sc); st.ceilT = st.ceil = lit() ? 1 : 0;
  if (!gl && !bad) { if (!compile()) { bad = true; sec.classList.add('foto'); } else cv.addEventListener('webglcontextlost', e => { e.preventDefault(); fail(); }); } set = ''; load(); if (bad) begin(); else if (begun) { idle(); blink(); hint(); go(); } },
  off() { if (!live) return; live = false; cancelAnimationFrame(raf); raf = 0; tm.forEach(clearTimeout); tm = []; if (begun) { st.ET = [1, 1, 1, closed ? 0 : 1, 1]; st.onT = 1; } removeEventListener('pointermove', move); removeEventListener('pointerdown', move); document.removeEventListener('visibilitychange', go); ro.disconnect(); mo.disconnect(); io.disconnect(); }});
})();
