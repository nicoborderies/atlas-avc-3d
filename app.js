{
const $=i=>document.getElementById(i),V3=THREE.Vector3;
/* ---------- Langue ---------- */
// l'app est écrite en français ; en anglais, chaque texte affiché passe par le dictionnaire en.json
let LG='fr',EN=null;const TM=new Map,MISS=new Set,num=(x,d=1)=>x.toLocaleString(LG=='en'?'en-GB':'fr-FR',{maximumFractionDigits:d});
const PREFIXES={'\u2190 ':'\u2190 ','Isoler : ':'Isolate: ','Retour à ':'Back to ','Masquer ':'Hide ','Afficher ':'Show ','Artère : ':'Artery: ','Faisceau : ':'Tract: ','Région : ':'Region: ','Territoire : ':'Territory: ','À savoir : ':'Note: ','Études divergentes : ':'Divergent studies: ','Origine de la limite : ':'Source of the boundary: ','Volume dans l\'atlas : ':'Volume in the atlas: ','Chargement ':'Loading ','a. ':'a. '};
const REGLES=[[/^(.+), (gauche|droite)$/s,(m,a,b)=>tr(a)+', '+tr(b)],[/^(.+) \((\d+) % (du territoire|de la région)\)$/s,(m,a,n,k)=>tr(a)+' ('+n+'% of the '+(k[0]=='d'&&k[1]=='u'?'territory':'region')+')'],[/^(.+) ([GD])$/s,(m,a,b)=>tr(a)+' '+tr(b)],[/^Toutes les lésions \((\d+)\)$/,(m,n)=>'All lesions ('+n+')'],[/^(.+) \((\d+)\)$/s,(m,a,n)=>tr(a)+' ('+n+')'],[/^(\d+) %$/,(m,n)=>n+'%'],[/^(\d+) exemples d'AVC$/,(m,n)=>n+' stroke examples'],[/^Voir (\d+) de plus$/,(m,n)=>'See '+n+' more'],[/^Lésion (\d+)$/,(m,n)=>'Lesion '+n],[/^Scénario (\d+)$/,(m,n)=>'Scenario '+n],[/^chez le patient \((.+) mL une fois agrandie à la taille du cerveau modèle\)$/,(m,n)=>'in the patient ('+n+' mL once scaled to the template brain)'],[/^Chargement (.+) impossible\. .*$/,(m,a)=>'Could not load '+tr(a)+'. Check your connection, then try again.'],[/^(.+) :$/s,(m,a)=>tr(a)+':'],[/^(.+), (\d+) références$/s,(m,a,n)=>tr(a)+', '+n+' references']];
function tr(x){if(!EN||!x)return x;if(TM.has(x))return TM.get(x);const k=x.trim();let v=EN[k];if(v==null)for(const p in PREFIXES)if(k.startsWith(p)&&k.length>p.length){v=PREFIXES[p]+tr(k.slice(p.length));break}if(v==null)for(const[a,f]of REGLES){const m=a.exec(k);if(m){v=f(...m);break}}
if(v==null){v=k;if(/[a-zà-ÿ]{2}/i.test(k)&&!/^[xyz] = |^[\d.,]+ mL$|^, sub-/.test(k))MISS.add(k)}v=/^\s*/.exec(x)[0]+v+(k?/\s*$/.exec(x)[0]:'');TM.set(x,v);return v}
const ORI=new WeakMap,HORS='#dlg,.ref,.nv,.brut,script,style';
const loc1=(n,k,lire,ecrire)=>{let o=ORI.get(n);if(!o)ORI.set(n,o={});const c=lire();if(c==null)return;const src=o[k]&&o[k][1]===c?o[k][0]:c,t=tr(src);o[k]=[src,t];if(t!==c)ecrire(t)};
function loc(r){if(r.nodeType==3){if(!r.parentElement||r.parentElement.closest(HORS))return;loc1(r,'t',()=>r.data,t=>r.data=t);return}if(r.nodeType!=1||r.closest(HORS))return;for(const a of['title','aria-label'])if(r.hasAttribute(a))loc1(r,a,()=>r.getAttribute(a),t=>r.setAttribute(a,t));for(const c of[...r.childNodes])loc(c)}
const guet=new MutationObserver(L=>{for(const m of L)if(m.type=='childList')m.addedNodes.forEach(loc);else if(m.type=='characterData')loc(m.target);else loc1(m.target,m.attributeName,()=>m.target.getAttribute(m.attributeName),t=>m.target.setAttribute(m.attributeName,t));guet.takeRecords()});
async function langue(l){if(l=='en'&&!langue.D){try{langue.D=await(await fetch('en.json')).json()}catch(e){console.error(e);l='fr'}}LG=l;EN=l=='en'?langue.D:null;TM.clear();guet.disconnect();document.documentElement.lang=l;$('lg').value=l;document.title=tr('Atlas vasculaire et fonctionnel');loc(document.body);guet.takeRecords();if(EN)guet.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','aria-label']})}
$('lg').onchange=async()=>{const l=$('lg').value;try{localStorage.setItem('langue',l)}catch(e){}await langue(l);if(ready){ui();need()}};
/* ---------- Couleurs, noms courts et artères nourricières ---------- */
// territoire (identifiant du côté gauche ; le droit suit) : [couleur, étiquette courte, artères nourricières G]
const TER={1:['#ef8322','ACA corticale',[12,14]],3:['#ffc68a','Lenticulo-striées méd.',[12]],
5:['#8c97f2','Lenticulo-striées lat.',[7]],7:['#3c7dd4','ACM frontale',[7,19,20]],9:['#86bbef','ACM pariétale',[7,19,20]],11:['#2a57a6','ACM temporale',[7,19,20]],13:['#b9d8f6','ACM occipitale',[7,19,20]],15:['#5a5fd6','ACM insulaire',[7,19]],
17:['#93d6a4','ACP temporale',[3,22]],19:['#3da267','ACP occipitale',[3,22]],21:['#1c7550','Thalamus, mésencéphale',[3]],23:['#c5e6a6','Hippocampe',[3]],
33:['#ff74b4','Choroïdienne ant.',[32]],25:['#f0cc35','Tronc cérébral',[1,24]],27:['#17b6c3','ACS',[26]],35:['#d64fce','AICA',[28]],29:['#b2d42a','PICA',[30]],31:['#8d9aa5','Ventricule latéral',[]]};
const TGR=[['Cérébrale antérieure',[1,3]],['Cérébrale moyenne',[7,9,11,13,15,5]],['Carotide interne',[33]],['Cérébrale postérieure',[19,17,21,23]],['Vertébro-basilaire',[27,35,29,25]],['Repère, sans territoire',[31]]];
// artères : [couleur, étiquette, nom complet, identifiants D, G ou médian]
const ART=[['Circulation antérieure',[['#8f1424','CI C1-C5','Carotide interne C1-C5',[35,36]],['#dc2f42','CI C6-C7','Carotide interne C6-C7',[4,6]],['#cbb2e2','Ophtalmique','Ophtalmique',[33,34]],['#ff74b4','Choroïdienne ant.','Choroïdienne antérieure',[31,32]],['#ef8322','A1-A2','Cérébrale antérieure A1-A2',[11,12]],['#ffc68a','A3','Cérébrale antérieure A3',[13,14]],['#f4f0e6','ACoA','Communicante antérieure',[10]],['#3c7dd4','M1','Cérébrale moyenne M1',[5,7]],['#86bbef','M2','Cérébrale moyenne M2',[17,19]],['#b9d8f6','M3','Cérébrale moyenne M3',[18,20]]]],
['Circulation postérieure',[['#c08f22','Vertébrale','Vertébrale',[23,24]],['#f0cc35','Tronc basilaire','Tronc basilaire',[1]],['#b2d42a','PICA','Cérébelleuse postéro-inférieure (PICA)',[29,30]],['#d64fce','AICA','Cérébelleuse antéro-inférieure (AICA)',[27,28]],['#17b6c3','ACS','Cérébelleuse supérieure (ACS)',[25,26]],['#3da267','P1-P2','Cérébrale postérieure P1-P2',[2,3]],['#93d6a4','P3-P4','Cérébrale postérieure P3-P4',[21,22]],['#f4f0e6','ACoP','Communicante postérieure',[null,9]]]]];
const RGT={3:2,6:4,7:5,12:11,14:13,19:17,20:18,22:21,24:23,26:25,28:27,30:29,32:31,34:33,36:35}; // artère G vers D
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const T={},A={},Q={},F={};let FG=[],RG=[],REFS={}; // Q : régions fonctionnelles, RG : groupes, REFS : bibliographie
for(const k in TER)for(const s of[0,1]){const id=+k+s;T[id]={id,k:+k,side:s?'D':'G',col:TER[k][0],short:TER[k][1]+' '+'GD'[s],feed:TER[k][2].map(a=>s?(RGT[a]||a):a)}}
for(const[,L]of ART)for(const[c,s,n,ids]of L)ids.forEach((id,j)=>{if(id)A[id]={id,col:c,name:n,side:ids.length<2?'':'DG'[j],short:s+(ids.length<2?'':' '+'DG'[j])}});
/* ---------- État ---------- */
const HOME={img:'t1',brain:100,rOn:false,rMode:'peint',rOp:55,rLab:true,rv:[],fOn:false,fCol:'nom',fDen:matchMedia('(max-width:760px)').matches?35:60,fLab:true,fCut:false,fv:[],tOn:false,mode:'peint',tOp:50,tLab:true,aOn:false,aLab:true,aCut:false,tv:Object.keys(T).map(Number).filter(i=>i<31||i>32),av:Object.keys(A).map(Number),pos:[8,-8,6],cut:[-1,1,1],corner:true,lOn:false,les:null,lMode:'guide',lQ:'',lVue:'coupe',lCont:true,lRev:{},sc:null,scR:false,sel:null,cam:{az:-38,el:24,d:430,px:0,py:0}};
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const clone=o=>JSON.parse(JSON.stringify(o));let S=clone(HOME);
const tv=new Set,av=new Set,rv=new Set,fv=new Set,SET={t:tv,a:av,r:rv,f:fv},LES={},SCN={},OBJ={t:T,a:A,r:Q,f:F,l:LES,s:SCN};
let LSRC={};const sync=()=>{for(const k in SET){SET[k].clear();S[k+'v'].forEach(i=>SET[k].add(i))}};
/* ---------- Données ---------- */
let M;const vol={},R={ter:[],art:[],reg:[],fib:[],les:[]};
const wk=URL.createObjectURL(new Blob([`onmessage=async e=>{const{buf,m,k}=e.data;try{const b=new Uint8Array(buf),dv=new DataView(buf),parts=[];let p=8,W,H;
while(p<b.length){const n=dv.getUint32(p),t=String.fromCharCode(b[p+4],b[p+5],b[p+6],b[p+7]);if(t=='IHDR'){W=dv.getUint32(p+8);H=dv.getUint32(p+12)}if(t=='IDAT')parts.push(b.subarray(p+8,p+8+n));p+=n+12}
const[nx,ny,nz]=m.dim,c=m.colonnes,r=new Uint8Array(nx*ny*nz);let raw=new Uint8Array(W+1),o=new Uint8Array(W),pr=new Uint8Array(W),n=0,y=0;
const ligne=()=>{const f=raw[0];for(let x=0;x<W;x++){const v=raw[x+1],a=x?o[x-1]:0,u=pr[x];let q=0;if(f==1)q=a;else if(f==2)q=u;else if(f==3)q=(a+u)>>1;else if(f==4){const c=x?pr[x-1]:0,g=a+u-c,pa=Math.abs(g-a),pb=Math.abs(g-u),pc=Math.abs(g-c);q=pa<=pb&&pa<=pc?a:pb<=pc?u:c}o[x]=v+q}
const l=y/ny|0,yy=y%ny;for(let i=0;i<c;i++){const z=l*c+i;if(z<nz)r.set(o.subarray(i*nx,i*nx+nx),(z*ny+yy)*nx)}const t=pr;pr=o;o=t;y++};
const rd=new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate')).getReader();for(;;){const{done,value}=await rd.read();if(done)break;let i=0;while(i<value.length&&y<H){const q=Math.min(W+1-n,value.length-i);raw.set(value.subarray(i,i+q),n);n+=q;i+=q;if(n==W+1){ligne();n=0}}}
if(y<H)throw Error('image incomplète');
let occ=null,od=null;if(k=='t1'||k=='dwi'){od=[nx,ny,nz].map(x=>Math.ceil(x/8));const[a,b,d]=od,g=new Uint8Array(a*b*d);occ=new Uint8Array(a*b*d);for(let z=0,i=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++,i++)if(r[i]>8)g[((z>>3)*b+(y>>3))*a+(x>>3)]=1;
for(let z=0;z<d;z++)for(let y=0;y<b;y++)for(let x=0;x<a;x++){let v=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let l=-1;l<2;l++){const X=x+l,Y=y+j,Z=z+i;if(X>=0&&Y>=0&&Z>=0&&X<a&&Y<b&&Z<d&&g[(Z*b+Y)*a+X])v=255}occ[(z*b+y)*a+x]=v}}
postMessage({k,r,occ,od},[r.buffer])}catch(x){postMessage({k,err:String(x)})}}`],{type:'text/javascript'}));
async function bytes(f,cb){const r=await fetch(f);if(!r.ok)throw Error(f+' : '+r.status);if(!r.body)return r.arrayBuffer();const rd=r.body.getReader(),L=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;L.push(value);n+=value.length;cb&&cb(value.length)}const o=new Uint8Array(n);let p=0;for(const x of L){o.set(x,p);p+=x.length}return o.buffer}
async function loadVol(k,cb){const m=M.volumes[k],buf=await bytes(m.fichier,cb),w=new Worker(wk);
const d=await new Promise((ok,no)=>{w.onmessage=e=>e.data.err?no(Error(e.data.err)):ok(e.data);w.onerror=no;w.postMessage({buf,m,k},[buf])});w.terminate();
const t=new THREE.Data3DTexture(d.r,...m.dim),lin=!/^(ter|art|reg)/.test(k);t.format=THREE.RedFormat;t.type=THREE.UnsignedByteType;t.unpackAlignment=1;t.minFilter=t.magFilter=lin?THREE.LinearFilter:THREE.NearestFilter;t.needsUpdate=true;
// une image anatomique n'est lue que par la carte graphique : la copie en mémoire est libérée après l'envoi
if(lin)t.onUpdate=()=>{t.image.data=null;t.onUpdate=null};let oc=null;if(d.occ){oc=new THREE.Data3DTexture(d.occ,...d.od);oc.format=THREE.RedFormat;oc.unpackAlignment=1;oc.minFilter=oc.magFilter=THREE.NearestFilter;oc.needsUpdate=true}
vol[k]={t,oc,d:lin?null:d.r,dim:new V3(...m.dim),o:new V3(...m.origine),s:m.pas}}
const vide=g=>{for(const a of[...Object.values(g.attributes),g.index])a.onUpload(function(){this.array=null})};
const b64=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
async function loadMesh(f,kind,cb){const L=JSON.parse(new TextDecoder().decode(await bytes(f,cb)));
for(const m of L)mkMesh(m,kind)}
function mkMesh(m,kind){const q=b64(m.v,Uint16Array),P=new Float32Array(q.length);for(let i=0;i<q.length;i++){const j=i%3;P[i]=m.min[j]+q[i]/65535*(m.max[j]-m.min[j])}
const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(b64(m.i,Uint32Array),1));g.computeVertexNormals();vide(g);
const o=new THREE.Mesh(g,new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:MV,fragmentShader:MF,side:THREE.DoubleSide,uniforms:{...U,uC:{value:new V3},uId:{value:m.id/255},uKd:{value:{art:1,ter:2,reg:4,les:6}[kind]/255},uDim:{value:0},uDoCut:{value:kind!='art'&&kind!='les'}}}));
o.frustumCulled=false;o.userData.id=m.id;R[kind].push(o);SC[kind].add(o)}
// lésion : image recadrée (rouge) et masque (vert) dans une même texture ; le bord est prolongé d'un voxel pour l'interpolation
const LC=new Map;async function loadLes(id){if(!LC.has(id)){const J=await(await fetch('lesions/'+encodeURIComponent(id)+'.json')).json(),[nx,ny,nz]=J.d,v=new Uint8Array(await new Response(new Blob([b64(J.v,Uint8Array)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),d=new Uint8Array(v.length*2);
for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const i=(z*ny+y)*nx+x;if(v[i]){d[i*2]=v[i];d[i*2+1]=255;continue}let t=0,n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const w=v[i+(a*ny+b)*nx+c];if(w){t+=w;n++}}if(n)d[i*2]=t/n}
const t=new THREE.Data3DTexture(d,nx,ny,nz);t.format=THREE.RGFormat;t.type=THREE.UnsignedByteType;t.unpackAlignment=1;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;LC.set(id,{vol:{t,d:v,dim:new V3(nx,ny,nz),o:new V3(...J.o),s:1},m:J.m});
if(LC.size>6){const k=[...LC.keys()].find(k=>k!=S.les&&k!=id);LC.get(k).vol.t.dispose();LC.delete(k)}}
if(S.les!=id)return;const L=LC.get(id);for(const o of R.les){SC.les.remove(o);o.geometry.dispose();o.material.dispose()}R.les=[];vol.lesion=L.vol;vol.lesion.id=id;mkMesh({...L.m,id:0},'les');need()}
// tractogrammes : chaque fibre devient un ruban tourné vers la caméra, ombré comme un tube
async function loadFib(f,cb){const J=JSON.parse(new TextDecoder().decode(await bytes(f,cb)));const lo=J.min,hi=J.max;
for(const m of J.faisceaux){const q=b64(m.p,Uint16Array),L=b64(m.l,Uint16Array),n=q.length/3,X=new Float32Array(n*3),P=new Float32Array(n*6),D=new Int8Array(n*8),I=new Uint32Array((n-L.length)*6),E=new Uint32Array(L.length+1);
for(let i=0;i<q.length;i++)X[i]=lo[i%3]+q[i]/65535*(hi[i%3]-lo[i%3]);
let o=0,k=0;L.forEach((l,z)=>{for(let i=0;i<l;i++){const c=o+i,a=o+Math.max(0,i-1),b=o+Math.min(l-1,i+1),t=[0,1,2].map(j=>X[b*3+j]-X[a*3+j]),g=127/(Math.hypot(...t)||1);
for(let e=0;e<2;e++){for(let j=0;j<3;j++){P[c*6+e*3+j]=X[c*3+j];D[c*8+e*4+j]=t[j]*g}D[c*8+e*4+3]=e?127:-127}if(i<l-1){I.set([c*2,c*2+1,c*2+2,c*2+1,c*2+3,c*2+2],k);k+=6}}o+=l;E[z+1]=k});
const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('dir',new THREE.BufferAttribute(D,4,true));g.setIndex(new THREE.BufferAttribute(I,1));vide(g);
const x=new THREE.Mesh(g,new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:FBV,fragmentShader:FBF,side:THREE.DoubleSide,uniforms:{...U,uC:u(new V3),uId:u(m.id/255),uDim:u(0),uDoCut:u(false),uDirC:u(false),uW:u(L.length<60?2:1)}}));x.frustumCulled=false;x.userData={id:m.id,E,X,L};R.fib.push(x);SC.fib.add(x)}}
/* ---------- Shaders ---------- */
const CLIP=`uniform vec3 uPos;uniform vec3 uCut;uniform bool uCorner;uniform bool uPick;
bool clipped(vec3 p){vec3 s=(p-uPos)*uCut;bvec3 on=notEqual(uCut,vec3(0.));if(!any(on))return false;
if(uCorner)return(!on.x||s.x>0.)&&(!on.y||s.y>0.)&&(!on.z||s.z>0.);return(on.x&&s.x>0.)||(on.y&&s.y>0.)||(on.z&&s.z>0.);}
vec3 lit(vec3 c,vec3 n,vec3 v,vec3 up,vec3 rt,float sp){vec3 l=normalize(v+up*.75-rt*.55);float d=max(dot(n,l),0.),h=dot(n,up)*.5+.5;vec3 r=reflect(-l,n);return c*(.24+.2*h+.68*d)+sp*pow(max(dot(r,v),0.),28.);}
`;
const MV=`out vec3 vP;out vec3 vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const MF=`precision highp float;in vec3 vP;in vec3 vN;out vec4 o;uniform vec3 uC,uUp,uRt;uniform float uId,uKd,uDim;uniform bool uDoCut;`+CLIP+`
void main(){if(uDoCut&&clipped(vP))discard;if(uPick){o=vec4(uId,uKd,0.,1.);return;}vec3 v=normalize(cameraPosition-vP),n=normalize(vN);if(dot(n,v)<0.)n=-n;
vec3 c=mix(uC,vec3(.3),uDim);o=vec4(lit(c,n,v,uUp,uRt,.22*(1.-uDim)),1.);}`;
const FBV=`in vec4 dir;out vec3 vP,vN,vS,vD;uniform float uPx,uW;uniform bool uPick;void main(){vec3 v=normalize(cameraPosition-position),t=normalize(dir.xyz+1e-5),s=cross(t,v);s/=max(length(s),.05);
float w=uW*max(.32,uPx*distance(cameraPosition,position)*(uPick?1.:.75));vS=vec3(sign(dir.w),0.,0.);vD=t;vN=s;vP=position+s*sign(dir.w)*w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
const FBF=`precision highp float;in vec3 vP,vN,vS,vD;out vec4 o;uniform vec3 uC,uUp,uRt;uniform float uId,uDim;uniform bool uDoCut,uDirC;`+CLIP+`
void main(){if(uDoCut&&clipped(vP))discard;if(uPick){o=vec4(uId,5./255.,0.,1.);return;}vec3 v=normalize(cameraPosition-vP),n=normalize(normalize(vN)*vS.x+v*sqrt(max(0.,1.-vS.x*vS.x)));
vec3 c=uDirC?mix(vec3(.12),vec3(1.),abs(normalize(vD))):uC;o=vec4(lit(mix(c,vec3(.32),uDim),n,v,uUp,uRt,.12*(1.-uDim)),1.);}`;
const SAMP=`precision highp float;precision highp sampler3D;
uniform sampler3D uImg,uLab,uArt,uReg,uLes;uniform vec3 uEO,uED;uniform bool uEOn,uECt;uniform float uEK;uniform sampler2D uRL;uniform vec3 uRO,uRD;uniform float uROp;uniform bool uROn;uniform vec3 uIO,uID,uLO,uLD,uAO,uAD;uniform float uIS,uAS,uIso,uTOp;uniform vec2 uWin;uniform vec4 uTC[37],uAC[37];uniform bool uTOn;
float img(vec3 p){return texture(uImg,((p-uIO)/uIS+.5)/uID).r;}
vec2 les(vec3 p){vec3 q=(p-uEO+.5)/uED;if(!uEOn||any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return vec2(0.);return texture(uLes,q).rg;}
// vote pondéré des 8 voxels voisins : frontières nettes et lisses
int vote(sampler3D S,vec3 o,vec3 D,vec3 p){vec3 q=p-o,b=floor(q),f=q-b;if(any(lessThan(b,vec3(0.)))||any(greaterThanEqual(b+1.,D)))return 0;int L[8];float W[8];bool un=true;
for(int i=0;i<8;i++){ivec3 c=ivec3(i&1,(i>>1)&1,i>>2);vec3 w=mix(1.-f,f,vec3(c));W[i]=w.x*w.y*w.z;L[i]=int(texelFetch(S,ivec3(b)+c,0).r*255.+.5);if(L[i]!=L[0])un=false;}if(un)return L[0];
int r=0;float m=0.;for(int i=0;i<8;i++){float s=0.;for(int j=0;j<8;j++)if(L[j]==L[i])s+=W[j];if(s>m){m=s;r=L[i];}}return r;}
int near(sampler3D S,vec3 o,vec3 D,vec3 p){vec3 q=floor(p-o+.5);if(any(lessThan(q,vec3(0.)))||any(greaterThanEqual(q,D)))return 0;return int(texelFetch(S,ivec3(q),0).r*255.+.5);}
int lab(vec3 p){return vote(uLab,uLO,uLD,p);}
int reg(vec3 p){return vote(uReg,uRO,uRD,p);}
vec4 rcol(int i){return texelFetch(uRL,ivec2(i,0),0);}
// régions en aplat ; territoires en aplat, ou en contour si les régions sont affichées
vec3 paint(vec3 c,vec3 pr,vec3 pt,float sh,vec3 a,vec3 b,inout float k,inout int id){
if(uROn){int r=reg(pr);vec4 q=rcol(r);if(q.a>0.){c=mix(c,q.rgb*sh,q.a*uROp);k=4.;id=r;}}
if(uTOn){int t=lab(pt);vec4 q=uTC[t];if(q.a>0.){if(k==0.){k=2.;id=t;}if(uROn){bool e=false;for(int i=0;i<4;i++){int m=lab(pt+(i==0?a:i==1?-a:i==2?b:-b));if(m!=t&&m!=0)e=true;}if(e)c=mix(c,q.rgb*1.1,q.a);}else c=mix(c,q.rgb*sh,q.a*uTOp);}}return c;}
vec3 slice(vec3 p,float v,vec3 a,vec3 b,inout float k,inout int id){vec2 L=les(p);if(L.y>.5)v=L.x*uEK;float g=clamp((v-uWin.x)/(uWin.y-uWin.x),0.,1.);vec3 c=paint(vec3(g),p,p,.22+.95*g,a,b,k,id);if(uECt&&L.y>.5&&min(min(les(p+a*1.6).y,les(p-a*1.6).y),min(les(p+b*1.6).y,les(p-b*1.6).y))<.5)c=vec3(1.,.27,.2);return c;}
`;
const FV=`out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const RF=SAMP+CLIP+`in vec2 vU;out vec4 o;uniform mat4 uInv;uniform vec3 uCam,uUp,uRt;uniform sampler2D uAcol,uAdep,uBcol,uBdep;uniform bool uAOn,uBOn;uniform float uBr,uBOp;uniform highp sampler3D uOcc;uniform vec3 uOO;
// blocs de 8 mm, élargis d'un bloc : dans un bloc vide, rien à moins de 8 mm
bool creux(vec3 p){ivec3 i=ivec3(floor((p-uOO+.5)/8.)),D=textureSize(uOcc,0);if(any(lessThan(i,ivec3(0)))||any(greaterThanEqual(i,D)))return false;return texelFetch(uOcc,i,0).r<.5;}
vec3 wp(float z){vec4 h=uInv*vec4(vU*2.-1.,z*2.-1.,1.);return h.xyz/h.w;}
vec4 C=vec4(0.);float tA=1e9,tB=1e9;bool dA=false,dB=false,stop=false;vec4 pk=vec4(0.);
void add(vec3 c,float a){C+=vec4(c*a,a)*(1.-C.a);if(C.a>.985)stop=true;}
void hit(float k,float id,float t){if(pk.r==0.){float q=t/1000.*255.;pk=vec4(k/255.,id,floor(q)/255.,fract(q));}stop=true;}
void ev(float t){for(int i=0;i<2;i++){if(!dB&&tB<=t&&(dA||tB<=tA)&&!stop){dB=true;vec4 b=texture(uBcol,vU);if(uPick){if(!(uBOp<.6&&tA<1e8))hit(b.g*255.,b.r,tB);}else add(b.rgb,uBOp);}
if(!dA&&tA<=t&&!stop){dA=true;vec4 a=texture(uAcol,vU);if(uPick)hit(a.g*255.,a.r,tA);else add(a.rgb,1.);stop=true;}}}
void main(){vec3 d=normalize(wp(1.)-uCam);
if(uAOn){float z=texture(uAdep,vU).r;if(z<1.)tA=distance(wp(z),uCam);}if(uBOn){float z=texture(uBdep,vU).r;if(z<1.)tB=distance(wp(z),uCam);}
vec3 lo=uIO-1.,hi=uIO+uIS*uID+1.,i0=(lo-uCam)/d,i1=(hi-uCam)/d,mn=min(i0,i1),mx=max(i0,i1);float t0=max(max(mn.x,mn.y),max(mn.z,0.)),t1=min(mx.x,min(mx.y,mx.z));
if(t1>t0){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(uPick)j=.5;
float pt=t0,tp=t0,t=t0+j,pd=0.;bool was=clipped(uCam+d*t0);
for(int i=0;i<400&&!stop&&t<t1;i++,t+=1.){pt=tp;tp=t;vec3 p=uCam+d*t;if(creux(p)){was=clipped(p);pd=0.;t+=6.5;continue;}if(clipped(p)){was=true;pd=0.;continue;}
if(was){was=false;float a=pt,b=t;for(int k=0;k<8;k++){float m=(a+b)*.5;if(clipped(uCam+d*m))a=m;else b=m;}vec3 q=uCam+d*b;float v=img(q);
if(v>.06){ev(b);if(stop)break;int id=0;float k=0.;vec3 c=slice(q,v,uRt*.55,uUp*.55,k,id);if(uPick)hit(k>0.?k:3.,float(id)/255.,b);else add(c,1.);break;}}
float v=img(p);
if(v>uIso&&pd<=uIso&&uBr>0.){float a=max(pt,t0),b=t;for(int k=0;k<6;k++){float m=(a+b)*.5;if(img(uCam+d*m)>uIso)b=m;else a=m;}
ev(b);if(stop)break;vec3 q=uCam+d*b;float e=1.1;vec3 g=vec3(img(q+vec3(e,0,0))-img(q-vec3(e,0,0)),img(q+vec3(0,e,0))-img(q-vec3(0,e,0)),img(q+vec3(0,0,e))-img(q-vec3(0,0,e)));vec3 n=-normalize(g+1e-5);if(dot(n,d)>0.)n=normalize(n-d*dot(n,d)*1.02);
float dr=.8,dt=.8;if(uROn)for(int z=0;z<4&&reg(q-n*dr)==0;z++)dr+=1.3;if(uTOn)for(int z=0;z<2&&lab(q-n*dt)==0;z++)dt+=1.5;
float dn=smoothstep(uIso,.95,img(q-n*2.)),k=0.;int id=0;vec3 c=paint(vec3(.84,.81,.77)*(.62+.42*dn),q-n*dr,q-n*dt,.7+.35*dn,normalize(uRt-n*dot(uRt,n)+1e-4)*.6,normalize(uUp-n*dot(uUp,n)+1e-4)*.6,k,id);if(uEOn&&les(q-n*1.8).y>.4)c=mix(c,vec3(1.,.27,.2),.6);
if(uPick){if(uBr>=.995)hit(k>0.?k:3.,float(id)/255.,b);}
else{float ao=1.-.5*smoothstep(0.,1.1,(img(q+n*2.)+img(q+n*4.5)+img(q+n*8.))*.75);c=lit(c,n,-d,uUp,uRt,.05)*ao*1.12;
if(uBr>=.995)add(c,1.);else{float fr=pow(1.-max(dot(n,-d),0.),2.);add(c,uBr*mix(.3,1.,fr));}}}
else if(uBr<.995&&!uPick&&v>uIso){ev(t);if(stop)break;vec4 tc=uROn?rcol(near(uReg,uRO,uRD,p)):uTOn?uTC[near(uLab,uLO,uLD,p)]:vec4(0.);vec3 c=mix(vec3(clamp((v-uWin.x)/(uWin.y-uWin.x),0.,1.)),tc.rgb,tc.a*(uROn?uROp:uTOp));add(c,uBr*uBr*uBr*.25*v);}
pd=v;}}
if(!stop)ev(1e8);o=uPick?pk:vec4(C.rgb,C.a);}`;
const SF=SAMP+`in vec2 vU;out vec4 o;uniform vec3 uA,uBx,uBy,uN;uniform bool uAOn;uniform float uLw;
void main(){vec3 p=uA+uBx*vU.x+uBy*vU.y;float v=img(p);int id=0;float k=0.;vec3 c=v>.02?slice(p,v,normalize(uBx)*uLw,normalize(uBy)*uLw,k,id):vec3(0.);
if(uAOn)for(int k=-1;k<2;k++){vec3 q=floor((p+uN*float(k)*.5-uAO)/uAS+.5);if(all(greaterThanEqual(q,vec3(0.)))&&all(lessThan(q,uAD))){vec4 a=uAC[int(texelFetch(uArt,ivec3(q),0).r*255.+.5)];if(a.a>0.)c=mix(vec3(.3),a.rgb,a.a);}}o=vec4(c,1.);}`;
const BF=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uTx;void main(){o=texture(uTx,vU);}`;
/* ---------- Rendu ---------- */
let gl;try{gl=new THREE.WebGLRenderer({canvas:$('gl'),alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'})}catch(e){}
if(!gl||!gl.capabilities.isWebGL2){$('ld').textContent='La 3D ne peut pas démarrer : ce navigateur ou cet appareil ne propose pas WebGL 2. Essayez une version récente de Chrome, Edge, Firefox ou Safari.';throw Error('WebGL2 indisponible')}
gl.autoClear=false;gl.sortObjects=false;gl.setClearColor(0,0);
const v4=n=>Array.from({length:n},()=>new THREE.Vector4(0,0,0,0));
const u=v=>({value:v}),U={uPos:u(new V3),uCut:u(new V3),uCorner:u(false),uPick:u(false),uUp:u(new V3),uRt:u(new V3),uPx:u(.001)};
const UV={uImg:u(null),uLab:u(null),uArt:u(null),uIO:u(new V3),uID:u(new V3),uLO:u(new V3),uLD:u(new V3),uAO:u(new V3),uAD:u(new V3),uIS:u(1),uAS:u(.5),uIso:u(.4),uTOp:u(.6),uWin:u(new THREE.Vector2),uTC:u(v4(37)),uAC:u(v4(37)),uTOn:u(true),uAOn:u(true),uReg:u(null),uRL:u(null),uRO:u(new V3),uRD:u(new V3),uROp:u(.5),uROn:u(false),uLes:u(null),uEO:u(new V3),uED:u(new V3(1,1,1)),uEOn:u(false),uEK:u(1),uECt:u(true)};
const LUT=new THREE.DataTexture(new Uint8Array(1024),256,1);LUT.minFilter=LUT.magFilter=THREE.NearestFilter;LUT.needsUpdate=true;UV.uRL.value=LUT;const hasR=()=>!!vol.regions;
const dep=(w,h)=>{const t=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);t.minFilter=t.magFilter=THREE.NearestFilter;return t};
const rt=(d)=>{const r=new THREE.WebGLRenderTarget(4,4,{minFilter:d?THREE.NearestFilter:THREE.LinearFilter,magFilter:d?THREE.NearestFilter:THREE.LinearFilter,depthBuffer:!!d});if(d)r.depthTexture=dep(4,4);return r};
// la texture de profondeur est recréée à chaque changement de taille (three r160 ne sait pas la redimensionner)
const size=(r,w,h)=>{if(r.width==w&&r.height==h)return;r.depthTexture.dispose();r.setSize(w,h);r.depthTexture=dep(w,h)};
const jeu=()=>({a:rt(1),b:rt(1),c:rt(0)}),JM=jeu(),JF=jeu(),JP=jeu(),rs=rt(0);JP.c.texture.minFilter=JP.c.texture.magFilter=THREE.NearestFilter;
const SC={ter:new THREE.Scene,art:new THREE.Scene};SC.reg=SC.ter;SC.fib=new THREE.Scene;SC.les=new THREE.Scene;const lesOK=()=>S.lOn&&S.lMode!='scen'&&!!vol.lesion&&vol.lesion.id==S.les;const hasF=()=>R.fib.length>0;
const fs=(f,un)=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:FV,fragmentShader:f,uniforms:un,depthTest:false,depthWrite:false,blending:THREE.NoBlending});
const mR=fs(RF,{...U,...UV,uAOn:u(true),uInv:u(new THREE.Matrix4),uCam:u(new V3),uAcol:u(null),uAdep:u(null),uBcol:u(null),uBdep:u(null),uBOn:u(false),uBr:u(1),uBOp:u(1),uOcc:u(null),uOO:u(new V3)});
const mS=fs(SF,{...UV,uA:u(new V3),uBx:u(new V3),uBy:u(new V3),uN:u(new V3),uLw:u(.6)}),mB=fs(BF,{uTx:u(null)});
const tri=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),mR);tri.frustumCulled=false;const qs=new THREE.Scene;qs.add(tri);
const cam=new THREE.PerspectiveCamera(28,1,60,1100);
function full(m,t){tri.material=m;gl.setRenderTarget(t);gl.clear();gl.render(qs,cam)}
let W=1,H=1;
// place prise par la fiche : à droite sur grand écran, en bas sinon ; le cerveau est recentré dans le reste
const room=()=>{const c=$('card'),b=W<760;$('st').classList.toggle('sheet',b);return c.hidden?[0,0]:b?[0,c.offsetHeight+12]:[c.offsetWidth+18,0]};
function setCam(){const c=S.cam,a=c.az*Math.PI/180,e=c.el*Math.PI/180,ce=Math.cos(e),se=Math.sin(e),d=new V3(ce*Math.sin(a),ce*Math.cos(a),se),up=new V3(-se*Math.sin(a),-se*Math.cos(a),ce),r=new V3().crossVectors(up,d);
const[rw,rh]=room();cam.setViewOffset(W,H,rw/2,rh/2,W,H);const dist=c.d*Math.max(H/(H-rh),1.18*H/(W-rw)),tg=new V3(...(c.o||[0,-17,4])).addScaledVector(r,c.px).addScaledVector(up,c.py);cam.aspect=W/H;cam.updateProjectionMatrix();cam.up.copy(up);cam.position.copy(tg).addScaledVector(d,dist);cam.lookAt(tg);cam.updateMatrixWorld();
U.uUp.value.copy(up);U.uRt.value.copy(r);mR.uniforms.uCam.value.copy(cam.position);mR.uniforms.uInv.value.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse);return{d,up,r}}
function uni(){const sel=S.sel,sT=sel&&sel.k=='t'?sel.id:0,sR=sel&&sel.k=='r'?sel.id:0,sA=sel&&sel.k=='a'?[sel.id]:sT?T[sT].feed:null;
const sF=sel&&sel.k=='f'?sel.id:0,fOn=S.fOn&&hasF();for(const o of R.fib){const z=o.material.uniforms,id=o.userData.id,E=o.userData.E,dim=sF&&sF!=id;o.visible=fOn&&fv.has(id);z.uC.value.set(...rgb(F[id].col));z.uDim.value=dim?.85:0;z.uDoCut.value=S.fCut;z.uDirC.value=S.fCol=='dir';
o.geometry.setDrawRange(0,E[Math.max(1,Math.round((E.length-1)*S.fDen/100*(dim?.15:1)*(busy&&leger?.5:1)))])}const le=lesOK();UV.uEOn.value=le;UV.uECt.value=S.lCont;if(le){UV.uLes.value=vol.lesion.t;UV.uEO.value.copy(vol.lesion.o);UV.uED.value.copy(vol.lesion.dim);for(const o of R.les)o.material.uniforms.uC.value.set(1,.3,.23)}mR.uniforms.uAOn.value=S.aOn||fOn||le&&S.brain<100;
const rg=vol.regions||vol.territoires;UV.uReg.value=rg.t;UV.uRO.value.copy(rg.o);UV.uRD.value.copy(rg.dim);const rOn=S.rOn&&hasR(),dv=LUT.image.data;dv.fill(0);
for(const i in Q){const c=rgb(Q[i].col);dv.set([c[0]*255,c[1]*255,c[2]*255,rOn&&rv.has(+i)?(sR&&sR!=i?90:255):0],i*4)}LUT.needsUpdate=true;UV.uROn.value=rOn;UV.uROp.value=S.rMode=='vol'?Math.max(.5,S.rOp/100):S.rOp/100;
const dw=S.img=='dwi'&&!!vol.dwi,ba=dw?vol.dwi:vol.t1,im=!dw&&vol.t1hd&&!(busy&&leger)?vol.t1hd:ba;mR.uniforms.uOcc.value=ba.oc;mR.uniforms.uOO.value.copy(ba.o);UV.uImg.value=im.t;UV.uIO.value.copy(im.o);UV.uID.value.copy(im.dim);UV.uIS.value=im.s;UV.uIso.value=dw?.3:.42;UV.uWin.value.set(dw?.05:.2,dw?.98:1);if(lesOK()&&dw){UV.uWin.value.y=LSRC.sain*1.85;UV.uEK.value=LSRC.echelle}else UV.uEK.value=.9;
UV.uLab.value=vol.territoires.t;UV.uLO.value.copy(vol.territoires.o);UV.uLD.value.copy(vol.territoires.dim);const va=vol.arteres||vol.territoires;UV.uArt.value=va.t;UV.uAO.value.copy(va.o);UV.uAD.value.copy(va.dim);UV.uAS.value=va.s;
for(const i in T)UV.uTC.value[i].set(...rgb(T[i].col),S.tOn&&tv.has(+i)?(sT&&sT!=i?.4:1):0);
for(const i in A)UV.uAC.value[i].set(...rgb(A[i].col),S.aOn&&av.has(+i)?(sA&&!sA.includes(+i)?.35:1):0);
UV.uTOn.value=S.tOn;UV.uAOn.value=S.aOn&&!!vol.arteres;UV.uTOp.value=S.mode=='vol'?Math.max(.5,S.tOp/100):S.tOp/100;U.uPos.value.set(...S.pos);U.uCut.value.set(...S.cut);U.uCorner.value=S.corner&&S.cut.filter(x=>x).length>1;
for(const o of R.art){const a=UV.uAC.value[o.userData.id];o.visible=a.w>0;o.material.uniforms.uC.value.set(a.x,a.y,a.z);o.material.uniforms.uDim.value=a.w<1?.7:0;o.material.uniforms.uDoCut.value=S.aCut}
for(const o of R.ter){const a=UV.uTC.value[o.userData.id];o.visible=a.w>0&&S.mode=='vol';o.material.uniforms.uC.value.set(a.x,a.y,a.z);o.material.uniforms.uDim.value=a.w<1?.6:0}
for(const o of R.reg){const i=o.userData.id*4,w=dv[i+3];o.material.uniforms.uDoCut.value=Q[o.userData.id].grp!=PETIT;o.visible=w>0&&S.rMode=='vol';o.material.uniforms.uC.value.set(dv[i]/255,dv[i+1]/255,dv[i+2]/255);o.material.uniforms.uDim.value=w<255?.6:0}
const vT=S.tOn&&S.mode=='vol'&&R.ter.length>0,vR=rOn&&S.rMode=='vol'&&R.reg.length>0;mR.uniforms.uBr.value=S.brain/100;mR.uniforms.uBOp.value=Math.max(vT?S.tOp/100:0,vR?S.rOp/100:0);mR.uniforms.uBOn.value=vT||vR}
const lie=J=>{const m=mR.uniforms;m.uAcol.value=J.a.texture;m.uAdep.value=J.a.depthTexture;m.uBcol.value=J.b.texture;m.uBdep.value=J.b.depthTexture};
// surfaces (artères, fibres, lésion ; territoires, régions), puis le volume par-dessus
function geom(J,w,h,pick){const m=mR.uniforms;U.uPick.value=pick;U.uPx.value=2*Math.tan(cam.fov*Math.PI/360)/h;J.c.setSize(w,h);
if(m.uAOn.value){size(J.a,w,h);gl.setRenderTarget(J.a);gl.clear();if(S.aOn)gl.render(SC.art,cam);if(S.fOn&&hasF())gl.render(SC.fib,cam);if(lesOK()&&S.brain<100)gl.render(SC.les,cam)}
if(m.uBOn.value){size(J.b,w,h);gl.setRenderTarget(J.b);gl.clear();gl.render(SC.ter,cam)}lie(J)}
const px=x=>Math.max(2,Math.round(x)),un1=new Uint8Array(4),attend=()=>gl.getContext().readPixels(0,0,1,1,6408,5121,un1);
function pass(w,h,J,pick){geom(J,w=px(w),h=px(h),pick);full(mR,J.c);U.uPick.value=false}
const NQ=[.3,.42,.6,.85,1.1];let ready=false,dirty=0,qi=3,q=NQ[qi],vite=0,qf=1.5,idle,pick=null,frame=0,busy=false,tour=0,finMs=0,leger=false;try{leger=localStorage.getItem('leger')=='1'}catch(e){}if(leger)q=NQ[qi=2];
const need=(sl=true)=>{busy=true;tour++;$('an').style.opacity=0;if(sl)dirty|=2;dirty|=1;besoin();if(!frame)frame=requestAnimationFrame(draw);clearTimeout(idle);idle=setTimeout(fin,170)};
function ecran(){const dp=Math.min(devicePixelRatio||1,leger?1:2);if(gl.getPixelRatio()!=dp)gl.setPixelRatio(dp);const s=gl.getSize(new THREE.Vector2);if(s.x!=W||s.y!=H)gl.setSize(W,H,false)}
const montre=J=>{ecran();mB.uniforms.uTx.value=J.c.texture;full(mB,null)};
// échelle de l'image : celle de l'écran au moins, la même en mouvement et à l'arrêt ; seul le mode léger réduit la finesse
const natif=()=>Math.min(2,Math.max(1,devicePixelRatio||1)),plaf=()=>Math.sqrt(3e6/(W*H)),ech=()=>leger?Math.min(1,qf):Math.min(plaf(),Math.max(natif(),Math.min(qf,1.5)));let lent=0,dite=false;
function draw(){frame=0;if(!ready)return;const t=performance.now(),J=leger?JM:JF,e=leger?q:ech();uni();gizmo(setCam());J.c.scissorTest=false;pass(W*e,H*e,J,false);montre(J);attend();const dt=performance.now()-t;if(dirty&2)slices();dirty=0;
if(leger){if(dt>40){qi=Math.max(0,qi-(dt>90?2:1));vite=0}else if(dt<14){if(++vite>5){qi=Math.min(2,qi+1);vite=0}}else vite=0;q=NQ[qi]}
else{if(dt>30)qf=Math.max(natif(),qf*.85);lent=dt>120?lent+1:0;if(lent>7&&!dite){dite=true;$('bg').textContent='Rotation lente ? Essayez le mode léger, en bas du panneau.';setTimeout(dit,9000)}}}
// à l'arrêt : d'abord les étiquettes et la sélection, puis l'image fine par bandes, pour ne jamais bloquer la carte graphique
function fin(){if(!ready)return;busy=false;const n=++tour;uni();setCam();const w=W>>1,h=H>>1,b=new Uint8Array(w*h*4);pass(w,h,JP,true);gl.readRenderTargetPixels(JP.c,0,0,w,h,b);pick={w,h,b};labels();
const e=ech(),fw=px(W*e),fh=px(H*e),c=JF.c;let y=0,l=Math.min(fh,32),tot=0,pret=false;
const bande=()=>{if(n!=tour||!ready)return;const t0=performance.now();if(!pret){geom(JF,fw,fh,false);pret=true}lie(JF);
do{const t=performance.now(),k=Math.min(l,fh-y);c.scissorTest=true;c.scissor.set(0,y,fw,k);full(mR,c);attend();const dt=performance.now()-t;y+=k;tot+=dt;l=Math.max(8,Math.min(256,Math.round(k*Math.max(.4,Math.min(2,12/Math.max(dt,1))))))}while(y<fh&&performance.now()-t0<14);
c.scissorTest=false;if(y<fh)return requestAnimationFrame(bande);montre(JF);finMs=tot;if(tot>900)qf=Math.max(leger?.7:natif(),qf*.8);window.__net=n;hd()};requestAnimationFrame(bande)}
/* ---------- Coupes ---------- */
const AX=[{t:'Sagittale',i:0,a:[1e3,78,-74],x:[0,-190,0],y:[0,0,160],n:[1,0,0],r:190/160,c:['A','P','S','I'],s:['gauche',-1,'droite',1],rg:[-73,73]},
{t:'Coronale',i:1,a:[76,1e3,-74],x:[-152,0,0],y:[0,0,160],n:[0,1,0],r:152/160,c:['D','G','S','I'],s:['avant',1,'arrière',-1],rg:[-108,74]},
{t:'Axiale',i:2,a:[76,-112,1e3],x:[-152,0,0],y:[0,190,0],n:[0,0,1],r:152/190,c:['D','G','A','P'],s:['haut',1,'bas',-1],rg:[-72,83]}];
// coin de départ : bas gauche de l'image ; x négatif = la droite du patient est à gauche
const ORD=[2,1,0];
$('sl').innerHTML=ORD.map(k=>{const v=AX[k];return`<div class="cp"><div class="hd"><span>${v.t}</span><output id="o${k}"></output></div><div class="im" id="im${k}" style="width:min(100%,calc((33.3vh - 118px)*${v.r}))"><canvas id="c${k}" style="aspect-ratio:${v.r}"></canvas><b style="left:3px;top:46%">${v.c[0]}</b><b style="right:3px;top:46%">${v.c[1]}</b><b style="top:0;left:48%">${v.c[2]}</b><b style="bottom:0;left:48%">${v.c[3]}</b></div><input type="range" id="p${k}" aria-label="Position de la coupe ${v.t.toLowerCase()}" min="${v.rg[0]}" max="${v.rg[1]}" step="1"><div class="seg" id="k${k}"></div></div>`}).join('')+`<button class="sw" id="corner">Retirer seulement le coin commun</button>`;
const ctx=AX.map((_,k)=>$('c'+k).getContext('2d'));
const CR=[[],[],[]];function cross(v,k,c,w,h){const H0=CR[k]=[];if(!S.fOn||!hasF())return;const a=v.i,z=S.pos[a],ix=v.x.findIndex(z=>z),iy=v.y.findIndex(z=>z),d=Math.max(2,w/130);
for(const o of R.fib){const{id,X,L}=o.userData;if(!fv.has(id))continue;c.fillStyle=S.sel&&S.sel.k=='f'&&S.sel.id!=id?'#77777788':F[id].col;let p=0;const m=Math.ceil(L.length*S.fDen/100);
for(let f=0;f<m;f++){const e=p+L[f]-1;for(let i=p;i<e;i++){const A0=X[i*3+a]-z,B0=X[i*3+3+a]-z;if(A0*B0<=0&&A0!=B0){const t=A0/(A0-B0),x=X[i*3+ix]+t*(X[i*3+3+ix]-X[i*3+ix]),y=X[i*3+iy]+t*(X[i*3+3+iy]-X[i*3+iy]),x1=(x-v.a[ix])/v.x[ix],y1=1-(y-v.a[iy])/v.y[iy];c.fillRect(x1*w-d/2,y1*h-d/2,d,d);H0.push([x,y,id])}}p=e+1}}}
const nearF=(k,p)=>{const v=AX[k],ix=v.x.findIndex(z=>z),iy=v.y.findIndex(z=>z);let b=4,f=null;for(const[x,y,id]of CR[k]){const d=(x-p[ix])**2+(y-p[iy])**2;if(d<b){b=d;f=id}}return f?{k:'f',id:f}:null};
function slices(){AX.forEach((v,k)=>{const cv=$('c'+k),cw=cv.clientWidth;if(!cw)return;const w=Math.round(Math.min(700,cw*Math.min(2,devicePixelRatio||1))),h=Math.round(w/v.r);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
const m=mS.uniforms;m.uA.value.set(...v.a);m.uA.value.setComponent(v.i,S.pos[v.i]);m.uBx.value.set(...v.x);m.uBy.value.set(...v.y);m.uN.value.set(...v.n);m.uLw.value=Math.max(.5,170/w);rs.setSize(w,h);full(mS,rs);
const b=new Uint8Array(w*h*4),d=ctx[k].createImageData(w,h);gl.readRenderTargetPixels(rs,0,0,w,h,b);for(let y=0;y<h;y++)d.data.set(b.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);const c=ctx[k];c.putImageData(d,0,0);
cross(v,k,c,w,h);const ix=v.x.findIndex(z=>z),iy=v.y.findIndex(z=>z),X=(S.pos[ix]-v.a[ix])/v.x[ix]*w,Y=h-(S.pos[iy]-v.a[iy])/v.y[iy]*h;c.strokeStyle='#ffd84acc';c.lineWidth=Math.max(1,w/400);c.beginPath();c.moveTo(X,0);c.lineTo(X,h);c.moveTo(0,Y);c.lineTo(w,Y);c.stroke()})}
const mm=(k,e)=>{const v=AX[k],r=$('c'+k).getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=1-(e.clientY-r.top)/r.height,p=[...S.pos];for(let i=0;i<3;i++)if(i!=v.i)p[i]=v.a[i]+v.x[i]*x+v.y[i]*y;return p};
const setPos=p=>{p.forEach((x,i)=>S.pos[i]=Math.round(Math.min(AX[i].rg[1],Math.max(AX[i].rg[0],x))));curseurs();need()};
const here=(p,no)=>{const L=[];if(S.aOn&&!no&&vol.arteres){const a=at(vol.arteres,p);if(a&&av.has(a))return[{k:'a',id:a}]}if(S.rOn&&hasR()){const r=at(vol.regions,p);if(r&&rv.has(r))L.push({k:'r',id:r})}if(S.tOn){const t=at(vol.territoires,p);if(t&&tv.has(t))L.push({k:'t',id:t})}return L.length?L:null};
const at=(v,p)=>{const i=['x','y','z'].map((a,j)=>Math.round((p[j]-v.o[a])/v.s));if(i.some((x,j)=>x<0||x>=v.dim.getComponent(j)))return 0;return v.d[(i[2]*v.dim.y+i[1])*v.dim.x+i[0]]};
AX.forEach((v,k)=>{const c=$('c'+k);let dn=false;c.onpointerdown=e=>{if(!ready)return;dn=true;c.setPointerCapture(e.pointerId);const p=mm(k,e);if(lesOK()&&at(vol.lesion,p)){devoiler();ui()}setPos(p)};c.onpointerup=c.onpointercancel=()=>dn=false;
c.onpointermove=e=>{if(!ready)return;const p=mm(k,e);if(dn)return setPos(p);{const f=nearF(k,p),L=here(p)||[];tip(e,f||L.length?[...(f?[f]:[]),...L]:null)}};c.onpointerleave=()=>tip();
c.addEventListener('wheel',e=>{if(!ready||e.ctrlKey)return;e.preventDefault();const p=[...S.pos];p[v.i]-=Math.sign(e.deltaY);setPos(p)},{passive:false});$('p'+k).oninput=e=>{const p=[...S.pos];p[v.i]=+e.target.value;setPos(p)}});
/* ---------- Étiquettes et repère ---------- */
const nm=o=>o.k=='a'?A[o.id].name+(A[o.id].side?(A[o.id].side=='G'?', gauche':', droite'):''):(OBJ[o.k][o.id].name||OBJ[o.k][o.id].short)+({G:', gauche',D:', droite'}[OBJ[o.k][o.id].side]||'');
function labels(){const g={},{w,h,b}=pick;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const k=b[i];if(k!=1&&k!=2&&k!=4&&k!=5)continue;const id=b[i+1];if(!(k==1?S.aLab:k==2?S.tLab:k==5?S.fLab:S.rLab)||!id)continue;const z=g[k*256+id]||(g[k*256+id]={k,id,n:0,x:0,y:0,d:1e9});z.n++;z.x+=x;z.y+=y}
for(const z of Object.values(g)){z.x/=z.n;z.y/=z.n}
for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const z=b[i]&&g[b[i]*256+b[i+1]];if(z){const d=(x-z.x)**2+(y-z.y)**2;if(d<z.d){z.d=d;z.X=x*2+1;z.Y=H-y*2-1}}}
const nar=W<560,top=nar?100:56,bot=H-(nar?20:12)-($('ly').offsetHeight&&$('card').hidden?48:0),gap=nar?17:20,cap=Math.min(nar?5:30,Math.floor((bot-top-(nar?0:90))/gap));
const[rw,rh]=room(),X0=(W-rw)/2,mx=s=>bot-rh-(s<0&&!nar&&!rh?100:8);
const all=Object.values(g).filter(z=>z.n>=(z.k==1||z.k==5?6:z.k==4&&Q[z.id].grp==PETIT?5:40));let out='';
for(const s of[-1,1]){let L=all.filter(z=>(z.X<X0?-1:1)==s).sort((a,c)=>c.n*(c.k==1?12:1)-a.n*(a.k==1?12:1)).slice(0,Math.max(0,Math.min(cap,Math.floor((mx(s)-top)/gap)))).sort((a,c)=>a.Y-c.Y);if(!L.length)continue;
const mxY=mx(s);let y=top+8;for(const z of L){z.L=Math.max(y,z.Y);y=z.L+gap}
let lim=mxY;for(let i=L.length-1;i>=0;i--){if(L[i].L>lim)L[i].L=lim;lim=L[i].L-gap}
const ex=X0+s*Math.min(X0-12,nar?1e4:Math.max(300,H*.62));
for(const z of L){const o={1:A,2:T,4:Q,5:F}[z.k][z.id],lb0=(z.k==1&&S.tLab&&S.tOn&&/^(PICA|AICA|ACS|Chor)/.test(o.short)?'a. ':'')+o.short,lb=tr(lb0),tw=lb.length*(nar?6.7:7.4)+6,p=`M${ex-s*tw} ${z.L}L${ex-s*(tw+10)} ${z.L}L${z.X} ${z.Y}`;out+=`<path d="${p}"/><path d="${p}"/><circle cx="${z.X}" cy="${z.Y}" r="4" fill="${o.col}"/><text x="${ex}" y="${z.L+5}" text-anchor="${s<0?'start':'end'}">${lb}</text>`}}
$('an').innerHTML=out;$('an').style.opacity=1}
function gizmo({d,up,r}){$('gz').innerHTML=[['G',-1,0,0],['D',1,0,0],['A',0,1,0],['P',0,-1,0],['S',0,0,1],['I',0,0,-1]].map(([t,x,y,z])=>{const v=new V3(x,y,z);return{t,X:v.dot(r)*32,Y:-v.dot(up)*32,z:v.dot(d)}}).sort((a,b)=>a.z-b.z).map(o=>`<g opacity="${o.z<-.2?.4:1}"><line x2="${o.X*.72}" y2="${o.Y*.72}" stroke="#aeaaa2"/><text x="${o.X}" y="${o.Y}">${o.t}</text></g>`).join('')}
function tip(e,o){const t=$('tip');if(!o){t.style.display='none';return}o=Array.isArray(o)?o:[o];t.replaceChildren(...o.map(x=>{const d=document.createElement('div');d.textContent=({a:'Artère : ',l:'',f:'Faisceau : ',t:o.length>1?'Territoire : ':'',r:o.length>1?'Région : ':''})[x.k]+nm(x);return d}));if(EN)loc(t);t.style.display='block';t.style.position='fixed';const w=t.offsetWidth;t.style.left=Math.max(4,Math.min(innerWidth-w-6,e.clientX+14))+'px';t.style.top=Math.max(4,e.clientY-36)+'px'}
/* ---------- Interaction 3D ---------- */
const st=$('gl'),pt=new Map;let mv=0,last=null;
const ptAt=(o,e)=>{const r=st.getBoundingClientRect(),d=new V3((e.clientX-r.left)/W*2-1,1-(e.clientY-r.top)/H*2,.5).unproject(cam).sub(cam.position).normalize(),p=cam.position.clone().addScaledVector(d,o.t+1);return[p.x,p.y,p.z]};
const under=e=>{const o=under0(e);if(!S.rOn||o&&(o.k=='l'||o.k=='a'||o.k=='f'||o.k=='r'&&Q[o.id].grp==PETIT)||!pick||busy)return o;const r=st.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,cx=X/2|0,cy=pick.h-1-(Y/2|0),R0=e.pointerType=='touch'?11:4;let m=R0*R0+1,f=o;for(let y=Math.max(0,cy-R0);y<=Math.min(pick.h-1,cy+R0);y++)for(let x=Math.max(0,cx-R0);x<=Math.min(pick.w-1,cx+R0);x++){const i=(y*pick.w+x)*4,b=pick.b,d=(x-cx)**2+(y-cy)**2;if(d<m&&b[i]==4&&Q[b[i+1]].grp==PETIT){m=d;f={k:'r',id:b[i+1],t:(b[i+2]+b[i+3]/255)/255*1000,x:X,y:Y}}}return f};
const under0=e=>{if(!pick||busy)return null;const r=st.getBoundingClientRect(),cx=(e.clientX-r.left)/2|0,cy=pick.h-1-((e.clientY-r.top)/2|0);let f=null;for(let k=0;k<9;k++){const x=cx+[0,1,-1,0,0,1,1,-1,-1][k],y=cy+[0,0,0,1,-1,1,-1,1,-1][k];if(x<0||y<0||x>=pick.w||y>=pick.h)continue;const i=(y*pick.w+x)*4,b=pick.b;if(!b[i])continue;const o={k:{1:'a',2:'t',4:'r',5:'f',6:'l'}[b[i]]||'b',id:b[i+1],t:(b[i+2]+b[i+3]/255)/255*1000,x:e.clientX-r.left,y:e.clientY-r.top};if(b[i]==6)o.id=S.les;if(b[i]==1||b[i]==5||b[i]==6)return o;f=f||o}return f};
st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);mv=0;tip()};
st.onpointermove=e=>{const p=pt.get(e.pointerId);if(!p){const o=under(e);tip(e,o&&o.k!='b'?(S.rOn&&S.tOn&&(o.k=='r'||o.k=='t')&&S.brain>99?here(ptAt(o,e))||o:o):null);return}
const dx=e.clientX-p[0],dy=e.clientY-p[1],c=S.cam;mv+=Math.abs(dx)+Math.abs(dy);if(mv<4)return;const pan=(a,b)=>{const k=c.d*Math.max(1,1.18*H/W)*.5/H;c.px=Math.max(-90,Math.min(90,c.px-a*k));c.py=Math.max(-90,Math.min(90,c.py+b*k))};
if(pt.size==2){const o=[...pt].find(([i])=>i!=e.pointerId)[1],l0=Math.hypot(p[0]-o[0],p[1]-o[1]),l1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);zoom(l0/Math.max(20,l1));pan(dx/2,dy/2)}
else if(e.shiftKey||e.buttons&6)pan(dx,dy);else{c.az+=dx*.4*(c.el>90||c.el<-90?-1:1);c.el=Math.max(-90,Math.min(90,c.el+dy*.4))}pt.set(e.pointerId,[e.clientX,e.clientY]);need(false)};
st.onpointerup=e=>{pt.delete(e.pointerId);if(mv<4&&ready&&!busy){const o=under(e);last=o&&ptAt(o,e);if(o&&(o.k=='l'||lesOK()&&S.brain>99&&at(vol.lesion,last)))devoiler();else if(S.lOn&&S.lMode=='scen'&&!S.scR);else S.sel=o&&o.k!='b'?{k:o.k,id:o.id}:null;ui();need()}};st.onpointercancel=e=>pt.delete(e.pointerId);st.onpointerleave=()=>tip();st.oncontextmenu=e=>e.preventDefault();
st.ondblclick=()=>{if(last)setPos(last)}; // point retenu au premier clic : l'ouverture de la fiche recentre la vue
const zoom=f=>{S.cam.d=Math.max(80,Math.min(700,S.cam.d*f))};
st.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.002));need(false)},{passive:false});
st.onkeydown=e=>{const k={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];if(k){S.cam.az+=k[0];S.cam.el=Math.max(-90,Math.min(90,S.cam.el+k[1]))}else if(e.key=='+'||e.key=='=')zoom(.92);else if(e.key=='-')zoom(1.09);else return;e.preventDefault();need(false)};
/* ---------- Panneau ---------- */
const btn=(t,f,p)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;if(p!=null)b.setAttribute('aria-pressed',!!p);return b},seg=(id,L,v,f)=>$(id).replaceChildren(...L.map(([k,t])=>btn(t,()=>{f(k);upd()},k===v))),upd=()=>{ui();need()};
const VW=[['Face',0,0],['Dos',180,0],['Gauche',-90,0],['Droite',90,0],['Dessus',180,90],['Dessous',0,-90]];
$('vw').append(...VW.map(([t,a,e])=>btn(t,()=>{Object.assign(S.cam,{az:a,el:e,px:0,py:0});need(false)})));
const ter=(...k)=>k.flatMap(i=>[i,i+1]),ALLA=HOME.av;
const reg=(...k)=>k.flatMap(i=>[i,i+1]),PRE=[['Polygone de Willis',{brain:12,tOn:false,aOn:true,aLab:true,av:ALLA,cut:[0,0,0],cam:{az:-14,el:-38,d:300,px:0,py:-8}}],
['Territoires corticaux',{brain:100,mode:'peint',tOp:72,tOn:true,tLab:true,aOn:false,tv:HOME.tv,cut:[0,0,0],cam:{az:-62,el:14,d:430,px:0,py:0}}],
['Fosse postérieure',{brain:12,mode:'vol',tOp:45,tOn:true,tLab:true,aOn:true,aLab:true,tv:ter(25,27,29,35),av:[1,23,24,25,26,27,28,29,30],cut:[0,0,0],cam:{az:-28,el:-12,d:255,px:20,py:-44}}],
['Choroïdienne antérieure',{brain:12,mode:'vol',tOp:85,tOn:true,tLab:true,aOn:true,aLab:true,tv:ter(33),av:[4,5,6,7,31,32,35,36],pos:[24,-22,-2],cut:[0,1,0],corner:false,cam:{az:-24,el:14,d:290,px:0,py:-10}}],
['Territoires profonds',{brain:12,mode:'vol',tOp:90,tOn:true,tLab:true,aOn:false,tv:ter(3,5,15,21,23,33),cut:[0,0,0],cam:{az:-42,el:18,d:290,px:0,py:0}}]];
const PRER=[['Aires du langage',{brain:100,rOn:true,rMode:'peint',rOp:65,rLab:true,tOn:false,aOn:false,rv:[5,11,27,29,35,37,39],cut:[0,0,0],cam:{az:-90,el:8,d:430,px:0,py:0}}],['Motricité et sensibilité',{brain:100,rOn:true,rMode:'peint',rOp:65,rLab:true,tOn:false,aOn:false,rv:reg(1,3,5,7,21,23),cut:[0,0,0],cam:{az:-70,el:44,d:430,px:0,py:0}}],...[['Cortex visuels',reg(47,49,45,41),{az:-140,el:14,d:380}],['Cortex auditifs',reg(33,35),{az:-62,el:26,d:380}],['Régions sensorielles',reg(23,33,47,21,49,45,41),{az:-120,el:24,d:430}],['Régions associatives',reg(11,13,25,27,29,31,35,39,37),{az:-90,el:16,d:430}]].map(([t,rv,c],i)=>[t,{brain:i<2?12:100,rOn:true,rMode:i<2?'vol':'peint',rOp:65,rLab:true,tOn:false,aOn:false,rv,cut:[0,0,0],cam:{px:0,py:0,...c}}])];
const PREG=()=>[['Cervelet','Cervelet',{az:180,el:12,d:330,px:0,py:-30}],[PETIT,PETIT,{az:-105,el:10,d:170,px:0,py:0,o:[0,-32,-34]},{brain:100,cut:[-1,0,0],pos:[0,-36,-34]}]].map(([t,g,cam,plus])=>[t,{brain:12,rOn:true,rMode:'vol',rOp:80,rLab:true,tOn:false,aOn:false,cut:[0,0,0],...plus,cam,rv:Object.values(Q).filter(q=>q.grp==g).map(q=>q.id)}]).filter(p=>p[1].rv.length);
const pres=(h,L)=>{const d=el('div',null,'chips');$('pre').append(el('h3',h),d);d.append(...L.map(([t,o])=>btn(t,()=>{Object.assign(S,{rOn:false,fOn:false,lOn:false,...clone(o),sel:null});for(const k of['tv','av','rv','fv'])if(o[k]){SET[k[0]].clear();o[k].forEach(i=>SET[k[0]].add(i))}upd()})))};pres('Artères et territoires',PRE);
const PREF=J=>{const w=t=>J.filter(f=>t.test(f.nom)).map(f=>f.id),L=[['Voie motrice',/corticospinal|corticobulbaire/i,{az:-25,el:8}],['Voie sensitive',/lemnisque/i,{az:-25,el:8}],['Radiations optiques',/radiations? optiques?/i,{az:180,el:55}],['Langage',/arqu|longitudinal sup|fronto-occipital|uncin|frontal oblique|aslant/i,{az:-90,el:8},'G'],['Corps calleux',/corps calleux/i,{az:-60,el:35}],['Cervelet',/cérébelleux|dentato/i,{az:-125,el:5}]];return L.map(([t,x,c,s])=>[t,{fOn:true,fDen:100,fLab:true,tOn:false,aOn:false,brain:12,cut:[0,0,0],cam:{d:400,px:0,py:0,...c},fv:w(x).filter(i=>!s||F[i].side==s)}]).filter(p=>p[1].fv.length)};
const setMode=(m,f='mode')=>{if(m=='vol'&&S[f]!='vol'&&S.brain>40)S.brain=12;if(m=='peint'&&S[f]!='peint'&&S.brain<40)S.brain=100;S[f]=m};
let cut0=null;const layer=k=>{const on=S[k+'On']=!S[k+'On'];if(k=='f'){if(S.sel&&S.sel.k=='f'&&!on)S.sel=null;if(on){if(S.brain>30)S.brain=12;if(S.cut.some(c=>c)){cut0=S.cut;S.cut=[0,0,0]}}else{if(!S.aOn&&!['mode','rMode'].some(m=>S[m]=='vol'))S.brain=100;if(cut0&&!S.cut.some(c=>c))S.cut=cut0;cut0=null}return}if(S.sel&&S.sel.k==k&&!on)S.sel=null;const f={t:'mode',r:'rMode'}[k];if(!on&&f&&S[f]=='vol'){S[f]='peint';if(!S.aOn&&!S.fOn)S.brain=100}if(on&&k=='a'&&S.brain>99&&!S.tOn&&!S.rOn)S.brain=25;if(!on&&k=='a'&&!S.fOn&&S.brain<100&&!['mode','rMode'].some(m=>S[m]=='vol'))S.brain=100};
const flip=(s,ids)=>{const on=ids.every(i=>s.has(i));ids.forEach(i=>on?s.delete(i):s.add(i))};
function list(box,groups,s,k,O){box.replaceChildren(...groups.flatMap(([t,L])=>{const ids=L.flatMap(r=>r.ids.filter(x=>x)),h=document.createElement('div');h.className='gr';h.append(t,btn(ids.every(i=>s.has(i))?'tout masquer':'tout afficher',()=>{flip(s,ids);upd()}));
return[h,...L.map(r=>{const d=document.createElement('div'),c=document.createElement('i'),sp=document.createElement('span'),ids=r.ids.filter(x=>x);d.className='row';c.style.background=r.col;
const f=ids.find(i=>s.has(i))||ids[0],n=btn(r.name,()=>{const on=S.sel&&S.sel.k==k&&ids.includes(S.sel.id);if(on)S.sel=null;else{s.add(f);S[k+'On']=true;S.sel={k,id:f}}upd()},S.sel&&S.sel.k==k&&ids.includes(S.sel.id));n.className='nm';
sp.append(...ids.map(i=>{const side=O[i].side,b=btn(side||'M',()=>{flip(s,[i]);upd()},s.has(i));b.setAttribute('aria-label',(s.has(i)?'Masquer ':'Afficher ')+nm({k,id:i}));return b}));d.append(c,n,sp);return d})]}))}
function isolate(){const s=S.sel;S.brain=Math.min(S.brain,12);if(s.k!='f')S.fOn=false;if(s.k=='t'){tv.clear();tv.add(s.id);av.clear();T[s.id].feed.forEach(i=>av.add(i));S.tOn=S.aOn=true;S.rOn=false;setMode('vol')}else if(s.k=='f'){fv.clear();fv.add(s.id);S.fOn=true;S.fDen=100;S.tOn=S.rOn=S.aOn=false;S.brain=12}else if(s.k=='r'){rv.clear();rv.add(s.id);S.rOn=true;S.tOn=false;setMode('vol','rMode')}else{av.clear();av.add(s.id);S.aOn=true;S.tOn=S.rOn=false;S.brain=12}S.cut=[0,0,0];if(s.k=='r'&&Q[s.id].grp==PETIT){const o=barycentre(s.id),g=o[0]<0?-1:1;Object.assign(S,{brain:100,cut:[g,0,0],pos:[0,...o.slice(1).map(Math.round)],cam:{az:g*105,el:10,o,d:150,px:0,py:0}})}upd()}
function barycentre(id){const v=vol.regions,{x:nx,y:ny}=v.dim,c=[0,0,0];let n=0;for(let i=0;i<v.d.length;i++)if(v.d[i]==id){n++;c[0]+=i%nx;c[1]+=(i/nx|0)%ny;c[2]+=i/(nx*ny)|0}return n?c.map((a,i)=>a/n*v.s+v.o.getComponent(i)):[0,-17,4]}
// aller-retour : ouvre la structure liée, isolée ; le retour rend exactement la vue précédente
let HIST=[];const cle=s=>s?s.k+s.id:'',lien=(k,id)=>{const h=HIST[HIST.length-1];if(h&&h.to==cle(S.sel)&&cle(h.S.sel)==k+id)return retour();if(!h||h.to!=cle(S.sel))HIST=[];const c=clone({...S,sets:Object.fromEntries(Object.entries(SET).map(([k,s])=>[k,[...s]]))});;const lz=k=='l'||'ls'.includes(S.sel.k);if(!lz)delete c.img;if(!lz&&!(k=='r'&&Q[id].grp==PETIT)&&!S.cam.o){delete c.cam;delete c.pos}if(lz&&k!='l')S.cam=clone(HOME.cam);else if(S.cam.o&&!(k=='r'&&Q[id].grp==PETIT))S.cam={...S.cam,o:undefined,d:HOME.cam.d,px:0,py:0};HIST.push({S:c,to:k+id});S.sel={k,id};if(k=='l'){if(S.lMode=='scen')S.lMode='guide';ouvrir(id);upd()}else isolate()},

retour=()=>{const{sets,...o}=HIST.pop().S;Object.assign(S,o);for(const k in sets){SET[k].clear();sets[k].forEach(i=>SET[k].add(i))}if(S.lOn&&S.les)loadLes(S.les);upd()},
puceL=(k,id)=>{const b=btn('',()=>lien(k,id)),i=el('i');i.style.background=OBJ[k][id].col;b.append(i,OBJ[k][id].short);b.title='Isoler : '+nm({k,id});return b};
// territoires liés à une structure, et inversement
const artT=id=>Object.values(T).filter(t=>t.feed.includes(id)).map(t=>t.id);
const parF=t=>Object.values(F).filter(f=>f.col&&hasF()).map(f=>[f.id,(part(f.id).find(x=>x[0]==t)||[0,0])[1]]).filter(x=>x[1]>=.1).sort((a,b)=>b[1]-a[1]).slice(0,6);
const noyT=t=>{const L=Object.values(Q).filter(q=>q.grp==PETIT&&(over(vol.regions,q.id,vol.territoires,1)[0]||[])[0]==t);if(!L.length)return[];const d=el('div',null,'chips nav');d.append(...L.map(q=>puceL('r',q.id)));return[el('h4','Noyaux des nerfs crâniens'),d]};
/* ---------- Lésions ---------- */
// lésions qui touchent une structure, de la plus à la moins concernée
const lesDe=(k,id)=>Object.values(LES).map(l=>[l.id,((l[k]||[]).find(x=>x[0]==id)||[])[1]]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
const filtre=()=>S.lQ?lesDe(S.lQ[0],+S.lQ.slice(1)):Object.keys(LES);
let sac=[];const hasard=()=>{if(!sac.length)sac=Object.keys(LES).filter(i=>i!=S.les).map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);return sac.pop()||S.les};
function vueLes(){const l=LES[S.les];S.pos=[...l.c];if(S.lVue=='coupe')Object.assign(S,{brain:100,cut:[0,0,-1],cam:{az:0,el:-62,d:400,px:0,py:0}});else Object.assign(S,{brain:12,cut:[0,0,0],cam:clone(HOME.cam)})}
function ouvrir(id){Object.assign(S,{lOn:true,les:id,img:'dwi',tOn:false,aOn:false,rOn:false,fOn:false,lRev:{},sel:{k:'l',id}});vueLes();loadLes(id).catch(e=>{console.error(e);$('bg').textContent='Cette lésion n\'a pas pu être chargée.'})}
const aller=id=>{const h=HIST[HIST.length-1];if(h&&h.to==cle(S.sel))h.to='l'+id;ouvrir(id);upd()};
// scénarios : un tableau clinique, le territoire se dévoile au clic
let sacS=[],SAV={};const hasardS=()=>{if(!sacS.length)sacS=Object.keys(SCN).filter(i=>i!=S.sc).map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);return sacS.pop()||S.sc},sansT=()=>{S.tOn=S.aOn=false;S.mode='peint';for(const k of['t','a']){SET[k].clear();HOME[k+'v'].forEach(i=>SET[k].add(i))}};
function scenario(id,garde){sansT();Object.assign(S,{lOn:true,lMode:'scen',sc:id,scR:!!garde,rOn:false,fOn:false,brain:100,cut:[...HOME.cut],pos:[...HOME.pos],corner:true,cam:clone(HOME.cam),sel:{k:'s',id}})}
function devoileS(){const L=SCN[S.sc].reponse;S.scR=true;tv.clear();av.clear();for(const i of L){tv.add(i);T[i].feed.forEach(a=>av.add(a))}Object.assign(S,{tOn:true,aOn:true,mode:'vol',tOp:Math.max(S.tOp,70),brain:12,cut:[0,0,0]});ui();centre({k:'t',id:L[0]})}
const modes=()=>{const m=el('div',null,'seg');m.append(...[['guide','Guidé'],['alea','Aléatoire'],...(Object.keys(SCN).length?[['scen','Scénarios']]:[])].map(([k,t])=>btn(t,()=>{if(S.lMode==k)return;if(k=='scen')scenario(S.sc&&SCN[S.sc]?S.sc:hasardS());else{if(S.lMode=='scen')sansT();S.lMode=k;ouvrir(k=='alea'?hasard():LES[S.les]?S.les:filtre()[0])}HIST=[];upd()},S.lMode==k)));return m};
function ficheS(){const c=SCN[S.sc],o=[modes()],p=el('p',c[LG]||c.fr,'brut cas'),puces=L=>{const d=el('div',null,'chips nav');d.append(...L.map(i=>puceL('t',i)));return d};p.lang=LG;o.push(p);
if(!S.scR){const d=el('div',null,'chips');d.append(btn('Dévoiler le territoire',devoileS));o.push(el('p','Quel territoire artériel est touché ?'),d)}
else{o.push(el('h4','Territoire le plus probable'),puces(c.reponse));if((c.alternatives||[]).length)o.push(el('h4','Autres réponses possibles'),puces(c.alternatives));const x=(c.explication||{})[LG]||(c.explication||{}).fr;if(x)o.push(el('p',x,'brut'));
if((c.refs||[]).length){const p=el('p',null,'note');p.append(el('span','Références :'),refs(c.refs));o.push(p)}const t=c.reponse.find(i=>lesDe('t',i).length);if(t){const d=el('div',null,'chips');d.append(btn('Voir des exemples d\'AVC',()=>{lien('l',lesDe('t',t)[0]);S.lMode='guide';S.lQ='t'+t;upd()}));o.push(d)}}
const d=el('div',null,'chips');d.append(btn('Autre scénario',()=>{HIST=[];scenario(hasardS());upd()}));o.push(d);const av=SAV[LG]||SAV.fr;if(av)o.push(el('p',av,'note brut'));return o}
const devoiler=()=>{S.sel={k:'l',id:S.les};if(S.lMode=='alea')S.lRev={t:1,r:1,f:1}};
let avant=null;function calqueL(){if(S.lOn){S.lOn=false;if(S.lMode=='scen')sansT();if(S.sel&&'ls'.includes(S.sel.k))S.sel=null;Object.assign(S,avant||{brain:100,cut:[...HOME.cut],pos:[...HOME.pos],cam:clone(HOME.cam)});avant=null}else{avant=clone({img:S.img,brain:S.brain,cut:S.cut,pos:S.pos,cam:S.cam});if(S.lMode=='scen')scenario(S.sc&&SCN[S.sc]?S.sc:hasardS());else ouvrir(S.lMode=='alea'?hasard():LES[S.les]?S.les:filtre()[0])}}
function ficheL(){const l=LES[S.les],q=S.lMode=='alea',o=[],m=modes();o.push(m);
if(q)o.push(...[btn('Autre lésion au hasard',()=>aller(hasard()))].map(b=>{const d=el('div',null,'chips');d.append(b);return d}));else{const sl=el('select');sl.setAttribute('aria-label','Chercher une lésion par structure');const op=(v,t)=>{const x=el('option',t);x.value=v;x.selected=v==S.lQ;return x};sl.append(op('','Toutes les lésions ('+Object.keys(LES).length+')'));
for(const[k,t]of[['t','Territoires artériels'],['r','Régions fonctionnelles'],['f','Faisceaux']]){const g=el('optgroup');g.label=t;for(const x of Object.values(OBJ[k])){const n=lesDe(k,x.id).length;if(n)g.append(op(k+x.id,nm({k,id:x.id})+' ('+n+')'))}sl.append(g)}
sl.onchange=()=>{S.lQ=sl.value;aller(filtre()[0])};const L=filtre(),i=L.indexOf(l.id),d=el('div',null,'chips nav'),go=j=>()=>aller(L[(j+L.length)%L.length]),a=btn('\u2039',go(i<0?0:i-1)),b=btn('\u203a',go(i+1));a.setAttribute('aria-label','Lésion précédente');b.setAttribute('aria-label','Lésion suivante');d.append(a,el('span',(i<0?'\u2013':i+1)+' / '+L.length),b);o.push(sl,d)}
const v=el('p'),nf=x=>num(x,x<10?1:0);v.append('Volume : ',el('b',nf(l.ml_natif||l.ml)+' mL'),l.ml_natif?' chez le patient ('+nf(l.ml)+' mL une fois agrandie à la taille du cerveau modèle)':' dans l\'espace MNI');o.push(v);
if(q&&!(S.lRev.t&&S.lRev.r&&S.lRev.f))o.push(el('p','Quelles structures sont touchées ? Dévoilez une liste, ou touchez la lésion pour tout voir.'));
for(const[k,t,vide]of[['t','Territoires artériels','Aucun territoire de l\'atlas.'],['r','Régions fonctionnelles','Aucune région de substance grise de l\'atlas.'],['f','Faisceaux (part des fibres croisées)','Aucun des faisceaux de l\'atlas.']]){if(q&&!S.lRev[k]){const h=el('h4',t),d=el('div',null,'chips');d.append(btn('Dévoiler',()=>{S.lRev={...S.lRev,[k]:1};upd()}));o.push(h,d);continue}
const L=l[k]||[],O={};for(const x of L){const s=OBJ[k][x[0]];O[x[0]]={...s,name:nm({k,id:x[0]})+(k!='f'&&x[2]>=.01?' ('+Math.round(x[2]*100)+' % '+(k=='t'?'du territoire':'de la région')+')':'')}}
if(!L.length){o.push(el('h4',t),el('p',vide));continue}o.push(...bars(k=='f'?t:t+' (part de la lésion)',L.slice(0,8),O,k));if(L.length>8){const e=el('details'),d=bars('',L.slice(8),O,k)[1];e.append(el('summary','Voir '+(L.length-8)+' de plus'),d);e.className='lg';o.push(e)}}
if(!q||S.lRev.t&&S.lRev.r&&S.lRev.f){if(l.note)o.push(el('p','À savoir : '+l.note,'note'));const z=LSRC[l.source];if(z){const p=el('p',l.delai?'Délai : '+l.delai+'. ':'','note'),a=el('a',tr(z.nom));a.href='https://doi.org/'+encodeURI(z.doi);a.target='_blank';a.rel='noopener';const w=el('span',null,'ref');w.append(a);p.append(el('span','Source :'),w,', '+(l.sujet||l.id)+(z.licence?', '+z.licence.split(/[ ,]*[(:;]/)[0]:''));o.push(p)}}return o}
function nav(){const s=S.sel,h=HIST[HIST.length-1],d=el('div',null,'chips nav');if(s.k=='s')return[];if(h&&h.to==cle(s)&&h.S.sel){const b=btn('\u2190 '+OBJ[h.S.sel.k][h.S.sel.id].short,retour);b.className='ret';b.setAttribute('aria-label','Retour à '+nm(h.S.sel));d.append(b)}
const[t,L]=s.k=='l'?['',[]]:s.k=='a'?['Territoire',artT(s.id).map(i=>['t',i])]:s.k=='t'?['Artère',T[s.id].feed.map(i=>['a',i])]:['Territoire',(s.k=='f'?through(s.id):over(vol.regions,s.id,vol.territoires,4)).slice(0,3).map(x=>['t',x[0]])];
const M2=L.filter(([k,i])=>!(h&&h.to==cle(s)&&cle(h.S.sel)==k+i));if(M2.length||s.k=='l')d.append(...s.k=='l'?[]:[el('span',t+(M2.length>1?'s':'')),...M2.map(x=>puceL(...x))]);const nl=s.k=='l'?[]:lesDe(s.k,s.id);if(nl.length)d.append(btn(nl.length>1?nl.length+' exemples d\'AVC':'1 exemple d\'AVC',()=>{S.lMode='guide';S.lQ=cle(s);lien('l',nl[0])}));else if(s.k!='l'&&s.k!='a'&&Object.keys(LES).length)d.append(el('span','Aucun exemple d\'AVC'));return d.childNodes.length?[d]:[]}
function centre(z){const s=z&&z.k?z:S.sel;if(s.k=='f'&&!hasF())return charge('fib').then(()=>centre());if(s.k=='a'&&!vol.arteres)return charge('arteres').then(()=>centre());if(s.k=='f'){const X=R.fib.find(o=>o.userData.id==s.id).userData.X,m=[0,1,2].map(j=>{let t=0;for(let i=j;i<X.length;i+=3)t+=X[i];return t/X.length*3});let b=1e9,p;for(let i=0;i<X.length;i+=3){const d=(X[i]-m[0])**2+(X[i+1]-m[1])**2+(X[i+2]-m[2])**2;if(d<b){b=d;p=[X[i],X[i+1],X[i+2]]}}return setPos(p)}const v={t:vol.territoires,a:vol.arteres,r:vol.regions}[s.k],{x:nx,y:ny,z:nz}=v.dim;let n=0,c=[0,0,0];for(let z=0,i=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++,i++)if(v.d[i]==s.id){n++;c[0]+=x;c[1]+=y;c[2]+=z}c=c.map(a=>a/n);
let b=1e9,p;for(let z=0,i=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++,i++)if(v.d[i]==s.id){const d=(x-c[0])**2+(y-c[1])**2+(z-c[2])**2;if(d<b){b=d;p=[x,y,z]}}setPos(p.map((a,i)=>a*v.s+v.o.getComponent(i)))}
const PROV={JHU:'atlas de Johns Hopkins','JHU moins ChA':'atlas de Johns Hopkins, moins la choroïdienne antérieure','JHU renommé':'atlas de Johns Hopkins','JHU renommé, moins ChA':'atlas de Johns Hopkins, moins la choroïdienne antérieure','Hartkamp 2013 (ASL), incorporé':'perfusion ASL (Hartkamp 2013), étendue jusqu\'à l\'ACS','Antoniello 2023 (infarctus), incorporé':'carte d\'infarctus (Antoniello 2023)','inférieur JHU moins PICA Hartkamp, plus moitié inférieure du pédoncule cérébelleux moyen':'reste du territoire cérébelleux inférieur, faute de carte publiée, et moitié inférieure du pédoncule cérébelleux moyen','JHU moins moitié inférieure du pédoncule cérébelleux moyen':'atlas de Johns Hopkins, moins la moitié inférieure du pédoncule cérébelleux moyen'};
// part de la structure id (volume V) occupée par chaque étiquette du volume X ; mêmes grilles 1 mm
const memo={};function croise(){const C=new Uint32Array(65536),a=vol.regions.d,b=vol.territoires.d;for(let i=0;i<a.length;i++)C[a[i]*256+b[i]]++;return C}
function over(V,id,X,n){const key=(V==vol.regions?'r':'t')+id;if(!memo[key]){const c={},C=memo.C||(memo.C=croise()),rv0=V==vol.regions;let N=0;for(let x=0;x<256;x++){const n=C[rv0?id*256+x:x*256+id];N+=n;if(x&&n){const y=rv0&&Q[id].grp==PETIT&&T[x]?T[x].k+(Q[id].side=='D'?1:0):x;c[y]=(c[y]||0)+n}}memo[key]=Object.entries(c).map(([k,v])=>[+k,v/N]).filter(([k])=>X!=vol.territoires||T[k].k!=31).sort((a,b)=>b[1]-a[1])}return memo[key].filter(x=>x[1]>=.03).slice(0,n)}
function bars(t,L,O,k){if(!L.length)return[];const d=el('div',null,'bars');d.append(...L.map(([i,f])=>{const r=btn('',()=>lien(k,i)),b=el('i');r.title='Isoler : '+nm({k,id:i});b.style.cssText=`width:${Math.max(2,f*100)}%;background:${O[i].col}`;r.append(el('span',O[i].name||O[i].short),el('em',Math.round(f*100)+' %'),b);return r}));return[el('h4',t),d]}
const auteur=(r,k)=>{const a=/^(.+?) [A-Z]{1,3}(-[A-Z]+)?[,. ]/.exec(r.citation||''),y=/\b(19|20)\d\d\b/.exec(r.citation||'');return a&&y?a[1]+' '+y[0]:k};
function refs(L){const sp=el('span',null,'ref');L.forEach(k=>{const r=REFS[k];if(!r)return;const a=el('a',auteur(r,k)+(r.type=='prépublication'?(EN?' (preprint)':' (prépublication)'):''));a.href=r.pmid?'https://pubmed.ncbi.nlm.nih.gov/'+encodeURIComponent(r.pmid)+'/':'https://doi.org/'+encodeURI(r.doi);a.title=r.citation||'';a.target='_blank';a.rel='noopener';sp.append(' ',a)});return sp}
function part(id){const k='f'+id;if(!hasF())return[];if(!memo[k]){const X=R.fib.find(o=>o.userData.id==id).userData.X,c={};let N=0;for(let i=0;i<X.length;i+=3){const t=at(vol.territoires,[X[i],X[i+1],X[i+2]]);if(t&&T[t].k!=31){c[t]=(c[t]||0)+1;N++}}memo[k]=Object.entries(c).map(([t,n])=>[+t,n/N]).sort((a,b)=>b[1]-a[1])}return memo[k]}
const through=id=>part(id).filter(x=>x[1]>=.03).slice(0,6);
const NIV={MA:['#5fd38a','Méta-analyse'],RS:['#4cc3c9','Revue systématique'],A:['#5fd38a','Méta-analyse ou revue systématique'],B:['#7fb2ff','Plusieurs études lésion-symptôme concordantes'],C:['#f2c14e','Une seule étude lésion-symptôme, cas-témoins ou cohorte'],D:['#f08a5d','Cas rapportés ou séries de cas']},NORD=Object.keys(NIV);
const puce=n=>{const b=el('b',EN&&n=='RS'?'SR':n,'nv');b.style.background=(NIV[n]||['#999'])[0];b.title=tr((NIV[n]||['','Niveau non précisé'])[1]);return b};
// une ligne par association : niveau de preuve, libellé ; le détail et les références s'ouvrent au toucher
function assoc(L){const d=el('div',null,'as');d.append(...[...L].sort((a,b)=>NORD.indexOf(a.niveau)-NORD.indexOf(b.niveau)).map(x=>{const e=el('details'),m=el('summary'),n=(x.refs||[]).length;m.append(puce(x.niveau),el('span',x.texte,'tx'));if(x.divergent)m.append(el('span','divergent','dv'));e.append(m);
const lsm=t=>{t=tr(t);return EN?t.replace(/\b(\d+) LSM\b( stud(y|ies))?/g,(m,k)=>k+' lesion-symptom '+(k>1?'studies':'study')).replace(/\bLSM( study)?\b/g,'lesion-symptom study'):t.replace(/\b(\d+) LSM\b/g,(m,k)=>k+(k>1?' études':' étude')+' lésion-symptôme').replace(/\bLSM\b/g,'étude lésion-symptôme')},ty=lsm(x.type||(NIV[x.niveau]||['',''])[1]),p=el('p',ty[0].toUpperCase()+ty.slice(1)+(n>1&&!/\d/.test(ty)?', '+n+(EN?' references':' références'):'')+(EN?':':' :'),'brut');p.append(refs(x.refs||[]));e.append(p);if(x.divergent){const c=el('p',(EN?'Divergent studies: ':'Études divergentes : ')+lsm(x.divergence||''),'brut');c.append(refs(x.refs_contre||[]));e.append(c)}return e}));return d}
function legende(){const e=el('details',null,'lg'),l=el('div');l.append(...NORD.map(n=>{const p=el('p');p.append(puce(n),' '+NIV[n][1]);return p}));const p=el('p');p.append(el('span','divergent','dv'),' au moins une étude ne retrouve pas l\'association');l.append(p);e.append(el('summary','Niveaux de preuve'),l);return e}
function fiche(q,k='r'){const all=[...q.fonctions,...q.deficits],nv=NVX[k],ul=L=>{const u=el('ul');u.append(...L.map(x=>{const l=el('li',x.texte);l.append(refs(x.refs||[]));return l}));return u},o=[],bloc=(t,L,v)=>o.push(el('h4',t),L.length?(nv?assoc(L):ul(L)):el('p',v));
bloc('Fonctions',q.fonctions,nv?'Aucune méta-analyse ni revue systématique trouvée.':'Fiche en cours de rédaction.');
bloc('Déficits après lésion',q.deficits,nv?'Aucune étude retenue. Une lésion ici peut tout de même avoir des effets.':'Seuil de 3 études lésion-symptôme concordantes non atteint. Une lésion ici peut tout de même avoir des effets.');
if(nv&&all.length)o.push(legende());
if(q.note)o.push(el('p','À savoir : '+q.note,'note'));const f=k=='f',L=f?through(q.id):over(vol.regions,q.id,vol.territoires,4),O={};for(const[i]of L)O[i]=T[i].side!=q.side?{...T[i],name:(T[i].name||T[i].short)+(T[i].side=='G'?', gauche':', droite')}:T[i];o.push(...bars(f?'Territoires artériels traversés':'Territoires artériels de la région',L,O,'t'));return o}
function card(){const c=$('card'),s=S.sel;c.hidden=!s;$('ly').hidden=!!s;if(!s)return;const P=(a,b)=>{const p=document.createElement('p'),e=document.createElement('b');e.textContent=b;p.append(a+' : ',e);return p},h=document.createElement('h3');h.textContent=nm(s);const L=[h];if(s.k=='r'){const c=classe(s.id);if(c)L.push(el('p',c[2]));if(Q[s.id].grp==PETIT){const d=el('p');d.append(el('span','position approximative','dv'),' erreur estimée de 2 à 3 mm');L.push(d)}}L.push(...nav());
if(s.k=='t'){const t=T[s.id];if(hasR()&&T[s.id].k!=31)L.push(...bars('Régions fonctionnelles les plus concernées',over(vol.territoires,s.id,vol.regions,5),Q,'r'));L.push(...noyT(s.id),...(T[s.id].k!=31?bars('Part de chaque faisceau passant ici',parF(s.id),Object.fromEntries(Object.entries(F).map(([i,f])=>[i,f.side&&f.side!=T[s.id].side?{...f,name:f.name+(f.side=='G'?', gauche':', droite')}:f])),'f'):[]),P('Volume dans l\'atlas',num(t.ml)+' mL'),P('Origine de la limite',PROV[t.src]||t.src))}
else if(s.k=='l')L.push(...ficheL());else if(s.k=='s')L.push(...ficheS());
else if(s.k=='r'||s.k=='f')L.push(...fiche(OBJ[s.k][s.id],s.k));
const b=document.createElement('div');b.className='chips';if(s.k=='s');else if(s.k!='l')b.append(btn(s.k=='t'&&T[s.id].feed.length?'Isoler avec son artère':'Isoler',isolate),btn('Centrer les coupes',()=>centre()));else b.append(btn(S.lVue=='coupe'?'Voir en transparence':'Voir en coupe',()=>{S.lVue=S.lVue=='coupe'?'transp':'coupe';vueLes();upd()}),btn('Recentrer',()=>{vueLes();upd()}));const x=btn('×',()=>{S.sel=null;upd()});x.className='x';x.setAttribute('aria-label','Fermer la fiche');c.replaceChildren(...L,b,x)}
const press=(i,v)=>$(i).setAttribute('aria-pressed',!!v);
const curseurs=()=>AX.forEach((v,k)=>{$('p'+k).value=S.pos[v.i];$('o'+k).textContent='xyz'[v.i]+' = '+S.pos[v.i]+' mm'});
function ui(){press('leger',leger);const fo=document.activeElement,L=fo&&fo.closest&&fo.closest('#pan,#sl')?[...document.querySelectorAll('#pan button,#sl button')]:[],fi=L.indexOf(fo);
seg('img',[['t1','T1'],['dwi','Diffusion b1000']],S.img,k=>S.img=k);seg('mode',[['peint','Sur l\'image'],['vol','Volumes 3D']],S.mode,m=>setMode(m));seg('rMode',[['peint','Sur l\'image'],['vol','Volumes 3D']],S.rMode,m=>setMode(m,'rMode'));
$('brain').value=S.brain;$('tOp').value=S.tOp;$('rOp').value=S.rOp;for(const k of['fOn','fLab','fCut','rOn','rLab','tOn','tLab','aOn','aLab','aCut'])press(k,S[k]);$('bT').hidden=!S.tOn;$('bA').hidden=!S.aOn;$('bR').hidden=!S.rOn;$('secR').hidden=!M||!M.regions;$('both').hidden=!(S.tOn&&S.rOn);press('corner',S.corner);for(const k of'atrfl')press('ly'+k,S[k+'On']);press('lOn',S.lOn);press('lCont',S.lCont);$('lyl').hidden=$('secL').hidden=!M||!M.lesions;$('bL').hidden=!S.lOn;$('lCont').hidden=$('lNt').hidden=S.lMode=='scen';$('lyr').hidden=!M||!M.regions;$('lyf').hidden=!M||!M.faisceaux;$('corner').hidden=S.cut.filter(x=>x).length<2;list($('rL'),RG,rv,'r',Q);list($('fL'),FG,fv,'f',F);seg('fCol',[['nom','Par faisceau'],['dir','Par direction']],S.fCol,k=>S.fCol=k);$('fDen').value=S.fDen;$('bF').hidden=!S.fOn;$('secF').hidden=!M||!M.faisceaux;$('dirl').hidden=S.fCol!='dir';
list($('tL'),TGR.map(([t,k])=>[t,k.map(i=>({ids:[i+1,i],col:T[i].col,name:T[i].name||T[i].short}))]),tv,'t',T);list($('aL'),ART.map(([t,L])=>[t,L.map(([c,,n,ids])=>({ids,col:c,name:n}))]),av,'a',A);
curseurs();AX.forEach((v,k)=>{seg('k'+k,[[0,'rien'],[v.s[1],v.s[0]],[v.s[3],v.s[2]]],S.cut[v.i],c=>S.cut[v.i]=c)});card();
if(fi>=0&&!document.contains(fo))[...document.querySelectorAll('#pan button,#sl button')][fi]?.focus()}
$('brain').oninput=e=>{S.brain=+e.target.value;need(false)};$('tOp').oninput=e=>{S.tOp=+e.target.value;need()};$('rOp').oninput=e=>{S.rOp=+e.target.value;need()};$('fDen').oninput=e=>{S.fDen=+e.target.value;need()};for(const k of['lCont','fLab','fCut','rLab','tLab','aLab','aCut','corner'])$(k).onclick=()=>{S[k]=!S[k];upd()};for(const[k,t]of[['a','Artères'],['t','Territoires'],['r','Régions'],['f','Faisceaux'],['l','AVC']]){const b=document.createElement('button');b.id='ly'+k;b.textContent=t;$('ly').append(b);for(const e of[b,$(k+'On')])e.onclick=()=>{k=='l'?calqueL():layer(k);upd()}}
const reset=s=>{S=clone(s);if(!S.rv.length)S.rv=Object.keys(Q).map(Number);if(!S.fv.length)S.fv=Object.values(F).filter(f=>GF.test(f.name)).map(f=>f.id);sync()};
$('rst').onclick=()=>{reset(HOME);upd()};$('leger').onclick=()=>{leger=!leger;try{localStorage.setItem('leger',leger?'1':'0')}catch(e){}if(leger){qi=Math.min(qi,2);q=NQ[qi];sansHD()}else qf=1.5;upd()};$('lFi').onclick=()=>{if(S.lMode=='scen'){S.sel={k:'s',id:S.sc};upd()}else if(LES[S.les]){S.sel={k:'l',id:S.les};upd()}};$('src').onclick=$('cgu').onclick=()=>$('dlg').showModal();$('cls').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target==$('dlg'))$('dlg').close()};
const ro=new ResizeObserver(()=>{W=$('st').clientWidth||1;H=$('st').clientHeight||1;if(ready)need()});ro.observe($('st'));
/* ---------- Chargement à la demande ---------- */
const EC=new Map,NOMS={dwi:'de la diffusion',arteres:'des artères',art:'des artères',ter:'des territoires en 3D',reg:'des régions en 3D',fib:'des faisceaux',t1hd:'de la haute définition'};
const dit=()=>{const L=[...new Set([...EC].filter(([,p])=>p.actif).map(([k])=>NOMS[k]).filter(x=>x))];$('bg').textContent=L.length?'Chargement '+L[0]:''};
const lit={art:()=>loadMesh('surfaces_arteres.json','art'),ter:()=>loadMesh('surfaces_territoires.json','ter'),reg:()=>loadMesh('surfaces_regions.json','reg'),fib:()=>loadFib('faisceaux_3d.json')};
function charge(k){if(EC.has(k))return EC.get(k);const p=(lit[k]||(()=>loadVol(k)))().then(()=>{p.actif=false;dit();if(ready){ui();need()}},e=>{p.actif=false;console.error(e);dit();$('bg').textContent='Chargement '+(NOMS[k]||'des images')+' impossible. Vérifiez la connexion, puis réessayez.';setTimeout(()=>{if(EC.get(k)==p)EC.delete(k)},4000);if(!ready)throw e});p.actif=true;EC.set(k,p);dit();return p}
function besoin(){if(!M||!ready)return;const s=S.sel&&S.sel.k;if(S.img=='dwi')charge('dwi');if(S.aOn){charge('arteres');charge('art')}if(S.tOn&&S.mode=='vol')charge('ter');if(M.regions&&S.rOn&&S.rMode=='vol')charge('reg');if(M.faisceaux&&(S.fOn||s=='f'||s=='t'))charge('fib')}
// T1 à 0,5 mm : seulement si la carte graphique suit, une fois l'image affichée et au repos
let hdT;const sansHD=()=>{if(vol.t1hd){vol.t1hd.t.dispose();delete vol.t1hd}EC.delete('t1hd')};
function hd(){clearTimeout(hdT);if(leger||EC.has('t1hd')||S.img!='t1'||gl.capabilities.max3DTextureSize<512||navigator.deviceMemory<3)return;hdT=setTimeout(()=>{if(!leger&&!busy&&ready&&S.img=='t1')charge('t1hd')},1200)}
// contexte graphique perdu : on libère, on recharge ce qui était affiché, en mode léger
let perte;$('gl').addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;tour++;leger=true;$('bg').textContent='Affichage 3D interrompu par le navigateur, reprise en cours';perte=setTimeout(()=>{$('bg').textContent='Affichage 3D interrompu par le navigateur : rechargez la page.'},10000)});
$('gl').addEventListener('webglcontextrestored',async()=>{clearTimeout(perte);qi=1;q=NQ[qi];qf=1;for(const k of['art','ter','reg','fib'])if(R[k].length){for(const o of R[k]){SC[k].remove(o);o.geometry.dispose();o.material.dispose()}R[k]=[];EC.delete(k)}for(const k of['t1','dwi','t1hd'])if(vol[k]){delete vol[k];EC.delete(k)}LC.clear();
try{await charge('t1');ready=true;if(S.lOn&&S.les)await loadLes(S.les);ui();need();$('bg').textContent='Affichage repris en mode léger.';setTimeout(dit,5000)}catch(e){$('bg').textContent='La reprise a échoué : rechargez la page.'}});
/* ---------- Démarrage ---------- */
const PETIT='Noyaux des nerfs crâniens',NVX={},CLASSE=[['Sensorielles primaires',[23,33,47],'Région sensorielle primaire'],['Sensorielles secondaires',[21,49,45,41],'Région sensorielle secondaire (une seule modalité)'],['Associatives',[11,13,25,27,29,31,35,39,37],'Région associative (plusieurs modalités)'],['Motrices et prémotrices',[1,3,5,7,9],'Région motrice ou prémotrice'],['Limbiques et paralimbiques',[17,15,19,43,57],'Région limbique ou paralimbique'],['Noyaux gris',[51,53,55],'Noyau gris']],classe=id=>CLASSE.find(c=>c[1].includes(id-1+id%2));const GF=/corticospinal|^faisceau arqué|radiations optiques|unciné|tronc/i;async function meta(f,key,O,set){const J=await(await fetch(f)).json(),g=new Map;Object.assign(REFS,J.references||{});NVX[key[0]]=J[key].some(q=>[...q.fonctions||[],...q.deficits||[]].some(x=>x.niveau));if(key=='regions'){const o=i=>CLASSE.flatMap(c=>c[1]).indexOf(i-1+i%2)>>>0;J[key].sort((a,b)=>o(a.id)-o(b.id));for(const q of J[key]){const c=classe(q.id);if(c)q.groupe=c[0]}}for(const q of J[key]){O[q.id]={id:q.id,grp:q.groupe,side:q.cote,col:/^#[0-9a-f]{6}$/i.test(q.couleur)?q.couleur:'#999999',name:q.nom,short:q.court+(q.cote?' '+q.cote:''),fonctions:q.fonctions||[],deficits:q.deficits||[],note:q.note};
if(!g.has(q.groupe))g.set(q.groupe,new Map);const m=g.get(q.groupe);if(!m.has(q.paire))m.set(q.paire,{ids:[],col:O[q.id].col,name:q.nom});m.get(q.paire).ids[q.cote=='G'?1:0]=q.id}
if(!set.size)for(const i in O)set.add(+i);return[...g].map(([t,m])=>[t,[...m.values()]])}
async function start(d){d=d||{};reset({...clone(HOME),...d});W=$('st').clientWidth;H=$('st').clientHeight;let l0;try{l0=localStorage.getItem('langue')}catch(e){}await langue(l0||(/^fr/i.test(navigator.language||'fr')?'fr':'en'));ui();
window.claude?.hot?.snapshot?.(()=>({...S,tv:[...tv],av:[...av],rv:[...rv],fv:[...fv]}));
try{M=await(await fetch('manifeste.json')).json();for(const t of M.territoires)Object.assign(T[t.id],{name:t.nom,ml:t.ml,src:t.source});
if(M.regions){RG=await meta('regions.json','regions',Q,rv);pres('Régions',[...PRER,...PREG()])}if(M.faisceaux){FG=await meta('faisceaux.json','faisceaux',F,fv);fv.clear();for(const f of Object.values(F))if(GF.test(f.name))fv.add(f.id);if(!fv.size)for(const i in F)fv.add(+i);pres('Faisceaux',PREF(Object.values(F).map(f=>({id:f.id,nom:f.name}))))}if(M.lesions){const J=await(await fetch('lesions.json')).json();LSRC={...J.sources,sain:J.sain,echelle:J.echelle};J.lesions.forEach((l,i)=>LES[l.id]={...l,name:'Lésion '+(i+1),short:'Lésion '+(i+1),side:'',col:'#ff4d3b'});if(S.lOn&&LES[S.les])loadLes(S.les);else S.lOn=false}else S.lOn=false;if(M.scenarios){const J=await(await fetch('scenarios.json')).json();SAV=J.avertissement||{};Object.assign(REFS,J.references||{});J.scenarios.forEach((c,i)=>SCN[c.id]={...c,name:'Scénario '+(i+1),short:'Scénario '+(i+1),side:'',col:'#ffd84a'})}if(S.lMode=='scen'&&!SCN[S.sc]){S.lMode='guide';S.sel=null}if(S.sel&&'ls'.includes(S.sel.k)&&!OBJ[S.sel.k][S.sel.id])S.sel=null;ui();
const V=M.volumes,tot=V.t1.octets+V.territoires.octets;let n=0;const cb=k=>{n+=k;$('ld').querySelector('i').style.width=Math.min(100,n/tot*100)+'%'};
await Promise.all([loadVol('t1',cb),loadVol('territoires',cb)]);ready=true;$('ld').hidden=true;need();
if(M.regions){await loadVol('regions');ui();need()}await Promise.all(EC.values());window.__ok=true}
catch(e){console.error(e);if(!ready)$('ld').textContent='Le chargement a échoué. Vérifiez la connexion puis rechargez la page.';else $('bg').textContent='Une partie des images n\'a pas pu être chargée. Rechargez la page.'}}
window.__app={SCN,scenario,devoileS,MISS,tr,langue,LES,lesDe,ouvrir,aller,get S(){return S},T,A,Q,F,fv,through,get q(){return q},get finMs(){return finMs},get leger(){return leger},get calme(){return ready&&!busy&&window.__net==tour&&![...EC.values()].some(p=>p.actif)},tv,av,rv,over,upd,at,vol,get pick(){return pick},R};
const hot=window.claude?.hot;hot?.ready?hot.ready(start):start(hot?.data);
}
