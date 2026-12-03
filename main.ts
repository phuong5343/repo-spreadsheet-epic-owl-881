const fs=require("fs");
const I=process.env.MAKEFUN_INPUT_DIR,O=process.env.MAKEFUN_OUTPUT_DIR,D=864e5,B=Date.UTC(1899,11,30),V0="#VALUE!",N9="#NUM!",NA="#N/A",DV="#DIV/0!",J=[0,"&","+-","*/","^"];
let s,p,Q,C,M,Y,A,G;
function E(c){throw{e:c}}
function isR(v){return v&&typeof v=="object"}
function dr(v){return v&&v.r?val(v.r):v}
function nn(v){return typeof v=="number"}
function toN(v){v=dr(v);if(v==null)return 0;if(nn(v))return v;if(typeof v=="boolean")return v?1:0;if(isR(v))E(V0);let m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/.exec(v.trim());if(!m)E(V0);return Number(m[1])/(m[2]?100:1)}
function toT(v){v=dr(v);if(v==null)return"";if(nn(v))return""+Number(v.toPrecision(15));if(typeof v=="boolean")return v?"TRUE":"FALSE";if(isR(v))E(V0);return v}
function toB(v){v=dr(v);if(typeof v=="boolean")return v;if(nn(v))return v!==0;if(v==null)return false;if(isR(v))E(V0);let l=v.toLowerCase();return l=="true"?true:l=="false"?false:E(V0)}
function w(v){return Math.trunc(toN(v))}
function rc(x){return isR(x)?x.r!==undefined?[x.r]:cells(x):0}
function bnds(x){if(x.r!==undefined)return[x.r&31,x.r>>5,1,1];let a=x.a,b=x.b;return[a&31,a>>5,(b&31)-(a&31)+1,(b>>5)-(a>>5)+1]}
function cells(x){let g=bnds(x),o=[];for(let i=0;i<g[2]*g[3];i++)o.push((g[1]+(i/g[2]|0))*32+g[0]+i%g[2]);return o}
function nums(a){let s=0,c=0,mn=Infinity,mx=-Infinity,u=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};for(let x of a){let q=rc(x);if(q)for(let k of q){let v=val(k);if(nn(v))u(v)}else u(toN(x))}return[s,c,mn,mx]}
function F(n,a){let L=a.length;
if(n=="SUM"||n=="AVERAGE"||n=="MIN"||n=="MAX"){let q=nums(a);return n=="SUM"?isFinite(q[0])?q[0]:E(N9):n=="AVERAGE"?q[1]?isFinite(q[0]/q[1])?q[0]/q[1]:E(N9):E(DV):n=="MIN"?q[1]?q[2]:0:q[1]?q[3]:0}
if(n=="COUNT"){let c=0;for(let x of a){let q=rc(x);if(q)for(let k of q){if(nn(sv(k)))c++}else if(x!=null)try{toN(x);c++}catch(e){}}return c}
if(n=="CONCAT"){let t="";for(let x of a){let q=rc(x);if(q)for(let k of q)t+=toT(val(k));else t+=toT(x)}return t}
if(n=="LEFT"||n=="RIGHT"){let t=toT(a[0]),m=L>1?w(a[1]):1;return n=="LEFT"?t.slice(0,m):t.slice(-m||9e9)}
if(n=="LEN"){return toT(a[0]).length}
if(n=="VLOOKUP"){let v=dr(a[0]),g=bnds(a[1]),c=w(a[2]),p=L>3?toB(a[3]):true;if(c>g[2])E("#REF!");let ks=[];for(let r=0;r<g[3];r++)ks.push((g[1]+r)*32+g[0]);let i=lk(v,ks,p?1:0);if(i<0)E(NA);return val((g[1]+i)*32+g[0]+c-1)}
if(n=="INDEX"){let g=bnds(a[0]),r=w(a[1]),c=1;if(L>2)c=w(a[2]);else if(g[3]==1&&g[2]>1){c=r;r=1}if(r<1||c<1)E(V0);if(r>g[3]||c>g[2])E("#REF!");return val((g[1]+r-1)*32+g[0]+c-1)}
if(n=="MATCH"){let v=dr(a[0]),y=L>2?w(a[2]):1;y=Math.sign(y);let i=lk(v,rc(a[1]),y);if(i<0)E(NA);return i+1}
if(n=="DATE"){let y=w(a[0]),m=w(a[1]),d=w(a[2]);if(y<1900||y>9999)E(N9);return(Date.UTC(y,m-1,d)-B)/D}
if(n=="YEAR"||n=="MONTH"||n=="DAY"){let s=w(a[0]),d=new Date(B+s*D);return n=="YEAR"?d.getUTCFullYear():n=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
E("#NAME?")}
function sv(k){try{return val(k)}catch(e){return null}}
function lk(v,ks,ty){let l=-1;for(let i=0;i<ks.length;i++){let c,d=cmp(c=sv(ks[i]),v);if(c==null||typeof c!=typeof v)continue;if(!ty){if(!d)return i}else{if(ty>0?d>0:d<0)break;l=i}}return l}
function lit(c){return c[0]=="'"?c.slice(1):c=="TRUE"?true:c=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(c)?Number(c):c}
function cy(k,t,n){for(let y of A[k]||[]){if(y==t)return true;if(!n.has(y)&&n.add(y)&&cy(y,t,n))return true}return false}
function val(k){let c=C[k];if(c==null)return null;if(typeof c!="object")return c;if(Y[k])E("#CIRC!");let m=M[k];if(m!==undefined){if(m.e)throw m;return m}try{let v=dr(evF(c.f));if(isR(v))E(V0);return M[k]=v==null?0:v}catch(e){M[k]=e;throw e}}
function fmt(v){return v==null?"0":nn(v)?String(v):typeof v=="boolean"?v?"TRUE":"FALSE":JSON.stringify(v)}
function out(k){try{return fmt(val(k))}catch(e){return e&&e.e?e.e:V0}}
function run(id){C={};M={};Y={};A={};Q=false;let F=[];for(let ln of fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if(!ln)continue;let t=ln.indexOf("\t"),k=+ln.slice(1,t)*32+ln.charCodeAt(0)-64,c=ln.slice(t+1);if(c[0]=="="){let f=c.slice(1);C[k]={f};F.push(k);G=[];Q=true;try{evF(f)}catch(e){}Q=false;A[k]=G;G=0}else C[k]=lit(c)}for(let k of F)if(cy(k,k,new Set([k])))Y[k]=1;let o=[];for(let k of F)o.push(String.fromCharCode(64+(k&31))+(k>>5)+"\t"+out(k));fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",o.join("\n")+"\n")}
for(let id of fs.readdirSync(I))run(id)
function rk(v){return nn(v)?0:typeof v=="string"?1:2}
function bl(v){return nn(v)?0:typeof v=="string"?"":false}
function cmp(a,b){a=dr(a);b=dr(b);if(isR(a)||isR(b))E(V0);if(a==null)a=bl(b);if(b==null)b=bl(a);let x=rk(a),y=rk(b);if(x!=y)return x-y;if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function bn(o,a,b){if(o=="&")return toT(a)+toT(b);if("<>= ".indexOf(o[0])>=0)return eval("cmp(a,b)"+(o=="="?"==":o=="<>"?"!=":o)+"0");a=toN(a);b=toN(b);let r=o=="+"?a+b:o=="-"?a-b:o=="*"?a*b:o=="/"?b==0?E(DV):a/b:a**b;if(o=="^"){if(a==0&&b==0||r!==r)E(N9);if(a==0&&b<0)E(DV)}if(!isFinite(r))E(N9);return r}
function evF(f){let S=s,P=p;s=f;p=0;try{let v=pe(0);sk();if(p<s.length)E(V0);return v}finally{s=S;p=P}}
function sk(){while(s[p]<=" ")p++}
function pe(d){if(d==5)return pu();let l=pe(d+1);for(;;){sk();let o="";if(d==0){if(s[p]=="<"||s[p]==">"){o=s[p];p++;if(s[p]=="="||o=="<"&&s[p]==">")o+=s[p++]}else if(s[p]=="="){o="=";p++}}else if(J[d].indexOf(s[p])>=0){o=s[p];p++}if(!o)break;let r=pe(d+1);l=Q?null:bn(o,l,r)}return l}
function pu(){sk();if(s[p]=="-"){p++;let v=pu();return Q?null:-toN(v)}if(s[p]=="+"){p++;return pu()}let x=pr();for(;;){sk();if(s[p]!="%")break;p++;x=Q?null:toN(x)/100}return x}
function rr(){let m=/^\$?([A-Za-z])\$?(\d+)/.exec(s.slice(p));if(!m)return 0;p+=m[0].length;return+m[2]*32+(m[1].charCodeAt(0)&31)}
function pr(){sk();let c=s[p],m;
if(c>="0"&&c<="9"){m=/^\d+(\.\d+)?/.exec(s.slice(p));p+=m[0].length;return+m[0]}
if(c=='"'){m=/^"((?:""|[^"])*)"/.exec(s.slice(p));if(!m)E(V0);p+=m[0].length;return m[1].replace(/""/g,'"')}
if(c=="("){p++;let x=pe(0);sk();if(s[p]!=")")E(V0);p++;return x}
let k=rr();
if(k){if(s[p]==":"){p++;let g=rr();if(!g)E(V0);if(G){G.push(...cells({g:1,a:k,b:g}));return null}return{g:1,a:k,b:g}}if(G){G.push(k);return null}return{r:k}}
if(m=/^[A-Za-z][A-Za-z0-9_.]*/.exec(s.slice(p))){let w=m[0].toUpperCase();p+=m[0].length;if(w=="TRUE"||w=="FALSE")return w=="TRUE";sk();if(s[p]=="("){p++;if(w=="IF"&&!Q){let c=toB(pe(0)),t;sk();if(s[p]!=",")E(V0);p++;Q=!c;t=pe(0);sk();if(s[p]==","){p++;Q=c;let e=pe(0);if(!c)t=e}else if(!c)t=false;Q=false;sk();if(s[p]!=")")E(V0);p++;return t}let a=[];do{a.push(pe(0));sk()}while(s[p]==","&&p++);sk();if(s[p]!=")")E(V0);p++;if(Q)return null;return F(w,a)}return Q?null:E("#NAME?")}
E(V0)}