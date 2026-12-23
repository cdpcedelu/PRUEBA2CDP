// Prendido · cielo animado del clima · 2026-12-23 01:05 ARG
// Dibuja el cielo real del momento: sol o luna, nubes, llovizna, lluvia, tormenta, niebla y nieve. Sin WebGL queda el degradé de fondo.
(()=>{const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',F=`precision highp float;
uniform vec2 r;uniform float alt,t,dia,oro,nub,llu,tor,nie,nev,fase,luz;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
float nubes(vec2 q){float v=t*.012;vec2 w=vec2(fb(q*1.1+v),fb(q*1.1+7.3-v*.6));float d=fb(q+w*.9+vec2(v*1.6,0.));float c=mix(.66,.24,nub);return smoothstep(c,c+.34,d);}
float gota(vec2 u,float e,float vel,float largo,float k){u.x+=u.y*.10;u*=vec2(e,e*largo);u.y+=t*vel;vec2 c=floor(u);u.y+=h(vec2(c.x,k))*9.;c=floor(u);vec2 f=fract(u);float z=h(c+k);float x=.2+.6*h(c+k+3.1);return step(z,.42)*smoothstep(.055,.0,abs(f.x-x))*smoothstep(0.,.55,f.y)*smoothstep(1.,.86,f.y);}
void main(){vec2 u=gl_FragCoord.xy/r;u.y=1.-(1.-u.y)*alt;float as=r.x/r.y*alt;vec2 q=vec2(u.x*as,u.y);vec2 L=vec2(.835*as,.705);float d=distance(q,L);
 vec3 a=mix(vec3(.012,.022,.065),vec3(.075,.235,.52),dia),b=mix(vec3(.060,.095,.215),vec3(.35,.58,.80),dia);vec3 s=mix(b,a,smoothstep(0.,.85,u.y));
 s=mix(s,mix(vec3(.30,.13,.20),vec3(.88,.47,.27),smoothstep(.75,.0,u.y)),oro*.72*smoothstep(1.,.1,u.y));
 float gris=max(clamp(nub*1.1-.25,0.,1.),smoothstep(0.,.5,max(llu,tor)));vec3 G=mix(vec3(.050,.064,.095),vec3(.33,.39,.46),dia);s=mix(s,G*(.72+.5*u.y)*mix(1.,.62,tor),gris*mix(.82,.97,max(llu,tor)));
 float e=(1.-dia)*(1.-gris);vec2 g=q*46.;vec2 c=floor(g);float z=h(c);vec2 o=fract(g)-vec2(.2+.6*h(c+2.),.2+.6*h(c+5.));s+=e*smoothstep(.93,1.,z)*smoothstep(.075,.0,length(o))*(.55+.45*sin(t*(.6+z*2.)+z*60.))*smoothstep(.25,.8,u.y);
 vec2 k=vec2(q.x,q.y*1.75)*2.5+vec2(0.,2.);float N=nubes(k),N2=nubes(k+normalize(vec2(L.x-q.x,(L.y-q.y)*1.2)+.001)*.17);float alto=smoothstep(.02,.42,u.y);N*=mix(.45,1.,alto);
 float tapa=clamp(N*mix(.86,1.,max(llu,tor)),0.,1.);float asoma=(1.-tor)*(1.-smoothstep(.0,.9,llu)*.75);tapa*=1.-.52*exp(-d*13.)*asoma;float ver=1.-max(tapa*.60,max(llu*.62,tor));
 if(dia>.5){float I=ver*smoothstep(.040,.030,d);s+=vec3(1.,.86,.56)*(exp(-d*7.)*.62+exp(-d*24.)*.7)*mix(.35,1.,ver)*(1.-llu*.8)*(1.-tor);s=mix(s,vec3(1.,.965,.86),I);}
 else{float R=.047;vec2 m=(q-L)/R;float D=smoothstep(1.03,.97,length(m));float zz=sqrt(max(0.,1.-dot(m,m)));float an=(fase-.5)*6.28318;float il=smoothstep(-.10,.22,m.x*sin(an)*-1.+zz*cos(an));float cr=.80+.34*fb(m*2.1+4.)-.22*smoothstep(.5,.72,fb(m*1.3+9.));
  s+=vec3(.55,.66,.95)*(exp(-d*9.)*.20+exp(-d*26.)*.20)*mix(.45,1.,ver)*(1.-llu*.75)*(1.-tor)*(.35+.65*il);s=mix(s,vec3(.95,.95,.90)*cr*(.10+.92*il),D*ver*.97);}
 float som=clamp((N-N2)*1.5+.52,0.,1.);vec3 cl=mix(vec3(.205,.240,.325),vec3(.86,.90,.94),dia),os=mix(vec3(.062,.080,.130),vec3(.42,.49,.57),dia);float pes=max(max(llu*.75,tor),gris*.42);cl=mix(cl,cl*mix(.62,.50,tor),pes);os=mix(os,os*mix(.60,.42,tor),pes);
 vec3 C=mix(os,cl,som);C+=mix(vec3(.16,.19,.28),vec3(.30,.24,.14),dia)*exp(-d*5.)*(1.-pes)*(1.-N*.5);C=mix(C,C*vec3(1.30,.88,.72)+vec3(.12,.03,.02),oro*.6);s=mix(s,C,tapa*mix(.80,.96,gris));
 float R1=luz*tor*mix(.80,.48,dia);vec2 P=vec2((.25+.5*h(vec2(floor(t*.13),3.)))*as,.80);s+=vec3(.62,.68,1.)*R1*(exp(-distance(q,P)*2.6)*(.35+1.1*N)+.05);
 if(R1>.02){float se=floor(t*.13);float y=P.y-u.y;float bx=P.x+(n(vec2(u.y*7.,se))-.5)*.20+(n(vec2(u.y*24.,se+9.))-.5)*.055+(n(vec2(u.y*70.,se+4.))-.5)*.014;float dx=abs(q.x-bx);float lar=smoothstep(-.02,.03,y)*smoothstep(.46,.30,y);s+=vec3(.80,.85,1.)*R1*lar*(smoothstep(.0052,.0012,dx)*1.5+exp(-dx*48.)*.38);}
 float ll=0.;if(llu>.01){float A=mix(.62,.24,smoothstep(.5,1.,llu)),B=mix(1.7,2.9,llu);ll+=gota(q,mix(26.,17.,llu),B,A,1.)*.55;ll+=gota(q+.31,mix(38.,27.,llu),B*1.12,A*1.05,2.)*.45;ll+=gota(q+.67,mix(56.,42.,llu),B*1.2,A*1.1,3.)*.34;}s+=mix(vec3(.50,.60,.78),vec3(.80,.87,.95),dia)*ll*mix(.62,1.,llu)*(.60+R1);
 if(nev>.01){float f=0.;for(int i=0;i<4;i++){float K=float(i);vec2 w=q*(9.+K*6.);w.y+=t*(.55+K*.12);w.x+=sin(t*.35+K+floor(w.y))*.22;vec2 I=floor(w),O=fract(w)-.5;f+=step(h(I+K*9.),.40)*smoothstep(.095,.02,length(O-(vec2(h(I+1.),h(I+2.))-.5)*.6))*(.9-K*.17);}s+=f*.75*nev;}
 if(nie>.01){float f=fb(vec2(q.x*1.6+t*.02,q.y*3.4-t*.006));s=mix(s,mix(vec3(.14,.165,.21),vec3(.60,.65,.70),dia),nie*(.50+.45*f));}
 s*=1.-.16*smoothstep(.55,1.05,length(u-vec2(.5,.55)));s+=(h(gl_FragCoord.xy+fract(t))-.5)*.014;gl_FragColor=vec4(s,1.);}`;
let cv,gl,U={},E=null,raf=0,ult=0,t0=0,rayo=-9,prox=0,mal=false;const NOM=['r','alt','t','dia','oro','nub','llu','tor','nie','nev','fase','luz'],quieto=matchMedia('(prefers-reduced-motion:reduce)');
function crea(){cv=document.createElement('canvas');cv.id='cielo';cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return false;
 const sh=(k,x)=>{const s=gl.createShader(k);gl.shaderSource(s,x);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error('link');gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);NOM.forEach(x=>U[x]=gl.getUniformLocation(P,x));
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();mal=true;para();cv.remove();document.body.classList.remove('concielo')});document.body.prepend(cv);t0=performance.now()-Math.random()*3e5;return true}
// El cielo ocupa solo la parte de arriba, hasta donde termina la temperatura grande, y se va con la página al deslizar
let alto=0;function mide(){const c=document.querySelector('.hoyC'),w=document.documentElement.clientWidth,h=Math.max(200,Math.round((c?c.getBoundingClientRect().bottom+scrollY:innerHeight*.5)+34));alto=h;const V=Math.max(innerHeight,h),k=Math.min(1.5,Math.sqrt(140000/(w*h))),W=Math.round(w*k),H=Math.round(h*k);cv.style.height=h+'px';if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}gl.uniform1f(U.alt,h/V)}
function cuadro(a){const s=(a-t0)/1000;mide();
 // Relámpago: dos destellos suaves, espaciados entre 5 y 13 segundos
 if(E.tor&&!quieto.matches&&s>prox){rayo=s;prox=s+5+Math.random()*8}const x=s-rayo,luz=quieto.matches?.25:x<0||x>.9?0:Math.exp(-x*7)*.8+(x>.22?Math.exp(-(x-.22)*6)*.55:0);
 gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.t,s);gl.uniform1f(U.luz,luz);for(const k of['dia','oro','nub','llu','tor','nie','nev','fase'])gl.uniform1f(U[k],E[k]);gl.drawArrays(gl.TRIANGLES,0,3)}
function gira(a){raf=requestAnimationFrame(gira);if(a-ult<38||scrollY>alto&&alto)return;ult=a;cuadro(a)}
function para(){cancelAnimationFrame(raf);raf=0}
window.prendidoCielo=(c,dia,min,sa,po)=>{if(mal)return;try{if(!cv&&!crea()){mal=true;return}}catch(e){mal=true;cv?.remove();console.warn('cielo',e);return}
 const k=c>=95?'t':c>=85||c>=70&&c<80?'s':c>=50?'l':c>=45?'n':'c',cerca=[sa,po].filter(Number.isFinite).reduce((m,x)=>Math.max(m,Math.exp(-(((min-x)/38)**2))),0),lunar=((Date.now()/864e5-10962.76)/29.530588)%1;
 E={dia:dia?1:0,oro:k==='c'?cerca:cerca*.35,nub:k==='t'?1:k==='l'||k==='s'?.86:k==='n'?.55:c===0?.06:c===1?.26:c===2?.5:.74,llu:k==='t'?1:k==='l'?(c<58?.55:[61,80].includes(c)?.75:1):0,tor:k==='t'?1:0,nie:k==='n'?1:0,nev:k==='s'?1:0,fase:(lunar+1)%1};
 document.body.classList.add('concielo');cv.hidden=false;para();quieto.matches?cuadro(performance.now()):document.hidden||gira(performance.now())};
window.prendidoCieloFin=()=>{para();if(cv)cv.hidden=true;document.body.classList.remove('concielo')};
document.addEventListener('visibilitychange',()=>{if(!cv||cv.hidden||!E||quieto.matches)return;document.hidden?para():raf||gira(performance.now())})})();
