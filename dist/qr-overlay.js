"use strict";(()=>{var Xt=Object.create;var zt=Object.defineProperty;var Yt=Object.getOwnPropertyDescriptor;var Vt=Object.getOwnPropertyNames;var Kt=Object.getPrototypeOf,Zt=Object.prototype.hasOwnProperty;var Jt=(f,s)=>()=>(s||f((s={exports:{}}).exports,s),s.exports);var te=(f,s,p,y)=>{if(s&&typeof s=="object"||typeof s=="function")for(let x of Vt(s))!Zt.call(f,x)&&x!==p&&zt(f,x,{get:()=>s[x],enumerable:!(y=Yt(s,x))||y.enumerable});return f};var ee=(f,s,p)=>(p=f!=null?Xt(Kt(f)):{},te(s||!f||!f.__esModule?zt(p,"default",{value:f,enumerable:!0}):p,f));var Ot=Jt((bt,St)=>{(function(f,s){typeof bt=="object"&&typeof St=="object"?St.exports=s():typeof define=="function"&&define.amd?define([],s):typeof bt=="object"?bt.QRCodeStyling=s():f.QRCodeStyling=s()})(bt,()=>(()=>{var f={873:(x,E)=>{var C,O,X=function(){var j=function(g,u){var l=g,e=W[u],t=null,r=0,n=null,o=[],a={},w=function(i,c){t=function(d){for(var h=new Array(d),m=0;m<d;m+=1){h[m]=new Array(d);for(var L=0;L<d;L+=1)h[m][L]=null}return h}(r=4*l+17),b(0,0),b(r-7,0),b(0,r-7),_(),S(),v(i,c),l>=7&&q(i),n==null&&(n=R(l,e,o)),k(n,c)},b=function(i,c){for(var d=-1;d<=7;d+=1)if(!(i+d<=-1||r<=i+d))for(var h=-1;h<=7;h+=1)c+h<=-1||r<=c+h||(t[i+d][c+h]=0<=d&&d<=6&&(h==0||h==6)||0<=h&&h<=6&&(d==0||d==6)||2<=d&&d<=4&&2<=h&&h<=4)},S=function(){for(var i=8;i<r-8;i+=1)t[i][6]==null&&(t[i][6]=i%2==0);for(var c=8;c<r-8;c+=1)t[6][c]==null&&(t[6][c]=c%2==0)},_=function(){for(var i=U.getPatternPosition(l),c=0;c<i.length;c+=1)for(var d=0;d<i.length;d+=1){var h=i[c],m=i[d];if(t[h][m]==null)for(var L=-2;L<=2;L+=1)for(var D=-2;D<=2;D+=1)t[h+L][m+D]=L==-2||L==2||D==-2||D==2||L==0&&D==0}},q=function(i){for(var c=U.getBCHTypeNumber(l),d=0;d<18;d+=1){var h=!i&&(c>>d&1)==1;t[Math.floor(d/3)][d%3+r-8-3]=h}for(d=0;d<18;d+=1)h=!i&&(c>>d&1)==1,t[d%3+r-8-3][Math.floor(d/3)]=h},v=function(i,c){for(var d=e<<3|c,h=U.getBCHTypeInfo(d),m=0;m<15;m+=1){var L=!i&&(h>>m&1)==1;m<6?t[m][8]=L:m<8?t[m+1][8]=L:t[r-15+m][8]=L}for(m=0;m<15;m+=1)L=!i&&(h>>m&1)==1,m<8?t[8][r-m-1]=L:m<9?t[8][15-m-1+1]=L:t[8][15-m-1]=L;t[r-8][8]=!i},k=function(i,c){for(var d=-1,h=r-1,m=7,L=0,D=U.getMaskFunction(c),N=r-1;N>0;N-=2)for(N==6&&(N-=1);;){for(var B=0;B<2;B+=1)if(t[h][N-B]==null){var $=!1;L<i.length&&($=(i[L]>>>m&1)==1),D(h,N-B)&&($=!$),t[h][N-B]=$,(m-=1)==-1&&(L+=1,m=7)}if((h+=d)<0||r<=h){h-=d,d=-d;break}}},R=function(i,c,d){for(var h=tt.getRSBlocks(i,c),m=nt(),L=0;L<d.length;L+=1){var D=d[L];m.put(D.getMode(),4),m.put(D.getLength(),U.getLengthInBits(D.getMode(),i)),D.write(m)}var N=0;for(L=0;L<h.length;L+=1)N+=h[L].dataCount;if(m.getLengthInBits()>8*N)throw"code length overflow. ("+m.getLengthInBits()+">"+8*N+")";for(m.getLengthInBits()+4<=8*N&&m.put(0,4);m.getLengthInBits()%8!=0;)m.putBit(!1);for(;!(m.getLengthInBits()>=8*N||(m.put(236,8),m.getLengthInBits()>=8*N));)m.put(17,8);return function(B,$){for(var G=0,rt=0,Z=0,H=new Array($.length),T=new Array($.length),M=0;M<$.length;M+=1){var V=$[M].dataCount,et=$[M].totalCount-V;rt=Math.max(rt,V),Z=Math.max(Z,et),H[M]=new Array(V);for(var P=0;P<H[M].length;P+=1)H[M][P]=255&B.getBuffer()[P+G];G+=V;var dt=U.getErrorCorrectPolynomial(et),st=J(H[M],dt.getLength()-1).mod(dt);for(T[M]=new Array(dt.getLength()-1),P=0;P<T[M].length;P+=1){var ot=P+st.getLength()-T[M].length;T[M][P]=ot>=0?st.getAt(ot):0}}var xt=0;for(P=0;P<$.length;P+=1)xt+=$[P].totalCount;var vt=new Array(xt),gt=0;for(P=0;P<rt;P+=1)for(M=0;M<$.length;M+=1)P<H[M].length&&(vt[gt]=H[M][P],gt+=1);for(P=0;P<Z;P+=1)for(M=0;M<$.length;M+=1)P<T[M].length&&(vt[gt]=T[M][P],gt+=1);return vt}(m,h)};a.addData=function(i,c){var d=null;switch(c=c||"Byte"){case"Numeric":d=lt(i);break;case"Alphanumeric":d=ht(i);break;case"Byte":d=pt(i);break;case"Kanji":d=ct(i);break;default:throw"mode:"+c}o.push(d),n=null},a.isDark=function(i,c){if(i<0||r<=i||c<0||r<=c)throw i+","+c;return t[i][c]},a.getModuleCount=function(){return r},a.make=function(){if(l<1){for(var i=1;i<40;i++){for(var c=tt.getRSBlocks(i,e),d=nt(),h=0;h<o.length;h++){var m=o[h];d.put(m.getMode(),4),d.put(m.getLength(),U.getLengthInBits(m.getMode(),i)),m.write(d)}var L=0;for(h=0;h<c.length;h++)L+=c[h].dataCount;if(d.getLengthInBits()<=8*L)break}l=i}w(!1,function(){for(var D=0,N=0,B=0;B<8;B+=1){w(!0,B);var $=U.getLostPoint(a);(B==0||D>$)&&(D=$,N=B)}return N}())},a.createTableTag=function(i,c){i=i||2;var d="";d+='<table style="',d+=" border-width: 0px; border-style: none;",d+=" border-collapse: collapse;",d+=" padding: 0px; margin: "+(c=c===void 0?4*i:c)+"px;",d+='">',d+="<tbody>";for(var h=0;h<a.getModuleCount();h+=1){d+="<tr>";for(var m=0;m<a.getModuleCount();m+=1)d+='<td style="',d+=" border-width: 0px; border-style: none;",d+=" border-collapse: collapse;",d+=" padding: 0px; margin: 0px;",d+=" width: "+i+"px;",d+=" height: "+i+"px;",d+=" background-color: ",d+=a.isDark(h,m)?"#000000":"#ffffff",d+=";",d+='"/>';d+="</tr>"}return(d+="</tbody>")+"</table>"},a.createSvgTag=function(i,c,d,h){var m={};typeof arguments[0]=="object"&&(i=(m=arguments[0]).cellSize,c=m.margin,d=m.alt,h=m.title),i=i||2,c=c===void 0?4*i:c,(d=typeof d=="string"?{text:d}:d||{}).text=d.text||null,d.id=d.text?d.id||"qrcode-description":null,(h=typeof h=="string"?{text:h}:h||{}).text=h.text||null,h.id=h.text?h.id||"qrcode-title":null;var L,D,N,B,$=a.getModuleCount()*i+2*c,G="";for(B="l"+i+",0 0,"+i+" -"+i+",0 0,-"+i+"z ",G+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',G+=m.scalable?"":' width="'+$+'px" height="'+$+'px"',G+=' viewBox="0 0 '+$+" "+$+'" ',G+=' preserveAspectRatio="xMinYMin meet"',G+=h.text||d.text?' role="img" aria-labelledby="'+z([h.id,d.id].join(" ").trim())+'"':"",G+=">",G+=h.text?'<title id="'+z(h.id)+'">'+z(h.text)+"</title>":"",G+=d.text?'<description id="'+z(d.id)+'">'+z(d.text)+"</description>":"",G+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',G+='<path d="',D=0;D<a.getModuleCount();D+=1)for(N=D*i+c,L=0;L<a.getModuleCount();L+=1)a.isDark(D,L)&&(G+="M"+(L*i+c)+","+N+B);return(G+='" stroke="transparent" fill="black"/>')+"</svg>"},a.createDataURL=function(i,c){i=i||2,c=c===void 0?4*i:c;var d=a.getModuleCount()*i+2*c,h=c,m=d-c;return it(d,d,function(L,D){if(h<=L&&L<m&&h<=D&&D<m){var N=Math.floor((L-h)/i),B=Math.floor((D-h)/i);return a.isDark(B,N)?0:1}return 1})},a.createImgTag=function(i,c,d){i=i||2,c=c===void 0?4*i:c;var h=a.getModuleCount()*i+2*c,m="";return m+="<img",m+=' src="',m+=a.createDataURL(i,c),m+='"',m+=' width="',m+=h,m+='"',m+=' height="',m+=h,m+='"',d&&(m+=' alt="',m+=z(d),m+='"'),m+"/>"};var z=function(i){for(var c="",d=0;d<i.length;d+=1){var h=i.charAt(d);switch(h){case"<":c+="&lt;";break;case">":c+="&gt;";break;case"&":c+="&amp;";break;case'"':c+="&quot;";break;default:c+=h}}return c};return a.createASCII=function(i,c){if((i=i||1)<2)return function(H){H=H===void 0?2:H;var T,M,V,et,P,dt=1*a.getModuleCount()+2*H,st=H,ot=dt-H,xt={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},vt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},gt="";for(T=0;T<dt;T+=2){for(V=Math.floor((T-st)/1),et=Math.floor((T+1-st)/1),M=0;M<dt;M+=1)P="\u2588",st<=M&&M<ot&&st<=T&&T<ot&&a.isDark(V,Math.floor((M-st)/1))&&(P=" "),st<=M&&M<ot&&st<=T+1&&T+1<ot&&a.isDark(et,Math.floor((M-st)/1))?P+=" ":P+="\u2588",gt+=H<1&&T+1>=ot?vt[P]:xt[P];gt+=`
`}return dt%2&&H>0?gt.substring(0,gt.length-dt-1)+Array(dt+1).join("\u2580"):gt.substring(0,gt.length-1)}(c);i-=1,c=c===void 0?2*i:c;var d,h,m,L,D=a.getModuleCount()*i+2*c,N=c,B=D-c,$=Array(i+1).join("\u2588\u2588"),G=Array(i+1).join("  "),rt="",Z="";for(d=0;d<D;d+=1){for(m=Math.floor((d-N)/i),Z="",h=0;h<D;h+=1)L=1,N<=h&&h<B&&N<=d&&d<B&&a.isDark(m,Math.floor((h-N)/i))&&(L=0),Z+=L?$:G;for(m=0;m<i;m+=1)rt+=Z+`
`}return rt.substring(0,rt.length-1)},a.renderTo2dContext=function(i,c){c=c||2;for(var d=a.getModuleCount(),h=0;h<d;h++)for(var m=0;m<d;m++)i.fillStyle=a.isDark(h,m)?"black":"white",i.fillRect(h*c,m*c,c,c)},a};j.stringToBytes=(j.stringToBytesFuncs={default:function(g){for(var u=[],l=0;l<g.length;l+=1){var e=g.charCodeAt(l);u.push(255&e)}return u}}).default,j.createStringToBytes=function(g,u){var l=function(){for(var t=ut(g),r=function(){var S=t.read();if(S==-1)throw"eof";return S},n=0,o={};;){var a=t.read();if(a==-1)break;var w=r(),b=r()<<8|r();o[String.fromCharCode(a<<8|w)]=b,n+=1}if(n!=u)throw n+" != "+u;return o}(),e=63;return function(t){for(var r=[],n=0;n<t.length;n+=1){var o=t.charCodeAt(n);if(o<128)r.push(o);else{var a=l[t.charAt(n)];typeof a=="number"?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(e)}}return r}};var K,F,I,A,Y,W={L:1,M:0,Q:3,H:2},U=(K=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],F=1335,I=7973,Y=function(g){for(var u=0;g!=0;)u+=1,g>>>=1;return u},(A={}).getBCHTypeInfo=function(g){for(var u=g<<10;Y(u)-Y(F)>=0;)u^=F<<Y(u)-Y(F);return 21522^(g<<10|u)},A.getBCHTypeNumber=function(g){for(var u=g<<12;Y(u)-Y(I)>=0;)u^=I<<Y(u)-Y(I);return g<<12|u},A.getPatternPosition=function(g){return K[g-1]},A.getMaskFunction=function(g){switch(g){case 0:return function(u,l){return(u+l)%2==0};case 1:return function(u,l){return u%2==0};case 2:return function(u,l){return l%3==0};case 3:return function(u,l){return(u+l)%3==0};case 4:return function(u,l){return(Math.floor(u/2)+Math.floor(l/3))%2==0};case 5:return function(u,l){return u*l%2+u*l%3==0};case 6:return function(u,l){return(u*l%2+u*l%3)%2==0};case 7:return function(u,l){return(u*l%3+(u+l)%2)%2==0};default:throw"bad maskPattern:"+g}},A.getErrorCorrectPolynomial=function(g){for(var u=J([1],0),l=0;l<g;l+=1)u=u.multiply(J([1,Q.gexp(l)],0));return u},A.getLengthInBits=function(g,u){if(1<=u&&u<10)switch(g){case 1:return 10;case 2:return 9;case 4:case 8:return 8;default:throw"mode:"+g}else if(u<27)switch(g){case 1:return 12;case 2:return 11;case 4:return 16;case 8:return 10;default:throw"mode:"+g}else{if(!(u<41))throw"type:"+u;switch(g){case 1:return 14;case 2:return 13;case 4:return 16;case 8:return 12;default:throw"mode:"+g}}},A.getLostPoint=function(g){for(var u=g.getModuleCount(),l=0,e=0;e<u;e+=1)for(var t=0;t<u;t+=1){for(var r=0,n=g.isDark(e,t),o=-1;o<=1;o+=1)if(!(e+o<0||u<=e+o))for(var a=-1;a<=1;a+=1)t+a<0||u<=t+a||o==0&&a==0||n==g.isDark(e+o,t+a)&&(r+=1);r>5&&(l+=3+r-5)}for(e=0;e<u-1;e+=1)for(t=0;t<u-1;t+=1){var w=0;g.isDark(e,t)&&(w+=1),g.isDark(e+1,t)&&(w+=1),g.isDark(e,t+1)&&(w+=1),g.isDark(e+1,t+1)&&(w+=1),w!=0&&w!=4||(l+=3)}for(e=0;e<u;e+=1)for(t=0;t<u-6;t+=1)g.isDark(e,t)&&!g.isDark(e,t+1)&&g.isDark(e,t+2)&&g.isDark(e,t+3)&&g.isDark(e,t+4)&&!g.isDark(e,t+5)&&g.isDark(e,t+6)&&(l+=40);for(t=0;t<u;t+=1)for(e=0;e<u-6;e+=1)g.isDark(e,t)&&!g.isDark(e+1,t)&&g.isDark(e+2,t)&&g.isDark(e+3,t)&&g.isDark(e+4,t)&&!g.isDark(e+5,t)&&g.isDark(e+6,t)&&(l+=40);var b=0;for(t=0;t<u;t+=1)for(e=0;e<u;e+=1)g.isDark(e,t)&&(b+=1);return l+Math.abs(100*b/u/u-50)/5*10},A),Q=function(){for(var g=new Array(256),u=new Array(256),l=0;l<8;l+=1)g[l]=1<<l;for(l=8;l<256;l+=1)g[l]=g[l-4]^g[l-5]^g[l-6]^g[l-8];for(l=0;l<255;l+=1)u[g[l]]=l;return{glog:function(e){if(e<1)throw"glog("+e+")";return u[e]},gexp:function(e){for(;e<0;)e+=255;for(;e>=256;)e-=255;return g[e]}}}();function J(g,u){if(g.length===void 0)throw g.length+"/"+u;var l=function(){for(var t=0;t<g.length&&g[t]==0;)t+=1;for(var r=new Array(g.length-t+u),n=0;n<g.length-t;n+=1)r[n]=g[n+t];return r}(),e={getAt:function(t){return l[t]},getLength:function(){return l.length},multiply:function(t){for(var r=new Array(e.getLength()+t.getLength()-1),n=0;n<e.getLength();n+=1)for(var o=0;o<t.getLength();o+=1)r[n+o]^=Q.gexp(Q.glog(e.getAt(n))+Q.glog(t.getAt(o)));return J(r,0)},mod:function(t){if(e.getLength()-t.getLength()<0)return e;for(var r=Q.glog(e.getAt(0))-Q.glog(t.getAt(0)),n=new Array(e.getLength()),o=0;o<e.getLength();o+=1)n[o]=e.getAt(o);for(o=0;o<t.getLength();o+=1)n[o]^=Q.gexp(Q.glog(t.getAt(o))+r);return J(n,0).mod(t)}};return e}var tt=function(){var g=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],u=function(e,t){var r={};return r.totalCount=e,r.dataCount=t,r},l={getRSBlocks:function(e,t){var r=function(q,v){switch(v){case W.L:return g[4*(q-1)+0];case W.M:return g[4*(q-1)+1];case W.Q:return g[4*(q-1)+2];case W.H:return g[4*(q-1)+3];default:return}}(e,t);if(r===void 0)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+t;for(var n=r.length/3,o=[],a=0;a<n;a+=1)for(var w=r[3*a+0],b=r[3*a+1],S=r[3*a+2],_=0;_<w;_+=1)o.push(u(b,S));return o}};return l}(),nt=function(){var g=[],u=0,l={getBuffer:function(){return g},getAt:function(e){var t=Math.floor(e/8);return(g[t]>>>7-e%8&1)==1},put:function(e,t){for(var r=0;r<t;r+=1)l.putBit((e>>>t-r-1&1)==1)},getLengthInBits:function(){return u},putBit:function(e){var t=Math.floor(u/8);g.length<=t&&g.push(0),e&&(g[t]|=128>>>u%8),u+=1}};return l},lt=function(g){var u=g,l={getMode:function(){return 1},getLength:function(r){return u.length},write:function(r){for(var n=u,o=0;o+2<n.length;)r.put(e(n.substring(o,o+3)),10),o+=3;o<n.length&&(n.length-o==1?r.put(e(n.substring(o,o+1)),4):n.length-o==2&&r.put(e(n.substring(o,o+2)),7))}},e=function(r){for(var n=0,o=0;o<r.length;o+=1)n=10*n+t(r.charAt(o));return n},t=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return l},ht=function(g){var u=g,l={getMode:function(){return 2},getLength:function(t){return u.length},write:function(t){for(var r=u,n=0;n+1<r.length;)t.put(45*e(r.charAt(n))+e(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(e(r.charAt(n)),6)}},e=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-48;if("A"<=t&&t<="Z")return t.charCodeAt(0)-65+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return l},pt=function(g){var u=j.stringToBytes(g);return{getMode:function(){return 4},getLength:function(l){return u.length},write:function(l){for(var e=0;e<u.length;e+=1)l.put(u[e],8)}}},ct=function(g){var u=j.stringToBytesFuncs.SJIS;if(!u)throw"sjis not supported.";(function(){var t=u("\u53CB");if(t.length!=2||(t[0]<<8|t[1])!=38726)throw"sjis not supported."})();var l=u(g),e={getMode:function(){return 8},getLength:function(t){return~~(l.length/2)},write:function(t){for(var r=l,n=0;n+1<r.length;){var o=(255&r[n])<<8|255&r[n+1];if(33088<=o&&o<=40956)o-=33088;else{if(!(57408<=o&&o<=60351))throw"illegal char at "+(n+1)+"/"+o;o-=49472}o=192*(o>>>8&255)+(255&o),t.put(o,13),n+=2}if(n<r.length)throw"illegal char at "+(n+1)}};return e},at=function(){var g=[],u={writeByte:function(l){g.push(255&l)},writeShort:function(l){u.writeByte(l),u.writeByte(l>>>8)},writeBytes:function(l,e,t){e=e||0,t=t||l.length;for(var r=0;r<t;r+=1)u.writeByte(l[r+e])},writeString:function(l){for(var e=0;e<l.length;e+=1)u.writeByte(l.charCodeAt(e))},toByteArray:function(){return g},toString:function(){var l="";l+="[";for(var e=0;e<g.length;e+=1)e>0&&(l+=","),l+=g[e];return l+"]"}};return u},ut=function(g){var u=g,l=0,e=0,t=0,r={read:function(){for(;t<8;){if(l>=u.length){if(t==0)return-1;throw"unexpected end of file./"+t}var o=u.charAt(l);if(l+=1,o=="=")return t=0,-1;o.match(/^\s$/)||(e=e<<6|n(o.charCodeAt(0)),t+=6)}var a=e>>>t-8&255;return t-=8,a}},n=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},it=function(g,u,l){for(var e=function(b,S){var _=b,q=S,v=new Array(b*S),k={setPixel:function(i,c,d){v[c*_+i]=d},write:function(i){i.writeString("GIF87a"),i.writeShort(_),i.writeShort(q),i.writeByte(128),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(255),i.writeByte(255),i.writeByte(255),i.writeString(","),i.writeShort(0),i.writeShort(0),i.writeShort(_),i.writeShort(q),i.writeByte(0);var c=R(2);i.writeByte(2);for(var d=0;c.length-d>255;)i.writeByte(255),i.writeBytes(c,d,255),d+=255;i.writeByte(c.length-d),i.writeBytes(c,d,c.length-d),i.writeByte(0),i.writeString(";")}},R=function(i){for(var c=1<<i,d=1+(1<<i),h=i+1,m=z(),L=0;L<c;L+=1)m.add(String.fromCharCode(L));m.add(String.fromCharCode(c)),m.add(String.fromCharCode(d));var D,N,B,$=at(),G=(D=$,N=0,B=0,{write:function(T,M){if(T>>>M)throw"length over";for(;N+M>=8;)D.writeByte(255&(T<<N|B)),M-=8-N,T>>>=8-N,B=0,N=0;B|=T<<N,N+=M},flush:function(){N>0&&D.writeByte(B)}});G.write(c,h);var rt=0,Z=String.fromCharCode(v[rt]);for(rt+=1;rt<v.length;){var H=String.fromCharCode(v[rt]);rt+=1,m.contains(Z+H)?Z+=H:(G.write(m.indexOf(Z),h),m.size()<4095&&(m.size()==1<<h&&(h+=1),m.add(Z+H)),Z=H)}return G.write(m.indexOf(Z),h),G.write(d,h),G.flush(),$.toByteArray()},z=function(){var i={},c=0,d={add:function(h){if(d.contains(h))throw"dup key:"+h;i[h]=c,c+=1},size:function(){return c},indexOf:function(h){return i[h]},contains:function(h){return i[h]!==void 0}};return d};return k}(g,u),t=0;t<u;t+=1)for(var r=0;r<g;r+=1)e.setPixel(r,t,l(r,t));var n=at();e.write(n);for(var o=function(){var b=0,S=0,_=0,q="",v={},k=function(z){q+=String.fromCharCode(R(63&z))},R=function(z){if(!(z<0)){if(z<26)return 65+z;if(z<52)return z-26+97;if(z<62)return z-52+48;if(z==62)return 43;if(z==63)return 47}throw"n:"+z};return v.writeByte=function(z){for(b=b<<8|255&z,S+=8,_+=1;S>=6;)k(b>>>S-6),S-=6},v.flush=function(){if(S>0&&(k(b<<6-S),b=0,S=0),_%3!=0)for(var z=3-_%3,i=0;i<z;i+=1)q+="="},v.toString=function(){return q},v}(),a=n.toByteArray(),w=0;w<a.length;w+=1)o.writeByte(a[w]);return o.flush(),"data:image/gif;base64,"+o};return j}();X.stringToBytesFuncs["UTF-8"]=function(j){return function(K){for(var F=[],I=0;I<K.length;I++){var A=K.charCodeAt(I);A<128?F.push(A):A<2048?F.push(192|A>>6,128|63&A):A<55296||A>=57344?F.push(224|A>>12,128|A>>6&63,128|63&A):(I++,A=65536+((1023&A)<<10|1023&K.charCodeAt(I)),F.push(240|A>>18,128|A>>12&63,128|A>>6&63,128|63&A))}return F}(j)},(O=typeof(C=function(){return X})=="function"?C.apply(E,[]):C)===void 0||(x.exports=O)}},s={};function p(x){var E=s[x];if(E!==void 0)return E.exports;var C=s[x]={exports:{}};return f[x](C,C.exports,p),C.exports}p.n=x=>{var E=x&&x.__esModule?()=>x.default:()=>x;return p.d(E,{a:E}),E},p.d=(x,E)=>{for(var C in E)p.o(E,C)&&!p.o(x,C)&&Object.defineProperty(x,C,{enumerable:!0,get:E[C]})},p.o=(x,E)=>Object.prototype.hasOwnProperty.call(x,E);var y={};return(()=>{"use strict";p.d(y,{default:()=>u});let x=l=>!!l&&typeof l=="object"&&!Array.isArray(l);function E(l,...e){if(!e.length)return l;let t=e.shift();return t!==void 0&&x(l)&&x(t)?(l=Object.assign({},l),Object.keys(t).forEach(r=>{let n=l[r],o=t[r];Array.isArray(n)&&Array.isArray(o)?l[r]=o:x(n)&&x(o)?l[r]=E(Object.assign({},n),o):l[r]=o}),E(l,...e)):l}function C(l,e){let t=document.createElement("a");t.download=e,t.href=l,document.body.appendChild(t),t.click(),document.body.removeChild(t)}let O={L:.07,M:.15,Q:.25,H:.3};class X{constructor({svg:e,type:t,window:r}){this._svg=e,this._type=t,this._window=r}draw(e,t,r,n){let o;switch(this._type){case"dots":o=this._drawDot;break;case"classy":o=this._drawClassy;break;case"classy-rounded":o=this._drawClassyRounded;break;case"rounded":o=this._drawRounded;break;case"extra-rounded":o=this._drawExtraRounded;break;default:o=this._drawSquare}o.call(this,{x:e,y:t,size:r,getNeighbor:n})}_rotateFigure({x:e,y:t,size:r,rotation:n=0,draw:o}){var a;let w=e+r/2,b=t+r/2;o(),(a=this._element)===null||a===void 0||a.setAttribute("transform",`rotate(${180*n/Math.PI},${w},${b})`)}_basicDot(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","circle"),this._element.setAttribute("cx",String(r+t/2)),this._element.setAttribute("cy",String(n+t/2)),this._element.setAttribute("r",String(t/2))}}))}_basicSquare(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect"),this._element.setAttribute("x",String(r)),this._element.setAttribute("y",String(n)),this._element.setAttribute("width",String(t)),this._element.setAttribute("height",String(t))}}))}_basicSideRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h `+t/2+`a ${t/2} ${t/2}, 0, 0, 0, 0 ${-t}`)}}))}_basicCornerRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h ${t}v `+-t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${-t/2} ${-t/2}`)}}))}_basicCornerExtraRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h ${t}a ${t} ${t}, 0, 0, 0, ${-t} ${-t}`)}}))}_basicCornersRounded(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${r} ${n}v `+t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${t/2} ${t/2}h `+t/2+"v "+-t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${-t/2} ${-t/2}`)}}))}_drawDot({x:e,y:t,size:r}){this._basicDot({x:e,y:t,size:r,rotation:0})}_drawSquare({x:e,y:t,size:r}){this._basicSquare({x:e,y:t,size:r,rotation:0})}_drawRounded({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,a=n?+n(1,0):0,w=n?+n(0,-1):0,b=n?+n(0,1):0,S=o+a+w+b;if(S!==0)if(S>2||o&&a||w&&b)this._basicSquare({x:e,y:t,size:r,rotation:0});else{if(S===2){let _=0;return o&&w?_=Math.PI/2:w&&a?_=Math.PI:a&&b&&(_=-Math.PI/2),void this._basicCornerRounded({x:e,y:t,size:r,rotation:_})}if(S===1){let _=0;return w?_=Math.PI/2:a?_=Math.PI:b&&(_=-Math.PI/2),void this._basicSideRounded({x:e,y:t,size:r,rotation:_})}}else this._basicDot({x:e,y:t,size:r,rotation:0})}_drawExtraRounded({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,a=n?+n(1,0):0,w=n?+n(0,-1):0,b=n?+n(0,1):0,S=o+a+w+b;if(S!==0)if(S>2||o&&a||w&&b)this._basicSquare({x:e,y:t,size:r,rotation:0});else{if(S===2){let _=0;return o&&w?_=Math.PI/2:w&&a?_=Math.PI:a&&b&&(_=-Math.PI/2),void this._basicCornerExtraRounded({x:e,y:t,size:r,rotation:_})}if(S===1){let _=0;return w?_=Math.PI/2:a?_=Math.PI:b&&(_=-Math.PI/2),void this._basicSideRounded({x:e,y:t,size:r,rotation:_})}}else this._basicDot({x:e,y:t,size:r,rotation:0})}_drawClassy({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,a=n?+n(1,0):0,w=n?+n(0,-1):0,b=n?+n(0,1):0;o+a+w+b!==0?o||w?a||b?this._basicSquare({x:e,y:t,size:r,rotation:0}):this._basicCornerRounded({x:e,y:t,size:r,rotation:Math.PI/2}):this._basicCornerRounded({x:e,y:t,size:r,rotation:-Math.PI/2}):this._basicCornersRounded({x:e,y:t,size:r,rotation:Math.PI/2})}_drawClassyRounded({x:e,y:t,size:r,getNeighbor:n}){let o=n?+n(-1,0):0,a=n?+n(1,0):0,w=n?+n(0,-1):0,b=n?+n(0,1):0;o+a+w+b!==0?o||w?a||b?this._basicSquare({x:e,y:t,size:r,rotation:0}):this._basicCornerExtraRounded({x:e,y:t,size:r,rotation:Math.PI/2}):this._basicCornerExtraRounded({x:e,y:t,size:r,rotation:-Math.PI/2}):this._basicCornersRounded({x:e,y:t,size:r,rotation:Math.PI/2})}}let j={dot:"dot",square:"square",extraRounded:"extra-rounded"},K=Object.values(j);class F{constructor({svg:e,type:t,window:r}){this._svg=e,this._type=t,this._window=r}draw(e,t,r,n){let o;switch(this._type){case j.square:o=this._drawSquare;break;case j.extraRounded:o=this._drawExtraRounded;break;default:o=this._drawDot}o.call(this,{x:e,y:t,size:r,rotation:n})}_rotateFigure({x:e,y:t,size:r,rotation:n=0,draw:o}){var a;let w=e+r/2,b=t+r/2;o(),(a=this._element)===null||a===void 0||a.setAttribute("transform",`rotate(${180*n/Math.PI},${w},${b})`)}_basicDot(e){let{size:t,x:r,y:n}=e,o=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${r+t/2} ${n}a ${t/2} ${t/2} 0 1 0 0.1 0zm 0 ${o}a ${t/2-o} ${t/2-o} 0 1 1 -0.1 0Z`)}}))}_basicSquare(e){let{size:t,x:r,y:n}=e,o=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${r} ${n}v ${t}h ${t}v `+-t+`zM ${r+o} ${n+o}h `+(t-2*o)+"v "+(t-2*o)+"h "+(2*o-t)+"z")}}))}_basicExtraRounded(e){let{size:t,x:r,y:n}=e,o=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${r} ${n+2.5*o}v `+2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*o} ${2.5*o}h `+2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*o} ${2.5*-o}v `+-2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*-o} ${2.5*-o}h `+-2*o+`a ${2.5*o} ${2.5*o}, 0, 0, 0, ${2.5*-o} ${2.5*o}M ${r+2.5*o} ${n+o}h `+2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*o} ${1.5*o}v `+2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*-o} ${1.5*o}h `+-2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*-o} ${1.5*-o}v `+-2*o+`a ${1.5*o} ${1.5*o}, 0, 0, 1, ${1.5*o} ${1.5*-o}`)}}))}_drawDot({x:e,y:t,size:r,rotation:n}){this._basicDot({x:e,y:t,size:r,rotation:n})}_drawSquare({x:e,y:t,size:r,rotation:n}){this._basicSquare({x:e,y:t,size:r,rotation:n})}_drawExtraRounded({x:e,y:t,size:r,rotation:n}){this._basicExtraRounded({x:e,y:t,size:r,rotation:n})}}let I={dot:"dot",square:"square"},A=Object.values(I);class Y{constructor({svg:e,type:t,window:r}){this._svg=e,this._type=t,this._window=r}draw(e,t,r,n){let o;o=this._type===I.square?this._drawSquare:this._drawDot,o.call(this,{x:e,y:t,size:r,rotation:n})}_rotateFigure({x:e,y:t,size:r,rotation:n=0,draw:o}){var a;let w=e+r/2,b=t+r/2;o(),(a=this._element)===null||a===void 0||a.setAttribute("transform",`rotate(${180*n/Math.PI},${w},${b})`)}_basicDot(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","circle"),this._element.setAttribute("cx",String(r+t/2)),this._element.setAttribute("cy",String(n+t/2)),this._element.setAttribute("r",String(t/2))}}))}_basicSquare(e){let{size:t,x:r,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect"),this._element.setAttribute("x",String(r)),this._element.setAttribute("y",String(n)),this._element.setAttribute("width",String(t)),this._element.setAttribute("height",String(t))}}))}_drawDot({x:e,y:t,size:r,rotation:n}){this._basicDot({x:e,y:t,size:r,rotation:n})}_drawSquare({x:e,y:t,size:r,rotation:n}){this._basicSquare({x:e,y:t,size:r,rotation:n})}}let W="circle",U=[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]],Q=[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,1,1,1,0,0],[0,0,1,1,1,0,0],[0,0,1,1,1,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]];class J{constructor(e,t){this._roundSize=r=>this._options.dotsOptions.roundSize?Math.floor(r):r,this._window=t,this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","svg"),this._element.setAttribute("width",String(e.width)),this._element.setAttribute("height",String(e.height)),this._element.setAttribute("xmlns:xlink","http://www.w3.org/1999/xlink"),e.dotsOptions.roundSize||this._element.setAttribute("shape-rendering","crispEdges"),this._element.setAttribute("viewBox",`0 0 ${e.width} ${e.height}`),this._defs=this._window.document.createElementNS("http://www.w3.org/2000/svg","defs"),this._element.appendChild(this._defs),this._imageUri=e.image,this._instanceId=J.instanceCount++,this._options=e}get width(){return this._options.width}get height(){return this._options.height}getElement(){return this._element}async drawQR(e){let t=e.getModuleCount(),r=Math.min(this._options.width,this._options.height)-2*this._options.margin,n=this._options.shape===W?r/Math.sqrt(2):r,o=this._roundSize(n/t),a={hideXDots:0,hideYDots:0,width:0,height:0};if(this._qr=e,this._options.image){if(await this.loadImage(),!this._image)return;let{imageOptions:w,qrOptions:b}=this._options,S=w.imageSize*O[b.errorCorrectionLevel],_=Math.floor(S*t*t);a=function({originalHeight:q,originalWidth:v,maxHiddenDots:k,maxHiddenAxisDots:R,dotSize:z}){let i={x:0,y:0},c={x:0,y:0};if(q<=0||v<=0||k<=0||z<=0)return{height:0,width:0,hideYDots:0,hideXDots:0};let d=q/v;return i.x=Math.floor(Math.sqrt(k/d)),i.x<=0&&(i.x=1),R&&R<i.x&&(i.x=R),i.x%2==0&&i.x--,c.x=i.x*z,i.y=1+2*Math.ceil((i.x*d-1)/2),c.y=Math.round(c.x*d),(i.y*i.x>k||R&&R<i.y)&&(R&&R<i.y?(i.y=R,i.y%2==0&&i.x--):i.y-=2,c.y=i.y*z,i.x=1+2*Math.ceil((i.y/d-1)/2),c.x=Math.round(c.y/d)),{height:c.y,width:c.x,hideYDots:i.y,hideXDots:i.x}}({originalWidth:this._image.width,originalHeight:this._image.height,maxHiddenDots:_,maxHiddenAxisDots:t-14,dotSize:o})}this.drawBackground(),this.drawDots((w,b)=>{var S,_,q,v,k,R;return!(this._options.imageOptions.hideBackgroundDots&&w>=(t-a.hideYDots)/2&&w<(t+a.hideYDots)/2&&b>=(t-a.hideXDots)/2&&b<(t+a.hideXDots)/2||!((S=U[w])===null||S===void 0)&&S[b]||!((_=U[w-t+7])===null||_===void 0)&&_[b]||!((q=U[w])===null||q===void 0)&&q[b-t+7]||!((v=Q[w])===null||v===void 0)&&v[b]||!((k=Q[w-t+7])===null||k===void 0)&&k[b]||!((R=Q[w])===null||R===void 0)&&R[b-t+7])}),this.drawCorners(),this._options.image&&await this.drawImage({width:a.width,height:a.height,count:t,dotSize:o})}drawBackground(){var e,t,r;let n=this._element,o=this._options;if(n){let a=(e=o.backgroundOptions)===null||e===void 0?void 0:e.gradient,w=(t=o.backgroundOptions)===null||t===void 0?void 0:t.color,b=o.height,S=o.width;if(a||w){let _=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect");this._backgroundClipPath=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),this._backgroundClipPath.setAttribute("id",`clip-path-background-color-${this._instanceId}`),this._defs.appendChild(this._backgroundClipPath),!((r=o.backgroundOptions)===null||r===void 0)&&r.round&&(b=S=Math.min(o.width,o.height),_.setAttribute("rx",String(b/2*o.backgroundOptions.round))),_.setAttribute("x",String(this._roundSize((o.width-S)/2))),_.setAttribute("y",String(this._roundSize((o.height-b)/2))),_.setAttribute("width",String(S)),_.setAttribute("height",String(b)),this._backgroundClipPath.appendChild(_),this._createColor({options:a,color:w,additionalRotation:0,x:0,y:0,height:o.height,width:o.width,name:`background-color-${this._instanceId}`})}}}drawDots(e){var t,r;if(!this._qr)throw"QR code is not defined";let n=this._options,o=this._qr.getModuleCount();if(o>n.width||o>n.height)throw"The canvas is too small.";let a=Math.min(n.width,n.height)-2*n.margin,w=n.shape===W?a/Math.sqrt(2):a,b=this._roundSize(w/o),S=this._roundSize((n.width-o*b)/2),_=this._roundSize((n.height-o*b)/2),q=new X({svg:this._element,type:n.dotsOptions.type,window:this._window});this._dotsClipPath=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),this._dotsClipPath.setAttribute("id",`clip-path-dot-color-${this._instanceId}`),this._defs.appendChild(this._dotsClipPath),this._createColor({options:(t=n.dotsOptions)===null||t===void 0?void 0:t.gradient,color:n.dotsOptions.color,additionalRotation:0,x:0,y:0,height:n.height,width:n.width,name:`dot-color-${this._instanceId}`});for(let v=0;v<o;v++)for(let k=0;k<o;k++)e&&!e(v,k)||!((r=this._qr)===null||r===void 0)&&r.isDark(v,k)&&(q.draw(S+k*b,_+v*b,b,(R,z)=>!(k+R<0||v+z<0||k+R>=o||v+z>=o)&&!(e&&!e(v+z,k+R))&&!!this._qr&&this._qr.isDark(v+z,k+R)),q._element&&this._dotsClipPath&&this._dotsClipPath.appendChild(q._element));if(n.shape===W){let v=this._roundSize((a/b-o)/2),k=o+2*v,R=S-v*b,z=_-v*b,i=[],c=this._roundSize(k/2);for(let d=0;d<k;d++){i[d]=[];for(let h=0;h<k;h++)d>=v-1&&d<=k-v&&h>=v-1&&h<=k-v||Math.sqrt((d-c)*(d-c)+(h-c)*(h-c))>c?i[d][h]=0:i[d][h]=this._qr.isDark(h-2*v<0?h:h>=o?h-2*v:h-v,d-2*v<0?d:d>=o?d-2*v:d-v)?1:0}for(let d=0;d<k;d++)for(let h=0;h<k;h++)i[d][h]&&(q.draw(R+h*b,z+d*b,b,(m,L)=>{var D;return!!(!((D=i[d+L])===null||D===void 0)&&D[h+m])}),q._element&&this._dotsClipPath&&this._dotsClipPath.appendChild(q._element))}}drawCorners(){if(!this._qr)throw"QR code is not defined";let e=this._element,t=this._options;if(!e)throw"Element code is not defined";let r=this._qr.getModuleCount(),n=Math.min(t.width,t.height)-2*t.margin,o=t.shape===W?n/Math.sqrt(2):n,a=this._roundSize(o/r),w=7*a,b=3*a,S=this._roundSize((t.width-r*a)/2),_=this._roundSize((t.height-r*a)/2);[[0,0,0],[1,0,Math.PI/2],[0,1,-Math.PI/2]].forEach(([q,v,k])=>{var R,z,i,c,d,h,m,L,D,N,B,$,G,rt;let Z=S+q*a*(r-7),H=_+v*a*(r-7),T=this._dotsClipPath,M=this._dotsClipPath;if((!((R=t.cornersSquareOptions)===null||R===void 0)&&R.gradient||!((z=t.cornersSquareOptions)===null||z===void 0)&&z.color)&&(T=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),T.setAttribute("id",`clip-path-corners-square-color-${q}-${v}-${this._instanceId}`),this._defs.appendChild(T),this._cornersSquareClipPath=this._cornersDotClipPath=M=T,this._createColor({options:(i=t.cornersSquareOptions)===null||i===void 0?void 0:i.gradient,color:(c=t.cornersSquareOptions)===null||c===void 0?void 0:c.color,additionalRotation:k,x:Z,y:H,height:w,width:w,name:`corners-square-color-${q}-${v}-${this._instanceId}`})),((d=t.cornersSquareOptions)===null||d===void 0?void 0:d.type)&&K.includes(t.cornersSquareOptions.type)){let V=new F({svg:this._element,type:t.cornersSquareOptions.type,window:this._window});V.draw(Z,H,w,k),V._element&&T&&T.appendChild(V._element)}else{let V=new X({svg:this._element,type:((h=t.cornersSquareOptions)===null||h===void 0?void 0:h.type)||t.dotsOptions.type,window:this._window});for(let et=0;et<U.length;et++)for(let P=0;P<U[et].length;P++)!((m=U[et])===null||m===void 0)&&m[P]&&(V.draw(Z+P*a,H+et*a,a,(dt,st)=>{var ot;return!!(!((ot=U[et+st])===null||ot===void 0)&&ot[P+dt])}),V._element&&T&&T.appendChild(V._element))}if((!((L=t.cornersDotOptions)===null||L===void 0)&&L.gradient||!((D=t.cornersDotOptions)===null||D===void 0)&&D.color)&&(M=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),M.setAttribute("id",`clip-path-corners-dot-color-${q}-${v}-${this._instanceId}`),this._defs.appendChild(M),this._cornersDotClipPath=M,this._createColor({options:(N=t.cornersDotOptions)===null||N===void 0?void 0:N.gradient,color:(B=t.cornersDotOptions)===null||B===void 0?void 0:B.color,additionalRotation:k,x:Z+2*a,y:H+2*a,height:b,width:b,name:`corners-dot-color-${q}-${v}-${this._instanceId}`})),(($=t.cornersDotOptions)===null||$===void 0?void 0:$.type)&&A.includes(t.cornersDotOptions.type)){let V=new Y({svg:this._element,type:t.cornersDotOptions.type,window:this._window});V.draw(Z+2*a,H+2*a,b,k),V._element&&M&&M.appendChild(V._element)}else{let V=new X({svg:this._element,type:((G=t.cornersDotOptions)===null||G===void 0?void 0:G.type)||t.dotsOptions.type,window:this._window});for(let et=0;et<Q.length;et++)for(let P=0;P<Q[et].length;P++)!((rt=Q[et])===null||rt===void 0)&&rt[P]&&(V.draw(Z+P*a,H+et*a,a,(dt,st)=>{var ot;return!!(!((ot=Q[et+st])===null||ot===void 0)&&ot[P+dt])}),V._element&&M&&M.appendChild(V._element))}})}loadImage(){return new Promise((e,t)=>{var r;let n=this._options;if(!n.image)return t("Image is not defined");if(!((r=n.nodeCanvas)===null||r===void 0)&&r.loadImage)n.nodeCanvas.loadImage(n.image).then(o=>{var a,w;if(this._image=o,this._options.imageOptions.saveAsBlob){let b=(a=n.nodeCanvas)===null||a===void 0?void 0:a.createCanvas(this._image.width,this._image.height);(w=b?.getContext("2d"))===null||w===void 0||w.drawImage(o,0,0),this._imageUri=b?.toDataURL()}e()}).catch(t);else{let o=new this._window.Image;typeof n.imageOptions.crossOrigin=="string"&&(o.crossOrigin=n.imageOptions.crossOrigin),this._image=o,o.onload=async()=>{this._options.imageOptions.saveAsBlob&&(this._imageUri=await async function(a,w){return new Promise(b=>{let S=new w.XMLHttpRequest;S.onload=function(){let _=new w.FileReader;_.onloadend=function(){b(_.result)},_.readAsDataURL(S.response)},S.open("GET",a),S.responseType="blob",S.send()})}(n.image||"",this._window)),e()},o.src=n.image}})}async drawImage({width:e,height:t,count:r,dotSize:n}){let o=this._options,a=this._roundSize((o.width-r*n)/2),w=this._roundSize((o.height-r*n)/2),b=a+this._roundSize(o.imageOptions.margin+(r*n-e)/2),S=w+this._roundSize(o.imageOptions.margin+(r*n-t)/2),_=e-2*o.imageOptions.margin,q=t-2*o.imageOptions.margin,v=this._window.document.createElementNS("http://www.w3.org/2000/svg","image");v.setAttribute("href",this._imageUri||""),v.setAttribute("xlink:href",this._imageUri||""),v.setAttribute("x",String(b)),v.setAttribute("y",String(S)),v.setAttribute("width",`${_}px`),v.setAttribute("height",`${q}px`),this._element.appendChild(v)}_createColor({options:e,color:t,additionalRotation:r,x:n,y:o,height:a,width:w,name:b}){let S=w>a?w:a,_=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect");if(_.setAttribute("x",String(n)),_.setAttribute("y",String(o)),_.setAttribute("height",String(a)),_.setAttribute("width",String(w)),_.setAttribute("clip-path",`url('#clip-path-${b}')`),e){let q;if(e.type==="radial")q=this._window.document.createElementNS("http://www.w3.org/2000/svg","radialGradient"),q.setAttribute("id",b),q.setAttribute("gradientUnits","userSpaceOnUse"),q.setAttribute("fx",String(n+w/2)),q.setAttribute("fy",String(o+a/2)),q.setAttribute("cx",String(n+w/2)),q.setAttribute("cy",String(o+a/2)),q.setAttribute("r",String(S/2));else{let v=((e.rotation||0)+r)%(2*Math.PI),k=(v+2*Math.PI)%(2*Math.PI),R=n+w/2,z=o+a/2,i=n+w/2,c=o+a/2;k>=0&&k<=.25*Math.PI||k>1.75*Math.PI&&k<=2*Math.PI?(R-=w/2,z-=a/2*Math.tan(v),i+=w/2,c+=a/2*Math.tan(v)):k>.25*Math.PI&&k<=.75*Math.PI?(z-=a/2,R-=w/2/Math.tan(v),c+=a/2,i+=w/2/Math.tan(v)):k>.75*Math.PI&&k<=1.25*Math.PI?(R+=w/2,z+=a/2*Math.tan(v),i-=w/2,c-=a/2*Math.tan(v)):k>1.25*Math.PI&&k<=1.75*Math.PI&&(z+=a/2,R+=w/2/Math.tan(v),c-=a/2,i-=w/2/Math.tan(v)),q=this._window.document.createElementNS("http://www.w3.org/2000/svg","linearGradient"),q.setAttribute("id",b),q.setAttribute("gradientUnits","userSpaceOnUse"),q.setAttribute("x1",String(Math.round(R))),q.setAttribute("y1",String(Math.round(z))),q.setAttribute("x2",String(Math.round(i))),q.setAttribute("y2",String(Math.round(c)))}e.colorStops.forEach(({offset:v,color:k})=>{let R=this._window.document.createElementNS("http://www.w3.org/2000/svg","stop");R.setAttribute("offset",100*v+"%"),R.setAttribute("stop-color",k),q.appendChild(R)}),_.setAttribute("fill",`url('#${b}')`),this._defs.appendChild(q)}else t&&_.setAttribute("fill",t);this._element.appendChild(_)}}J.instanceCount=0;let tt=J,nt="canvas",lt={};for(let l=0;l<=40;l++)lt[l]=l;let ht={type:nt,shape:"square",width:300,height:300,data:"",margin:0,qrOptions:{typeNumber:lt[0],mode:void 0,errorCorrectionLevel:"Q"},imageOptions:{saveAsBlob:!0,hideBackgroundDots:!0,imageSize:.4,crossOrigin:void 0,margin:0},dotsOptions:{type:"square",color:"#000",roundSize:!0},backgroundOptions:{round:0,color:"#fff"}};function pt(l){let e=Object.assign({},l);if(!e.colorStops||!e.colorStops.length)throw"Field 'colorStops' is required in gradient";return e.rotation?e.rotation=Number(e.rotation):e.rotation=0,e.colorStops=e.colorStops.map(t=>Object.assign(Object.assign({},t),{offset:Number(t.offset)})),e}function ct(l){let e=Object.assign({},l);return e.width=Number(e.width),e.height=Number(e.height),e.margin=Number(e.margin),e.imageOptions=Object.assign(Object.assign({},e.imageOptions),{hideBackgroundDots:!!e.imageOptions.hideBackgroundDots,imageSize:Number(e.imageOptions.imageSize),margin:Number(e.imageOptions.margin)}),e.margin>Math.min(e.width,e.height)&&(e.margin=Math.min(e.width,e.height)),e.dotsOptions=Object.assign({},e.dotsOptions),e.dotsOptions.gradient&&(e.dotsOptions.gradient=pt(e.dotsOptions.gradient)),e.cornersSquareOptions&&(e.cornersSquareOptions=Object.assign({},e.cornersSquareOptions),e.cornersSquareOptions.gradient&&(e.cornersSquareOptions.gradient=pt(e.cornersSquareOptions.gradient))),e.cornersDotOptions&&(e.cornersDotOptions=Object.assign({},e.cornersDotOptions),e.cornersDotOptions.gradient&&(e.cornersDotOptions.gradient=pt(e.cornersDotOptions.gradient))),e.backgroundOptions&&(e.backgroundOptions=Object.assign({},e.backgroundOptions),e.backgroundOptions.gradient&&(e.backgroundOptions.gradient=pt(e.backgroundOptions.gradient))),e}var at=p(873),ut=p.n(at);function it(l){if(!l)throw new Error("Extension must be defined");l[0]==="."&&(l=l.substring(1));let e={bmp:"image/bmp",gif:"image/gif",ico:"image/vnd.microsoft.icon",jpeg:"image/jpeg",jpg:"image/jpeg",png:"image/png",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",webp:"image/webp",pdf:"application/pdf"}[l.toLowerCase()];if(!e)throw new Error(`Extension "${l}" is not supported`);return e}class g{constructor(e){e?.jsdom?this._window=new e.jsdom("",{resources:"usable"}).window:this._window=window,this._options=e?ct(E(ht,e)):ht,this.update()}static _clearContainer(e){e&&(e.innerHTML="")}_setupSvg(){if(!this._qr)return;let e=new tt(this._options,this._window);this._svg=e.getElement(),this._svgDrawingPromise=e.drawQR(this._qr).then(()=>{var t;this._svg&&((t=this._extension)===null||t===void 0||t.call(this,e.getElement(),this._options))})}_setupCanvas(){var e,t;this._qr&&(!((e=this._options.nodeCanvas)===null||e===void 0)&&e.createCanvas?(this._nodeCanvas=this._options.nodeCanvas.createCanvas(this._options.width,this._options.height),this._nodeCanvas.width=this._options.width,this._nodeCanvas.height=this._options.height):(this._domCanvas=document.createElement("canvas"),this._domCanvas.width=this._options.width,this._domCanvas.height=this._options.height),this._setupSvg(),this._canvasDrawingPromise=(t=this._svgDrawingPromise)===null||t===void 0?void 0:t.then(()=>{var r;if(!this._svg)return;let n=this._svg,o=new this._window.XMLSerializer().serializeToString(n),a=btoa(o),w=`data:${it("svg")};base64,${a}`;if(!((r=this._options.nodeCanvas)===null||r===void 0)&&r.loadImage)return this._options.nodeCanvas.loadImage(w).then(b=>{var S,_;b.width=this._options.width,b.height=this._options.height,(_=(S=this._nodeCanvas)===null||S===void 0?void 0:S.getContext("2d"))===null||_===void 0||_.drawImage(b,0,0)});{let b=new this._window.Image;return new Promise(S=>{b.onload=()=>{var _,q;(q=(_=this._domCanvas)===null||_===void 0?void 0:_.getContext("2d"))===null||q===void 0||q.drawImage(b,0,0),S()},b.src=w})}}))}async _getElement(e="png"){if(!this._qr)throw"QR code is empty";return e.toLowerCase()==="svg"?(this._svg&&this._svgDrawingPromise||this._setupSvg(),await this._svgDrawingPromise,this._svg):((this._domCanvas||this._nodeCanvas)&&this._canvasDrawingPromise||this._setupCanvas(),await this._canvasDrawingPromise,this._domCanvas||this._nodeCanvas)}update(e){g._clearContainer(this._container),this._options=e?ct(E(this._options,e)):this._options,this._options.data&&(this._qr=ut()(this._options.qrOptions.typeNumber,this._options.qrOptions.errorCorrectionLevel),this._qr.addData(this._options.data,this._options.qrOptions.mode||function(t){switch(!0){case/^[0-9]*$/.test(t):return"Numeric";case/^[0-9A-Z $%*+\-./:]*$/.test(t):return"Alphanumeric";default:return"Byte"}}(this._options.data)),this._qr.make(),this._options.type===nt?this._setupCanvas():this._setupSvg(),this.append(this._container))}append(e){if(e){if(typeof e.appendChild!="function")throw"Container should be a single DOM node";this._options.type===nt?this._domCanvas&&e.appendChild(this._domCanvas):this._svg&&e.appendChild(this._svg),this._container=e}}applyExtension(e){if(!e)throw"Extension function should be defined.";this._extension=e,this.update()}deleteExtension(){this._extension=void 0,this.update()}async getRawData(e="png"){if(!this._qr)throw"QR code is empty";let t=await this._getElement(e),r=it(e);if(!t)return null;if(e.toLowerCase()==="svg"){let n=`<?xml version="1.0" standalone="no"?>\r
${new this._window.XMLSerializer().serializeToString(t)}`;return typeof Blob>"u"||this._options.jsdom?Buffer.from(n):new Blob([n],{type:r})}return new Promise(n=>{let o=t;if("toBuffer"in o)if(r==="image/png")n(o.toBuffer(r));else if(r==="image/jpeg")n(o.toBuffer(r));else{if(r!=="application/pdf")throw Error("Unsupported extension");n(o.toBuffer(r))}else"toBlob"in o&&o.toBlob(n,r,1)})}async download(e){if(!this._qr)throw"QR code is empty";if(typeof Blob>"u")throw"Cannot download in Node.js, call getRawData instead.";let t="png",r="qr";typeof e=="string"?(t=e,console.warn("Extension is deprecated as argument for 'download' method, please pass object { name: '...', extension: '...' } as argument")):typeof e=="object"&&e!==null&&(e.name&&(r=e.name),e.extension&&(t=e.extension));let n=await this._getElement(t);if(n)if(t.toLowerCase()==="svg"){let o=new XMLSerializer().serializeToString(n);o=`<?xml version="1.0" standalone="no"?>\r
`+o,C(`data:${it(t)};charset=utf-8,${encodeURIComponent(o)}`,`${r}.svg`)}else C(n.toDataURL(it(t)),`${r}.${t}`)}}let u=g})(),y.default})())});function Rt(f,s,p){return f.id!==s||f.tab!==void 0?!1:f.url===void 0||f.url.startsWith(p)}var At=ee(Ot(),1);function Dt(f){return new Promise((s,p)=>{let y=new FileReader;y.onloadend=()=>{let x=typeof y.result=="string"?y.result:"",E=x.indexOf(",");s(E>=0?x.slice(E+1):x)},y.onerror=()=>p(new Error("Failed to encode binary data")),y.readAsDataURL(f)})}var Et="extools_qr_presets_v1";var re=[{id:"default-extools",isGradient:!0,singleColor:"#a3e635",color1:"#a3e635",color2:"#2dd4bf",isRounded:!0,dotType:"rounded"},{id:"default-cyan",isGradient:!0,singleColor:"#40e0d0",color1:"#40e0d0",color2:"#12a5d1",isRounded:!0,dotType:"rounded"},{id:"default-black",isGradient:!1,singleColor:"#000000",color1:"#000000",color2:"#000000",isRounded:!0,dotType:"rounded"}],oe=new Set(["script","foreignobject","iframe","object","embed","set","animate","animatetransform","animatemotion","feimage","handler","listener","base","meta","link","audio","video"]),ne=new Set(["href","xlink:href","src","action","formaction"]),Nt=new Set(["rounded","dots","classy-rounded","square","extra-rounded"]),ie=/^#[0-9a-f]{6}$/i;function mt(f,s){return typeof f=="string"&&ie.test(f.trim())?f.trim().toLowerCase():s}function Pt(f){return f.replace(/@import\b[^;]*(;|$)/gi,"").replace(/expression\s*\([^)]*\)/gi,"").replace(/-moz-binding\s*:[^;]*(;|$)/gi,"").replace(/url\(\s*(['"]?)(?!#)[^)]*\1\s*\)/gi,"none")}function se(f){if(!f||typeof f!="object")return null;let s=f,p=typeof s.id=="string"&&s.id.trim()?s.id.slice(0,64):"";if(!p)return null;let y=typeof s.dotType=="string"?s.dotType:"rounded",x=Nt.has(y)?y:"rounded";return{id:p,isGradient:!!s.isGradient,singleColor:mt(s.singleColor,"#ffffff"),color1:mt(s.color1,"#a3e635"),color2:mt(s.color2,"#2dd4bf"),isRounded:typeof s.isRounded=="boolean"?s.isRounded:x!=="square",dotType:x}}function Bt(f){if(typeof f!="string"||f.trim().length===0||f.length>5242880||typeof DOMParser>"u"||typeof XMLSerializer>"u")return null;try{let s=new DOMParser().parseFromString(f,"image/svg+xml"),p=s.querySelector("svg");if(!p||s.querySelector("parsererror"))return null;let y=[p,...Array.from(p.querySelectorAll("*"))];for(let x of y){let E=(x.tagName||x.nodeName||"").toLowerCase();if(oe.has(E)){x.remove();continue}if(E==="style"&&x.textContent&&(x.textContent=Pt(x.textContent)),!!x.attributes)for(let C of Array.from(x.attributes)){let O=C.name.toLowerCase(),X=(C.value||"").replace(/[\x00-\x20]+/g,"").toLowerCase();if(O.startsWith("on")){x.removeAttribute(C.name);continue}if(ne.has(O)){X.startsWith("#")||x.removeAttribute(C.name);continue}if(O==="style"){let j=Pt(C.value||"");j!==C.value&&x.setAttribute(C.name,j);continue}/url\(\s*['"]?(?!#)/i.test(C.value||"")&&x.removeAttribute(C.name)}}return new XMLSerializer().serializeToString(p)}catch{return null}}function $t(f){let s=Math.max(200,Math.min(2e3,Math.round(f.size||320))),p=Math.max(.1,Math.min(.55,Number(f.logoSize)||.26)),y=Math.max(0,Math.min(16,Math.round(f.logoMargin||0))),x=Nt.has(f.dotType)?f.dotType:"rounded",E=(f.data||" ").slice(0,2e3);return{width:s,height:s,data:E,image:f.processedLogoUrl||void 0,qrOptions:{errorCorrectionLevel:f.errorCorrection},imageOptions:{hideBackgroundDots:f.hideDotsBehindLogo,imageSize:p,margin:y,crossOrigin:"anonymous"},dotsOptions:f.isGradient?{type:x,gradient:{type:"linear",rotation:.785398,colorStops:[{offset:0,color:mt(f.color1,"#a3e635")},{offset:1,color:mt(f.color2,"#2dd4bf")}]}}:{type:x,gradient:void 0,color:mt(f.singleColor,"#ffffff")},cornersSquareOptions:{type:f.isRounded?"extra-rounded":"square"},backgroundOptions:{color:f.bgColor??"transparent"}}}function Tt(f){return new Promise(s=>{if(!f.rawLogoUrl){s("");return}let p=new Image;p.crossOrigin="anonymous";let y=()=>{p.onload=null,p.onerror=null};p.onload=()=>{y();let x=document.createElement("canvas");try{x.width=512,x.height=512;let C=x.getContext("2d");if(!C){s("");return}C.clearRect(0,0,512,512);let O;f.logoShape==="auto"?f.dotType==="dots"?O="circle":f.dotType==="square"?O="square":O="rounded":O=f.logoShape;let X=O==="circle"?512/2:O==="rounded"?512*.22:0,j=()=>{C.beginPath(),X>0&&typeof C.roundRect=="function"?C.roundRect(0,0,512,512,X):X>0?C.arc(512/2,512/2,X,0,Math.PI*2):C.rect(0,0,512,512)},K=f.logoBgColor==="transparent"?"transparent":mt(f.logoBgColor,"#ffffff");K!=="transparent"&&(C.fillStyle=K,j(),C.fill()),C.save(),j(),C.clip();let F=(p.naturalWidth||1)/(p.naturalHeight||1),I=K!=="transparent"?f.logoBgPadding*(512/100):0,A=512-I*2,Y=A,W=A,U=I,Q=I;F>1?(W=A/F,Q=I+(A-W)/2):(Y=A*F,U=I+(A-Y)/2),C.drawImage(p,U,Q,Y,W),C.restore(),s(x.toDataURL("image/png"))}catch{s("")}finally{x.width=0,x.height=0}},p.onerror=()=>{y(),s("")},p.src=f.rawLogoUrl})}async function It(){try{if(typeof chrome<"u"&&chrome.storage?.local){let s=(await chrome.storage.local.get(Et))[Et];if(Array.isArray(s)){let p=s.map(y=>se(y)).filter(y=>y!==null).slice(0,16);if(p.length>0)return p}}}catch{}return structuredClone(re)}async function qt(f){try{typeof chrome<"u"&&chrome.storage?.local&&await chrome.storage.local.set({[Et]:f.slice(0,16)})}catch{}}var ae="http://www.w3.org/2000/svg";function ft(f,s){let p=document.createElementNS(ae,f);for(let[y,x]of Object.entries(s))p.setAttribute(y,x);return p}function Ut(f,s="#a3e635",p="#2dd4bf",y="0 0 20 20"){let x=ft("svg",{viewBox:y,fill:"none"}),E=ft("defs",{}),C=ft("linearGradient",{id:f,x1:"0%",y1:"0%",x2:"100%",y2:"100%"});return C.appendChild(ft("stop",{offset:"0%","stop-color":s})),C.appendChild(ft("stop",{offset:"100%","stop-color":p})),E.appendChild(C),x.appendChild(E),{svg:x,strokeUrl:`url(#${f})`}}var Qt='system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';var de=["utm_","ga_","hsa_","pk_","mtm_","matomo_","mc_","oly_","pd_rd_","pf_rd_","stm_","vero_","wicked","_hs","_ga","_gl","ns_","at_"],le=new Set(["fbclid","gclid","gbraid","wbraid","dclid","msclkid","yclid","twclid","ttclid","li_fat_id","epik","igshid","igsh","si","s_cid","mkt_tok","rb_clickid","ref_src","ref_url","spm","scm","scid","hsctatracking","trk","trkcampaign","trackingid","share_id","share_source","sender_device","sender_web_id","is_from_webapp","web_id","rdid","share_url","mibextid","fb_action_ids","fb_action_types","fb_source","fb_ref","_kx","icid","irclickid","irgwc","guccounter","guce_referrer","guce_referrer_sig","ncid","cmpid","cvid"]),ce=new Set(["pp","feature","kw"]),he=new Set(["s","t"]),ue=new Set(["rdt","context"]),pe=new Set(["ref","ref_","tag","qid","sr","dib","dib_tag","crid","sprefix","keywords","psc","linkcode","camp","creative","creativeasin","ascsubtag","content-id","hvadid","hvdev","hvlocphy","hvnetw","hvqmt","hvtargid","hydadcr"]);function jt(f){return/(^|\.)amazon\.[a-z.]{2,}$/i.test(f)}function ge(f){return/(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/i.test(f)}function fe(f){return/(^|\.)(x\.com|twitter\.com)$/i.test(f)}function me(f){return/(^|\.)reddit\.com$/i.test(f)}function ve(f,s){let p=f.toLowerCase();if(le.has(p))return!0;for(let y of de)if(p.startsWith(y))return!0;return!!(ge(s)&&ce.has(p)||fe(s)&&he.has(p)||me(s)&&ue.has(p)||jt(s)&&pe.has(p))}function kt(f){let s;try{s=new URL(f)}catch{return{cleanUrl:f,removedCount:0,removedParams:[],changed:!1}}if(s.protocol!=="http:"&&s.protocol!=="https:")return{cleanUrl:f,removedCount:0,removedParams:[],changed:!1};let p=s.hostname.toLowerCase(),y=[];jt(p)&&/\/ref=[^/]+/i.test(s.pathname)&&(s.pathname=s.pathname.replace(/\/ref=[^/]+.*$/i,""),y.push("ref"));let x=[];for(let[O]of s.searchParams.entries())ve(O,p)&&x.push(O);let E=new Set;for(let O of x)E.has(O)||(E.add(O),s.searchParams.delete(O),y.push(O));let C=s.toString();return{cleanUrl:C,removedCount:y.length,removedParams:y,changed:y.length>0&&C!==f}}var we=10*1024*1024,xe=/\.(svg|png|jpe?g|webp|ico|gif|bmp)$/i,ye=[{label:"Rounded",value:"rounded"},{label:"Dots",value:"dots"},{label:"Classy",value:"classy-rounded"},{label:"Square",value:"square"},{label:"Extra round",value:"extra-rounded"}],_e=[{label:"Auto (match QR)",value:"auto"},{label:"Circle",value:"circle"},{label:"Rounded",value:"rounded"},{label:"Square",value:"square"}],Ce=[{label:"White",color:"#ffffff"},{label:"Dark",color:"#090d16"},{label:"Transparent",color:"transparent"}],Gt=[.2,.26,.34,.4,.5],wt={H:"High (30% recovery)",Q:"Quartile (25% recovery)",M:"Medium (15% recovery)",L:"Low (7% recovery)"},Se=`
  * {
    box-sizing: border-box;
    font-family: ${Qt};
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
`;function Ee(){let{svg:f,strokeUrl:s}=Ut("extools-qr-hgrad"),p=[["3","3","5.5","5.5","1.2"],["11.5","3","5.5","5.5","1.2"],["3","11.5","5.5","5.5","1.2"]];for(let[x,E,C,O,X]of p)f.appendChild(ft("rect",{x,y:E,width:C,height:O,rx:X,stroke:s,"stroke-width":"1.6"}));let y=[["12.2","12.2"],["15.5","12.2"],["12.2","15.5"],["15.5","15.5"]];for(let[x,E]of y)f.appendChild(ft("circle",{cx:x,cy:E,r:"1.1",fill:s}));return f}function qe(f,s){let p=URL.createObjectURL(f),y=document.createElement("a");y.href=p,y.download=s,y.style.display="none",document.body.appendChild(y),y.click(),y.remove(),window.setTimeout(()=>{try{URL.revokeObjectURL(p)}catch{}},5e3)}var yt=class{constructor(s){this.opts=s;this.data=s.initialData.trim().slice(0,2e3)||"https://example.com",this.mount()}data;size=320;isGradient=!0;singleColor="#ffffff";color1="#a3e635";color2="#2dd4bf";isRounded=!0;dotType="rounded";errorCorrection="H";rawLogoUrl="";processedLogoUrl="";logoFileName="";logoSize=.26;logoMargin=4;logoShape="auto";logoBgColor="#ffffff";logoBgPadding=10;hideDotsBehindLogo=!0;presets=[];qrInstance=null;logoProcessSeq=0;logoUploadSeq=0;statusTimer=null;copyTimer=null;updateRafId=null;onKeyDownBound=null;disposed=!1;qrMountEl;previewMetaEl;statusEl;cleanLinkBtn;payloadInput;ecSelect;ecReadout;gradCheckbox;colorWrap;dotButtons=new Map;sizeSlider;sizeReadout;logoAreaEl;presetsWrapEl;presetsSectionEl;copyBtn;mount(){let s=document.createElement("style");s.textContent=Se,this.opts.container.appendChild(s);let p=document.createElement("div");p.className=`qr-backdrop${this.opts.standalone?" standalone":""}`,this.opts.standalone||p.addEventListener("click",v=>{v.target===p&&this.close()});let y=document.createElement("div");y.className="qr-shell",y.setAttribute("role","dialog"),y.setAttribute("aria-label","QR code generator");let x=document.createElement("div");x.className="qr-topbar";let E=document.createElement("div");E.className="qr-title-group";let C=document.createElement("div");C.className="qr-logo-badge",C.appendChild(Ee());let O=document.createElement("div"),X=document.createElement("h2");X.className="qr-title",X.textContent="QR code generator";let j=document.createElement("div");j.className="qr-subtitle",j.textContent="Custom logos, gradients, patterns, presets, and PNG or SVG export",O.appendChild(X),O.appendChild(j),E.appendChild(C),E.appendChild(O);let K=document.createElement("div");K.className="qr-top-actions";let F=document.createElement("button");if(F.type="button",F.className="qr-btn qr-btn-sm",F.textContent="Save preset",F.addEventListener("click",()=>{this.handleSavePreset()}),K.appendChild(F),!this.opts.standalone){let v=document.createElement("button");v.type="button",v.className="qr-close-btn",v.setAttribute("aria-label","Close"),v.textContent="\xD7",v.addEventListener("click",()=>this.close()),K.appendChild(v)}x.appendChild(E),x.appendChild(K),y.appendChild(x);let I=document.createElement("div");I.className="qr-body";let A=document.createElement("div");A.className="qr-controls";let Y=document.createElement("div");Y.className="qr-sec";let W=document.createElement("div");W.className="qr-sec-head";let U=document.createElement("label");U.className="qr-label",U.textContent="Payload (URL or text)",this.cleanLinkBtn=document.createElement("button"),this.cleanLinkBtn.type="button",this.cleanLinkBtn.className="qr-inline-link",this.cleanLinkBtn.textContent="Strip tracking params",this.cleanLinkBtn.addEventListener("click",()=>{let v=kt(this.data);v.changed&&(this.data=v.cleanUrl,this.payloadInput.value=this.data,this.updateCleanLinkHint(),this.updateQr(),this.flashStatus(`Removed ${v.removedCount} tracker${v.removedCount===1?"":"s"}`))}),W.appendChild(U),W.appendChild(this.cleanLinkBtn),this.payloadInput=document.createElement("input"),this.payloadInput.type="text",this.payloadInput.className="qr-input",this.payloadInput.maxLength=2e3,this.payloadInput.value=this.data,this.payloadInput.placeholder="https://example.com",this.payloadInput.addEventListener("input",()=>{this.data=this.payloadInput.value.slice(0,2e3),this.updateCleanLinkHint(),this.updateQr()}),Y.appendChild(W),Y.appendChild(this.payloadInput),A.appendChild(Y);let Q=document.createElement("div");Q.className="qr-sec";let J=document.createElement("div");J.className="qr-sec-head";let tt=document.createElement("span");tt.className="qr-label",tt.textContent="Center logo / SVG",J.appendChild(tt),Q.appendChild(J),this.logoAreaEl=document.createElement("div"),this.logoAreaEl.className="qr-card-sub",Q.appendChild(this.logoAreaEl),A.appendChild(Q);let nt=document.createElement("div");nt.className="qr-sec";let lt=document.createElement("div");lt.className="qr-sec-head";let ht=document.createElement("label");ht.className="qr-label",ht.textContent="Error correction level",this.ecReadout=document.createElement("span"),this.ecReadout.className="qr-hint qr-hint-teal",this.ecReadout.textContent=wt[this.errorCorrection],lt.appendChild(ht),lt.appendChild(this.ecReadout),this.ecSelect=document.createElement("select"),this.ecSelect.className="qr-select";let pt=[["H","High (H - 30% recovery, best for logos)"],["Q","Quartile (Q - 25% recovery)"],["M","Medium (M - 15% recovery)"],["L","Low (L - 7% recovery, no logo)"]];for(let[v,k]of pt){let R=document.createElement("option");R.value=v,R.textContent=k,this.ecSelect.appendChild(R)}this.ecSelect.value=this.errorCorrection,this.ecSelect.addEventListener("change",()=>{this.errorCorrection=this.ecSelect.value,this.ecReadout.textContent=wt[this.errorCorrection],this.updateQr()}),nt.appendChild(lt),nt.appendChild(this.ecSelect),A.appendChild(nt);let ct=document.createElement("div");ct.className="qr-sec";let at=document.createElement("div");at.className="qr-sec-head";let ut=document.createElement("span");ut.className="qr-label",ut.textContent="QR pattern colors";let it=document.createElement("label");it.className="qr-check-row",this.gradCheckbox=document.createElement("input"),this.gradCheckbox.type="checkbox",this.gradCheckbox.checked=this.isGradient,this.gradCheckbox.addEventListener("change",()=>{this.isGradient=this.gradCheckbox.checked,this.renderColorPickers(),this.updateQr()});let g=document.createElement("span");g.textContent="Use gradient",it.appendChild(this.gradCheckbox),it.appendChild(g),at.appendChild(ut),at.appendChild(it),this.colorWrap=document.createElement("div"),this.colorWrap.className="qr-color-row",ct.appendChild(at),ct.appendChild(this.colorWrap),A.appendChild(ct);let u=document.createElement("div");u.className="qr-sec";let l=document.createElement("span");l.className="qr-label",l.textContent="Dot pattern style";let e=document.createElement("div");e.className="qr-chip-row";for(let v of ye){let k=document.createElement("button");k.type="button",k.className=`qr-chip${v.value===this.dotType?" active":""}`,k.textContent=v.label,k.addEventListener("click",()=>{this.dotType=v.value,this.isRounded=v.value!=="square",this.syncDotButtons(),this.reprocessLogoAndUpdate()}),this.dotButtons.set(v.value,k),e.appendChild(k)}u.appendChild(l),u.appendChild(e),A.appendChild(u);let t=document.createElement("div");t.className="qr-sec";let r=document.createElement("div");r.className="qr-sec-head";let n=document.createElement("label");n.className="qr-label",n.textContent="Export resolution",this.sizeReadout=document.createElement("span"),this.sizeReadout.className="qr-hint qr-hint-teal",this.sizeReadout.textContent=`${this.size} \xD7 ${this.size} px`,r.appendChild(n),r.appendChild(this.sizeReadout),this.sizeSlider=document.createElement("input"),this.sizeSlider.type="range",this.sizeSlider.className="qr-range",this.sizeSlider.min="200",this.sizeSlider.max="2000",this.sizeSlider.step="40",this.sizeSlider.value=String(this.size),this.sizeSlider.addEventListener("input",()=>{this.size=Number(this.sizeSlider.value)||320,this.sizeReadout.textContent=`${this.size} \xD7 ${this.size} px`}),this.sizeSlider.addEventListener("change",()=>{this.updateQr()}),t.appendChild(r),t.appendChild(this.sizeSlider),A.appendChild(t),this.presetsSectionEl=document.createElement("div"),this.presetsSectionEl.className="qr-sec";let o=document.createElement("span");o.className="qr-label",o.textContent="Saved presets",this.presetsWrapEl=document.createElement("div"),this.presetsWrapEl.className="qr-presets-grid",this.presetsSectionEl.appendChild(o),this.presetsSectionEl.appendChild(this.presetsWrapEl),A.appendChild(this.presetsSectionEl);let a=document.createElement("div");a.className="qr-preview-col";let w=document.createElement("div");w.className="qr-preview-box",this.qrMountEl=document.createElement("div"),this.qrMountEl.className="qr-canvas-mount",w.appendChild(this.qrMountEl),this.previewMetaEl=document.createElement("div"),this.previewMetaEl.className="qr-preview-meta";let b=document.createElement("div");b.className="qr-export-grid";let S=document.createElement("button");S.type="button",S.className="qr-btn qr-btn-primary",S.textContent="Download PNG",S.addEventListener("click",()=>void this.handleDownload("png"));let _=document.createElement("button");if(_.type="button",_.className="qr-btn",_.textContent="Download SVG",_.addEventListener("click",()=>void this.handleDownload("svg")),this.copyBtn=document.createElement("button"),this.copyBtn.type="button",this.copyBtn.className="qr-btn",this.copyBtn.textContent="Copy PNG",this.copyBtn.addEventListener("click",()=>void this.handleCopyPng()),b.appendChild(S),b.appendChild(_),b.appendChild(this.copyBtn),this.opts.onSendToDock){let v=document.createElement("button");v.type="button",v.className="qr-btn",v.textContent="Add to PNG dock",v.addEventListener("click",()=>void this.handleSendToDock()),b.appendChild(v)}else this.copyBtn.classList.add("qr-btn-full");this.statusEl=document.createElement("div"),this.statusEl.className="qr-status-toast",this.statusEl.setAttribute("aria-live","polite"),a.appendChild(w),a.appendChild(this.previewMetaEl),a.appendChild(b),a.appendChild(this.statusEl),I.appendChild(A),I.appendChild(a),y.appendChild(I);let q=document.createElement("div");q.className="qr-accent-line",y.appendChild(q),p.appendChild(y),this.opts.container.appendChild(p),this.updateCleanLinkHint(),this.renderColorPickers(),this.renderLogoControls(),this.initQrInstance(),It().then(v=>{this.disposed||(this.presets=v,this.renderPresets())}),this.opts.standalone||(this.onKeyDownBound=v=>{v.key==="Escape"&&(v.preventDefault(),this.close())},window.addEventListener("keydown",this.onKeyDownBound,!0))}updateCleanLinkHint(){let s=kt(this.data);this.cleanLinkBtn.style.display=s.changed?"inline-block":"none"}syncDotButtons(){for(let[s,p]of this.dotButtons)p.classList.toggle("active",s===this.dotType)}renderColorPickers(){this.colorWrap.textContent="";let s=(p,y,x)=>{let E=document.createElement("div");E.className="qr-color-box";let C=document.createElement("input");C.type="color",C.className="qr-color-input",C.value=p,C.title=y;let O=document.createElement("span");return O.className="qr-color-hex",O.textContent=p.toLowerCase(),C.addEventListener("input",()=>{O.textContent=C.value.toLowerCase(),x(C.value)}),E.appendChild(C),E.appendChild(O),E};this.isGradient?(this.colorWrap.appendChild(s(this.color1,"Gradient start color",p=>{this.color1=p,this.updateQr()})),this.colorWrap.appendChild(s(this.color2,"Gradient end color",p=>{this.color2=p,this.updateQr()}))):this.colorWrap.appendChild(s(this.singleColor,"Pattern color",p=>{this.singleColor=p,this.updateQr()}))}renderLogoControls(){this.logoAreaEl.textContent="";let s=document.createElement("input");if(s.type="file",s.accept=".svg,.png,.jpg,.jpeg,.webp,.ico",s.className="qr-hidden-input",s.addEventListener("change",()=>{let r=s.files?.[0];r&&this.handleLogoFile(r),s.value=""}),this.logoAreaEl.appendChild(s),!this.rawLogoUrl){let r=document.createElement("div");r.className="qr-dropzone",r.tabIndex=0,r.setAttribute("role","button");let n=document.createElement("div");n.className="qr-dropzone-title",n.textContent="Click or drop an SVG or image logo";let o=document.createElement("div");o.className="qr-dropzone-sub",o.textContent="Supports .svg, .png, .jpg, .webp (sanitized locally)",r.appendChild(n),r.appendChild(o),r.addEventListener("click",()=>s.click()),r.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),s.click())}),r.addEventListener("dragover",a=>{a.preventDefault(),r.classList.add("dragging")}),r.addEventListener("dragleave",()=>{r.classList.remove("dragging")}),r.addEventListener("drop",a=>{a.preventDefault(),r.classList.remove("dragging");let w=a.dataTransfer?.files?.[0];w&&this.handleLogoFile(w)}),this.logoAreaEl.appendChild(r);return}let p=document.createElement("div");p.className="qr-logo-row";let y=document.createElement("img");y.className=`qr-logo-thumb${this.logoShape==="circle"||this.logoShape==="auto"&&this.dotType==="dots"?" round":""}`,y.src=this.processedLogoUrl||this.rawLogoUrl,y.alt="Center logo preview";let x=document.createElement("div");x.className="qr-logo-meta";let E=document.createElement("div");E.className="qr-logo-name",E.textContent=this.logoFileName||"Custom logo";let C=document.createElement("div");C.className="qr-logo-status",C.textContent="Auto-shaped to QR roundness",x.appendChild(E),x.appendChild(C);let O=document.createElement("button");O.type="button",O.className="qr-btn qr-btn-sm",O.textContent="Change",O.addEventListener("click",()=>s.click());let X=document.createElement("button");X.type="button",X.className="qr-btn qr-btn-sm",X.textContent="Remove",X.addEventListener("click",()=>this.removeLogo()),p.appendChild(y),p.appendChild(x),p.appendChild(O),p.appendChild(X),this.logoAreaEl.appendChild(p);let j=document.createElement("div");j.className="qr-sec";let K=document.createElement("span");K.className="qr-hint",K.textContent="Logo corner roundness";let F=document.createElement("div");F.className="qr-chip-row";for(let r of _e){let n=document.createElement("button");n.type="button",n.className=`qr-chip${r.value===this.logoShape?" active":""}`,n.textContent=r.label,n.addEventListener("click",()=>{this.logoShape=r.value,this.reprocessLogoAndUpdate(!0)}),F.appendChild(n)}j.appendChild(K),j.appendChild(F),this.logoAreaEl.appendChild(j);let I=document.createElement("div");I.className="qr-sec";let A=document.createElement("span");A.className="qr-hint",A.textContent="Logo background badge";let Y=document.createElement("div");Y.className="qr-chip-row";for(let r of Ce){let n=document.createElement("button");n.type="button",n.className=`qr-chip${this.logoBgColor===r.color?" active":""}`,n.textContent=r.label,n.addEventListener("click",()=>{this.logoBgColor=r.color,this.reprocessLogoAndUpdate(!0)}),Y.appendChild(n)}if(this.logoBgColor!=="transparent"){let r=document.createElement("input");r.type="color",r.className="qr-color-input",r.value=this.logoBgColor.startsWith("#")?this.logoBgColor:"#ffffff",r.title="Custom badge color",r.addEventListener("input",()=>{this.logoBgColor=r.value,this.reprocessLogoAndUpdate(!1)}),Y.appendChild(r)}I.appendChild(A),I.appendChild(Y),this.logoAreaEl.appendChild(I);let W=document.createElement("div");W.className="qr-sec";let U=document.createElement("div");U.className="qr-sec-head";let Q=document.createElement("span");Q.className="qr-hint",Q.textContent="Logo size";let J=document.createElement("span");J.className="qr-hint qr-hint-teal",J.textContent=`${Math.round(this.logoSize*100)}%`,U.appendChild(Q),U.appendChild(J);let tt=document.createElement("input");tt.type="range",tt.className="qr-range",tt.min="0.10",tt.max="0.55",tt.step="0.01",tt.value=String(this.logoSize);let nt=document.createElement("div"),lt=()=>{J.textContent=`${Math.round(this.logoSize*100)}%`,nt.className=`qr-hint${this.logoSize>.35?" qr-hint-warn":""}`,nt.textContent=this.logoSize>.35?"Large logo (>35%): keep payload short for reliable scanning.":"Standard range (20 to 34%): optimal for instant camera scanning."},ht=document.createElement("div");ht.className="qr-chip-row";let pt=[],ct=()=>{Gt.forEach((r,n)=>{pt[n]?.classList.toggle("active",Math.abs(this.logoSize-r)<.01)})};for(let r of Gt){let n=document.createElement("button");n.type="button",n.className="qr-chip",n.textContent=`${Math.round(r*100)}%`,n.addEventListener("click",()=>{this.logoSize=r,tt.value=String(r),lt(),ct(),this.updateQr()}),pt.push(n),ht.appendChild(n)}tt.addEventListener("input",()=>{this.logoSize=parseFloat(tt.value)||.26,lt(),ct(),this.updateQr()}),lt(),ct(),W.appendChild(U),W.appendChild(tt),W.appendChild(ht),W.appendChild(nt),this.logoAreaEl.appendChild(W);let at=document.createElement("div");at.className="qr-sec";let ut=document.createElement("div");ut.className="qr-sec-head";let it=document.createElement("span");it.className="qr-hint",it.textContent="Logo safe margin";let g=document.createElement("span");g.className="qr-hint qr-hint-teal",g.textContent=`${this.logoMargin}px`,ut.appendChild(it),ut.appendChild(g);let u=document.createElement("input");u.type="range",u.className="qr-range",u.min="0",u.max="16",u.step="1",u.value=String(this.logoMargin),u.addEventListener("input",()=>{this.logoMargin=parseInt(u.value,10)||0,g.textContent=`${this.logoMargin}px`,this.updateQr()}),at.appendChild(ut),at.appendChild(u),this.logoAreaEl.appendChild(at);let l=document.createElement("label");l.className="qr-check-row";let e=document.createElement("input");e.type="checkbox",e.checked=this.hideDotsBehindLogo,e.addEventListener("change",()=>{this.hideDotsBehindLogo=e.checked,this.updateQr()});let t=document.createElement("span");t.textContent="Clear QR dots behind logo (recommended)",l.appendChild(e),l.appendChild(t),this.logoAreaEl.appendChild(l)}handleLogoFile(s){if(s.size===0||s.size>we){this.flashStatus("Logo file must be under 10 mb");return}let p=s.type==="image/svg+xml"||s.name.toLowerCase().endsWith(".svg");if(!(p||s.type.startsWith("image/")||xe.test(s.name))){this.flashStatus("Unsupported logo format");return}let x=++this.logoUploadSeq;if(this.revokeRawLogoUrl(),this.logoFileName=s.name||"custom_logo",p){let E=new FileReader;E.onload=()=>{if(this.disposed||x!==this.logoUploadSeq)return;let C=Bt(String(E.result||""));if(!C){this.flashStatus("Could not parse SVG file");return}this.revokeRawLogoUrl();let O=new Blob([C],{type:"image/svg+xml"});this.rawLogoUrl=URL.createObjectURL(O),this.errorCorrection="H",this.ecSelect.value="H",this.ecReadout.textContent=wt.H,this.reprocessLogoAndUpdate(!0)},E.onerror=()=>{this.disposed||x!==this.logoUploadSeq||this.flashStatus("Could not read SVG file")},E.readAsText(s);return}this.rawLogoUrl=URL.createObjectURL(s),this.errorCorrection="H",this.ecSelect.value="H",this.ecReadout.textContent=wt.H,this.reprocessLogoAndUpdate(!0)}removeLogo(){this.logoUploadSeq++,this.revokeRawLogoUrl(),this.processedLogoUrl="",this.logoFileName="",this.renderLogoControls(),this.updateQr()}revokeRawLogoUrl(){if(this.rawLogoUrl&&this.rawLogoUrl.startsWith("blob:"))try{URL.revokeObjectURL(this.rawLogoUrl)}catch{}this.rawLogoUrl=""}async reprocessLogoAndUpdate(s=!1){let p=++this.logoProcessSeq;if(!this.rawLogoUrl){this.processedLogoUrl="",this.updateQr();return}let y=await Tt({rawLogoUrl:this.rawLogoUrl,logoShape:this.logoShape,logoBgColor:this.logoBgColor,logoBgPadding:this.logoBgPadding,dotType:this.dotType});this.disposed||p!==this.logoProcessSeq||(this.processedLogoUrl=y,s&&this.renderLogoControls(),this.updateQr())}buildCurrentOptions(s){return $t({size:s??this.size,data:this.data,processedLogoUrl:this.processedLogoUrl,errorCorrection:this.errorCorrection,hideDotsBehindLogo:this.hideDotsBehindLogo,logoSize:this.logoSize,logoMargin:this.logoMargin,dotType:this.dotType,isGradient:this.isGradient,color1:this.color1,color2:this.color2,singleColor:this.singleColor,isRounded:this.isRounded,bgColor:"transparent"})}initQrInstance(){let s=Math.min(this.size,360);try{this.qrInstance=new At.default(this.buildCurrentOptions(s)),this.qrMountEl.textContent="",this.qrInstance.append(this.qrMountEl)}catch{this.flashStatus("Payload too long for this error correction level")}this.updatePreviewMeta()}updateQr(){this.disposed||!this.qrInstance||(this.updateRafId!==null&&window.cancelAnimationFrame(this.updateRafId),this.updateRafId=window.requestAnimationFrame(()=>{if(this.updateRafId=null,this.disposed||!this.qrInstance)return;let s=Math.min(this.size,360);try{this.qrInstance.update(this.buildCurrentOptions(s))}catch{this.flashStatus("Payload too long for this error correction level")}this.updatePreviewMeta()}))}updatePreviewMeta(){this.previewMetaEl.textContent="";let s=document.createTextNode("Error correction: "),p=document.createElement("strong");p.textContent=`${this.errorCorrection} (${wt[this.errorCorrection].split("(")[1]?.replace(")","")||""})`,this.previewMetaEl.appendChild(s),this.previewMetaEl.appendChild(p),this.rawLogoUrl&&this.previewMetaEl.appendChild(document.createTextNode(" \xB7 Logo active"))}async renderExportBlob(s){let y=await new At.default(this.buildCurrentOptions(this.size)).getRawData(s);return y?y instanceof Blob?y:new Blob([new Uint8Array(y)],{type:s==="svg"?"image/svg+xml":"image/png"}):null}async handleDownload(s){try{let p=await this.renderExportBlob(s);if(!p){this.flashStatus("Could not render QR code");return}let y=`extools_qr_${this.size}px.${s}`;qe(p,y),this.flashStatus(`Saved ${y}`)}catch{this.flashStatus("Download failed")}}async handleCopyPng(){try{let s=await this.renderExportBlob("png");if(!s){this.flashStatus("Could not render PNG");return}if(typeof navigator<"u"&&navigator.clipboard&&typeof ClipboardItem<"u"){await navigator.clipboard.write([new ClipboardItem({"image/png":s})]),this.copyBtn.textContent="Copied!",this.flashStatus(`Copied ${this.size} \xD7 ${this.size} PNG to clipboard`),this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copyTimer=null,this.disposed||(this.copyBtn.textContent="Copy PNG")},1800);return}this.flashStatus("Clipboard image write unavailable")}catch{this.flashStatus("Clipboard write blocked on this page")}}async handleSendToDock(){if(this.opts.onSendToDock)try{let s=await this.renderExportBlob("png");if(!s)return;let p=await Dt(s);this.opts.onSendToDock(p,`extools_qr_${this.size}px.png`),this.flashStatus("Added QR code to top-right PNG dock")}catch{this.flashStatus("Could not add to PNG dock")}}async handleSavePreset(){let s={id:`qr_${Date.now().toString(36)}`,isGradient:this.isGradient,singleColor:this.singleColor,color1:this.color1,color2:this.color2,isRounded:this.isRounded,dotType:this.dotType};this.presets=[s,...this.presets].slice(0,16),this.renderPresets(),await qt(this.presets),this.flashStatus("Preset saved")}renderPresets(){this.presetsWrapEl.textContent="",this.presetsSectionEl.style.display=this.presets.length>0?"flex":"none";for(let s of this.presets){let p=document.createElement("div");p.className="qr-preset-item";let y=document.createElement("button");y.type="button",y.className="qr-preset-swatch",y.title="Apply preset",y.style.borderRadius=s.isRounded?"50%":"5px",y.style.background=s.isGradient?`linear-gradient(135deg, ${s.color1}, ${s.color2})`:s.singleColor,y.addEventListener("click",()=>{this.isGradient=s.isGradient,this.singleColor=s.singleColor,this.color1=s.color1,this.color2=s.color2,this.isRounded=s.isRounded,this.dotType=s.dotType,this.gradCheckbox.checked=this.isGradient,this.renderColorPickers(),this.syncDotButtons(),this.reprocessLogoAndUpdate(!!this.rawLogoUrl),this.flashStatus("Preset applied")});let x=document.createElement("button");x.type="button",x.className="qr-preset-del",x.title="Delete preset",x.setAttribute("aria-label","Delete preset"),x.textContent="\xD7",x.addEventListener("click",()=>{this.presets=this.presets.filter(E=>E.id!==s.id),this.renderPresets(),qt(this.presets)}),p.appendChild(y),p.appendChild(x),this.presetsWrapEl.appendChild(p)}}flashStatus(s){this.statusEl.textContent=s,this.statusTimer!==null&&window.clearTimeout(this.statusTimer),this.statusTimer=window.setTimeout(()=>{this.statusTimer=null,this.disposed||(this.statusEl.textContent="")},2600)}close(){this.dispose(),this.opts.onClose?.()}dispose(){if(!this.disposed){if(this.disposed=!0,this.logoUploadSeq++,this.logoProcessSeq++,this.statusTimer!==null&&(window.clearTimeout(this.statusTimer),this.statusTimer=null),this.copyTimer!==null&&(window.clearTimeout(this.copyTimer),this.copyTimer=null),this.updateRafId!==null&&(window.cancelAnimationFrame(this.updateRafId),this.updateRafId=null),this.onKeyDownBound&&(window.removeEventListener("keydown",this.onKeyDownBound,!0),this.onKeyDownBound=null),this.revokeRawLogoUrl(),this.processedLogoUrl="",this.qrMountEl){for(let s of Array.from(this.qrMountEl.querySelectorAll("canvas")))s.width=0,s.height=0;this.qrMountEl.textContent=""}this.qrInstance=null}}};var Wt="extools-qr-modal-host",Ht="__extoolsQrOverlayInitialized",_t=null,Ct=null;function Mt(){Ct&&(Ct.dispose(),Ct=null),_t&&(_t.remove(),_t=null);let f=document.getElementById(Wt);f&&f.remove()}function ke(f){Mt();let s=document.createElement("div");s.id=Wt,s.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483647;";let p=s.attachShadow({mode:"closed"}),y=new yt({container:p,initialData:f,standalone:!1,onClose:()=>{Mt()},onSendToDock:(x,E)=>{try{chrome.runtime.sendMessage({type:"IMAGE_COPIED_BASE64",mimeType:"image/png",base64Data:x,suggestedFilename:E})}catch{}}});(document.documentElement||document.body).appendChild(s),_t=s,Ct=y}var Ft=window;Ft[Ht]||(Ft[Ht]=!0,window.addEventListener("pagehide",Mt),chrome.runtime.onMessage.addListener((f,s,p)=>{if(!f||typeof f!="object")return!1;try{if(!Rt(s,chrome.runtime.id,chrome.runtime.getURL("")))return!1}catch{return!1}return f.type==="OPEN_QR_MODAL"&&(ke(f.initialData||window.location.href),p({ok:!0})),!1}));})();
