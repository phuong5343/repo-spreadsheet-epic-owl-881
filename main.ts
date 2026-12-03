import F from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const ER=c=>({e:c}),IE=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const[E0,E1,E2,E3,E4,E5,E6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(ER);
const FN=x=>Number.isFinite(x)?x:E5;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>typeof v==='number'?v:v===null?0:IE(v)?v:typeof v==='boolean'?+v:(m=>m?+m[1]*(m[2]?0.01:1):E1)(NT.exec(v));
const TT=v=>typeof v==='string'?v:v===null?'':IE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const TB=v=>typeof v==='boolean'?v:IE(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:E1)(v.toUpperCase());
const RK=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const OR=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;let x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x===1){let s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||IE(x)||RK(x)!==RK(v))continue;let o=OR(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
let tk,ti,sg,rg,Y,MP,GP;
const LX=s=>{tk=[];let R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,a=0,m;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;R.lastIndex=a;m=R.exec(s);if(!m)throw 0;a=R.lastIndex;tk.push(m[1]?['n',+m[1]]:m[2]?['n',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}};
const PK=()=>tk[ti],IO=v=>PK()&&PK()[0]==='o'&&PK()[1]===v;
const EX=v=>{if(!IO(v))throw 0;ti++};
const SC=()=>{if(tk[ti][0]==='o'&&tk[ti][1]===')'){ti++;return[]}let g=[],s=ti,d=0;for(;;){let t=tk[ti++];if(!t)throw 0;if(t[0]==='o'){if(t[1]==='(')d++;else if(t[1]===')'){if(!d){g.push([s,ti-1]);break}d--}else if(t[1]===','&&!d){g.push([s,ti-1]);s=ti}}}return g};
const GA=r=>{ti=r[0];return PP()};
const VL=v=>typeof v!=='function'?v:v.q[2]===v.q[0]&&v.q[3]===v.q[1]?CV(v.q[0],v.q[1]):E1;
const MK=q=>Object.assign(()=>0,{q});
const BI=(p,a,b)=>{a=VL(a);b=VL(b);if(p==='&'){let s=TT(a);if(IE(s))return s;let t=TT(b);return IE(t)?t:s+t}if(p==='='||p==='<>'||p==='<'||p==='>'||p==='<='||p==='>='){if(IE(a))return a;if(IE(b))return b;let x=OR(a,b);return p==='='?x===0:p==='<>'?x!==0:p==='<'?x<0:p==='>'?x>0:p==='<='?x<=0:x>=0}let x=TN(a);if(IE(x))return x;let y=TN(b);if(IE(y))return y;return p==='+'?FN(x+y):p==='-'?FN(x-y):p==='*'?FN(x*y):p==='/'?y===0?E0:FN(x/y):x===0&&y===0?E5:x===0&&y<0?E0:(q=>Number.isNaN(q)?E5:FN(q))(Math.pow(x,y))};
const BN=(n,o,f)=>()=>{let a=n();while(PK()&&PK()[0]==='o'&&o.includes(PK()[1])){let p=tk[ti++][1],b=n();if(Y)a=f(p,a,b);else a=0}return a};
const PR=()=>{let t=tk[ti++];if(!t)throw 0;if(t[0]==='n')return t[1];if(t[0]==='r'){let q=t[1].replaceAll('$','').split(':'),a=q[0].charCodeAt(0)-64,b=+q[0].slice(1);if(q[1]===undefined){let n=[a,b,a,b];sg.push(n);return MK(n)}let d=q[1].charCodeAt(0)-64,e=+q[1].slice(1),n=[Math.min(a,d),Math.min(b,e),Math.max(a,d),Math.max(b,e)];rg.push(n);return MK(n)}if(t[0]==='w'){let w=t[1];if(IO('(')){ti++;let g=SC(),z=ti;if(!Y){for(let r of g){ti=r[0];PP()}ti=z;return 0}if(w==='IF'){if(g.length<2||g.length>3)return E1;let c=TB(VL(GA(g[0])));if(IE(c)){ti=z;return c}let v=c?GA(g[1]):g.length===3?GA(g[2]):false;ti=z;return VL(v)}let f=FS[w],v=f?f(g):E3;ti=z;return v}if(w==='TRUE')return true;if(w==='FALSE')return false;return E3}if(t[1]==='('){let e=PP();EX(')');return e}throw 0};
const UN=()=>{if(IO('-')||IO('+')){let p=tk[ti++][1],v=UN();if(!Y)return 0;if(p==='+')return VL(v);let x=TN(VL(v));return IE(x)?x:x===0?0:-x}return PR()};
const PC=()=>{let a=UN();while(IO('%')){ti++;if(Y){let x=TN(VL(a));a=IE(x)?x:x/100}}return a};
const PW=BN(PC,['^'],BI),PD=BN(PW,['*','/'],BI),SU=BN(PD,['+','-'],BI),CC=BN(SU,['&'],BI),PP=BN(CC,['=','<>','<','>','<=','>='],BI);
const CF=o=>o[0]==="'"?o.slice(1):o==='TRUE'?true:o==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o;
const CV=(c,r)=>{let x=MP.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.o)return E6;if(x.u===undefined){let T=tk,I=ti;Y=1;LX(x.t);ti=0;x.u=VL(PP());if(x.u===null)x.u=0;tk=T;ti=I}return x.u};
const CO=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(CV(c,r));return o};
const NM=a=>{let o=[];for(let r of a){let v=GA(r);if(typeof v==='function'){for(let x of CO(v.q)){if(IE(x))return x;if(typeof x==='number')o.push(x)}}else{let x=TN(v);if(IE(x))return x;o.push(x)}}return o};
const DF=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5;
const WH=v=>{let x=TN(VL(v));return IE(x)?x:Math.trunc(x)};
const SD=(a,l)=>{if(a.length<1||a.length>2)return E1;let t=TT(VL(GA(a[0])));if(IE(t))return t;let n=1;if(a.length===2){n=WH(GA(a[1]));if(IE(n))return n}if(n<0)return E1;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const PT=(a,k)=>{if(a.length!==1)return E1;let n=TN(VL(GA(a[0])));if(IE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E5;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const SM=(a,d)=>{let x=NM(a);if(IE(x))return x;let s=0;for(let v of x)s+=v;return d?x.length?FN(s/x.length):E0:FN(s)};
const MM=(a,g)=>{let x=NM(a);if(IE(x))return x;let m=x.length?x[0]:0;for(let v of x)if(g?v>m:v<m)m=v;return m};
const FS={
SUM:a=>SM(a,0),AVERAGE:a=>SM(a,1),MIN:a=>MM(a,0),MAX:a=>MM(a,1),
COUNT:a=>{let n=0;for(let r of a){let v=GA(r);if(typeof v==='function'){for(let x of CO(v.q))if(typeof x==='number')n++}else n+=typeof v==='number'?1:typeof v==='boolean'||typeof v==='string'&&!IE(TN(v))?1:0}return n},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E1;let v=VL(GA(a[0]));if(IE(v))return v;if(v===null)return E4;let t=GA(a[1]);if(typeof t!=='function')return E1;let q=t.q,c=WH(GA(a[2]));if(IE(c))return c;let p=a.length===4?TB(VL(GA(a[3]))):true;if(IE(p))return p;if(c<1)return E1;if(c>q[2]-q[0]+1)return E2;let k=LK(v,CO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E4:CV(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E1;let t=GA(a[0]);if(typeof t!=='function')return E1;let q=t.q,r=WH(GA(a[1]));if(IE(r))return r;let c=1;if(a.length===3){c=WH(GA(a[2]));if(IE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E2;return CV(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E1;let v=VL(GA(a[0]));if(IE(v))return v;if(v===null)return E4;let t=GA(a[1]);if(typeof t!=='function')return E1;let q=t.q,u=1;if(a.length===3){u=WH(GA(a[2]));if(IE(u))return u;u=Math.sign(u)}if(q[1]!==q[3]&&q[0]!==q[2])return E4;let k=LK(v,CO(q),u);return k<0?E4:k+1},
CONCAT:a=>{let s='';for(let r of a){let v=GA(r);for(let x of typeof v==='function'?CO(v.q):[v]){let t=TT(x);if(IE(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!==1)return E1;let t=TT(VL(GA(a[0])));return IE(t)?t:t.length},
DATE:a=>{if(a.length!==3)return E1;let p=[];for(let r of a){let x=WH(GA(r));if(IE(x))return x;p.push(x)}let y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return E5;let s=y*12+m-1,yy=Math.floor(s/12),r=DF(yy,s-yy*12+1,1)+d+25568;return!Number.isFinite(r)||r<61||r>2958465?E5:r},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
const DP=x=>{let g=GP.get(x);if(g)return g;g=new Set;for(let n of x.s){let y=MP.get(n[1]*32+n[0]);if(y&&y.f)g.add(y)}for(let q of x.e)for(let y=q[1];y<=q[3];y++)for(let z=q[0];z<=q[2];z++){let w=MP.get(y*32+z);if(w&&w.f)g.add(w)}GP.set(x,g);return g};
const FV=v=>IE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v===0?0:v);
for(let d of F.readdirSync(IN)){let t=F.readFileSync(IN+'/'+d+'/workbook.txt','utf8');MP=new Map;GP=new Map;let f=[];for(let l of t.split('\n')){if(!l)continue;let b=l.indexOf('\t'),h=l.slice(0,b),o=l.slice(b+1),g=o[0]==='=';let x={n:h,c:h.charCodeAt(0)-64,r:+h.slice(1),f:g,v:g?0:CF(o),t:g?o.slice(1):'',u:undefined,o:0,s:null,e:null};if(g){Y=0;LX(x.t);ti=0;sg=[];rg=[];PP();x.s=sg;x.e=rg}MP.set(x.r*32+x.c,x);if(g)f.push(x)}for(let x of f){let S=new Set([x]),q=[...DP(x)];while(q.length){let w=q.pop();if(w===x){x.o=1;break}if(!S.has(w)){S.add(w);for(let y of DP(w))q.push(y)}}}F.mkdirSync(OU+'/'+d,{recursive:true});F.writeFileSync(OU+'/'+d+'/values.txt',f.map(x=>x.n+'\t'+FV(CV(x.c,x.r))+'\n').join(''))}
