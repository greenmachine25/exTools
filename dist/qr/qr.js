var $t=Object.create;var kt=Object.defineProperty;var Tt=Object.getOwnPropertyDescriptor;var It=Object.getOwnPropertyNames;var Qt=Object.getPrototypeOf,Ut=Object.prototype.hasOwnProperty;var jt=(x,d)=>()=>(d||x((d={exports:{}}).exports,d),d.exports);var Ht=(x,d,g,y)=>{if(d&&typeof d=="object"||typeof d=="function")for(let w of It(d))!Ut.call(x,w)&&w!==g&&kt(x,w,{get:()=>d[w],enumerable:!(y=Tt(d,w))||y.enumerable});return x};var Gt=(x,d,g)=>(g=x!=null?$t(Qt(x)):{},Ht(d||!x||!x.__esModule?kt(g,"default",{value:x,enumerable:!0}):g,x));var Lt=jt((bt,Ct)=>{(function(x,d){typeof bt=="object"&&typeof Ct=="object"?Ct.exports=d():typeof define=="function"&&define.amd?define([],d):typeof bt=="object"?bt.QRCodeStyling=d():x.QRCodeStyling=d()})(bt,()=>(()=>{var x={873:(w,S)=>{var L,B,j=function(){var $=function(p,u){var l=p,e=W[u],t=null,r=0,n=null,o=[],s={},b=function(i,c){t=function(a){for(var h=new Array(a),m=0;m<a;m+=1){h[m]=new Array(a);for(var k=0;k<a;k+=1)h[m][k]=null}return h}(r=4*l+17),v(0,0),v(r-7,0),v(0,r-7),C(),_(),f(i,c),l>=7&&E(i),n==null&&(n=D(l,e,o)),q(n,c)},v=function(i,c){for(var a=-1;a<=7;a+=1)if(!(i+a<=-1||r<=i+a))for(var h=-1;h<=7;h+=1)c+h<=-1||r<=c+h||(t[i+a][c+h]=0<=a&&a<=6&&(h==0||h==6)||0<=h&&h<=6&&(a==0||a==6)||2<=a&&a<=4&&2<=h&&h<=4)},_=function(){for(var i=8;i<r-8;i+=1)t[i][6]==null&&(t[i][6]=i%2==0);for(var c=8;c<r-8;c+=1)t[6][c]==null&&(t[6][c]=c%2==0)},C=function(){for(var i=X.getPatternPosition(l),c=0;c<i.length;c+=1)for(var a=0;a<i.length;a+=1){var h=i[c],m=i[a];if(t[h][m]==null)for(var k=-2;k<=2;k+=1)for(var P=-2;P<=2;P+=1)t[h+k][m+P]=k==-2||k==2||P==-2||P==2||k==0&&P==0}},E=function(i){for(var c=X.getBCHTypeNumber(l),a=0;a<18;a+=1){var h=!i&&(c>>a&1)==1;t[Math.floor(a/3)][a%3+r-8-3]=h}for(a=0;a<18;a+=1)h=!i&&(c>>a&1)==1,t[a%3+r-8-3][Math.floor(a/3)]=h},f=function(i,c){for(var a=e<<3|c,h=X.getBCHTypeInfo(a),m=0;m<15;m+=1){var k=!i&&(h>>m&1)==1;m<6?t[m][8]=k:m<8?t[m+1][8]=k:t[r-15+m][8]=k}for(m=0;m<15;m+=1)k=!i&&(h>>m&1)==1,m<8?t[8][r-m-1]=k:m<9?t[8][15-m-1+1]=k:t[8][15-m-1]=k;t[r-8][8]=!i},q=function(i,c){for(var a=-1,h=r-1,m=7,k=0,P=X.getMaskFunction(c),O=r-1;O>0;O-=2)for(O==6&&(O-=1);;){for(var I=0;I<2;I+=1)if(t[h][O-I]==null){var Q=!1;k<i.length&&(Q=(i[k]>>>m&1)==1),P(h,O-I)&&(Q=!Q),t[h][O-I]=Q,(m-=1)==-1&&(k+=1,m=7)}if((h+=a)<0||r<=h){h-=a,a=-a;break}}},D=function(i,c,a){for(var h=tt.getRSBlocks(i,c),m=nt(),k=0;k<a.length;k+=1){var P=a[k];m.put(P.getMode(),4),m.put(P.getLength(),X.getLengthInBits(P.getMode(),i)),P.write(m)}var O=0;for(k=0;k<h.length;k+=1)O+=h[k].dataCount;if(m.getLengthInBits()>8*O)throw"code length overflow. ("+m.getLengthInBits()+">"+8*O+")";for(m.getLengthInBits()+4<=8*O&&m.put(0,4);m.getLengthInBits()%8!=0;)m.putBit(!1);for(;!(m.getLengthInBits()>=8*O||(m.put(236,8),m.getLengthInBits()>=8*O));)m.put(17,8);return function(I,Q){for(var H=0,rt=0,Z=0,G=new Array(Q.length),U=new Array(Q.length),A=0;A<Q.length;A+=1){var V=Q[A].dataCount,et=Q[A].totalCount-V;rt=Math.max(rt,V),Z=Math.max(Z,et),G[A]=new Array(V);for(var N=0;N<G[A].length;N+=1)G[A][N]=255&I.getBuffer()[N+H];H+=V;var dt=X.getErrorCorrectPolynomial(et),st=J(G[A],dt.getLength()-1).mod(dt);for(U[A]=new Array(dt.getLength()-1),N=0;N<U[A].length;N+=1){var ot=N+st.getLength()-U[A].length;U[A][N]=ot>=0?st.getAt(ot):0}}var xt=0;for(N=0;N<Q.length;N+=1)xt+=Q[N].totalCount;var vt=new Array(xt),gt=0;for(N=0;N<rt;N+=1)for(A=0;A<Q.length;A+=1)N<G[A].length&&(vt[gt]=G[A][N],gt+=1);for(N=0;N<Z;N+=1)for(A=0;A<Q.length;A+=1)N<U[A].length&&(vt[gt]=U[A][N],gt+=1);return vt}(m,h)};s.addData=function(i,c){var a=null;switch(c=c||"Byte"){case"Numeric":a=lt(i);break;case"Alphanumeric":a=ht(i);break;case"Byte":a=pt(i);break;case"Kanji":a=ct(i);break;default:throw"mode:"+c}o.push(a),n=null},s.isDark=function(i,c){if(i<0||r<=i||c<0||r<=c)throw i+","+c;return t[i][c]},s.getModuleCount=function(){return r},s.make=function(){if(l<1){for(var i=1;i<40;i++){for(var c=tt.getRSBlocks(i,e),a=nt(),h=0;h<o.length;h++){var m=o[h];a.put(m.getMode(),4),a.put(m.getLength(),X.getLengthInBits(m.getMode(),i)),m.write(a)}var k=0;for(h=0;h<c.length;h++)k+=c[h].dataCount;if(a.getLengthInBits()<=8*k)break}l=i}b(!1,function(){for(var P=0,O=0,I=0;I<8;I+=1){b(!0,I);var Q=X.getLostPoint(s);(I==0||P>Q)&&(P=Q,O=I)}return O}())},s.createTableTag=function(i,c){i=i||2;var a="";a+='<table style="',a+=" border-width: 0px; border-style: none;",a+=" border-collapse: collapse;",a+=" padding: 0px; margin: "+(c=c===void 0?4*i:c)+"px;",a+='">',a+="<tbody>";for(var h=0;h<s.getModuleCount();h+=1){a+="<tr>";for(var m=0;m<s.getModuleCount();m+=1)a+='<td style="',a+=" border-width: 0px; border-style: none;",a+=" border-collapse: collapse;",a+=" padding: 0px; margin: 0px;",a+=" width: "+i+"px;",a+=" height: "+i+"px;",a+=" background-color: ",a+=s.isDark(h,m)?"#000000":"#ffffff",a+=";",a+='"/>';a+="</tr>"}return(a+="</tbody>")+"</table>"},s.createSvgTag=function(i,c,a,h){var m={};typeof arguments[0]=="object"&&(i=(m=arguments[0]).cellSize,c=m.margin,a=m.alt,h=m.title),i=i||2,c=c===void 0?4*i:c,(a=typeof a=="string"?{text:a}:a||{}).text=a.text||null,a.id=a.text?a.id||"qrcode-description":null,(h=typeof h=="string"?{text:h}:h||{}).text=h.text||null,h.id=h.text?h.id||"qrcode-title":null;var k,P,O,I,Q=s.getModuleCount()*i+2*c,H="";for(I="l"+i+",0 0,"+i+" -"+i+",0 0,-"+i+"z ",H+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',H+=m.scalable?"":' width="'+Q+'px" height="'+Q+'px"',H+=' viewBox="0 0 '+Q+" "+Q+'" ',H+=' preserveAspectRatio="xMinYMin meet"',H+=h.text||a.text?' role="img" aria-labelledby="'+M([h.id,a.id].join(" ").trim())+'"':"",H+=">",H+=h.text?'<title id="'+M(h.id)+'">'+M(h.text)+"</title>":"",H+=a.text?'<description id="'+M(a.id)+'">'+M(a.text)+"</description>":"",H+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',H+='<path d="',P=0;P<s.getModuleCount();P+=1)for(O=P*i+c,k=0;k<s.getModuleCount();k+=1)s.isDark(P,k)&&(H+="M"+(k*i+c)+","+O+I);return(H+='" stroke="transparent" fill="black"/>')+"</svg>"},s.createDataURL=function(i,c){i=i||2,c=c===void 0?4*i:c;var a=s.getModuleCount()*i+2*c,h=c,m=a-c;return it(a,a,function(k,P){if(h<=k&&k<m&&h<=P&&P<m){var O=Math.floor((k-h)/i),I=Math.floor((P-h)/i);return s.isDark(I,O)?0:1}return 1})},s.createImgTag=function(i,c,a){i=i||2,c=c===void 0?4*i:c;var h=s.getModuleCount()*i+2*c,m="";return m+="<img",m+=' src="',m+=s.createDataURL(i,c),m+='"',m+=' width="',m+=h,m+='"',m+=' height="',m+=h,m+='"',a&&(m+=' alt="',m+=M(a),m+='"'),m+"/>"};var M=function(i){for(var c="",a=0;a<i.length;a+=1){var h=i.charAt(a);switch(h){case"<":c+="&lt;";break;case">":c+="&gt;";break;case"&":c+="&amp;";break;case'"':c+="&quot;";break;default:c+=h}}return c};return s.createASCII=function(i,c){if((i=i||1)<2)return function(G){G=G===void 0?2:G;var U,A,V,et,N,dt=1*s.getModuleCount()+2*G,st=G,ot=dt-G,xt={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},vt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},gt="";for(U=0;U<dt;U+=2){for(V=Math.floor((U-st)/1),et=Math.floor((U+1-st)/1),A=0;A<dt;A+=1)N="\u2588",st<=A&&A<ot&&st<=U&&U<ot&&s.isDark(V,Math.floor((A-st)/1))&&(N=" "),st<=A&&A<ot&&st<=U+1&&U+1<ot&&s.isDark(et,Math.floor((A-st)/1))?N+=" ":N+="\u2588",gt+=G<1&&U+1>=ot?vt[N]:xt[N];gt+=`
`}return dt%2&&G>0?gt.substring(0,gt.length-dt-1)+Array(dt+1).join("\u2580"):gt.substring(0,gt.length-1)}(c);i-=1,c=c===void 0?2*i:c;var a,h,m,k,P=s.getModuleCount()*i+2*c,O=c,I=P-c,Q=Array(i+1).join("\u2588\u2588"),H=Array(i+1).join("  "),rt="",Z="";for(a=0;a<P;a+=1){for(m=Math.floor((a-O)/i),Z="",h=0;h<P;h+=1)k=1,O<=h&&h<I&&O<=a&&a<I&&s.isDark(m,Math.floor((h-O)/i))&&(k=0),Z+=k?Q:H;for(m=0;m<i;m+=1)rt+=Z+`
`}return rt.substring(0,rt.length-1)},s.renderTo2dContext=function(i,c){c=c||2;for(var a=s.getModuleCount(),h=0;h<a;h++)for(var m=0;m<a;m++)i.fillStyle=s.isDark(h,m)?"black":"white",i.fillRect(h*c,m*c,c,c)},s};$.stringToBytes=($.stringToBytesFuncs={default:function(p){for(var u=[],l=0;l<p.length;l+=1){var e=p.charCodeAt(l);u.push(255&e)}return u}}).default,$.createStringToBytes=function(p,u){var l=function(){for(var t=ut(p),r=function(){var _=t.read();if(_==-1)throw"eof";return _},n=0,o={};;){var s=t.read();if(s==-1)break;var b=r(),v=r()<<8|r();o[String.fromCharCode(s<<8|b)]=v,n+=1}if(n!=u)throw n+" != "+u;return o}(),e=63;return function(t){for(var r=[],n=0;n<t.length;n+=1){var o=t.charCodeAt(n);if(o<128)r.push(o);else{var s=l[t.charAt(n)];typeof s=="number"?(255&s)==s?r.push(s):(r.push(s>>>8),r.push(255&s)):r.push(e)}}return r}};var F,T,R,z,K,W={L:1,M:0,Q:3,H:2},X=(F=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],T=1335,R=7973,K=function(p){for(var u=0;p!=0;)u+=1,p>>>=1;return u},(z={}).getBCHTypeInfo=function(p){for(var u=p<<10;K(u)-K(T)>=0;)u^=T<<K(u)-K(T);return 21522^(p<<10|u)},z.getBCHTypeNumber=function(p){for(var u=p<<12;K(u)-K(R)>=0;)u^=R<<K(u)-K(R);return p<<12|u},z.getPatternPosition=function(p){return F[p-1]},z.getMaskFunction=function(p){switch(p){case 0:return function(u,l){return(u+l)%2==0};case 1:return function(u,l){return u%2==0};case 2:return function(u,l){return l%3==0};case 3:return function(u,l){return(u+l)%3==0};case 4:return function(u,l){return(Math.floor(u/2)+Math.floor(l/3))%2==0};case 5:return function(u,l){return u*l%2+u*l%3==0};case 6:return function(u,l){return(u*l%2+u*l%3)%2==0};case 7:return function(u,l){return(u*l%3+(u+l)%2)%2==0};default:throw"bad maskPattern:"+p}},z.getErrorCorrectPolynomial=function(p){for(var u=J([1],0),l=0;l<p;l+=1)u=u.multiply(J([1,Y.gexp(l)],0));return u},z.getLengthInBits=function(p,u){if(1<=u&&u<10)switch(p){case 1:return 10;case 2:return 9;case 4:case 8:return 8;default:throw"mode:"+p}else if(u<27)switch(p){case 1:return 12;case 2:return 11;case 4:return 16;case 8:return 10;default:throw"mode:"+p}else{if(!(u<41))throw"type:"+u;switch(p){case 1:return 14;case 2:return 13;case 4:return 16;case 8:return 12;default:throw"mode:"+p}}},z.getLostPoint=function(p){for(var u=p.getModuleCount(),l=0,e=0;e<u;e+=1)for(var t=0;t<u;t+=1){for(var r=0,n=p.isDark(e,t),o=-1;o<=1;o+=1)if(!(e+o<0||u<=e+o))for(var s=-1;s<=1;s+=1)t+s<0||u<=t+s||o==0&&s==0||n==p.isDark(e+o,t+s)&&(r+=1);r>5&&(l+=3+r-5)}for(e=0;e<u-1;e+=1)for(t=0;t<u-1;t+=1){var b=0;p.isDark(e,t)&&(b+=1),p.isDark(e+1,t)&&(b+=1),p.isDark(e,t+1)&&(b+=1),p.isDark(e+1,t+1)&&(b+=1),b!=0&&b!=4||(l+=3)}for(e=0;e<u;e+=1)for(t=0;t<u-6;t+=1)p.isDark(e,t)&&!p.isDark(e,t+1)&&p.isDark(e,t+2)&&p.isDark(e,t+3)&&p.isDark(e,t+4)&&!p.isDark(e,t+5)&&p.isDark(e,t+6)&&(l+=40);for(t=0;t<u;t+=1)for(e=0;e<u-6;e+=1)p.isDark(e,t)&&!p.isDark(e+1,t)&&p.isDark(e+2,t)&&p.isDark(e+3,t)&&p.isDark(e+4,t)&&!p.isDark(e+5,t)&&p.isDark(e+6,t)&&(l+=40);var v=0;for(t=0;t<u;t+=1)for(e=0;e<u;e+=1)p.isDark(e,t)&&(v+=1);return l+Math.abs(100*v/u/u-50)/5*10},z),Y=function(){for(var p=new Array(256),u=new Array(256),l=0;l<8;l+=1)p[l]=1<<l;for(l=8;l<256;l+=1)p[l]=p[l-4]^p[l-5]^p[l-6]^p[l-8];for(l=0;l<255;l+=1)u[p[l]]=l;return{glog:function(e){if(e<1)throw"glog("+e+")";return u[e]},gexp:function(e){for(;e<0;)e+=255;for(;e>=256;)e-=255;return p[e]}}}();function J(p,u){if(p.length===void 0)throw p.length+"/"+u;var l=function(){for(var t=0;t<p.length&&p[t]==0;)t+=1;for(var r=new Array(p.length-t+u),n=0;n<p.length-t;n+=1)r[n]=p[n+t];return r}(),e={getAt:function(t){return l[t]},getLength:function(){return l.length},multiply:function(t){for(var r=new Array(e.getLength()+t.getLength()-1),n=0;n<e.getLength();n+=1)for(var o=0;o<t.getLength();o+=1)r[n+o]^=Y.gexp(Y.glog(e.getAt(n))+Y.glog(t.getAt(o)));return J(r,0)},mod:function(t){if(e.getLength()-t.getLength()<0)return e;for(var r=Y.glog(e.getAt(0))-Y.glog(t.getAt(0)),n=new Array(e.getLength()),o=0;o<e.getLength();o+=1)n[o]=e.getAt(o);for(o=0;o<t.getLength();o+=1)n[o]^=Y.gexp(Y.glog(t.getAt(o))+r);return J(n,0).mod(t)}};return e}var tt=function(){var p=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],u=function(e,t){var r={};return r.totalCount=e,r.dataCount=t,r},l={getRSBlocks:function(e,t){var r=function(E,f){switch(f){case W.L:return p[4*(E-1)+0];case W.M:return p[4*(E-1)+1];case W.Q:return p[4*(E-1)+2];case W.H:return p[4*(E-1)+3];default:return}}(e,t);if(r===void 0)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+t;for(var n=r.length/3,o=[],s=0;s<n;s+=1)for(var b=r[3*s+0],v=r[3*s+1],_=r[3*s+2],C=0;C<b;C+=1)o.push(u(v,_));return o}};return l}(),nt=function(){var p=[],u=0,l={getBuffer:function(){return p},getAt:function(e){var t=Math.floor(e/8);return(p[t]>>>7-e%8&1)==1},put:function(e,t){for(var r=0;r<t;r+=1)l.putBit((e>>>t-r-1&1)==1)},getLengthInBits:function(){return u},putBit:function(e){var t=Math.floor(u/8);p.length<=t&&p.push(0),e&&(p[t]|=128>>>u%8),u+=1}};return l},lt=function(p){var u=p,l={getMode:function(){return 1},getLength:function(r){return u.length},write:function(r){for(var n=u,o=0;o+2<n.length;)r.put(e(n.substring(o,o+3)),10),o+=3;o<n.length&&(n.length-o==1?r.put(e(n.substring(o,o+1)),4):n.length-o==2&&r.put(e(n.substring(o,o+2)),7))}},e=function(r){for(var n=0,o=0;o<r.length;o+=1)n=10*n+t(r.charAt(o));return n},t=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return l},ht=function(p){var u=p,l={getMode:function(){return 2},getLength:function(t){return u.length},write:function(t){for(var r=u,n=0;n+1<r.length;)t.put(45*e(r.charAt(n))+e(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(e(r.charAt(n)),6)}},e=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-48;if("A"<=t&&t<="Z")return t.charCodeAt(0)-65+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return l},pt=function(p){var u=$.stringToBytes(p);return{getMode:function(){return 4},getLength:function(l){return u.length},write:function(l){for(var e=0;e<u.length;e+=1)l.put(u[e],8)}}},ct=function(p){var u=$.stringToBytesFuncs.SJIS;if(!u)throw"sjis not supported.";(function(){var t=u("\u53CB");if(t.length!=2||(t[0]<<8|t[1])!=38726)throw"sjis not supported."})();var l=u(p),e={getMode:function(){return 8},getLength:function(t){return~~(l.length/2)},write:function(t){for(var r=l,n=0;n+1<r.length;){var o=(255&r[n])<<8|255&r[n+1];if(33088<=o&&o<=40956)o-=33088;else{if(!(57408<=o&&o<=60351))throw"illegal char at "+(n+1)+"/"+o;o-=49472}o=192*(o>>>8&255)+(255&o),t.put(o,13),n+=2}if(n<r.length)throw"illegal char at "+(n+1)}};return e},at=function(){var p=[],u={writeByte:function(l){p.push(255&l)},writeShort:function(l){u.writeByte(l),u.writeByte(l>>>8)},writeBytes:function(l,e,t){e=e||0,t=t||l.length;for(var r=0;r<t;r+=1)u.writeByte(l[r+e])},writeString:function(l){for(var e=0;e<l.length;e+=1)u.writeByte(l.charCodeAt(e))},toByteArray:function(){return p},toString:function(){var l="";l+="[";for(var e=0;e<p.length;e+=1)e>0&&(l+=","),l+=p[e];return l+"]"}};return u},ut=function(p){var u=p,l=0,e=0,t=0,r={read:function(){for(;t<8;){if(l>=u.length){if(t==0)return-1;throw"unexpected end of file./"+t}var o=u.charAt(l);if(l+=1,o=="=")return t=0,-1;o.match(/^\s$/)||(e=e<<6|n(o.charCodeAt(0)),t+=6)}var s=e>>>t-8&255;return t-=8,s}},n=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},it=function(p,u,l){for(var e=function(v,_){var C=v,E=_,f=new Array(v*_),q={setPixel:function(i,c,a){f[c*C+i]=a},write:function(i){i.writeString("GIF87a"),i.writeShort(C),i.writeShort(E),i.writeByte(128),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(255),i.writeByte(255),i.writeByte(255),i.writeString(","),i.writeShort(0),i.writeShort(0),i.writeShort(C),i.writeShort(E),i.writeByte(0);var c=D(2);i.writeByte(2);for(var a=0;c.length-a>255;)i.writeByte(255),i.writeBytes(c,a,255),a+=255;i.writeByte(c.length-a),i.writeBytes(c,a,c.length-a),i.writeByte(0),i.writeString(";")}},D=function(i){for(var c=1<<i,a=1+(1<<i),h=i+1,m=M(),k=0;k<c;k+=1)m.add(String.fromCharCode(k));m.add(String.fromCharCode(c)),m.add(String.fromCharCode(a));var P,O,I,Q=at(),H=(P=Q,O=0,I=0,{write:function(U,A){if(U>>>A)throw"length over";for(;O+A>=8;)P.writeByte(255&(U<<O|I)),A-=8-O,U>>>=8-O,I=0,O=0;I|=U<<O,O+=A},flush:function(){O>0&&P.writeByte(I)}});H.write(c,h);var rt=0,Z=String.fromCharCode(f[rt]);for(rt+=1;rt<f.length;){var G=String.fromCharCode(f[rt]);rt+=1,m.contains(Z+G)?Z+=G:(H.write(m.indexOf(Z),h),m.size()<4095&&(m.size()==1<<h&&(h+=1),m.add(Z+G)),Z=G)}return H.write(m.indexOf(Z),h),H.write(a,h),H.flush(),Q.toByteArray()},M=function(){var i={},c=0,a={add:function(h){if(a.contains(h))throw"dup key:"+h;i[h]=c,c+=1},size:function(){return c},indexOf:function(h){return i[h]},contains:function(h){return i[h]!==void 0}};return a};return q}(p,u),t=0;t<u;t+=1)for(var r=0;r<p;r+=1)e.setPixel(r,t,l(r,t));var n=at();e.write(n);for(var o=function(){var v=0,_=0,C=0,E="",f={},q=function(M){E+=String.fromCharCode(D(63&M))},D=function(M){if(!(M<0)){if(M<26)return 65+M;if(M<52)return M-26+97;if(M<62)return M-52+48;if(M==62)return 43;if(M==63)return 47}throw"n:"+M};return f.writeByte=function(M){for(v=v<<8|255&M,_+=8,C+=1;_>=6;)q(v>>>_-6),_-=6},f.flush=function(){if(_>0&&(q(v<<6-_),v=0,_=0),C%3!=0)for(var M=3-C%3,i=0;i<M;i+=1)E+="="},f.toString=function(){return E},f}(),s=n.toByteArray(),b=0;b<s.length;b+=1)o.writeByte(s[b]);return o.flush(),"data:image/gif;base64,"+o};return $}();j.stringToBytesFuncs["UTF-8"]=function($){return function(F){for(var T=[],R=0;R<F.length;R++){var z=F.charCodeAt(R);z<128?T.push(z):z<2048?T.push(192|z>>6,128|63&z):z<55296||z>=57344?T.push(224|z>>12,128|z>>6&63,128|63&z):(R++,z=65536+((1023&z)<<10|1023&F.charCodeAt(R)),T.push(240|z>>18,128|z>>12&63,128|z>>6&63,128|63&z))}return T}($)},(B=typeof(L=function(){return j})=="function"?L.apply(S,[]):L)===void 0||(w.exports=B)}},d={};function g(w){var S=d[w];if(S!==void 0)return S.exports;var L=d[w]={exports:{}};return x[w](L,L.exports,g),L.exports}g.n=w=>{var S=w&&w.__esModule?()=>w.default:()=>w;return g.d(S,{a:S}),S},g.d=(w,S)=>{for(var L in S)g.o(S,L)&&!g.o(w,L)&&Object.defineProperty(w,L,{enumerable:!0,get:S[L]})},g.o=(w,S)=>Object.prototype.hasOwnProperty.call(w,S);var y={};return(()=>{"use strict";g.d(y,{default:()=>u});let w=l=>!!l&&typeof l=="object"&&!Array.isArray(l);function S(l,...e){if(!e.length)return l;let t=e.shift();return t!==void 0&&w(l)&&w(t)?(l=Object.assign({},l),Object.keys(t).forEach(r=>{let n=l[r],o=t[r];Array.isArray(n)&&Array.isArray(o)?l[r]=o:w(n)&&w(o)?l[r]=S(Object.assign({},n),o):l[r]=o}),S(l,...e)):l}function L(l,e){let t=document.createElement("a");t.download=e,t.href=l,document.body.appendChild(t),t.click(),document.body.removeChild(t)}let B={L:.07,M:.15,Q:.25,H:.3};class j{constructor({svg:e,type:t,window:r}){this._svg=e,this._type=t,this._window=r}draw(e,t,r,n){let o;switch(this._type){case"dots":o=this._drawDot;break;case"classy":o=this._drawClassy;break;case"classy-rounded":o=this._drawClassyRounded;break;case"rounded":o=this._drawRounded;break;case"extra-rounded":o=this._drawExtraRounded;break;default:o=this._drawSquare}o.call(this,{x:e,y:t,size:r,getNeighbor:n})}_rotateFigure({x:e,y:t,size:r,rotation:n=0,draw:o}){var s;let b=e+r/2,v=t+r/2;o(),(s=this._element)===null||s===void 0||s.setAttribute("transform",`rotate(${180*n/Math.PI},${b},${v})`)}_basicDot(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","circle"),this._element.setAttribute("cx",String(r+t/2)),this._element.setAttribute("cy",String(n+t/2)),this._element.setAttribute("r",String(t/2))}}))}_basicSquare(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect"),this._element.setAttribute("x",String(r)),this._element.setAttribute("y",String(n)),this._element.setAttribute("width",String(t)),this._element.setAttribute("height",String(t))}}))}_basicSideRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h `+t/2+`a ${t/2} ${t/2}, 0, 0, 0, 0 ${-t}`)}}))}_basicCornerRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h ${t}v `+-t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${-t/2} ${-t/2}`)}}))}_basicCornerExtraRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h ${t}a ${t} ${t}, 0, 0, 0, ${-t} ${-t}`)}}))}_basicCornersRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v `+t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${t/2} ${t/2}h `+t/2+"v "+-t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${-t/2} ${-t/2}`)}}))}_drawDot({x:e,y:t,size:r}){this._basicDot({x:e,y:t,size:r,rotation:0})}_drawSquare({x:e,y:t,size:r}){this._basicSquare({x:e,y:t,size:r,rotation:0})}_drawRounded({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0,_=o+s+b+v;if(_!==0)if(_>2||o&&s||b&&v)this._basicSquare({x:e,y:t,size:r,rotation:0});else{if(_===2){let C=0;return o&&b?C=Math.PI/2:b&&s?C=Math.PI:s&&v&&(C=-Math.PI/2),void this._basicCornerRounded({x:e,y:t,size:r,rotation:C})}if(_===1){let C=0;return b?C=Math.PI/2:s?C=Math.PI:v&&(C=-Math.PI/2),void this._basicSideRounded({x:e,y:t,size:r,rotation:C})}}else this._basicDot({x:e,y:t,size:r,rotation:0})}_drawExtraRounded({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0,_=o+s+b+v;if(_!==0)if(_>2||o&&s||b&&v)this._basicSquare({x:e,y:t,size:r,rotation:0});else{if(_===2){let C=0;return o&&b?C=Math.PI/2:b&&s?C=Math.PI:s&&v&&(C=-Math.PI/2),void this._basicCornerExtraRounded({x:e,y:t,size:r,rotation:C})}if(_===1){let C=0;return b?C=Math.PI/2:s?C=Math.PI:v&&(C=-Math.PI/2),void this._basicSideRounded({x:e,y:t,size:r,rotation:C})}}else this._basicDot({x:e,y:t,size:r,rotation:0})}_drawClassy({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0;o+s+b+v!==0?o||b?s||v?this._basicSquare({x:e,y:t,size:r,rotation:0}):this._basicCornerRounded({x:e,y:t,size:r,rotation:Math.PI/2}):this._basicCornerRounded({x:e,y:t,size:r,rotation:-Math.PI/2}):this._basicCornersRounded({x:e,y:t,size:r,rotation:Math.PI/2})}_drawClassyRounded({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0;o+s+b+v!==0?o||b?s||v?this._basicSquare({x:e,y:t,size:r,rotation:0}):this._basicCornerExtraRounded({x:e,y:t,size:r,rotation:Math.PI/2}):this._basicCornerExtraRounded({x:e,y:t,size:r,rotation:-Math.PI/2}):this._basicCornersRounded({x:e,y:t,size:r,rotation:Math.PI/2})}}let $={dot:"dot",square:"square",extraRounded:"extra-rounded"},F=Object.values($);class T{constructor({svg:e,type:t,window:r}){this._svg=e,this._type=t,this._window=r}draw(e,t,r,n){let o;switch(this._type){case $.square:o=this._drawSquare;break;case $.extraRounded:o=this._drawExtraRounded;break;default:o=this._drawDot}o.call(this,{x:e,y:t,size:r,rotation:n})}_rotateFigure({x:e,y:t,size:r,rotation:n=0,draw:o}){var s;let b=e+r/2,v=t+r/2;o(),(s=this._element)===null||s===void 0||s.setAttribute("transform",`rotate(${180*n/Math.PI},${b},${v})`)}_basicDot(e){let{size:t,x:r,y:n}=e,o=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${r+t/2} ${n}a ${t/2} ${t/2} 0 1 0 0.1 0zm 0 ${o}a ${t/2-o} ${t/2-o} 0 1 1 -0.1 0Z`)}}))}_basicSquare(e){let{size:t,x:r,y:n}=e,o=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h ${t}v `+-t+`zM ${r+o} ${n+o}h `+(t-2*o)+"v "+(t-2*o)+"h "+(2*o-t)+"z")}}))}_basicExtraRounded(e){let{size:t,x:r,y:n}=e,o=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${r} ${n+2.5*o}v `+2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*o} ${2.5*o}h `+2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*o} ${2.5*-o}v `+-2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*-o} ${2.5*-o}h `+-2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*-o} ${2.5*o}M ${r+2.5*o} ${n+o}h `+2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*o} ${1.5*o}v `+2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*-o} ${1.5*o}h `+-2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*-o} ${1.5*-o}v `+-2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*o} ${1.5*-o}`)}}))}_drawDot({x:e,y:t,size:r,rotation:n}){this._basicDot({x:e,y:t,size:r,rotation:n})}_drawSquare({x:e,y:t,size:r,rotation:n}){this._basicSquare({x:e,y:t,size:r,rotation:n})}_drawExtraRounded({x:e,y:t,size:r,rotation:n}){this._basicExtraRounded({x:e,y:t,size:r,rotation:n})}}let R={dot:"dot",square:"square"},z=Object.values(R);class K{constructor({svg:e,type:t,window:r}){this._svg=e,this._type=t,this._window=r}draw(e,t,r,n){let o;o=this._type===R.square?this._drawSquare:this._drawDot,o.call(this,{x:e,y:t,size:r,rotation:n})}_rotateFigure({x:e,y:t,size:r,rotation:n=0,draw:o}){var s;let b=e+r/2,v=t+r/2;o(),(s=this._element)===null||s===void 0||s.setAttribute("transform",`rotate(${180*n/Math.PI},${b},${v})`)}_basicDot(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","circle"),this._element.setAttribute("cx",String(r+t/2)),this._element.setAttribute("cy",String(n+t/2)),this._element.setAttribute("r",String(t/2))}}))}_basicSquare(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect"),this._element.setAttribute("x",String(r)),this._element.setAttribute("y",String(n)),this._element.setAttribute("width",String(t)),this._element.setAttribute("height",String(t))}}))}_drawDot({x:e,y:t,size:r,rotation:n}){this._basicDot({x:e,y:t,size:r,rotation:n})}_drawSquare({x:e,y:t,size:r,rotation:n}){this._basicSquare({x:e,y:t,size:r,rotation:n})}}let W="circle",X=[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]],Y=[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,1,1,1,0,0],[0,0,1,1,1,0,0],[0,0,1,1,1,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]];class J{constructor(e,t){this._roundSize=r=>this._options.dotsOptions.roundSize?Math.floor(r):r,this._window=t,this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","svg"),this._element.setAttribute("width",String(e.width)),this._element.setAttribute("height",String(e.height)),this._element.setAttribute("xmlns:xlink","http://www.w3.org/1999/xlink"),e.dotsOptions.roundSize||this._element.setAttribute("shape-rendering","crispEdges"),this._element.setAttribute("viewBox",`0 0 ${e.width} ${e.height}`),this._defs=this._window.document.createElementNS("http://www.w3.org/2000/svg","defs"),this._element.appendChild(this._defs),this._imageUri=e.image,this._instanceId=J.instanceCount++,this._options=e}get width(){return this._options.width}get height(){return this._options.height}getElement(){return this._element}async drawQR(e){let t=e.getModuleCount(),r=Math.min(this._options.width,this._options.height)-2*this._options.margin,n=this._options.shape===W?r/Math.sqrt(2):r,o=this._roundSize(n/t),s={hideXDots:0,hideYDots:0,width:0,height:0};if(this._qr=e,this._options.image){if(await this.loadImage(),!this._image)return;let{imageOptions:b,qrOptions:v}=this._options,_=b.imageSize*B[v.errorCorrectionLevel],C=Math.floor(_*t*t);s=function({originalHeight:E,originalWidth:f,maxHiddenDots:q,maxHiddenAxisDots:D,dotSize:M}){let i={x:0,y:0},c={x:0,y:0};if(E<=0||f<=0||q<=0||M<=0)return{height:0,width:0,hideYDots:0,hideXDots:0};let a=E/f;return i.x=Math.floor(Math.sqrt(q/a)),i.x<=0&&(i.x=1),D&&D<i.x&&(i.x=D),i.x%2==0&&i.x--,c.x=i.x*M,i.y=1+2*Math.ceil((i.x*a-1)/2),c.y=Math.round(c.x*a),(i.y*i.x>q||D&&D<i.y)&&(D&&D<i.y?(i.y=D,i.y%2==0&&i.x--):i.y-=2,c.y=i.y*M,i.x=1+2*Math.ceil((i.y/a-1)/2),c.x=Math.round(c.y/a)),{height:c.y,width:c.x,hideYDots:i.y,hideXDots:i.x}}({originalWidth:this._image.width,originalHeight:this._image.height,maxHiddenDots:C,maxHiddenAxisDots:t-14,dotSize:o})}this.drawBackground(),this.drawDots((b,v)=>{var _,C,E,f,q,D;return!(this._options.imageOptions.hideBackgroundDots&&b>=(t-s.hideYDots)/2&&b<(t+s.hideYDots)/2&&v>=(t-s.hideXDots)/2&&v<(t+s.hideXDots)/2||!((_=X[b])===null||_===void 0)&&_[v]||!((C=X[b-t+7])===null||C===void 0)&&C[v]||!((E=X[b])===null||E===void 0)&&E[v-t+7]||!((f=Y[b])===null||f===void 0)&&f[v]||!((q=Y[b-t+7])===null||q===void 0)&&q[v]||!((D=Y[b])===null||D===void 0)&&D[v-t+7])}),this.drawCorners(),this._options.image&&await this.drawImage({width:s.width,height:s.height,count:t,dotSize:o})}drawBackground(){var e,t,r;let n=this._element,o=this._options;if(n){let s=(e=o.backgroundOptions)===null||e===void 0?void 0:e.gradient,b=(t=o.backgroundOptions)===null||t===void 0?void 0:t.color,v=o.height,_=o.width;if(s||b){let C=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect");this._backgroundClipPath=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),this._backgroundClipPath.setAttribute("id",`clip-path-background-color-${this._instanceId}`),this._defs.appendChild(this._backgroundClipPath),!((r=o.backgroundOptions)===null||r===void 0)&&r.round&&(v=_=Math.min(o.width,o.height),C.setAttribute("rx",String(v/2*o.backgroundOptions.round))),C.setAttribute("x",String(this._roundSize((o.width-_)/2))),C.setAttribute("y",String(this._roundSize((o.height-v)/2))),C.setAttribute("width",String(_)),C.setAttribute("height",String(v)),this._backgroundClipPath.appendChild(C),this._createColor({options:s,color:b,additionalRotation:0,x:0,y:0,height:o.height,width:o.width,name:`background-color-${this._instanceId}`})}}}drawDots(e){var t,r;if(!this._qr)throw"QR code is not defined";let n=this._options,o=this._qr.getModuleCount();if(o>n.width||o>n.height)throw"The canvas is too small.";let s=Math.min(n.width,n.height)-2*n.margin,b=n.shape===W?s/Math.sqrt(2):s,v=this._roundSize(b/o),_=this._roundSize((n.width-o*v)/2),C=this._roundSize((n.height-o*v)/2),E=new j({svg:this._element,type:n.dotsOptions.type,window:this._window});this._dotsClipPath=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),this._dotsClipPath.setAttribute("id",`clip-path-dot-color-${this._instanceId}`),this._defs.appendChild(this._dotsClipPath),this._createColor({options:(t=n.dotsOptions)===null||t===void 0?void 0:t.gradient,color:n.dotsOptions.color,additionalRotation:0,x:0,y:0,height:n.height,width:n.width,name:`dot-color-${this._instanceId}`});for(let f=0;f<o;f++)for(let q=0;q<o;q++)e&&!e(f,q)||!((r=this._qr)===null||r===void 0)&&r.isDark(f,q)&&(E.draw(_+q*v,C+f*v,v,(D,M)=>!(q+D<0||f+M<0||q+D>=o||f+M>=o)&&!(e&&!e(f+M,q+D))&&!!this._qr&&this._qr.isDark(f+M,q+D)),E._element&&this._dotsClipPath&&this._dotsClipPath.appendChild(E._element));if(n.shape===W){let f=this._roundSize((s/v-o)/2),q=o+2*f,D=_-f*v,M=C-f*v,i=[],c=this._roundSize(q/2);for(let a=0;a<q;a++){i[a]=[];for(let h=0;h<q;h++)a>=f-1&&a<=q-f&&h>=f-1&&h<=q-f||Math.sqrt((a-c)*(a-c)+(h-c)*(h-c))>c?i[a][h]=0:i[a][h]=this._qr.isDark(h-2*f<0?h:h>=o?h-2*f:h-f,a-2*f<0?a:a>=o?a-2*f:a-f)?1:0}for(let a=0;a<q;a++)for(let h=0;h<q;h++)i[a][h]&&(E.draw(D+h*v,M+a*v,v,(m,k)=>{var P;return!!(!((P=i[a+k])===null||P===void 0)&&P[h+m])}),E._element&&this._dotsClipPath&&this._dotsClipPath.appendChild(E._element))}}drawCorners(){if(!this._qr)throw"QR code is not defined";let e=this._element,t=this._options;if(!e)throw"Element code is not defined";let r=this._qr.getModuleCount(),n=Math.min(t.width,t.height)-2*t.margin,o=t.shape===W?n/Math.sqrt(2):n,s=this._roundSize(o/r),b=7*s,v=3*s,_=this._roundSize((t.width-r*s)/2),C=this._roundSize((t.height-r*s)/2);[[0,0,0],[1,0,Math.PI/2],[0,1,-Math.PI/2]].forEach(([E,f,q])=>{var D,M,i,c,a,h,m,k,P,O,I,Q,H,rt;let Z=_+E*s*(r-7),G=C+f*s*(r-7),U=this._dotsClipPath,A=this._dotsClipPath;if((!((D=t.cornersSquareOptions)===null||D===void 0)&&D.gradient||!((M=t.cornersSquareOptions)===null||M===void 0)&&M.color)&&(U=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),U.setAttribute("id",`clip-path-corners-square-color-${E}-${f}-${this._instanceId}`),this._defs.appendChild(U),this._cornersSquareClipPath=this._cornersDotClipPath=A=U,this._createColor({options:(i=t.cornersSquareOptions)===null||i===void 0?void 0:i.gradient,color:(c=t.cornersSquareOptions)===null||c===void 0?void 0:c.color,additionalRotation:q,x:Z,y:G,height:b,width:b,name:`corners-square-color-${E}-${f}-${this._instanceId}`})),((a=t.cornersSquareOptions)===null||a===void 0?void 0:a.type)&&F.includes(t.cornersSquareOptions.type)){let V=new T({svg:this._element,type:t.cornersSquareOptions.type,window:this._window});V.draw(Z,G,b,q),V._element&&U&&U.appendChild(V._element)}else{let V=new j({svg:this._element,type:((h=t.cornersSquareOptions)===null||h===void 0?void 0:h.type)||t.dotsOptions.type,window:this._window});for(let et=0;et<X.length;et++)for(let N=0;N<X[et].length;N++)!((m=X[et])===null||m===void 0)&&m[N]&&(V.draw(Z+N*s,G+et*s,s,(dt,st)=>{var ot;return!!(!((ot=X[et+st])===null||ot===void 0)&&ot[N+dt])}),V._element&&U&&U.appendChild(V._element))}if((!((k=t.cornersDotOptions)===null||k===void 0)&&k.gradient||!((P=t.cornersDotOptions)===null||P===void 0)&&P.color)&&(A=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),A.setAttribute("id",`clip-path-corners-dot-color-${E}-${f}-${this._instanceId}`),this._defs.appendChild(A),this._cornersDotClipPath=A,this._createColor({options:(O=t.cornersDotOptions)===null||O===void 0?void 0:O.gradient,color:(I=t.cornersDotOptions)===null||I===void 0?void 0:I.color,additionalRotation:q,x:Z+2*s,y:G+2*s,height:v,width:v,name:`corners-dot-color-${E}-${f}-${this._instanceId}`})),((Q=t.cornersDotOptions)===null||Q===void 0?void 0:Q.type)&&z.includes(t.cornersDotOptions.type)){let V=new K({svg:this._element,type:t.cornersDotOptions.type,window:this._window});V.draw(Z+2*s,G+2*s,v,q),V._element&&A&&A.appendChild(V._element)}else{let V=new j({svg:this._element,type:((H=t.cornersDotOptions)===null||H===void 0?void 0:H.type)||t.dotsOptions.type,window:this._window});for(let et=0;et<Y.length;et++)for(let N=0;N<Y[et].length;N++)!((rt=Y[et])===null||rt===void 0)&&rt[N]&&(V.draw(Z+N*s,G+et*s,s,(dt,st)=>{var ot;return!!(!((ot=Y[et+st])===null||ot===void 0)&&ot[N+dt])}),V._element&&A&&A.appendChild(V._element))}})}loadImage(){return new Promise((e,t)=>{var r;let n=this._options;if(!n.image)return t("Image is not defined");if(!((r=n.nodeCanvas)===null||r===void 0)&&r.loadImage)n.nodeCanvas.loadImage(n.image).then(o=>{var s,b;if(this._image=o,this._options.imageOptions.saveAsBlob){let v=(s=n.nodeCanvas)===null||s===void 0?void 0:s.createCanvas(this._image.width,this._image.height);(b=v?.getContext("2d"))===null||b===void 0||b.drawImage(o,0,0),this._imageUri=v?.toDataURL()}e()}).catch(t);else{let o=new this._window.Image;typeof n.imageOptions.crossOrigin=="string"&&(o.crossOrigin=n.imageOptions.crossOrigin),this._image=o,o.onload=async()=>{this._options.imageOptions.saveAsBlob&&(this._imageUri=await async function(s,b){return new Promise(v=>{let _=new b.XMLHttpRequest;_.onload=function(){let C=new b.FileReader;C.onloadend=function(){v(C.result)},C.readAsDataURL(_.response)},_.open("GET",s),_.responseType="blob",_.send()})}(n.image||"",this._window)),e()},o.src=n.image}})}async drawImage({width:e,height:t,count:r,dotSize:n}){let o=this._options,s=this._roundSize((o.width-r*n)/2),b=this._roundSize((o.height-r*n)/2),v=s+this._roundSize(o.imageOptions.margin+(r*n-e)/2),_=b+this._roundSize(o.imageOptions.margin+(r*n-t)/2),C=e-2*o.imageOptions.margin,E=t-2*o.imageOptions.margin,f=this._window.document.createElementNS("http://www.w3.org/2000/svg","image");f.setAttribute("href",this._imageUri||""),f.setAttribute("xlink:href",this._imageUri||""),f.setAttribute("x",String(v)),f.setAttribute("y",String(_)),f.setAttribute("width",`${C}px`),f.setAttribute("height",`${E}px`),this._element.appendChild(f)}_createColor({options:e,color:t,additionalRotation:r,x:n,y:o,height:s,width:b,name:v}){let _=b>s?b:s,C=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect");if(C.setAttribute("x",String(n)),C.setAttribute("y",String(o)),C.setAttribute("height",String(s)),C.setAttribute("width",String(b)),C.setAttribute("clip-path",`url('#clip-path-${v}')`),e){let E;if(e.type==="radial")E=this._window.document.createElementNS("http://www.w3.org/2000/svg","radialGradient"),E.setAttribute("id",v),E.setAttribute("gradientUnits","userSpaceOnUse"),E.setAttribute("fx",String(n+b/2)),E.setAttribute("fy",String(o+s/2)),E.setAttribute("cx",String(n+b/2)),E.setAttribute("cy",String(o+s/2)),E.setAttribute("r",String(_/2));else{let f=((e.rotation||0)+r)%(2*Math.PI),q=(f+2*Math.PI)%(2*Math.PI),D=n+b/2,M=o+s/2,i=n+b/2,c=o+s/2;q>=0&&q<=.25*Math.PI||q>1.75*Math.PI&&q<=2*Math.PI?(D-=b/2,M-=s/2*Math.tan(f),i+=b/2,c+=s/2*Math.tan(f)):q>.25*Math.PI&&q<=.75*Math.PI?(M-=s/2,D-=b/2/Math.tan(f),c+=s/2,i+=b/2/Math.tan(f)):q>.75*Math.PI&&q<=1.25*Math.PI?(D+=b/2,M+=s/2*Math.tan(f),i-=b/2,c-=s/2*Math.tan(f)):q>1.25*Math.PI&&q<=1.75*Math.PI&&(M+=s/2,D+=b/2/Math.tan(f),c-=s/2,i-=b/2/Math.tan(f)),E=this._window.document.createElementNS("http://www.w3.org/2000/svg","linearGradient"),E.setAttribute("id",v),E.setAttribute("gradientUnits","userSpaceOnUse"),E.setAttribute("x1",String(Math.round(D))),E.setAttribute("y1",String(Math.round(M))),E.setAttribute("x2",String(Math.round(i))),E.setAttribute("y2",String(Math.round(c)))}e.colorStops.forEach(({offset:f,color:q})=>{let D=this._window.document.createElementNS("http://www.w3.org/2000/svg","stop");D.setAttribute("offset",100*f+"%"),D.setAttribute("stop-color",q),E.appendChild(D)}),C.setAttribute("fill",`url('#${v}')`),this._defs.appendChild(E)}else t&&C.setAttribute("fill",t);this._element.appendChild(C)}}J.instanceCount=0;let tt=J,nt="canvas",lt={};for(let l=0;l<=40;l++)lt[l]=l;let ht={type:nt,shape:"square",width:300,height:300,data:"",margin:0,qrOptions:{typeNumber:lt[0],mode:void 0,errorCorrectionLevel:"Q"},imageOptions:{saveAsBlob:!0,hideBackgroundDots:!0,imageSize:.4,crossOrigin:void 0,margin:0},dotsOptions:{type:"square",color:"#000",roundSize:!0},backgroundOptions:{round:0,color:"#fff"}};function pt(l){let e=Object.assign({},l);if(!e.colorStops||!e.colorStops.length)throw"Field 'colorStops' is required in gradient";return e.rotation?e.rotation=Number(e.rotation):e.rotation=0,e.colorStops=e.colorStops.map(t=>Object.assign(Object.assign({},t),{offset:Number(t.offset)})),e}function ct(l){let e=Object.assign({},l);return e.width=Number(e.width),e.height=Number(e.height),e.margin=Number(e.margin),e.imageOptions=Object.assign(Object.assign({},e.imageOptions),{hideBackgroundDots:!!e.imageOptions.hideBackgroundDots,imageSize:Number(e.imageOptions.imageSize),margin:Number(e.imageOptions.margin)}),e.margin>Math.min(e.width,e.height)&&(e.margin=Math.min(e.width,e.height)),e.dotsOptions=Object.assign({},e.dotsOptions),e.dotsOptions.gradient&&(e.dotsOptions.gradient=pt(e.dotsOptions.gradient)),e.cornersSquareOptions&&(e.cornersSquareOptions=Object.assign({},e.cornersSquareOptions),e.cornersSquareOptions.gradient&&(e.cornersSquareOptions.gradient=pt(e.cornersSquareOptions.gradient))),e.cornersDotOptions&&(e.cornersDotOptions=Object.assign({},e.cornersDotOptions),e.cornersDotOptions.gradient&&(e.cornersDotOptions.gradient=pt(e.cornersDotOptions.gradient))),e.backgroundOptions&&(e.backgroundOptions=Object.assign({},e.backgroundOptions),e.backgroundOptions.gradient&&(e.backgroundOptions.gradient=pt(e.backgroundOptions.gradient))),e}var at=g(873),ut=g.n(at);function it(l){if(!l)throw new Error("Extension must be defined");l[0]==="."&&(l=l.substring(1));let e={bmp:"image/bmp",gif:"image/gif",ico:"image/vnd.microsoft.icon",jpeg:"image/jpeg",jpg:"image/jpeg",png:"image/png",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",webp:"image/webp",pdf:"application/pdf"}[l.toLowerCase()];if(!e)throw new Error(`Extension "${l}" is not supported`);return e}class p{constructor(e){e?.jsdom?this._window=new e.jsdom("",{resources:"usable"}).window:this._window=window,this._options=e?ct(S(ht,e)):ht,this.update()}static _clearContainer(e){e&&(e.innerHTML="")}_setupSvg(){if(!this._qr)return;let e=new tt(this._options,this._window);this._svg=e.getElement(),this._svgDrawingPromise=e.drawQR(this._qr).then(()=>{var t;this._svg&&((t=this._extension)===null||t===void 0||t.call(this,e.getElement(),this._options))})}_setupCanvas(){var e,t;this._qr&&(!((e=this._options.nodeCanvas)===null||e===void 0)&&e.createCanvas?(this._nodeCanvas=this._options.nodeCanvas.createCanvas(this._options.width,this._options.height),this._nodeCanvas.width=this._options.width,this._nodeCanvas.height=this._options.height):(this._domCanvas=document.createElement("canvas"),this._domCanvas.width=this._options.width,this._domCanvas.height=this._options.height),this._setupSvg(),this._canvasDrawingPromise=(t=this._svgDrawingPromise)===null||t===void 0?void 0:t.then(()=>{var r;if(!this._svg)return;let n=this._svg,o=new this._window.XMLSerializer().serializeToString(n),s=btoa(o),b=`data:${it("svg")};base64,${s}`;if(!((r=this._options.nodeCanvas)===null||r===void 0)&&r.loadImage)return this._options.nodeCanvas.loadImage(b).then(v=>{var _,C;v.width=this._options.width,v.height=this._options.height,(C=(_=this._nodeCanvas)===null||_===void 0?void 0:_.getContext("2d"))===null||C===void 0||C.drawImage(v,0,0)});{let v=new this._window.Image;return new Promise(_=>{v.onload=()=>{var C,E;(E=(C=this._domCanvas)===null||C===void 0?void 0:C.getContext("2d"))===null||E===void 0||E.drawImage(v,0,0),_()},v.src=b})}}))}async _getElement(e="png"){if(!this._qr)throw"QR code is empty";return e.toLowerCase()==="svg"?(this._svg&&this._svgDrawingPromise||this._setupSvg(),await this._svgDrawingPromise,this._svg):((this._domCanvas||this._nodeCanvas)&&this._canvasDrawingPromise||this._setupCanvas(),await this._canvasDrawingPromise,this._domCanvas||this._nodeCanvas)}update(e){p._clearContainer(this._container),this._options=e?ct(S(this._options,e)):this._options,this._options.data&&(this._qr=ut()(this._options.qrOptions.typeNumber,this._options.qrOptions.errorCorrectionLevel),this._qr.addData(this._options.data,this._options.qrOptions.mode||function(t){switch(!0){case/^[0-9]*$/.test(t):return"Numeric";case/^[0-9A-Z $%*+\-./:]*$/.test(t):return"Alphanumeric";default:return"Byte"}}(this._options.data)),this._qr.make(),this._options.type===nt?this._setupCanvas():this._setupSvg(),this.append(this._container))}append(e){if(e){if(typeof e.appendChild!="function")throw"Container should be a single DOM node";this._options.type===nt?this._domCanvas&&e.appendChild(this._domCanvas):this._svg&&e.appendChild(this._svg),this._container=e}}applyExtension(e){if(!e)throw"Extension function should be defined.";this._extension=e,this.update()}deleteExtension(){this._extension=void 0,this.update()}async getRawData(e="png"){if(!this._qr)throw"QR code is empty";let t=await this._getElement(e),r=it(e);if(!t)return null;if(e.toLowerCase()==="svg"){let n=`<?xml version="1.0" standalone="no"?>\r
${new this._window.XMLSerializer().serializeToString(t)}`;return typeof Blob>"u"||this._options.jsdom?Buffer.from(n):new Blob([n],{type:r})}return new Promise(n=>{let o=t;if("toBuffer"in o)if(r==="image/png")n(o.toBuffer(r));else if(r==="image/jpeg")n(o.toBuffer(r));else{if(r!=="application/pdf")throw Error("Unsupported extension");n(o.toBuffer(r))}else"toBlob"in o&&o.toBlob(n,r,1)})}async download(e){if(!this._qr)throw"QR code is empty";if(typeof Blob>"u")throw"Cannot download in Node.js, call getRawData instead.";let t="png",r="qr";typeof e=="string"?(t=e,console.warn("Extension is deprecated as argument for 'download' method, please pass object { name: '...', extension: '...' } as argument")):typeof e=="object"&&e!==null&&(e.name&&(r=e.name),e.extension&&(t=e.extension));let n=await this._getElement(t);if(n)if(t.toLowerCase()==="svg"){let o=new XMLSerializer().serializeToString(n);o=`<?xml version="1.0" standalone="no"?>\r
`+o,L(`data:${it(t)};charset=utf-8,${encodeURIComponent(o)}`,`${r}.svg`)}else L(n.toDataURL(it(t)),`${r}.${t}`)}}let u=p})(),y.default})())});var qt=Gt(Lt(),1);var _t="extools_qr_presets_v1";var Ft=[{id:"default-extools",isGradient:!0,singleColor:"#a3e635",color1:"#a3e635",color2:"#2dd4bf",isRounded:!0,dotType:"rounded"},{id:"default-cyan",isGradient:!0,singleColor:"#40e0d0",color1:"#40e0d0",color2:"#12a5d1",isRounded:!0,dotType:"rounded"},{id:"default-black",isGradient:!1,singleColor:"#000000",color1:"#000000",color2:"#000000",isRounded:!0,dotType:"rounded"}],Wt=new Set(["script","foreignobject","iframe","object","embed","set","animate","animatetransform","animatemotion"]),At=new Set(["rounded","dots","classy-rounded","square","extra-rounded"]),Xt=/^#[0-9a-f]{6}$/i;function ft(x,d){return typeof x=="string"&&Xt.test(x.trim())?x.trim().toLowerCase():d}function Yt(x){if(!x||typeof x!="object")return null;let d=x,g=typeof d.id=="string"&&d.id.trim()?d.id.slice(0,64):"";if(!g)return null;let y=typeof d.dotType=="string"?d.dotType:"rounded",w=At.has(y)?y:"rounded";return{id:g,isGradient:!!d.isGradient,singleColor:ft(d.singleColor,"#ffffff"),color1:ft(d.color1,"#a3e635"),color2:ft(d.color2,"#2dd4bf"),isRounded:typeof d.isRounded=="boolean"?d.isRounded:w!=="square",dotType:w}}function Mt(x){if(typeof x!="string"||x.trim().length===0||typeof DOMParser>"u"||typeof XMLSerializer>"u")return null;try{let d=new DOMParser().parseFromString(x,"image/svg+xml"),g=d.querySelector("svg");if(!g||d.querySelector("parsererror"))return null;let y=[g,...Array.from(g.querySelectorAll("*"))];for(let w of y){let S=(w.tagName||w.nodeName||"").toLowerCase();if(Wt.has(S)){w.remove();continue}if(w.attributes)for(let L of Array.from(w.attributes)){let B=L.name.toLowerCase(),j=(L.value||"").replace(/[\x00-\x20]+/g,"").toLowerCase();(B.startsWith("on")||(B==="href"||B==="xlink:href"||B==="src")&&(j.startsWith("javascript:")||j.startsWith("vbscript:")||j.startsWith("data:")))&&w.removeAttribute(L.name)}}return new XMLSerializer().serializeToString(g)}catch{return null}}function zt(x){let d=Math.max(200,Math.min(2e3,Math.round(x.size||320))),g=Math.max(.1,Math.min(.55,Number(x.logoSize)||.26)),y=Math.max(0,Math.min(16,Math.round(x.logoMargin||0))),w=At.has(x.dotType)?x.dotType:"rounded";return{width:d,height:d,data:x.data||" ",image:x.processedLogoUrl||void 0,qrOptions:{errorCorrectionLevel:x.errorCorrection},imageOptions:{hideBackgroundDots:x.hideDotsBehindLogo,imageSize:g,margin:y,crossOrigin:"anonymous"},dotsOptions:x.isGradient?{type:w,gradient:{type:"linear",rotation:.785398,colorStops:[{offset:0,color:ft(x.color1,"#a3e635")},{offset:1,color:ft(x.color2,"#2dd4bf")}]}}:{type:w,gradient:void 0,color:ft(x.singleColor,"#ffffff")},cornersSquareOptions:{type:x.isRounded?"extra-rounded":"square"},backgroundOptions:{color:x.bgColor??"transparent"}}}function Dt(x){return new Promise(d=>{if(!x.rawLogoUrl){d("");return}let g=new Image;g.crossOrigin="anonymous",g.onload=()=>{try{let y=document.createElement("canvas"),w=512;y.width=w,y.height=w;let S=y.getContext("2d");if(!S){d("");return}S.clearRect(0,0,w,w);let L;x.logoShape==="auto"?x.dotType==="dots"?L="circle":x.dotType==="square"?L="square":L="rounded":L=x.logoShape;let B=L==="circle"?w/2:L==="rounded"?w*.22:0,j=()=>{S.beginPath(),B>0&&typeof S.roundRect=="function"?S.roundRect(0,0,w,w,B):B>0?S.arc(w/2,w/2,B,0,Math.PI*2):S.rect(0,0,w,w)};x.logoBgColor!=="transparent"&&(S.fillStyle=x.logoBgColor,j(),S.fill()),S.save(),j(),S.clip();let $=(g.naturalWidth||1)/(g.naturalHeight||1),F=x.logoBgColor!=="transparent"?x.logoBgPadding*(w/100):0,T=w-F*2,R=T,z=T,K=F,W=F;$>1?(z=T/$,W=F+(T-z)/2):(R=T*$,K=F+(T-R)/2),S.drawImage(g,K,W,R,z),S.restore(),d(y.toDataURL("image/png"))}catch{d("")}},g.onerror=()=>d(""),g.src=x.rawLogoUrl})}async function Pt(){try{if(typeof chrome<"u"&&chrome.storage?.local){let d=(await chrome.storage.local.get(_t))[_t];if(Array.isArray(d)){let g=d.map(y=>Yt(y)).filter(y=>y!==null).slice(0,16);if(g.length>0)return g}}}catch{}return structuredClone(Ft)}async function St(x){try{typeof chrome<"u"&&chrome.storage?.local&&await chrome.storage.local.set({[_t]:x.slice(0,16)})}catch{}}var Nt='system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';var Kt=["utm_","ga_","hsa_","pk_","mtm_","matomo_","mc_","oly_","pd_rd_","pf_rd_","stm_","vero_","wicked","_hs","_ga","_gl","ns_","at_"],Vt=new Set(["fbclid","gclid","gbraid","wbraid","dclid","msclkid","yclid","twclid","ttclid","li_fat_id","epik","igshid","igsh","si","s_cid","mkt_tok","rb_clickid","ref_src","ref_url","spm","scm","scid","hsctatracking","trk","trkcampaign","trackingid","share_id","share_source","sender_device","sender_web_id","is_from_webapp","web_id","rdid","share_url","mibextid","fb_action_ids","fb_action_types","fb_source","fb_ref","_kx","icid","irclickid","irgwc","guccounter","guce_referrer","guce_referrer_sig","ncid","cmpid","cvid"]),Zt=new Set(["pp","feature","kw"]),Jt=new Set(["s","t"]),te=new Set(["rdt","context"]),ee=new Set(["ref","ref_","tag","qid","sr","dib","dib_tag","crid","sprefix","keywords","psc","linkcode","camp","creative","creativeasin","ascsubtag","content-id","hvadid","hvdev","hvlocphy","hvnetw","hvqmt","hvtargid","hydadcr"]);function Bt(x){return/(^|\.)amazon\.[a-z.]{2,}$/i.test(x)}function re(x){return/(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/i.test(x)}function oe(x){return/(^|\.)(x\.com|twitter\.com)$/i.test(x)}function ne(x){return/(^|\.)reddit\.com$/i.test(x)}function ie(x,d){let g=x.toLowerCase();if(Vt.has(g))return!0;for(let y of Kt)if(g.startsWith(y))return!0;return!!(re(d)&&Zt.has(g)||oe(d)&&Jt.has(g)||ne(d)&&te.has(g)||Bt(d)&&ee.has(g))}function Et(x){let d;try{d=new URL(x)}catch{return{cleanUrl:x,removedCount:0,removedParams:[],changed:!1}}if(d.protocol!=="http:"&&d.protocol!=="https:")return{cleanUrl:x,removedCount:0,removedParams:[],changed:!1};let g=d.hostname.toLowerCase(),y=[];Bt(g)&&/\/ref=[^/]+/i.test(d.pathname)&&(d.pathname=d.pathname.replace(/\/ref=[^/]+.*$/i,""),y.push("ref"));let w=[];for(let[B]of d.searchParams.entries())ie(B,g)&&w.push(B);let S=new Set;for(let B of w)S.has(B)||(S.add(B),d.searchParams.delete(B),y.push(B));let L=d.toString();return{cleanUrl:L,removedCount:y.length,removedParams:y,changed:y.length>0&&L!==x}}var mt="http://www.w3.org/2000/svg",ae=10*1024*1024,de=[{label:"Rounded",value:"rounded"},{label:"Dots",value:"dots"},{label:"Classy",value:"classy-rounded"},{label:"Square",value:"square"},{label:"Extra round",value:"extra-rounded"}],le=[{label:"Auto (match QR)",value:"auto"},{label:"Circle",value:"circle"},{label:"Rounded",value:"rounded"},{label:"Square",value:"square"}],ce=[{label:"White",color:"#ffffff"},{label:"Dark",color:"#090d16"},{label:"Transparent",color:"transparent"}],Ot=[.2,.26,.34,.4,.5],wt={H:"High (30% recovery)",Q:"Quartile (25% recovery)",M:"Medium (15% recovery)",L:"Low (7% recovery)"},he=`
  * {
    box-sizing: border-box;
    font-family: ${Nt};
    box-shadow: none !important;
  }

  .qr-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.62);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;
    animation: extools-qr-fade 0.16s ease-out;
  }

  .qr-backdrop.standalone {
    position: static;
    min-height: 100vh;
    background:
      radial-gradient(640px 420px at 84% 4%, rgba(45, 212, 191, 0.08), transparent 72%),
      radial-gradient(520px 380px at 14% 76%, rgba(168, 85, 247, 0.06), transparent 72%),
      #050506;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    padding: 28px 18px;
    animation: none;
  }

  @keyframes extools-qr-fade {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .qr-shell {
    width: 100%;
    max-width: 820px;
    max-height: 92vh;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 18px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: extools-qr-in 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .qr-backdrop.standalone .qr-shell {
    max-height: none;
    animation: none;
  }

  @keyframes extools-qr-in {
    from {
      opacity: 0;
      transform: translateY(8px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .qr-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 15px 18px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.09);
    flex-shrink: 0;
  }

  .qr-title-group {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .qr-logo-badge {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(163, 230, 53, 0.32);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .qr-logo-badge svg {
    width: 16px;
    height: 16px;
    display: block;
  }

  .qr-title {
    margin: 0;
    font-size: 15.5px;
    font-weight: 650;
    letter-spacing: -0.015em;
    color: #ffffff;
  }

  .qr-subtitle {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.56);
    margin-top: 1px;
  }

  .qr-top-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .qr-close-btn {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.72);
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
  }

  .qr-close-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(163, 230, 53, 0.45);
    color: #ffffff;
  }

  .qr-body {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 0;
    overflow-y: auto;
    min-height: 0;
  }

  .qr-body::-webkit-scrollbar,
  .qr-controls::-webkit-scrollbar {
    width: 6px;
  }

  .qr-body::-webkit-scrollbar-track,
  .qr-controls::-webkit-scrollbar-track {
    background: transparent;
    margin: 8px 0;
  }

  .qr-body::-webkit-scrollbar-thumb,
  .qr-controls::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.18);
    border-radius: 999px;
  }

  .qr-body::-webkit-scrollbar-thumb:hover,
  .qr-controls::-webkit-scrollbar-thumb:hover {
    background: rgba(45, 212, 191, 0.55);
  }

  .qr-controls {
    padding: 16px 18px 20px;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    max-height: calc(92vh - 66px);
  }

  .qr-backdrop.standalone .qr-controls {
    max-height: none;
    overflow-y: visible;
  }

  .qr-preview-col {
    padding: 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 14px;
    background: rgba(255, 255, 255, 0.015);
  }

  .qr-sec {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .qr-sec-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .qr-label {
    font-size: 12px;
    font-weight: 550;
    color: rgba(255, 255, 255, 0.86);
  }

  .qr-hint {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.54);
    font-variant-numeric: tabular-nums;
  }

  .qr-hint-teal {
    color: #2dd4bf;
    font-weight: 600;
  }

  .qr-hint-warn {
    color: #facc15;
  }

  .qr-input,
  .qr-select {
    width: 100%;
    background: rgba(0, 0, 0, 0.55);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 9px;
    padding: 8px 10px;
    color: #ffffff;
    font-size: 12.5px;
    outline: none;
    transition: border-color 0.15s ease;
  }

  .qr-select option {
    background: #0d1014;
    color: #ffffff;
  }

  .qr-input:focus,
  .qr-select:focus {
    border-color: #2dd4bf;
  }

  .qr-inline-link {
    border: none;
    background: transparent;
    color: #2dd4bf;
    font-size: 11px;
    font-weight: 550;
    cursor: pointer;
    padding: 0;
  }

  .qr-inline-link:hover {
    text-decoration: underline;
  }

  .qr-card-sub {
    padding: 11px 12px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.035);
    border: 1px solid rgba(255, 255, 255, 0.09);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .qr-dropzone {
    border: 1.5px dashed rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    padding: 14px 12px;
    text-align: center;
    cursor: pointer;
    background: rgba(0, 0, 0, 0.35);
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .qr-dropzone:hover,
  .qr-dropzone.dragging {
    border-color: #2dd4bf;
    background: rgba(45, 212, 191, 0.07);
  }

  .qr-dropzone-title {
    font-size: 12px;
    font-weight: 550;
    color: #ffffff;
  }

  .qr-dropzone-sub {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.54);
    margin-top: 2px;
  }

  .qr-logo-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px 9px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.45);
    border: 1px solid rgba(255, 255, 255, 0.09);
  }

  .qr-logo-thumb {
    width: 36px;
    height: 36px;
    object-fit: contain;
    background: #ffffff;
    border-radius: 7px;
    padding: 2px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    flex-shrink: 0;
  }

  .qr-logo-thumb.round {
    border-radius: 50%;
  }

  .qr-logo-meta {
    flex: 1;
    min-width: 0;
  }

  .qr-logo-name {
    font-size: 12px;
    font-weight: 550;
    color: #ffffff;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-logo-status {
    font-size: 10.5px;
    color: #2dd4bf;
    margin-top: 1px;
  }

  .qr-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .qr-chip {
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.82);
    border-radius: 8px;
    padding: 5px 9px;
    font-size: 11.5px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease, transform 0.1s ease;
  }

  .qr-chip:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.28);
    color: #ffffff;
  }

  .qr-chip:active {
    transform: scale(0.97);
  }

  .qr-chip.active {
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    border-color: transparent;
    color: #080a0c;
    font-weight: 650;
  }

  .qr-color-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .qr-color-box {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.13);
  }

  .qr-color-input {
    width: 28px;
    height: 24px;
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    flex-shrink: 0;
  }

  .qr-color-hex {
    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
    color: rgba(255, 255, 255, 0.8);
  }

  .qr-range {
    width: 100%;
    accent-color: #2dd4bf;
    cursor: pointer;
    margin: 2px 0;
  }

  .qr-check-row {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.82);
    cursor: pointer;
    user-select: none;
  }

  .qr-check-row input[type="checkbox"] {
    accent-color: #2dd4bf;
    cursor: pointer;
    margin: 0;
  }

  .qr-presets-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .qr-preset-item {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 6px 4px 5px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.11);
  }

  .qr-preset-swatch {
    width: 26px;
    height: 26px;
    border: 1px solid rgba(255, 255, 255, 0.22);
    cursor: pointer;
    padding: 0;
    transition: transform 0.12s ease;
  }

  .qr-preset-swatch:hover {
    transform: scale(1.06);
  }

  .qr-preset-del {
    border: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.45);
    font-size: 13px;
    line-height: 1;
    cursor: pointer;
    padding: 2px 3px;
    border-radius: 5px;
    transition: color 0.14s ease, background 0.14s ease;
  }

  .qr-preset-del:hover {
    color: #fca5a5;
    background: rgba(255, 255, 255, 0.08);
  }

  /* Preview Stage */
  .qr-preview-box {
    width: 100%;
    aspect-ratio: 1 / 1;
    max-width: 280px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 16px;
    background-color: #090c10;
    background-image:
      linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
      linear-gradient(-45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%),
      linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%);
    background-size: 16px 16px;
    background-position: 0 0, 0 8px, 8px -8px, -8px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .qr-canvas-mount {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .qr-canvas-mount canvas,
  .qr-canvas-mount svg {
    max-width: 100% !important;
    max-height: 100% !important;
    width: auto !important;
    height: auto !important;
    display: block;
  }

  .qr-preview-meta {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.62);
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  .qr-preview-meta strong {
    color: #2dd4bf;
    font-weight: 600;
  }

  .qr-export-grid {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .qr-btn {
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.05);
    color: #ffffff;
    font-size: 12px;
    font-weight: 550;
    padding: 8px 11px;
    border-radius: 10px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
  }

  .qr-btn:hover {
    background: rgba(255, 255, 255, 0.11);
    border-color: rgba(45, 212, 191, 0.45);
  }

  .qr-btn:active {
    transform: scale(0.97);
  }

  .qr-btn-sm {
    font-size: 11.5px;
    padding: 5px 10px;
    border-radius: 8px;
  }

  .qr-btn-primary {
    border: none;
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    color: #080a0c;
    font-weight: 650;
  }

  .qr-btn-primary:hover {
    filter: brightness(1.06);
  }

  .qr-btn-full {
    grid-column: 1 / -1;
  }

  .qr-status-toast {
    min-height: 18px;
    font-size: 11.5px;
    color: #a3e635;
    text-align: center;
  }

  .qr-accent-line {
    height: 2px;
    width: 100%;
    background: linear-gradient(90deg, #a3e635 0%, #2dd4bf 52%, #a855f7 100%);
    flex-shrink: 0;
  }

  .qr-hidden-input {
    display: none;
  }

  @media (max-width: 720px) {
    .qr-body {
      grid-template-columns: 1fr;
    }

    .qr-controls {
      border-right: none;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      max-height: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`;function ue(){let x=document.createElementNS(mt,"svg");x.setAttribute("viewBox","0 0 20 20"),x.setAttribute("fill","none");let d=document.createElementNS(mt,"defs"),g=document.createElementNS(mt,"linearGradient");g.setAttribute("id","extools-qr-hgrad"),g.setAttribute("x1","0%"),g.setAttribute("y1","0%"),g.setAttribute("x2","100%"),g.setAttribute("y2","100%");let y=document.createElementNS(mt,"stop");y.setAttribute("offset","0%"),y.setAttribute("stop-color","#a3e635");let w=document.createElementNS(mt,"stop");w.setAttribute("offset","100%"),w.setAttribute("stop-color","#2dd4bf"),g.appendChild(y),g.appendChild(w),d.appendChild(g),x.appendChild(d);let S=[["3","3","5.5","5.5","1.2"],["11.5","3","5.5","5.5","1.2"],["3","11.5","5.5","5.5","1.2"]];for(let[B,j,$,F,T]of S){let R=document.createElementNS(mt,"rect");R.setAttribute("x",B),R.setAttribute("y",j),R.setAttribute("width",$),R.setAttribute("height",F),R.setAttribute("rx",T),R.setAttribute("stroke","url(#extools-qr-hgrad)"),R.setAttribute("stroke-width","1.6"),x.appendChild(R)}let L=[["12.2","12.2"],["15.5","12.2"],["12.2","15.5"],["15.5","15.5"]];for(let[B,j]of L){let $=document.createElementNS(mt,"circle");$.setAttribute("cx",B),$.setAttribute("cy",j),$.setAttribute("r","1.1"),$.setAttribute("fill","url(#extools-qr-hgrad)"),x.appendChild($)}return x}function pe(x){return new Promise((d,g)=>{let y=new FileReader;y.onloadend=()=>{let w=typeof y.result=="string"?y.result:"",S=w.indexOf(",");d(S>=0?w.slice(S+1):w)},y.onerror=()=>g(new Error("Failed to encode blob")),y.readAsDataURL(x)})}function ge(x,d){let g=URL.createObjectURL(x),y=document.createElement("a");y.href=g,y.download=d,y.style.display="none",document.body.appendChild(y),y.click(),y.remove(),window.setTimeout(()=>{try{URL.revokeObjectURL(g)}catch{}},5e3)}var yt=class{constructor(d){this.opts=d;this.data=d.initialData.trim()||"https://example.com",this.mount()}data;size=320;isGradient=!0;singleColor="#ffffff";color1="#a3e635";color2="#2dd4bf";isRounded=!0;dotType="rounded";errorCorrection="H";rawLogoUrl="";processedLogoUrl="";logoFileName="";logoSize=.26;logoMargin=4;logoShape="auto";logoBgColor="#ffffff";logoBgPadding=10;hideDotsBehindLogo=!0;presets=[];qrInstance=null;logoProcessSeq=0;statusTimer=null;onKeyDownBound=null;disposed=!1;qrMountEl;previewMetaEl;statusEl;cleanLinkBtn;payloadInput;ecSelect;ecReadout;gradCheckbox;colorWrap;dotButtons=new Map;sizeSlider;sizeReadout;logoAreaEl;presetsWrapEl;presetsSectionEl;copyBtn;mount(){let d=document.createElement("style");d.textContent=he,this.opts.container.appendChild(d);let g=document.createElement("div");g.className=`qr-backdrop${this.opts.standalone?" standalone":""}`,this.opts.standalone||g.addEventListener("click",f=>{f.target===g&&this.close()});let y=document.createElement("div");y.className="qr-shell",y.setAttribute("role","dialog"),y.setAttribute("aria-label","QR code generator");let w=document.createElement("div");w.className="qr-topbar";let S=document.createElement("div");S.className="qr-title-group";let L=document.createElement("div");L.className="qr-logo-badge",L.appendChild(ue());let B=document.createElement("div"),j=document.createElement("h2");j.className="qr-title",j.textContent="QR code generator";let $=document.createElement("div");$.className="qr-subtitle",$.textContent="Custom logos, gradients, patterns, presets, and PNG or SVG export",B.appendChild(j),B.appendChild($),S.appendChild(L),S.appendChild(B);let F=document.createElement("div");F.className="qr-top-actions";let T=document.createElement("button");if(T.type="button",T.className="qr-btn qr-btn-sm",T.textContent="Save preset",T.addEventListener("click",()=>{this.handleSavePreset()}),F.appendChild(T),!this.opts.standalone){let f=document.createElement("button");f.type="button",f.className="qr-close-btn",f.setAttribute("aria-label","Close"),f.textContent="\xD7",f.addEventListener("click",()=>this.close()),F.appendChild(f)}w.appendChild(S),w.appendChild(F),y.appendChild(w);let R=document.createElement("div");R.className="qr-body";let z=document.createElement("div");z.className="qr-controls";let K=document.createElement("div");K.className="qr-sec";let W=document.createElement("div");W.className="qr-sec-head";let X=document.createElement("label");X.className="qr-label",X.textContent="Payload (URL or text)",this.cleanLinkBtn=document.createElement("button"),this.cleanLinkBtn.type="button",this.cleanLinkBtn.className="qr-inline-link",this.cleanLinkBtn.textContent="Strip tracking params",this.cleanLinkBtn.addEventListener("click",()=>{let f=Et(this.data);f.changed&&(this.data=f.cleanUrl,this.payloadInput.value=this.data,this.updateCleanLinkHint(),this.updateQr(),this.flashStatus(`Removed ${f.removedCount} tracker${f.removedCount===1?"":"s"}`))}),W.appendChild(X),W.appendChild(this.cleanLinkBtn),this.payloadInput=document.createElement("input"),this.payloadInput.type="text",this.payloadInput.className="qr-input",this.payloadInput.value=this.data,this.payloadInput.placeholder="https://example.com",this.payloadInput.addEventListener("input",()=>{this.data=this.payloadInput.value,this.updateCleanLinkHint(),this.updateQr()}),K.appendChild(W),K.appendChild(this.payloadInput),z.appendChild(K);let Y=document.createElement("div");Y.className="qr-sec";let J=document.createElement("div");J.className="qr-sec-head";let tt=document.createElement("span");tt.className="qr-label",tt.textContent="Center logo / SVG",J.appendChild(tt),Y.appendChild(J),this.logoAreaEl=document.createElement("div"),this.logoAreaEl.className="qr-card-sub",Y.appendChild(this.logoAreaEl),z.appendChild(Y);let nt=document.createElement("div");nt.className="qr-sec";let lt=document.createElement("div");lt.className="qr-sec-head";let ht=document.createElement("label");ht.className="qr-label",ht.textContent="Error correction level",this.ecReadout=document.createElement("span"),this.ecReadout.className="qr-hint qr-hint-teal",this.ecReadout.textContent=wt[this.errorCorrection],lt.appendChild(ht),lt.appendChild(this.ecReadout),this.ecSelect=document.createElement("select"),this.ecSelect.className="qr-select";let pt=[["H","High (H - 30% recovery, best for logos)"],["Q","Quartile (Q - 25% recovery)"],["M","Medium (M - 15% recovery)"],["L","Low (L - 7% recovery, no logo)"]];for(let[f,q]of pt){let D=document.createElement("option");D.value=f,D.textContent=q,this.ecSelect.appendChild(D)}this.ecSelect.value=this.errorCorrection,this.ecSelect.addEventListener("change",()=>{this.errorCorrection=this.ecSelect.value,this.ecReadout.textContent=wt[this.errorCorrection],this.updateQr()}),nt.appendChild(lt),nt.appendChild(this.ecSelect),z.appendChild(nt);let ct=document.createElement("div");ct.className="qr-sec";let at=document.createElement("div");at.className="qr-sec-head";let ut=document.createElement("span");ut.className="qr-label",ut.textContent="QR pattern colors";let it=document.createElement("label");it.className="qr-check-row",this.gradCheckbox=document.createElement("input"),this.gradCheckbox.type="checkbox",this.gradCheckbox.checked=this.isGradient,this.gradCheckbox.addEventListener("change",()=>{this.isGradient=this.gradCheckbox.checked,this.renderColorPickers(),this.updateQr()});let p=document.createElement("span");p.textContent="Use gradient",it.appendChild(this.gradCheckbox),it.appendChild(p),at.appendChild(ut),at.appendChild(it),this.colorWrap=document.createElement("div"),this.colorWrap.className="qr-color-row",ct.appendChild(at),ct.appendChild(this.colorWrap),z.appendChild(ct);let u=document.createElement("div");u.className="qr-sec";let l=document.createElement("span");l.className="qr-label",l.textContent="Dot pattern style";let e=document.createElement("div");e.className="qr-chip-row";for(let f of de){let q=document.createElement("button");q.type="button",q.className=`qr-chip${f.value===this.dotType?" active":""}`,q.textContent=f.label,q.addEventListener("click",()=>{this.dotType=f.value,this.isRounded=f.value!=="square",this.syncDotButtons(),this.reprocessLogoAndUpdate()}),this.dotButtons.set(f.value,q),e.appendChild(q)}u.appendChild(l),u.appendChild(e),z.appendChild(u);let t=document.createElement("div");t.className="qr-sec";let r=document.createElement("div");r.className="qr-sec-head";let n=document.createElement("label");n.className="qr-label",n.textContent="Export resolution",this.sizeReadout=document.createElement("span"),this.sizeReadout.className="qr-hint qr-hint-teal",this.sizeReadout.textContent=`${this.size} \xD7 ${this.size} px`,r.appendChild(n),r.appendChild(this.sizeReadout),this.sizeSlider=document.createElement("input"),this.sizeSlider.type="range",this.sizeSlider.className="qr-range",this.sizeSlider.min="200",this.sizeSlider.max="2000",this.sizeSlider.step="40",this.sizeSlider.value=String(this.size),this.sizeSlider.addEventListener("input",()=>{this.size=Number(this.sizeSlider.value)||320,this.sizeReadout.textContent=`${this.size} \xD7 ${this.size} px`}),this.sizeSlider.addEventListener("change",()=>{this.updateQr()}),t.appendChild(r),t.appendChild(this.sizeSlider),z.appendChild(t),this.presetsSectionEl=document.createElement("div"),this.presetsSectionEl.className="qr-sec";let o=document.createElement("span");o.className="qr-label",o.textContent="Saved presets",this.presetsWrapEl=document.createElement("div"),this.presetsWrapEl.className="qr-presets-grid",this.presetsSectionEl.appendChild(o),this.presetsSectionEl.appendChild(this.presetsWrapEl),z.appendChild(this.presetsSectionEl);let s=document.createElement("div");s.className="qr-preview-col";let b=document.createElement("div");b.className="qr-preview-box",this.qrMountEl=document.createElement("div"),this.qrMountEl.className="qr-canvas-mount",b.appendChild(this.qrMountEl),this.previewMetaEl=document.createElement("div"),this.previewMetaEl.className="qr-preview-meta";let v=document.createElement("div");v.className="qr-export-grid";let _=document.createElement("button");_.type="button",_.className="qr-btn qr-btn-primary",_.textContent="Download PNG",_.addEventListener("click",()=>void this.handleDownload("png"));let C=document.createElement("button");if(C.type="button",C.className="qr-btn",C.textContent="Download SVG",C.addEventListener("click",()=>void this.handleDownload("svg")),this.copyBtn=document.createElement("button"),this.copyBtn.type="button",this.copyBtn.className="qr-btn",this.copyBtn.textContent="Copy PNG",this.copyBtn.addEventListener("click",()=>void this.handleCopyPng()),v.appendChild(_),v.appendChild(C),v.appendChild(this.copyBtn),this.opts.onSendToDock){let f=document.createElement("button");f.type="button",f.className="qr-btn",f.textContent="Add to PNG dock",f.addEventListener("click",()=>void this.handleSendToDock()),v.appendChild(f)}else this.copyBtn.classList.add("qr-btn-full");this.statusEl=document.createElement("div"),this.statusEl.className="qr-status-toast",this.statusEl.setAttribute("aria-live","polite"),s.appendChild(b),s.appendChild(this.previewMetaEl),s.appendChild(v),s.appendChild(this.statusEl),R.appendChild(z),R.appendChild(s),y.appendChild(R);let E=document.createElement("div");E.className="qr-accent-line",y.appendChild(E),g.appendChild(y),this.opts.container.appendChild(g),this.updateCleanLinkHint(),this.renderColorPickers(),this.renderLogoControls(),this.initQrInstance(),Pt().then(f=>{this.disposed||(this.presets=f,this.renderPresets())}),this.opts.standalone||(this.onKeyDownBound=f=>{f.key==="Escape"&&(f.preventDefault(),this.close())},window.addEventListener("keydown",this.onKeyDownBound,!0))}updateCleanLinkHint(){let d=Et(this.data);this.cleanLinkBtn.style.display=d.changed?"inline-block":"none"}syncDotButtons(){for(let[d,g]of this.dotButtons)g.classList.toggle("active",d===this.dotType)}renderColorPickers(){this.colorWrap.textContent="";let d=(g,y,w)=>{let S=document.createElement("div");S.className="qr-color-box";let L=document.createElement("input");L.type="color",L.className="qr-color-input",L.value=g,L.title=y;let B=document.createElement("span");return B.className="qr-color-hex",B.textContent=g.toLowerCase(),L.addEventListener("input",()=>{B.textContent=L.value.toLowerCase(),w(L.value)}),S.appendChild(L),S.appendChild(B),S};this.isGradient?(this.colorWrap.appendChild(d(this.color1,"Gradient start color",g=>{this.color1=g,this.updateQr()})),this.colorWrap.appendChild(d(this.color2,"Gradient end color",g=>{this.color2=g,this.updateQr()}))):this.colorWrap.appendChild(d(this.singleColor,"Pattern color",g=>{this.singleColor=g,this.updateQr()}))}renderLogoControls(){this.logoAreaEl.textContent="";let d=document.createElement("input");if(d.type="file",d.accept=".svg,.png,.jpg,.jpeg,.webp,.ico",d.className="qr-hidden-input",d.addEventListener("change",()=>{let r=d.files?.[0];r&&this.handleLogoFile(r),d.value=""}),this.logoAreaEl.appendChild(d),!this.rawLogoUrl){let r=document.createElement("div");r.className="qr-dropzone",r.tabIndex=0,r.setAttribute("role","button");let n=document.createElement("div");n.className="qr-dropzone-title",n.textContent="Click or drop an SVG or image logo";let o=document.createElement("div");o.className="qr-dropzone-sub",o.textContent="Supports .svg, .png, .jpg, .webp (sanitized locally)",r.appendChild(n),r.appendChild(o),r.addEventListener("click",()=>d.click()),r.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),d.click())}),r.addEventListener("dragover",s=>{s.preventDefault(),r.classList.add("dragging")}),r.addEventListener("dragleave",()=>{r.classList.remove("dragging")}),r.addEventListener("drop",s=>{s.preventDefault(),r.classList.remove("dragging");let b=s.dataTransfer?.files?.[0];b&&this.handleLogoFile(b)}),this.logoAreaEl.appendChild(r);return}let g=document.createElement("div");g.className="qr-logo-row";let y=document.createElement("img");y.className=`qr-logo-thumb${this.logoShape==="circle"||this.logoShape==="auto"&&this.dotType==="dots"?" round":""}`,y.src=this.processedLogoUrl||this.rawLogoUrl,y.alt="Center logo preview";let w=document.createElement("div");w.className="qr-logo-meta";let S=document.createElement("div");S.className="qr-logo-name",S.textContent=this.logoFileName||"Custom logo";let L=document.createElement("div");L.className="qr-logo-status",L.textContent="Auto-shaped to QR roundness",w.appendChild(S),w.appendChild(L);let B=document.createElement("button");B.type="button",B.className="qr-btn qr-btn-sm",B.textContent="Change",B.addEventListener("click",()=>d.click());let j=document.createElement("button");j.type="button",j.className="qr-btn qr-btn-sm",j.textContent="Remove",j.addEventListener("click",()=>this.removeLogo()),g.appendChild(y),g.appendChild(w),g.appendChild(B),g.appendChild(j),this.logoAreaEl.appendChild(g);let $=document.createElement("div");$.className="qr-sec";let F=document.createElement("span");F.className="qr-hint",F.textContent="Logo corner roundness";let T=document.createElement("div");T.className="qr-chip-row";for(let r of le){let n=document.createElement("button");n.type="button",n.className=`qr-chip${r.value===this.logoShape?" active":""}`,n.textContent=r.label,n.addEventListener("click",()=>{this.logoShape=r.value,this.reprocessLogoAndUpdate(!0)}),T.appendChild(n)}$.appendChild(F),$.appendChild(T),this.logoAreaEl.appendChild($);let R=document.createElement("div");R.className="qr-sec";let z=document.createElement("span");z.className="qr-hint",z.textContent="Logo background badge";let K=document.createElement("div");K.className="qr-chip-row";for(let r of ce){let n=document.createElement("button");n.type="button",n.className=`qr-chip${this.logoBgColor===r.color?" active":""}`,n.textContent=r.label,n.addEventListener("click",()=>{this.logoBgColor=r.color,this.reprocessLogoAndUpdate(!0)}),K.appendChild(n)}if(this.logoBgColor!=="transparent"){let r=document.createElement("input");r.type="color",r.className="qr-color-input",r.value=this.logoBgColor.startsWith("#")?this.logoBgColor:"#ffffff",r.title="Custom badge color",r.addEventListener("input",()=>{this.logoBgColor=r.value,this.reprocessLogoAndUpdate(!1)}),K.appendChild(r)}R.appendChild(z),R.appendChild(K),this.logoAreaEl.appendChild(R);let W=document.createElement("div");W.className="qr-sec";let X=document.createElement("div");X.className="qr-sec-head";let Y=document.createElement("span");Y.className="qr-hint",Y.textContent="Logo size";let J=document.createElement("span");J.className="qr-hint qr-hint-teal",J.textContent=`${Math.round(this.logoSize*100)}%`,X.appendChild(Y),X.appendChild(J);let tt=document.createElement("input");tt.type="range",tt.className="qr-range",tt.min="0.10",tt.max="0.55",tt.step="0.01",tt.value=String(this.logoSize);let nt=document.createElement("div"),lt=()=>{J.textContent=`${Math.round(this.logoSize*100)}%`,nt.className=`qr-hint${this.logoSize>.35?" qr-hint-warn":""}`,nt.textContent=this.logoSize>.35?"Large logo (>35%): keep payload short for reliable scanning.":"Standard range (20 to 34%): optimal for instant camera scanning."},ht=document.createElement("div");ht.className="qr-chip-row";let pt=[],ct=()=>{Ot.forEach((r,n)=>{pt[n]?.classList.toggle("active",Math.abs(this.logoSize-r)<.01)})};for(let r of Ot){let n=document.createElement("button");n.type="button",n.className="qr-chip",n.textContent=`${Math.round(r*100)}%`,n.addEventListener("click",()=>{this.logoSize=r,tt.value=String(r),lt(),ct(),this.updateQr()}),pt.push(n),ht.appendChild(n)}tt.addEventListener("input",()=>{this.logoSize=parseFloat(tt.value)||.26,lt(),ct(),this.updateQr()}),lt(),ct(),W.appendChild(X),W.appendChild(tt),W.appendChild(ht),W.appendChild(nt),this.logoAreaEl.appendChild(W);let at=document.createElement("div");at.className="qr-sec";let ut=document.createElement("div");ut.className="qr-sec-head";let it=document.createElement("span");it.className="qr-hint",it.textContent="Logo safe margin";let p=document.createElement("span");p.className="qr-hint qr-hint-teal",p.textContent=`${this.logoMargin}px`,ut.appendChild(it),ut.appendChild(p);let u=document.createElement("input");u.type="range",u.className="qr-range",u.min="0",u.max="16",u.step="1",u.value=String(this.logoMargin),u.addEventListener("input",()=>{this.logoMargin=parseInt(u.value,10)||0,p.textContent=`${this.logoMargin}px`,this.updateQr()}),at.appendChild(ut),at.appendChild(u),this.logoAreaEl.appendChild(at);let l=document.createElement("label");l.className="qr-check-row";let e=document.createElement("input");e.type="checkbox",e.checked=this.hideDotsBehindLogo,e.addEventListener("change",()=>{this.hideDotsBehindLogo=e.checked,this.updateQr()});let t=document.createElement("span");t.textContent="Clear QR dots behind logo (recommended)",l.appendChild(e),l.appendChild(t),this.logoAreaEl.appendChild(l)}handleLogoFile(d){if(d.size===0||d.size>ae){this.flashStatus("Logo file must be under 10 mb");return}if(this.revokeRawLogoUrl(),this.logoFileName=d.name||"custom_logo",d.type==="image/svg+xml"||d.name.toLowerCase().endsWith(".svg")){let y=new FileReader;y.onload=()=>{if(this.disposed)return;let w=Mt(String(y.result||""));if(!w){this.flashStatus("Could not parse SVG file");return}let S=new Blob([w],{type:"image/svg+xml"});this.rawLogoUrl=URL.createObjectURL(S),this.errorCorrection="H",this.ecSelect.value="H",this.ecReadout.textContent=wt.H,this.reprocessLogoAndUpdate(!0)},y.readAsText(d);return}this.rawLogoUrl=URL.createObjectURL(d),this.errorCorrection="H",this.ecSelect.value="H",this.ecReadout.textContent=wt.H,this.reprocessLogoAndUpdate(!0)}removeLogo(){this.revokeRawLogoUrl(),this.processedLogoUrl="",this.logoFileName="",this.renderLogoControls(),this.updateQr()}revokeRawLogoUrl(){if(this.rawLogoUrl&&this.rawLogoUrl.startsWith("blob:"))try{URL.revokeObjectURL(this.rawLogoUrl)}catch{}this.rawLogoUrl=""}async reprocessLogoAndUpdate(d=!1){let g=++this.logoProcessSeq;if(!this.rawLogoUrl){this.processedLogoUrl="",this.updateQr();return}let y=await Dt({rawLogoUrl:this.rawLogoUrl,logoShape:this.logoShape,logoBgColor:this.logoBgColor,logoBgPadding:this.logoBgPadding,dotType:this.dotType});this.disposed||g!==this.logoProcessSeq||(this.processedLogoUrl=y,d&&this.renderLogoControls(),this.updateQr())}buildCurrentOptions(d){return zt({size:d??this.size,data:this.data,processedLogoUrl:this.processedLogoUrl,errorCorrection:this.errorCorrection,hideDotsBehindLogo:this.hideDotsBehindLogo,logoSize:this.logoSize,logoMargin:this.logoMargin,dotType:this.dotType,isGradient:this.isGradient,color1:this.color1,color2:this.color2,singleColor:this.singleColor,isRounded:this.isRounded,bgColor:"transparent"})}initQrInstance(){let d=Math.min(this.size,360);this.qrInstance=new qt.default(this.buildCurrentOptions(d)),this.qrMountEl.textContent="",this.qrInstance.append(this.qrMountEl),this.updatePreviewMeta()}updateQr(){if(!this.qrInstance)return;let d=Math.min(this.size,360);this.qrInstance.update(this.buildCurrentOptions(d)),this.updatePreviewMeta()}updatePreviewMeta(){this.previewMetaEl.textContent="";let d=document.createTextNode("Error correction: "),g=document.createElement("strong");g.textContent=`${this.errorCorrection} (${wt[this.errorCorrection].split("(")[1]?.replace(")","")||""})`,this.previewMetaEl.appendChild(d),this.previewMetaEl.appendChild(g),this.rawLogoUrl&&this.previewMetaEl.appendChild(document.createTextNode(" \xB7 Logo active"))}async renderExportBlob(d){let y=await new qt.default(this.buildCurrentOptions(this.size)).getRawData(d);return y?y instanceof Blob?y:new Blob([new Uint8Array(y)],{type:d==="svg"?"image/svg+xml":"image/png"}):null}async handleDownload(d){try{let g=await this.renderExportBlob(d);if(!g){this.flashStatus("Could not render QR code");return}let y=`extools_qr_${this.size}px.${d}`;ge(g,y),this.flashStatus(`Saved ${y}`)}catch{this.flashStatus("Download failed")}}async handleCopyPng(){try{let d=await this.renderExportBlob("png");if(!d){this.flashStatus("Could not render PNG");return}if(typeof navigator<"u"&&navigator.clipboard&&typeof ClipboardItem<"u"){await navigator.clipboard.write([new ClipboardItem({"image/png":d})]),this.copyBtn.textContent="Copied!",this.flashStatus(`Copied ${this.size} \xD7 ${this.size} PNG to clipboard`),window.setTimeout(()=>{this.disposed||(this.copyBtn.textContent="Copy PNG")},1800);return}this.flashStatus("Clipboard image write unavailable")}catch{this.flashStatus("Clipboard write blocked on this page")}}async handleSendToDock(){if(this.opts.onSendToDock)try{let d=await this.renderExportBlob("png");if(!d)return;let g=await pe(d);this.opts.onSendToDock(g,`extools_qr_${this.size}px.png`),this.flashStatus("Added QR code to top-right PNG dock")}catch{this.flashStatus("Could not add to PNG dock")}}async handleSavePreset(){let d={id:`qr_${Date.now().toString(36)}`,isGradient:this.isGradient,singleColor:this.singleColor,color1:this.color1,color2:this.color2,isRounded:this.isRounded,dotType:this.dotType};this.presets=[d,...this.presets].slice(0,16),this.renderPresets(),await St(this.presets),this.flashStatus("Preset saved")}renderPresets(){this.presetsWrapEl.textContent="",this.presetsSectionEl.style.display=this.presets.length>0?"flex":"none";for(let d of this.presets){let g=document.createElement("div");g.className="qr-preset-item";let y=document.createElement("button");y.type="button",y.className="qr-preset-swatch",y.title="Apply preset",y.style.borderRadius=d.isRounded?"50%":"5px",y.style.background=d.isGradient?`linear-gradient(135deg, ${d.color1}, ${d.color2})`:d.singleColor,y.addEventListener("click",()=>{this.isGradient=d.isGradient,this.singleColor=d.singleColor,this.color1=d.color1,this.color2=d.color2,this.isRounded=d.isRounded,this.dotType=d.dotType,this.gradCheckbox.checked=this.isGradient,this.renderColorPickers(),this.syncDotButtons(),this.reprocessLogoAndUpdate(!!this.rawLogoUrl),this.flashStatus("Preset applied")});let w=document.createElement("button");w.type="button",w.className="qr-preset-del",w.title="Delete preset",w.setAttribute("aria-label","Delete preset"),w.textContent="\xD7",w.addEventListener("click",()=>{this.presets=this.presets.filter(S=>S.id!==d.id),this.renderPresets(),St(this.presets)}),g.appendChild(y),g.appendChild(w),this.presetsWrapEl.appendChild(g)}}flashStatus(d){this.statusEl.textContent=d,this.statusTimer!==null&&window.clearTimeout(this.statusTimer),this.statusTimer=window.setTimeout(()=>{this.statusTimer=null,this.disposed||(this.statusEl.textContent="")},2600)}close(){this.dispose(),this.opts.onClose?.()}dispose(){this.disposed||(this.disposed=!0,this.statusTimer!==null&&(window.clearTimeout(this.statusTimer),this.statusTimer=null),this.onKeyDownBound&&(window.removeEventListener("keydown",this.onKeyDownBound,!0),this.onKeyDownBound=null),this.revokeRawLogoUrl(),this.qrInstance=null)}};var Rt=document.getElementById("qrRoot");if(Rt){let d=new URLSearchParams(window.location.search).get("data")||"https://example.com",g=new yt({container:Rt,initialData:d,standalone:!0});window.addEventListener("pagehide",()=>g.dispose(),{once:!0})}
