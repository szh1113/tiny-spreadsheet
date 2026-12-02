import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,F=Math.floor;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const C=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];};
const EP=-25569,e=c=>({e:c}),E=v=>v&&typeof v=='object'&&typeof v.e=='string',V={e:'#VALUE!'},M={e:'#NUM!'},N={e:'#N/A'},Z={e:'#DIV/0!'};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>typeof v=='number'||typeof v=='boolean'?+v:v===null?0:E(v)?v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v));
const TT=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const TB=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??V;
const r=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null)a=[0,'',false][r(b)];if(b===null)b=[0,'',false][r(a)];const x=r(a),y=r(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const fin=x=>Number.isFinite(x)?x:M,W=v=>E(v)?v:Math.trunc(v),at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let PN;
function P(s){
PN=[];
const T=[...s.matchAll(R)];
if(s.replace(R,'').trim())throw 0;
let i=0;
const op=v=>T[i]&&T[i][5]===v,ex=v=>{if(!op(v))throw 0;i++;},bin=(nx,ops)=>()=>{let a=nx();while(T[i]&&ops.includes(T[i][5]))a=['b',T[i++][5],a,nx()];return a;};
const prim=()=>{
const t=T[i++];
if(!t)throw 0;
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){
const p=t[3].replaceAll('$','').split(':'),a=at(p[0]),b=at(p[1]||p[0]),n=p[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]];
PN.push(n);return n;
}
if(t[4]){
const w=t[4].toUpperCase();
if(op('(')){i++;const A=[];while(!op(')')){if(A.length)i++;A.push(cmp());}ex(')');return['f',w,A];}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
return['n',w];
}
if(t[5]==='('){const x=cmp();ex(')');return x;}
throw 0;
};
const un=()=>op('-')||op('+')?['u',T[i++][5],un()]:prim(),pct=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;},cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
const t=cmp();
if(i<T.length)throw 0;
return t;
}
function wb(text){
const cells={},Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const t=line.indexOf('\t'),s=line.slice(t+1),x={c:line.charCodeAt(0)-64,r:+line.slice(1,t),ref:line.slice(0,t)};
if(s[0]==='='){try{x.a=P(s.slice(1));x.n=PN;}catch{x.a=['l',V];x.n=[];}Fs.push(x);}
else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
cells[x.r*32+x.c]=x;
}
for(const f of Fs){
const S=new Set();
for(const n of f.n){
if(n[0]==='r'){const g=cells[n[2]*32+n[1]];if(g&&g.a)S.add(g);}
else for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])S.add(g);
}
f.d=[...S];
}
for(const f of Fs){
const seen=new Set([f]),st=f.d.slice();
while(st.length){const w=st.pop();if(w===f){f.i=1;break;}seen.has(w)||(seen.add(w),st.push(...w.d));}
}
const val=(c,r)=>{const x=cells[r*32+c];return!x?null:!x.a?x.v:x.i?e('#CIRC!'):x.v===undefined?x.v=ev(x.a)??0:x.v;};
const G=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null,U=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;},n=A=>{const o=[];for(const a of A){const q=G(a);if(q){for(const v of U(q)){if(E(v))return v;if(typeof v=='number')o.push(v);}}else{const v=TN(ev(a));if(E(v))return v;o.push(v);}}return o;},g=(A,f)=>{const x=n(A);return E(x)?x:f(x);};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||E(x)||E(v)||r(x)!==r(v))continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
function side(A,l){
const t=TT(ev(A[0]));if(E(t))return t;
const n=A.length===2?W(TN(ev(A[1]))):1;if(E(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n);
}
function part(A,k){
const x=TN(ev(A[0]));if(E(x))return x;
const n=F(x);
if(n<61||n>2958465)return M;
return C(n+EP)[k];
}
const AC={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11',LEFT:'12',RIGHT:'12'};
const FN={
SUM:A=>g(A,x=>fin(x.reduce((a,b)=>a+b,0))),
AVERAGE:A=>g(A,x=>x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):Z),
MIN:A=>g(A,x=>x.length?Math.min(...x):0),
MAX:A=>g(A,x=>x.length?Math.max(...x):0),
COUNT:A=>{let n=0;for(const a of A){const q=G(a);if(q){for(const v of U(q))if(typeof v=='number')n++;}else{const v=ev(a);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NR.test(v)))n++;}}return n;},
IF:A=>{const c=TB(ev(A[0]));if(E(c))return c;if(c)return ev(A[1]);return A.length===3?ev(A[2]):false;},
VLOOKUP:A=>{const v=ev(A[0]);if(E(v))return v;if(v===null)return N;const q=G(A[1]);if(!q)return V;const c=W(TN(ev(A[2])));if(E(c))return c;const ap=A.length===4?TB(ev(A[3])):true;if(E(ap))return ap;if(c<1)return V;if(c>q[3]-q[1]+1)return e('#REF!');const k=look(v,U(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return N;return val(q[1]+c-1,q[2]+k);},
INDEX:A=>{const q=G(A[0]);if(!q)return V;let r=W(TN(ev(A[1])));if(E(r))return r;let c=1;if(A.length===3)c=W(TN(ev(A[2])));else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(E(c))return c;if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e('#REF!');return val(q[1]+c-1,q[2]+r-1);},
MATCH:A=>{const v=ev(A[0]);if(E(v))return v;if(v===null)return N;const q=G(A[1]);if(!q)return V;let t=1;if(A.length===3){t=W(TN(ev(A[2])));if(E(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return N;const k=look(v,U(q),t);return k<0?N:k+1;},
CONCAT:A=>{let s='';for(const a of A){const q=G(a);for(const v of q?U(q):[ev(a)]){const t=TT(v);if(E(t))return t;s+=t;}}return s;},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN:A=>{const t=TT(ev(A[0]));return E(t)?t:t.length;},
DATE:A=>{const p=A.map(a=>W(TN(ev(a))));for(const x of p)if(E(x))return x;if(p[0]<1900||p[0]>9999)return M;const mo=p[0]*12+(p[1]-1),yy=F(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+(p[2]-1)-EP;if(s<61||s>2958465)return M;return s;},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2),
};
function bn(op,a,b){
if(op==='&'){const s=TT(a);if(E(s))return s;const t=TT(b);return E(t)?t:s+t;}
if(op[0]==='='||op[0]==='<'||op[0]==='>'){
if(E(a))return a;if(E(b))return b;
const o=ord(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=TN(a);if(E(x))return x;
const y=TN(b);if(E(y))return y;
if(op==='/')return y===0?Z:fin(x/y);
if(op==='^'){if(x===0&&y===0)return M;if(x===0&&y<0)return Z;const p=Math.pow(x,y);return Number.isNaN(p)?M:fin(p);}
return fin(op==='+'?x+y:op==='-'?x-y:x*y);
}
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='r')return val(n[1],n[2]);
if(k==='g')return V;
if(k==='n')return e('#NAME?');
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=TN(v);return E(x)?x:-x||0;}
if(k==='p'){const x=TN(ev(n[1]));return E(x)?x:x/100;}
if(k==='f'){const f=FN[n[1]];if(typeof f!='function')return e('#NAME?');const a=AC[n[1]];if(a&&(n[2].length<a[0]||n[2].length>a[1]))return V;return f(n[2]);}
return bn(n[1],ev(n[2]),ev(n[3]));
}
const fmt=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
return Fs.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
