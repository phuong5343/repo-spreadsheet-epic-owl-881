import{readFileSync,readdirSync,mkdirSync,writeFileSync}from"node:fs";
let C,Y,W,D,s,i,t,p,lx,qo,pb,ps,pr,tn,tt,tb,rk,cp,rg2,cv,ev,lk,ag,nu,gn,rr,vg,lu,fn,cy,E,J,A,B,l;
E=e=>{throw{e}};
lx=x=>{t=[];for(let k of x.match(/"([^"]|"")*"|\d+(\.\d*)?|\$?[A-Z]\$?\d+|[A-Za-z]+|<=|>=|<>|[+*/^%&,():=<>-]/g)||[]){if(k[0]=='"')t.push(["s",k.slice(1,-1).replace(/""/g,'"')]);else if(k[0]>="0"&&k[0]<="9")t.push(["n",+k]);else if(k[0]>="A"&&k[0]<="Z"||k[0]=="$"||k[0]>="a"&&k[0]<="z"){let r=k.replace(/\$/g,"");t.push(/^[A-Z]\d+$/.test(r)?["r",r]:["i",r.toUpperCase()])}else t.push(k)}t.push("")}
qo=()=>t[p]?.join?"":t[p]||""
B=["<><=>=","&","+-","*/","^"];
pb=k=>{if(k>4)return ps();let n=pb(k+1),o;while((o=qo())&&B[k].includes(o)){p++;n=["o",o,n,pb(k+1)]}return n}
ps=()=>{if(qo()=="-"||qo()=="+")return["u",t[p++],ps()];let n=pr();while(qo()=="%"){p++;n=["p",n]}return n}
pr=()=>{let k=t[p++];if(!k)E("#VALUE!");if("ns".includes(k[0]))return k;if(k[0]=="r"){if(qo()==":"){p++;let m=t[p++];D.push(...rg2(["g",k[1],m[1]]).flat());return["g",k[1],m[1]]}D.push(k[1]);return["r",k[1]]}if(k[0]=="i"){let w=k[1];if(w=="TRUE"||w=="FALSE")return["b",w=="TRUE"];if(qo()=="("){p++;let a=[];for(;qo()!=")";){a.push(pb(0));if(qo()==",")p++;else break}if(qo()==")")p++;return["c",w,a]}return["e","#NAME?"]}if(k=="("){let n=pb(0);if(qo()==")")p++;return n}return["e","#VALUE!"]}
tn=v=>{if(typeof v=="string"){let m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/.exec(v.trim());if(!m)E("#VALUE!");return+m[1]*(m[2]?.01:1)}return v===null?0:typeof v=="number"?v:v?1:0}
tt=v=>typeof v=="string"?v:v==null?"":typeof v=="boolean"?v?"TRUE":"FALSE":""+(+v.toPrecision(15))
tb=v=>typeof v=="boolean"?v:typeof v=="number"?v!==0:v==null?false:(l=v.toLowerCase(),{true:true,false:false}[l]??E("#VALUE!"))
rk=v=>typeof v=="number"?0:typeof v=="string"?1:2
cp=(a,b)=>{a=a??[0,"",false][rk(b)];b=b??[0,"",false][rk(a)];let x=rk(a)-rk(b);if(x)return x;if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
rg2=(g)=>{if(g[0]=="r")return[[g[1]]];let a=g[1],b=g[2],u=a.charCodeAt(0),v=b.charCodeAt(0),w=+a.slice(1),z=+b.slice(1),o=[];if(w>z)[w,z]=[z,w];if(u>v)[u,v]=[v,u];for(let y=w;y<=z;y++){let r=[];for(let x=u;x<=v;x++)r.push(String.fromCharCode(x)+y);o.push(r)}return o}
cv=r=>{if(Y.has(r))E("#CIRC!");let c=C.get(r);if(c==null)return null;if(!Array.isArray(c)){if(c?.e)throw c;return c}let v;try{v=ev(c)}catch(e){v=e}C.set(r,v);if(v?.e)throw v;return v}
J=Date.UTC(1899,11,30);
ev=n=>{let k=n[0];if("nsb".includes(k))return n[1];if("eg".includes(k))E(k=="e"?n[1]:"#VALUE!");if(k=="r")return cv(n[1]);if("up".includes(k)){let v=ev(n[k=="p"?1:2]);if(k=="u"&&n[1]=="+")return v;let x=tn(v);return k=="p"?x/100:-x}if(k=="o"){let o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=="&")return tt(a)+tt(b);if(B[0].includes(o)){let c=cp(a,b);return eval("c"+({"=":"==","<>":"!="}[o]||o)+"0")}let x=tn(a),y=tn(b),z;if(o=="/"){if(y==0)E("#DIV/0!");z=x/y}else if(o=="^"){if(x==0&&y==0)E("#NUM!");if(x==0&&y<0)E("#DIV/0!");z=Math.pow(x,y);if(isNaN(z))E("#NUM!")}else z={"+":x+y,"-":x-y,"*":x*y}[o];if(!isFinite(z))E("#NUM!");return z}return fn(n[1],n[2])}
lk=(v,L,q)=>{let f=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||rk(c)!=rk(v))continue;let d=cp(v,c);if(!d&&!q)return i;if(q){if(d*q<0)break;f=i}}return f}
ag=a=>{let s=0,n=0,mn=1/0,mx=-1/0;for(let g of a){let v=[];if("rg".includes(g[0]))v.push(...rg2(g).flat().map(cv).filter(x=>typeof x=="number"));else v.push(tn(ev(g)));for(let x of v){s+=x;n++;if(x<mn)mn=x;if(x>mx)mx=x}}return[s,n,mn,mx]}
nu=x=>tn(ev(x))
gn=c=>{try{return cv(c)}catch{return null}}
rr=g=>{if(!"rg".includes(g[0]))E("#VALUE!");return rg2(g)}
vg=a=>{let v=ev(a[0]);if(v===null)E("#N/A");return[v,rr(a[1])]}
lu=(v,R,q,o)=>{let L=o?R.map(y=>gn(y[0])):R.flat().map(gn),f=lk(v,L,q);if(f<0)E("#N/A");return f}
A={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
fn=(w,a)=>{if(A[w]&&(a.length<(A[w]/10|0)||a.length>A[w]%10))E("#VALUE!");
if(w=="SUM"||w=="AVERAGE"||w=="MIN"||w=="MAX"){let r=ag(a);if(w=="SUM")return isFinite(r[0])?r[0]:E("#NUM!");if(w=="AVERAGE"){if(!r[1])E("#DIV/0!");return isFinite(r[0])?r[0]/r[1]:E("#NUM!")}return r[1]?w=="MIN"?r[2]:r[3]:0}
if(w=="COUNT"){let n=0;for(let g of a){if("rg".includes(g[0])){for(let c of rg2(g).flat())if(typeof gn(c)=="number")n++}else{try{let v=ev(g);if(typeof v=="number"||typeof v=="boolean")n++;else if(typeof v=="string"){tn(v);n++}}catch(e){}}}return n}
if(w=="IF"){return tb(ev(a[0]))?ev(a[1]):a.length>2?ev(a[2]):false}
if(w=="VLOOKUP"){let[v,R]=vg(a),c=nu(a[2])|0,ap=true;if(a.length>3)ap=tb(ev(a[3]));if(c<1)E("#VALUE!");if(c>R[0].length)E("#REF!");return cv(R[lu(v,R,ap?1:0,1)][c-1])}
if(w=="INDEX"){let R=rr(a[0]),q=nu(a[1])|0,r=1,c=1;if(a.length==2){if(R.length==1&&R[0].length>1)c=q;else r=q}else{r=q;c=nu(a[2])|0}if(r<1||c<1)E("#VALUE!");if(r>R.length||c>R[0].length)E("#REF!");return cv(R[r-1][c-1])}
if(w=="MATCH"){let[v,R]=vg(a),t=1;if(a.length>2)t=Math.sign(nu(a[2])|0);if(R.length>1&&R[0].length>1)E("#N/A");return lu(v,R,t,0)+1}
if(w=="CONCAT"){let o="";for(let g of a){if("rg".includes(g[0])){for(let c of rg2(g).flat())o+=tt(cv(c))}else o+=tt(ev(g))}return o}
if(w=="LEFT"||w=="RIGHT"){let s=tt(ev(a[0])),n=1;if(a.length>1)n=nu(a[1])|0;if(n<0)E("#VALUE!");return w=="LEFT"?s.slice(0,n):n?s.slice(-n):""}
if(w=="LEN"){return tt(ev(a[0])).length}
if(w=="DATE"){let y=a.map(g=>nu(g)|0);if(y[0]<1900||y[0]>9999)E("#NUM!");let d=(Date.UTC(y[0],y[1]-1,y[2])-J)/864e5,s=d<=60?d-1:d;if(!(s>=61&&s<=2958465))E("#NUM!");return s}
if(w=="YEAR"||w=="MONTH"||w=="DAY"){let s=nu(a[0])|0;if(!(s>=61&&s<=2958465))E("#NUM!");let d=new Date(J+s*864e5);return w=="YEAR"?d.getUTCFullYear():w=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
E("#NAME?")}
cy=(t,n,s)=>{for(let y of W.get(n)){if(y==t)return 1;if(!Array.isArray(C.get(y))||s.has(y))continue;s.add(y);if(cy(t,y,s))return 1}return 0}
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
for(let id of readdirSync(I)){C=new Map;W=new Map;for(let l of readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if(!l)continue;let[r,c]=l.split("\t");if(c[0]=="="){D=[];lx(c.slice(1));p=0;try{C.set(r,pb(0))}catch(e){C.set(r,e.e?e:{e:"#VALUE!"})}W.set(r,D);}else C.set(r,c[0]=="'"?c.slice(1):c=="TRUE"?true:c=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c)}Y=new Set;for(let r of W.keys())if(cy(r,r,new Set))Y.add(r);let o="";for(let r of W.keys()){let v;try{v=cv(r)}catch(e){v=e}o+=r+"\t"+(v===null?"0":typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":v.e)+"\n"}mkdirSync(O+"/"+id,{recursive:true});writeFileSync(O+"/"+id+"/values.txt",o)}
