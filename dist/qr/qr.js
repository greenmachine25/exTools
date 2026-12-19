var Qt=Object.create;var Lt=Object.defineProperty;var jt=Object.getOwnPropertyDescriptor;var Gt=Object.getOwnPropertyNames;var Ht=Object.getPrototypeOf,Ft=Object.prototype.hasOwnProperty;var Wt=(x,d)=>()=>(d||x((d={exports:{}}).exports,d),d.exports);var Xt=(x,d,g,y)=>{if(d&&typeof d=="object"||typeof d=="function")for(let w of Gt(d))!Ft.call(x,w)&&w!==g&&Lt(x,w,{get:()=>d[w],enumerable:!(y=jt(d,w))||y.enumerable});return x};var Yt=(x,d,g)=>(g=x!=null?Qt(Ht(x)):{},Xt(d||!x||!x.__esModule?Lt(g,"default",{value:x,enumerable:!0}):g,x));var Bt=Wt((bt,Et)=>{(function(x,d){typeof bt=="object"&&typeof Et=="object"?Et.exports=d():typeof define=="function"&&define.amd?define([],d):typeof bt=="object"?bt.QRCodeStyling=d():x.QRCodeStyling=d()})(bt,()=>(()=>{var x={873:(w,q)=>{var C,P,X=function(){var j=function(u,p){var l=u,e=W[p],t=null,o=0,n=null,r=[],s={},b=function(i,c){t=function(a){for(var h=new Array(a),f=0;f<a;f+=1){h[f]=new Array(a);for(var L=0;L<a;L+=1)h[f][L]=null}return h}(o=4*l+17),v(0,0),v(o-7,0),v(0,o-7),_(),S(),m(i,c),l>=7&&E(i),n==null&&(n=R(l,e,r)),k(n,c)},v=function(i,c){for(var a=-1;a<=7;a+=1)if(!(i+a<=-1||o<=i+a))for(var h=-1;h<=7;h+=1)c+h<=-1||o<=c+h||(t[i+a][c+h]=0<=a&&a<=6&&(h==0||h==6)||0<=h&&h<=6&&(a==0||a==6)||2<=a&&a<=4&&2<=h&&h<=4)},S=function(){for(var i=8;i<o-8;i+=1)t[i][6]==null&&(t[i][6]=i%2==0);for(var c=8;c<o-8;c+=1)t[6][c]==null&&(t[6][c]=c%2==0)},_=function(){for(var i=U.getPatternPosition(l),c=0;c<i.length;c+=1)for(var a=0;a<i.length;a+=1){var h=i[c],f=i[a];if(t[h][f]==null)for(var L=-2;L<=2;L+=1)for(var D=-2;D<=2;D+=1)t[h+L][f+D]=L==-2||L==2||D==-2||D==2||L==0&&D==0}},E=function(i){for(var c=U.getBCHTypeNumber(l),a=0;a<18;a+=1){var h=!i&&(c>>a&1)==1;t[Math.floor(a/3)][a%3+o-8-3]=h}for(a=0;a<18;a+=1)h=!i&&(c>>a&1)==1,t[a%3+o-8-3][Math.floor(a/3)]=h},m=function(i,c){for(var a=e<<3|c,h=U.getBCHTypeInfo(a),f=0;f<15;f+=1){var L=!i&&(h>>f&1)==1;f<6?t[f][8]=L:f<8?t[f+1][8]=L:t[o-15+f][8]=L}for(f=0;f<15;f+=1)L=!i&&(h>>f&1)==1,f<8?t[8][o-f-1]=L:f<9?t[8][15-f-1+1]=L:t[8][15-f-1]=L;t[o-8][8]=!i},k=function(i,c){for(var a=-1,h=o-1,f=7,L=0,D=U.getMaskFunction(c),O=o-1;O>0;O-=2)for(O==6&&(O-=1);;){for(var N=0;N<2;N+=1)if(t[h][O-N]==null){var $=!1;L<i.length&&($=(i[L]>>>f&1)==1),D(h,O-N)&&($=!$),t[h][O-N]=$,(f-=1)==-1&&(L+=1,f=7)}if((h+=a)<0||o<=h){h-=a,a=-a;break}}},R=function(i,c,a){for(var h=tt.getRSBlocks(i,c),f=nt(),L=0;L<a.length;L+=1){var D=a[L];f.put(D.getMode(),4),f.put(D.getLength(),U.getLengthInBits(D.getMode(),i)),D.write(f)}var O=0;for(L=0;L<h.length;L+=1)O+=h[L].dataCount;if(f.getLengthInBits()>8*O)throw"code length overflow. ("+f.getLengthInBits()+">"+8*O+")";for(f.getLengthInBits()+4<=8*O&&f.put(0,4);f.getLengthInBits()%8!=0;)f.putBit(!1);for(;!(f.getLengthInBits()>=8*O||(f.put(236,8),f.getLengthInBits()>=8*O));)f.put(17,8);return function(N,$){for(var G=0,ot=0,Z=0,H=new Array($.length),T=new Array($.length),M=0;M<$.length;M+=1){var V=$[M].dataCount,et=$[M].totalCount-V;ot=Math.max(ot,V),Z=Math.max(Z,et),H[M]=new Array(V);for(var B=0;B<H[M].length;B+=1)H[M][B]=255&N.getBuffer()[B+G];G+=V;var dt=U.getErrorCorrectPolynomial(et),st=J(H[M],dt.getLength()-1).mod(dt);for(T[M]=new Array(dt.getLength()-1),B=0;B<T[M].length;B+=1){var rt=B+st.getLength()-T[M].length;T[M][B]=rt>=0?st.getAt(rt):0}}var yt=0;for(B=0;B<$.length;B+=1)yt+=$[B].totalCount;var vt=new Array(yt),gt=0;for(B=0;B<ot;B+=1)for(M=0;M<$.length;M+=1)B<H[M].length&&(vt[gt]=H[M][B],gt+=1);for(B=0;B<Z;B+=1)for(M=0;M<$.length;M+=1)B<T[M].length&&(vt[gt]=T[M][B],gt+=1);return vt}(f,h)};s.addData=function(i,c){var a=null;switch(c=c||"Byte"){case"Numeric":a=lt(i);break;case"Alphanumeric":a=ht(i);break;case"Byte":a=ut(i);break;case"Kanji":a=ct(i);break;default:throw"mode:"+c}r.push(a),n=null},s.isDark=function(i,c){if(i<0||o<=i||c<0||o<=c)throw i+","+c;return t[i][c]},s.getModuleCount=function(){return o},s.make=function(){if(l<1){for(var i=1;i<40;i++){for(var c=tt.getRSBlocks(i,e),a=nt(),h=0;h<r.length;h++){var f=r[h];a.put(f.getMode(),4),a.put(f.getLength(),U.getLengthInBits(f.getMode(),i)),f.write(a)}var L=0;for(h=0;h<c.length;h++)L+=c[h].dataCount;if(a.getLengthInBits()<=8*L)break}l=i}b(!1,function(){for(var D=0,O=0,N=0;N<8;N+=1){b(!0,N);var $=U.getLostPoint(s);(N==0||D>$)&&(D=$,O=N)}return O}())},s.createTableTag=function(i,c){i=i||2;var a="";a+='<table style="',a+=" border-width: 0px; border-style: none;",a+=" border-collapse: collapse;",a+=" padding: 0px; margin: "+(c=c===void 0?4*i:c)+"px;",a+='">',a+="<tbody>";for(var h=0;h<s.getModuleCount();h+=1){a+="<tr>";for(var f=0;f<s.getModuleCount();f+=1)a+='<td style="',a+=" border-width: 0px; border-style: none;",a+=" border-collapse: collapse;",a+=" padding: 0px; margin: 0px;",a+=" width: "+i+"px;",a+=" height: "+i+"px;",a+=" background-color: ",a+=s.isDark(h,f)?"#000000":"#ffffff",a+=";",a+='"/>';a+="</tr>"}return(a+="</tbody>")+"</table>"},s.createSvgTag=function(i,c,a,h){var f={};typeof arguments[0]=="object"&&(i=(f=arguments[0]).cellSize,c=f.margin,a=f.alt,h=f.title),i=i||2,c=c===void 0?4*i:c,(a=typeof a=="string"?{text:a}:a||{}).text=a.text||null,a.id=a.text?a.id||"qrcode-description":null,(h=typeof h=="string"?{text:h}:h||{}).text=h.text||null,h.id=h.text?h.id||"qrcode-title":null;var L,D,O,N,$=s.getModuleCount()*i+2*c,G="";for(N="l"+i+",0 0,"+i+" -"+i+",0 0,-"+i+"z ",G+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',G+=f.scalable?"":' width="'+$+'px" height="'+$+'px"',G+=' viewBox="0 0 '+$+" "+$+'" ',G+=' preserveAspectRatio="xMinYMin meet"',G+=h.text||a.text?' role="img" aria-labelledby="'+z([h.id,a.id].join(" ").trim())+'"':"",G+=">",G+=h.text?'<title id="'+z(h.id)+'">'+z(h.text)+"</title>":"",G+=a.text?'<description id="'+z(a.id)+'">'+z(a.text)+"</description>":"",G+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',G+='<path d="',D=0;D<s.getModuleCount();D+=1)for(O=D*i+c,L=0;L<s.getModuleCount();L+=1)s.isDark(D,L)&&(G+="M"+(L*i+c)+","+O+N);return(G+='" stroke="transparent" fill="black"/>')+"</svg>"},s.createDataURL=function(i,c){i=i||2,c=c===void 0?4*i:c;var a=s.getModuleCount()*i+2*c,h=c,f=a-c;return it(a,a,function(L,D){if(h<=L&&L<f&&h<=D&&D<f){var O=Math.floor((L-h)/i),N=Math.floor((D-h)/i);return s.isDark(N,O)?0:1}return 1})},s.createImgTag=function(i,c,a){i=i||2,c=c===void 0?4*i:c;var h=s.getModuleCount()*i+2*c,f="";return f+="<img",f+=' src="',f+=s.createDataURL(i,c),f+='"',f+=' width="',f+=h,f+='"',f+=' height="',f+=h,f+='"',a&&(f+=' alt="',f+=z(a),f+='"'),f+"/>"};var z=function(i){for(var c="",a=0;a<i.length;a+=1){var h=i.charAt(a);switch(h){case"<":c+="&lt;";break;case">":c+="&gt;";break;case"&":c+="&amp;";break;case'"':c+="&quot;";break;default:c+=h}}return c};return s.createASCII=function(i,c){if((i=i||1)<2)return function(H){H=H===void 0?2:H;var T,M,V,et,B,dt=1*s.getModuleCount()+2*H,st=H,rt=dt-H,yt={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},vt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},gt="";for(T=0;T<dt;T+=2){for(V=Math.floor((T-st)/1),et=Math.floor((T+1-st)/1),M=0;M<dt;M+=1)B="\u2588",st<=M&&M<rt&&st<=T&&T<rt&&s.isDark(V,Math.floor((M-st)/1))&&(B=" "),st<=M&&M<rt&&st<=T+1&&T+1<rt&&s.isDark(et,Math.floor((M-st)/1))?B+=" ":B+="\u2588",gt+=H<1&&T+1>=rt?vt[B]:yt[B];gt+=`
`}return dt%2&&H>0?gt.substring(0,gt.length-dt-1)+Array(dt+1).join("\u2580"):gt.substring(0,gt.length-1)}(c);i-=1,c=c===void 0?2*i:c;var a,h,f,L,D=s.getModuleCount()*i+2*c,O=c,N=D-c,$=Array(i+1).join("\u2588\u2588"),G=Array(i+1).join("  "),ot="",Z="";for(a=0;a<D;a+=1){for(f=Math.floor((a-O)/i),Z="",h=0;h<D;h+=1)L=1,O<=h&&h<N&&O<=a&&a<N&&s.isDark(f,Math.floor((h-O)/i))&&(L=0),Z+=L?$:G;for(f=0;f<i;f+=1)ot+=Z+`
`}return ot.substring(0,ot.length-1)},s.renderTo2dContext=function(i,c){c=c||2;for(var a=s.getModuleCount(),h=0;h<a;h++)for(var f=0;f<a;f++)i.fillStyle=s.isDark(h,f)?"black":"white",i.fillRect(h*c,f*c,c,c)},s};j.stringToBytes=(j.stringToBytesFuncs={default:function(u){for(var p=[],l=0;l<u.length;l+=1){var e=u.charCodeAt(l);p.push(255&e)}return p}}).default,j.createStringToBytes=function(u,p){var l=function(){for(var t=pt(u),o=function(){var S=t.read();if(S==-1)throw"eof";return S},n=0,r={};;){var s=t.read();if(s==-1)break;var b=o(),v=o()<<8|o();r[String.fromCharCode(s<<8|b)]=v,n+=1}if(n!=p)throw n+" != "+p;return r}(),e=63;return function(t){for(var o=[],n=0;n<t.length;n+=1){var r=t.charCodeAt(n);if(r<128)o.push(r);else{var s=l[t.charAt(n)];typeof s=="number"?(255&s)==s?o.push(s):(o.push(s>>>8),o.push(255&s)):o.push(e)}}return o}};var K,F,I,A,Y,W={L:1,M:0,Q:3,H:2},U=(K=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],F=1335,I=7973,Y=function(u){for(var p=0;u!=0;)p+=1,u>>>=1;return p},(A={}).getBCHTypeInfo=function(u){for(var p=u<<10;Y(p)-Y(F)>=0;)p^=F<<Y(p)-Y(F);return 21522^(u<<10|p)},A.getBCHTypeNumber=function(u){for(var p=u<<12;Y(p)-Y(I)>=0;)p^=I<<Y(p)-Y(I);return u<<12|p},A.getPatternPosition=function(u){return K[u-1]},A.getMaskFunction=function(u){switch(u){case 0:return function(p,l){return(p+l)%2==0};case 1:return function(p,l){return p%2==0};case 2:return function(p,l){return l%3==0};case 3:return function(p,l){return(p+l)%3==0};case 4:return function(p,l){return(Math.floor(p/2)+Math.floor(l/3))%2==0};case 5:return function(p,l){return p*l%2+p*l%3==0};case 6:return function(p,l){return(p*l%2+p*l%3)%2==0};case 7:return function(p,l){return(p*l%3+(p+l)%2)%2==0};default:throw"bad maskPattern:"+u}},A.getErrorCorrectPolynomial=function(u){for(var p=J([1],0),l=0;l<u;l+=1)p=p.multiply(J([1,Q.gexp(l)],0));return p},A.getLengthInBits=function(u,p){if(1<=p&&p<10)switch(u){case 1:return 10;case 2:return 9;case 4:case 8:return 8;default:throw"mode:"+u}else if(p<27)switch(u){case 1:return 12;case 2:return 11;case 4:return 16;case 8:return 10;default:throw"mode:"+u}else{if(!(p<41))throw"type:"+p;switch(u){case 1:return 14;case 2:return 13;case 4:return 16;case 8:return 12;default:throw"mode:"+u}}},A.getLostPoint=function(u){for(var p=u.getModuleCount(),l=0,e=0;e<p;e+=1)for(var t=0;t<p;t+=1){for(var o=0,n=u.isDark(e,t),r=-1;r<=1;r+=1)if(!(e+r<0||p<=e+r))for(var s=-1;s<=1;s+=1)t+s<0||p<=t+s||r==0&&s==0||n==u.isDark(e+r,t+s)&&(o+=1);o>5&&(l+=3+o-5)}for(e=0;e<p-1;e+=1)for(t=0;t<p-1;t+=1){var b=0;u.isDark(e,t)&&(b+=1),u.isDark(e+1,t)&&(b+=1),u.isDark(e,t+1)&&(b+=1),u.isDark(e+1,t+1)&&(b+=1),b!=0&&b!=4||(l+=3)}for(e=0;e<p;e+=1)for(t=0;t<p-6;t+=1)u.isDark(e,t)&&!u.isDark(e,t+1)&&u.isDark(e,t+2)&&u.isDark(e,t+3)&&u.isDark(e,t+4)&&!u.isDark(e,t+5)&&u.isDark(e,t+6)&&(l+=40);for(t=0;t<p;t+=1)for(e=0;e<p-6;e+=1)u.isDark(e,t)&&!u.isDark(e+1,t)&&u.isDark(e+2,t)&&u.isDark(e+3,t)&&u.isDark(e+4,t)&&!u.isDark(e+5,t)&&u.isDark(e+6,t)&&(l+=40);var v=0;for(t=0;t<p;t+=1)for(e=0;e<p;e+=1)u.isDark(e,t)&&(v+=1);return l+Math.abs(100*v/p/p-50)/5*10},A),Q=function(){for(var u=new Array(256),p=new Array(256),l=0;l<8;l+=1)u[l]=1<<l;for(l=8;l<256;l+=1)u[l]=u[l-4]^u[l-5]^u[l-6]^u[l-8];for(l=0;l<255;l+=1)p[u[l]]=l;return{glog:function(e){if(e<1)throw"glog("+e+")";return p[e]},gexp:function(e){for(;e<0;)e+=255;for(;e>=256;)e-=255;return u[e]}}}();function J(u,p){if(u.length===void 0)throw u.length+"/"+p;var l=function(){for(var t=0;t<u.length&&u[t]==0;)t+=1;for(var o=new Array(u.length-t+p),n=0;n<u.length-t;n+=1)o[n]=u[n+t];return o}(),e={getAt:function(t){return l[t]},getLength:function(){return l.length},multiply:function(t){for(var o=new Array(e.getLength()+t.getLength()-1),n=0;n<e.getLength();n+=1)for(var r=0;r<t.getLength();r+=1)o[n+r]^=Q.gexp(Q.glog(e.getAt(n))+Q.glog(t.getAt(r)));return J(o,0)},mod:function(t){if(e.getLength()-t.getLength()<0)return e;for(var o=Q.glog(e.getAt(0))-Q.glog(t.getAt(0)),n=new Array(e.getLength()),r=0;r<e.getLength();r+=1)n[r]=e.getAt(r);for(r=0;r<t.getLength();r+=1)n[r]^=Q.gexp(Q.glog(t.getAt(r))+o);return J(n,0).mod(t)}};return e}var tt=function(){var u=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],p=function(e,t){var o={};return o.totalCount=e,o.dataCount=t,o},l={getRSBlocks:function(e,t){var o=function(E,m){switch(m){case W.L:return u[4*(E-1)+0];case W.M:return u[4*(E-1)+1];case W.Q:return u[4*(E-1)+2];case W.H:return u[4*(E-1)+3];default:return}}(e,t);if(o===void 0)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+t;for(var n=o.length/3,r=[],s=0;s<n;s+=1)for(var b=o[3*s+0],v=o[3*s+1],S=o[3*s+2],_=0;_<b;_+=1)r.push(p(v,S));return r}};return l}(),nt=function(){var u=[],p=0,l={getBuffer:function(){return u},getAt:function(e){var t=Math.floor(e/8);return(u[t]>>>7-e%8&1)==1},put:function(e,t){for(var o=0;o<t;o+=1)l.putBit((e>>>t-o-1&1)==1)},getLengthInBits:function(){return p},putBit:function(e){var t=Math.floor(p/8);u.length<=t&&u.push(0),e&&(u[t]|=128>>>p%8),p+=1}};return l},lt=function(u){var p=u,l={getMode:function(){return 1},getLength:function(o){return p.length},write:function(o){for(var n=p,r=0;r+2<n.length;)o.put(e(n.substring(r,r+3)),10),r+=3;r<n.length&&(n.length-r==1?o.put(e(n.substring(r,r+1)),4):n.length-r==2&&o.put(e(n.substring(r,r+2)),7))}},e=function(o){for(var n=0,r=0;r<o.length;r+=1)n=10*n+t(o.charAt(r));return n},t=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return l},ht=function(u){var p=u,l={getMode:function(){return 2},getLength:function(t){return p.length},write:function(t){for(var o=p,n=0;n+1<o.length;)t.put(45*e(o.charAt(n))+e(o.charAt(n+1)),11),n+=2;n<o.length&&t.put(e(o.charAt(n)),6)}},e=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-48;if("A"<=t&&t<="Z")return t.charCodeAt(0)-65+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return l},ut=function(u){var p=j.stringToBytes(u);return{getMode:function(){return 4},getLength:function(l){return p.length},write:function(l){for(var e=0;e<p.length;e+=1)l.put(p[e],8)}}},ct=function(u){var p=j.stringToBytesFuncs.SJIS;if(!p)throw"sjis not supported.";(function(){var t=p("\u53CB");if(t.length!=2||(t[0]<<8|t[1])!=38726)throw"sjis not supported."})();var l=p(u),e={getMode:function(){return 8},getLength:function(t){return~~(l.length/2)},write:function(t){for(var o=l,n=0;n+1<o.length;){var r=(255&o[n])<<8|255&o[n+1];if(33088<=r&&r<=40956)r-=33088;else{if(!(57408<=r&&r<=60351))throw"illegal char at "+(n+1)+"/"+r;r-=49472}r=192*(r>>>8&255)+(255&r),t.put(r,13),n+=2}if(n<o.length)throw"illegal char at "+(n+1)}};return e},at=function(){var u=[],p={writeByte:function(l){u.push(255&l)},writeShort:function(l){p.writeByte(l),p.writeByte(l>>>8)},writeBytes:function(l,e,t){e=e||0,t=t||l.length;for(var o=0;o<t;o+=1)p.writeByte(l[o+e])},writeString:function(l){for(var e=0;e<l.length;e+=1)p.writeByte(l.charCodeAt(e))},toByteArray:function(){return u},toString:function(){var l="";l+="[";for(var e=0;e<u.length;e+=1)e>0&&(l+=","),l+=u[e];return l+"]"}};return p},pt=function(u){var p=u,l=0,e=0,t=0,o={read:function(){for(;t<8;){if(l>=p.length){if(t==0)return-1;throw"unexpected end of file./"+t}var r=p.charAt(l);if(l+=1,r=="=")return t=0,-1;r.match(/^\s$/)||(e=e<<6|n(r.charCodeAt(0)),t+=6)}var s=e>>>t-8&255;return t-=8,s}},n=function(r){if(65<=r&&r<=90)return r-65;if(97<=r&&r<=122)return r-97+26;if(48<=r&&r<=57)return r-48+52;if(r==43)return 62;if(r==47)return 63;throw"c:"+r};return o},it=function(u,p,l){for(var e=function(v,S){var _=v,E=S,m=new Array(v*S),k={setPixel:function(i,c,a){m[c*_+i]=a},write:function(i){i.writeString("GIF87a"),i.writeShort(_),i.writeShort(E),i.writeByte(128),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(0),i.writeByte(255),i.writeByte(255),i.writeByte(255),i.writeString(","),i.writeShort(0),i.writeShort(0),i.writeShort(_),i.writeShort(E),i.writeByte(0);var c=R(2);i.writeByte(2);for(var a=0;c.length-a>255;)i.writeByte(255),i.writeBytes(c,a,255),a+=255;i.writeByte(c.length-a),i.writeBytes(c,a,c.length-a),i.writeByte(0),i.writeString(";")}},R=function(i){for(var c=1<<i,a=1+(1<<i),h=i+1,f=z(),L=0;L<c;L+=1)f.add(String.fromCharCode(L));f.add(String.fromCharCode(c)),f.add(String.fromCharCode(a));var D,O,N,$=at(),G=(D=$,O=0,N=0,{write:function(T,M){if(T>>>M)throw"length over";for(;O+M>=8;)D.writeByte(255&(T<<O|N)),M-=8-O,T>>>=8-O,N=0,O=0;N|=T<<O,O+=M},flush:function(){O>0&&D.writeByte(N)}});G.write(c,h);var ot=0,Z=String.fromCharCode(m[ot]);for(ot+=1;ot<m.length;){var H=String.fromCharCode(m[ot]);ot+=1,f.contains(Z+H)?Z+=H:(G.write(f.indexOf(Z),h),f.size()<4095&&(f.size()==1<<h&&(h+=1),f.add(Z+H)),Z=H)}return G.write(f.indexOf(Z),h),G.write(a,h),G.flush(),$.toByteArray()},z=function(){var i={},c=0,a={add:function(h){if(a.contains(h))throw"dup key:"+h;i[h]=c,c+=1},size:function(){return c},indexOf:function(h){return i[h]},contains:function(h){return i[h]!==void 0}};return a};return k}(u,p),t=0;t<p;t+=1)for(var o=0;o<u;o+=1)e.setPixel(o,t,l(o,t));var n=at();e.write(n);for(var r=function(){var v=0,S=0,_=0,E="",m={},k=function(z){E+=String.fromCharCode(R(63&z))},R=function(z){if(!(z<0)){if(z<26)return 65+z;if(z<52)return z-26+97;if(z<62)return z-52+48;if(z==62)return 43;if(z==63)return 47}throw"n:"+z};return m.writeByte=function(z){for(v=v<<8|255&z,S+=8,_+=1;S>=6;)k(v>>>S-6),S-=6},m.flush=function(){if(S>0&&(k(v<<6-S),v=0,S=0),_%3!=0)for(var z=3-_%3,i=0;i<z;i+=1)E+="="},m.toString=function(){return E},m}(),s=n.toByteArray(),b=0;b<s.length;b+=1)r.writeByte(s[b]);return r.flush(),"data:image/gif;base64,"+r};return j}();X.stringToBytesFuncs["UTF-8"]=function(j){return function(K){for(var F=[],I=0;I<K.length;I++){var A=K.charCodeAt(I);A<128?F.push(A):A<2048?F.push(192|A>>6,128|63&A):A<55296||A>=57344?F.push(224|A>>12,128|A>>6&63,128|63&A):(I++,A=65536+((1023&A)<<10|1023&K.charCodeAt(I)),F.push(240|A>>18,128|A>>12&63,128|A>>6&63,128|63&A))}return F}(j)},(P=typeof(C=function(){return X})=="function"?C.apply(q,[]):C)===void 0||(w.exports=P)}},d={};function g(w){var q=d[w];if(q!==void 0)return q.exports;var C=d[w]={exports:{}};return x[w](C,C.exports,g),C.exports}g.n=w=>{var q=w&&w.__esModule?()=>w.default:()=>w;return g.d(q,{a:q}),q},g.d=(w,q)=>{for(var C in q)g.o(q,C)&&!g.o(w,C)&&Object.defineProperty(w,C,{enumerable:!0,get:q[C]})},g.o=(w,q)=>Object.prototype.hasOwnProperty.call(w,q);var y={};return(()=>{"use strict";g.d(y,{default:()=>p});let w=l=>!!l&&typeof l=="object"&&!Array.isArray(l);function q(l,...e){if(!e.length)return l;let t=e.shift();return t!==void 0&&w(l)&&w(t)?(l=Object.assign({},l),Object.keys(t).forEach(o=>{let n=l[o],r=t[o];Array.isArray(n)&&Array.isArray(r)?l[o]=r:w(n)&&w(r)?l[o]=q(Object.assign({},n),r):l[o]=r}),q(l,...e)):l}function C(l,e){let t=document.createElement("a");t.download=e,t.href=l,document.body.appendChild(t),t.click(),document.body.removeChild(t)}let P={L:.07,M:.15,Q:.25,H:.3};class X{constructor({svg:e,type:t,window:o}){this._svg=e,this._type=t,this._window=o}draw(e,t,o,n){let r;switch(this._type){case"dots":r=this._drawDot;break;case"classy":r=this._drawClassy;break;case"classy-rounded":r=this._drawClassyRounded;break;case"rounded":r=this._drawRounded;break;case"extra-rounded":r=this._drawExtraRounded;break;default:r=this._drawSquare}r.call(this,{x:e,y:t,size:o,getNeighbor:n})}_rotateFigure({x:e,y:t,size:o,rotation:n=0,draw:r}){var s;let b=e+o/2,v=t+o/2;r(),(s=this._element)===null||s===void 0||s.setAttribute("transform",`rotate(${180*n/Math.PI},${b},${v})`)}_basicDot(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","circle"),this._element.setAttribute("cx",String(o+t/2)),this._element.setAttribute("cy",String(n+t/2)),this._element.setAttribute("r",String(t/2))}}))}_basicSquare(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect"),this._element.setAttribute("x",String(o)),this._element.setAttribute("y",String(n)),this._element.setAttribute("width",String(t)),this._element.setAttribute("height",String(t))}}))}_basicSideRounded(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${o} ${n}v ${t}h `+t/2+`a ${t/2} ${t/2}, 0, 0, 0, 0 ${-t}`)}}))}_basicCornerRounded(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${o} ${n}v ${t}h ${t}v `+-t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${-t/2} ${-t/2}`)}}))}_basicCornerExtraRounded(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${o} ${n}v ${t}h ${t}a ${t} ${t}, 0, 0, 0, ${-t} ${-t}`)}}))}_basicCornersRounded(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("d",`M ${o} ${n}v `+t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${t/2} ${t/2}h `+t/2+"v "+-t/2+`a ${t/2} ${t/2}, 0, 0, 0, ${-t/2} ${-t/2}`)}}))}_drawDot({x:e,y:t,size:o}){this._basicDot({x:e,y:t,size:o,rotation:0})}_drawSquare({x:e,y:t,size:o}){this._basicSquare({x:e,y:t,size:o,rotation:0})}_drawRounded({x:e,y:t,size:o,getNeighbor:n}){let r=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0,S=r+s+b+v;if(S!==0)if(S>2||r&&s||b&&v)this._basicSquare({x:e,y:t,size:o,rotation:0});else{if(S===2){let _=0;return r&&b?_=Math.PI/2:b&&s?_=Math.PI:s&&v&&(_=-Math.PI/2),void this._basicCornerRounded({x:e,y:t,size:o,rotation:_})}if(S===1){let _=0;return b?_=Math.PI/2:s?_=Math.PI:v&&(_=-Math.PI/2),void this._basicSideRounded({x:e,y:t,size:o,rotation:_})}}else this._basicDot({x:e,y:t,size:o,rotation:0})}_drawExtraRounded({x:e,y:t,size:o,getNeighbor:n}){let r=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0,S=r+s+b+v;if(S!==0)if(S>2||r&&s||b&&v)this._basicSquare({x:e,y:t,size:o,rotation:0});else{if(S===2){let _=0;return r&&b?_=Math.PI/2:b&&s?_=Math.PI:s&&v&&(_=-Math.PI/2),void this._basicCornerExtraRounded({x:e,y:t,size:o,rotation:_})}if(S===1){let _=0;return b?_=Math.PI/2:s?_=Math.PI:v&&(_=-Math.PI/2),void this._basicSideRounded({x:e,y:t,size:o,rotation:_})}}else this._basicDot({x:e,y:t,size:o,rotation:0})}_drawClassy({x:e,y:t,size:o,getNeighbor:n}){let r=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0;r+s+b+v!==0?r||b?s||v?this._basicSquare({x:e,y:t,size:o,rotation:0}):this._basicCornerRounded({x:e,y:t,size:o,rotation:Math.PI/2}):this._basicCornerRounded({x:e,y:t,size:o,rotation:-Math.PI/2}):this._basicCornersRounded({x:e,y:t,size:o,rotation:Math.PI/2})}_drawClassyRounded({x:e,y:t,size:o,getNeighbor:n}){let r=n?+n(-1,0):0,s=n?+n(1,0):0,b=n?+n(0,-1):0,v=n?+n(0,1):0;r+s+b+v!==0?r||b?s||v?this._basicSquare({x:e,y:t,size:o,rotation:0}):this._basicCornerExtraRounded({x:e,y:t,size:o,rotation:Math.PI/2}):this._basicCornerExtraRounded({x:e,y:t,size:o,rotation:-Math.PI/2}):this._basicCornersRounded({x:e,y:t,size:o,rotation:Math.PI/2})}}let j={dot:"dot",square:"square",extraRounded:"extra-rounded"},K=Object.values(j);class F{constructor({svg:e,type:t,window:o}){this._svg=e,this._type=t,this._window=o}draw(e,t,o,n){let r;switch(this._type){case j.square:r=this._drawSquare;break;case j.extraRounded:r=this._drawExtraRounded;break;default:r=this._drawDot}r.call(this,{x:e,y:t,size:o,rotation:n})}_rotateFigure({x:e,y:t,size:o,rotation:n=0,draw:r}){var s;let b=e+o/2,v=t+o/2;r(),(s=this._element)===null||s===void 0||s.setAttribute("transform",`rotate(${180*n/Math.PI},${b},${v})`)}_basicDot(e){let{size:t,x:o,y:n}=e,r=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${o+t/2} ${n}a ${t/2} ${t/2} 0 1 0 0.1 0zm 0 ${r}a ${t/2-r} ${t/2-r} 0 1 1 -0.1 0Z`)}}))}_basicSquare(e){let{size:t,x:o,y:n}=e,r=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${o} ${n}v ${t}h ${t}v `+-t+`zM ${o+r} ${n+r}h `+(t-2*r)+"v "+(t-2*r)+"h "+(2*r-t)+"z")}}))}_basicExtraRounded(e){let{size:t,x:o,y:n}=e,r=t/7;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","path"),this._element.setAttribute("clip-rule","evenodd"),this._element.setAttribute("d",`M ${o} ${n+2.5*r}v `+2*r+`a ${2.5*r} ${2.5*r}, 0, 0, 0, ${2.5*r} ${2.5*r}h `+2*r+`a ${2.5*r} ${2.5*r}, 0, 0, 0, ${2.5*r} ${2.5*-r}v `+-2*r+`a ${2.5*r} ${2.5*r}, 0, 0, 0, ${2.5*-r} ${2.5*-r}h `+-2*r+`a ${2.5*r} ${2.5*r}, 0, 0, 0, ${2.5*-r} ${2.5*r}M ${o+2.5*r} ${n+r}h `+2*r+`a ${1.5*r} ${1.5*r}, 0, 0, 1, ${1.5*r} ${1.5*r}v `+2*r+`a ${1.5*r} ${1.5*r}, 0, 0, 1, ${1.5*-r} ${1.5*r}h `+-2*r+`a ${1.5*r} ${1.5*r}, 0, 0, 1, ${1.5*-r} ${1.5*-r}v `+-2*r+`a ${1.5*r} ${1.5*r}, 0, 0, 1, ${1.5*r} ${1.5*-r}`)}}))}_drawDot({x:e,y:t,size:o,rotation:n}){this._basicDot({x:e,y:t,size:o,rotation:n})}_drawSquare({x:e,y:t,size:o,rotation:n}){this._basicSquare({x:e,y:t,size:o,rotation:n})}_drawExtraRounded({x:e,y:t,size:o,rotation:n}){this._basicExtraRounded({x:e,y:t,size:o,rotation:n})}}let I={dot:"dot",square:"square"},A=Object.values(I);class Y{constructor({svg:e,type:t,window:o}){this._svg=e,this._type=t,this._window=o}draw(e,t,o,n){let r;r=this._type===I.square?this._drawSquare:this._drawDot,r.call(this,{x:e,y:t,size:o,rotation:n})}_rotateFigure({x:e,y:t,size:o,rotation:n=0,draw:r}){var s;let b=e+o/2,v=t+o/2;r(),(s=this._element)===null||s===void 0||s.setAttribute("transform",`rotate(${180*n/Math.PI},${b},${v})`)}_basicDot(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","circle"),this._element.setAttribute("cx",String(o+t/2)),this._element.setAttribute("cy",String(n+t/2)),this._element.setAttribute("r",String(t/2))}}))}_basicSquare(e){let{size:t,x:o,y:n}=e;this._rotateFigure(Object.assign(Object.assign({},e),{draw:()=>{this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect"),this._element.setAttribute("x",String(o)),this._element.setAttribute("y",String(n)),this._element.setAttribute("width",String(t)),this._element.setAttribute("height",String(t))}}))}_drawDot({x:e,y:t,size:o,rotation:n}){this._basicDot({x:e,y:t,size:o,rotation:n})}_drawSquare({x:e,y:t,size:o,rotation:n}){this._basicSquare({x:e,y:t,size:o,rotation:n})}}let W="circle",U=[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]],Q=[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,1,1,1,0,0],[0,0,1,1,1,0,0],[0,0,1,1,1,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]];class J{constructor(e,t){this._roundSize=o=>this._options.dotsOptions.roundSize?Math.floor(o):o,this._window=t,this._element=this._window.document.createElementNS("http://www.w3.org/2000/svg","svg"),this._element.setAttribute("width",String(e.width)),this._element.setAttribute("height",String(e.height)),this._element.setAttribute("xmlns:xlink","http://www.w3.org/1999/xlink"),e.dotsOptions.roundSize||this._element.setAttribute("shape-rendering","crispEdges"),this._element.setAttribute("viewBox",`0 0 ${e.width} ${e.height}`),this._defs=this._window.document.createElementNS("http://www.w3.org/2000/svg","defs"),this._element.appendChild(this._defs),this._imageUri=e.image,this._instanceId=J.instanceCount++,this._options=e}get width(){return this._options.width}get height(){return this._options.height}getElement(){return this._element}async drawQR(e){let t=e.getModuleCount(),o=Math.min(this._options.width,this._options.height)-2*this._options.margin,n=this._options.shape===W?o/Math.sqrt(2):o,r=this._roundSize(n/t),s={hideXDots:0,hideYDots:0,width:0,height:0};if(this._qr=e,this._options.image){if(await this.loadImage(),!this._image)return;let{imageOptions:b,qrOptions:v}=this._options,S=b.imageSize*P[v.errorCorrectionLevel],_=Math.floor(S*t*t);s=function({originalHeight:E,originalWidth:m,maxHiddenDots:k,maxHiddenAxisDots:R,dotSize:z}){let i={x:0,y:0},c={x:0,y:0};if(E<=0||m<=0||k<=0||z<=0)return{height:0,width:0,hideYDots:0,hideXDots:0};let a=E/m;return i.x=Math.floor(Math.sqrt(k/a)),i.x<=0&&(i.x=1),R&&R<i.x&&(i.x=R),i.x%2==0&&i.x--,c.x=i.x*z,i.y=1+2*Math.ceil((i.x*a-1)/2),c.y=Math.round(c.x*a),(i.y*i.x>k||R&&R<i.y)&&(R&&R<i.y?(i.y=R,i.y%2==0&&i.x--):i.y-=2,c.y=i.y*z,i.x=1+2*Math.ceil((i.y/a-1)/2),c.x=Math.round(c.y/a)),{height:c.y,width:c.x,hideYDots:i.y,hideXDots:i.x}}({originalWidth:this._image.width,originalHeight:this._image.height,maxHiddenDots:_,maxHiddenAxisDots:t-14,dotSize:r})}this.drawBackground(),this.drawDots((b,v)=>{var S,_,E,m,k,R;return!(this._options.imageOptions.hideBackgroundDots&&b>=(t-s.hideYDots)/2&&b<(t+s.hideYDots)/2&&v>=(t-s.hideXDots)/2&&v<(t+s.hideXDots)/2||!((S=U[b])===null||S===void 0)&&S[v]||!((_=U[b-t+7])===null||_===void 0)&&_[v]||!((E=U[b])===null||E===void 0)&&E[v-t+7]||!((m=Q[b])===null||m===void 0)&&m[v]||!((k=Q[b-t+7])===null||k===void 0)&&k[v]||!((R=Q[b])===null||R===void 0)&&R[v-t+7])}),this.drawCorners(),this._options.image&&await this.drawImage({width:s.width,height:s.height,count:t,dotSize:r})}drawBackground(){var e,t,o;let n=this._element,r=this._options;if(n){let s=(e=r.backgroundOptions)===null||e===void 0?void 0:e.gradient,b=(t=r.backgroundOptions)===null||t===void 0?void 0:t.color,v=r.height,S=r.width;if(s||b){let _=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect");this._backgroundClipPath=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),this._backgroundClipPath.setAttribute("id",`clip-path-background-color-${this._instanceId}`),this._defs.appendChild(this._backgroundClipPath),!((o=r.backgroundOptions)===null||o===void 0)&&o.round&&(v=S=Math.min(r.width,r.height),_.setAttribute("rx",String(v/2*r.backgroundOptions.round))),_.setAttribute("x",String(this._roundSize((r.width-S)/2))),_.setAttribute("y",String(this._roundSize((r.height-v)/2))),_.setAttribute("width",String(S)),_.setAttribute("height",String(v)),this._backgroundClipPath.appendChild(_),this._createColor({options:s,color:b,additionalRotation:0,x:0,y:0,height:r.height,width:r.width,name:`background-color-${this._instanceId}`})}}}drawDots(e){var t,o;if(!this._qr)throw"QR code is not defined";let n=this._options,r=this._qr.getModuleCount();if(r>n.width||r>n.height)throw"The canvas is too small.";let s=Math.min(n.width,n.height)-2*n.margin,b=n.shape===W?s/Math.sqrt(2):s,v=this._roundSize(b/r),S=this._roundSize((n.width-r*v)/2),_=this._roundSize((n.height-r*v)/2),E=new X({svg:this._element,type:n.dotsOptions.type,window:this._window});this._dotsClipPath=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),this._dotsClipPath.setAttribute("id",`clip-path-dot-color-${this._instanceId}`),this._defs.appendChild(this._dotsClipPath),this._createColor({options:(t=n.dotsOptions)===null||t===void 0?void 0:t.gradient,color:n.dotsOptions.color,additionalRotation:0,x:0,y:0,height:n.height,width:n.width,name:`dot-color-${this._instanceId}`});for(let m=0;m<r;m++)for(let k=0;k<r;k++)e&&!e(m,k)||!((o=this._qr)===null||o===void 0)&&o.isDark(m,k)&&(E.draw(S+k*v,_+m*v,v,(R,z)=>!(k+R<0||m+z<0||k+R>=r||m+z>=r)&&!(e&&!e(m+z,k+R))&&!!this._qr&&this._qr.isDark(m+z,k+R)),E._element&&this._dotsClipPath&&this._dotsClipPath.appendChild(E._element));if(n.shape===W){let m=this._roundSize((s/v-r)/2),k=r+2*m,R=S-m*v,z=_-m*v,i=[],c=this._roundSize(k/2);for(let a=0;a<k;a++){i[a]=[];for(let h=0;h<k;h++)a>=m-1&&a<=k-m&&h>=m-1&&h<=k-m||Math.sqrt((a-c)*(a-c)+(h-c)*(h-c))>c?i[a][h]=0:i[a][h]=this._qr.isDark(h-2*m<0?h:h>=r?h-2*m:h-m,a-2*m<0?a:a>=r?a-2*m:a-m)?1:0}for(let a=0;a<k;a++)for(let h=0;h<k;h++)i[a][h]&&(E.draw(R+h*v,z+a*v,v,(f,L)=>{var D;return!!(!((D=i[a+L])===null||D===void 0)&&D[h+f])}),E._element&&this._dotsClipPath&&this._dotsClipPath.appendChild(E._element))}}drawCorners(){if(!this._qr)throw"QR code is not defined";let e=this._element,t=this._options;if(!e)throw"Element code is not defined";let o=this._qr.getModuleCount(),n=Math.min(t.width,t.height)-2*t.margin,r=t.shape===W?n/Math.sqrt(2):n,s=this._roundSize(r/o),b=7*s,v=3*s,S=this._roundSize((t.width-o*s)/2),_=this._roundSize((t.height-o*s)/2);[[0,0,0],[1,0,Math.PI/2],[0,1,-Math.PI/2]].forEach(([E,m,k])=>{var R,z,i,c,a,h,f,L,D,O,N,$,G,ot;let Z=S+E*s*(o-7),H=_+m*s*(o-7),T=this._dotsClipPath,M=this._dotsClipPath;if((!((R=t.cornersSquareOptions)===null||R===void 0)&&R.gradient||!((z=t.cornersSquareOptions)===null||z===void 0)&&z.color)&&(T=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),T.setAttribute("id",`clip-path-corners-square-color-${E}-${m}-${this._instanceId}`),this._defs.appendChild(T),this._cornersSquareClipPath=this._cornersDotClipPath=M=T,this._createColor({options:(i=t.cornersSquareOptions)===null||i===void 0?void 0:i.gradient,color:(c=t.cornersSquareOptions)===null||c===void 0?void 0:c.color,additionalRotation:k,x:Z,y:H,height:b,width:b,name:`corners-square-color-${E}-${m}-${this._instanceId}`})),((a=t.cornersSquareOptions)===null||a===void 0?void 0:a.type)&&K.includes(t.cornersSquareOptions.type)){let V=new F({svg:this._element,type:t.cornersSquareOptions.type,window:this._window});V.draw(Z,H,b,k),V._element&&T&&T.appendChild(V._element)}else{let V=new X({svg:this._element,type:((h=t.cornersSquareOptions)===null||h===void 0?void 0:h.type)||t.dotsOptions.type,window:this._window});for(let et=0;et<U.length;et++)for(let B=0;B<U[et].length;B++)!((f=U[et])===null||f===void 0)&&f[B]&&(V.draw(Z+B*s,H+et*s,s,(dt,st)=>{var rt;return!!(!((rt=U[et+st])===null||rt===void 0)&&rt[B+dt])}),V._element&&T&&T.appendChild(V._element))}if((!((L=t.cornersDotOptions)===null||L===void 0)&&L.gradient||!((D=t.cornersDotOptions)===null||D===void 0)&&D.color)&&(M=this._window.document.createElementNS("http://www.w3.org/2000/svg","clipPath"),M.setAttribute("id",`clip-path-corners-dot-color-${E}-${m}-${this._instanceId}`),this._defs.appendChild(M),this._cornersDotClipPath=M,this._createColor({options:(O=t.cornersDotOptions)===null||O===void 0?void 0:O.gradient,color:(N=t.cornersDotOptions)===null||N===void 0?void 0:N.color,additionalRotation:k,x:Z+2*s,y:H+2*s,height:v,width:v,name:`corners-dot-color-${E}-${m}-${this._instanceId}`})),(($=t.cornersDotOptions)===null||$===void 0?void 0:$.type)&&A.includes(t.cornersDotOptions.type)){let V=new Y({svg:this._element,type:t.cornersDotOptions.type,window:this._window});V.draw(Z+2*s,H+2*s,v,k),V._element&&M&&M.appendChild(V._element)}else{let V=new X({svg:this._element,type:((G=t.cornersDotOptions)===null||G===void 0?void 0:G.type)||t.dotsOptions.type,window:this._window});for(let et=0;et<Q.length;et++)for(let B=0;B<Q[et].length;B++)!((ot=Q[et])===null||ot===void 0)&&ot[B]&&(V.draw(Z+B*s,H+et*s,s,(dt,st)=>{var rt;return!!(!((rt=Q[et+st])===null||rt===void 0)&&rt[B+dt])}),V._element&&M&&M.appendChild(V._element))}})}loadImage(){return new Promise((e,t)=>{var o;let n=this._options;if(!n.image)return t("Image is not defined");if(!((o=n.nodeCanvas)===null||o===void 0)&&o.loadImage)n.nodeCanvas.loadImage(n.image).then(r=>{var s,b;if(this._image=r,this._options.imageOptions.saveAsBlob){let v=(s=n.nodeCanvas)===null||s===void 0?void 0:s.createCanvas(this._image.width,this._image.height);(b=v?.getContext("2d"))===null||b===void 0||b.drawImage(r,0,0),this._imageUri=v?.toDataURL()}e()}).catch(t);else{let r=new this._window.Image;typeof n.imageOptions.crossOrigin=="string"&&(r.crossOrigin=n.imageOptions.crossOrigin),this._image=r,r.onload=async()=>{this._options.imageOptions.saveAsBlob&&(this._imageUri=await async function(s,b){return new Promise(v=>{let S=new b.XMLHttpRequest;S.onload=function(){let _=new b.FileReader;_.onloadend=function(){v(_.result)},_.readAsDataURL(S.response)},S.open("GET",s),S.responseType="blob",S.send()})}(n.image||"",this._window)),e()},r.src=n.image}})}async drawImage({width:e,height:t,count:o,dotSize:n}){let r=this._options,s=this._roundSize((r.width-o*n)/2),b=this._roundSize((r.height-o*n)/2),v=s+this._roundSize(r.imageOptions.margin+(o*n-e)/2),S=b+this._roundSize(r.imageOptions.margin+(o*n-t)/2),_=e-2*r.imageOptions.margin,E=t-2*r.imageOptions.margin,m=this._window.document.createElementNS("http://www.w3.org/2000/svg","image");m.setAttribute("href",this._imageUri||""),m.setAttribute("xlink:href",this._imageUri||""),m.setAttribute("x",String(v)),m.setAttribute("y",String(S)),m.setAttribute("width",`${_}px`),m.setAttribute("height",`${E}px`),this._element.appendChild(m)}_createColor({options:e,color:t,additionalRotation:o,x:n,y:r,height:s,width:b,name:v}){let S=b>s?b:s,_=this._window.document.createElementNS("http://www.w3.org/2000/svg","rect");if(_.setAttribute("x",String(n)),_.setAttribute("y",String(r)),_.setAttribute("height",String(s)),_.setAttribute("width",String(b)),_.setAttribute("clip-path",`url('#clip-path-${v}')`),e){let E;if(e.type==="radial")E=this._window.document.createElementNS("http://www.w3.org/2000/svg","radialGradient"),E.setAttribute("id",v),E.setAttribute("gradientUnits","userSpaceOnUse"),E.setAttribute("fx",String(n+b/2)),E.setAttribute("fy",String(r+s/2)),E.setAttribute("cx",String(n+b/2)),E.setAttribute("cy",String(r+s/2)),E.setAttribute("r",String(S/2));else{let m=((e.rotation||0)+o)%(2*Math.PI),k=(m+2*Math.PI)%(2*Math.PI),R=n+b/2,z=r+s/2,i=n+b/2,c=r+s/2;k>=0&&k<=.25*Math.PI||k>1.75*Math.PI&&k<=2*Math.PI?(R-=b/2,z-=s/2*Math.tan(m),i+=b/2,c+=s/2*Math.tan(m)):k>.25*Math.PI&&k<=.75*Math.PI?(z-=s/2,R-=b/2/Math.tan(m),c+=s/2,i+=b/2/Math.tan(m)):k>.75*Math.PI&&k<=1.25*Math.PI?(R+=b/2,z+=s/2*Math.tan(m),i-=b/2,c-=s/2*Math.tan(m)):k>1.25*Math.PI&&k<=1.75*Math.PI&&(z+=s/2,R+=b/2/Math.tan(m),c-=s/2,i-=b/2/Math.tan(m)),E=this._window.document.createElementNS("http://www.w3.org/2000/svg","linearGradient"),E.setAttribute("id",v),E.setAttribute("gradientUnits","userSpaceOnUse"),E.setAttribute("x1",String(Math.round(R))),E.setAttribute("y1",String(Math.round(z))),E.setAttribute("x2",String(Math.round(i))),E.setAttribute("y2",String(Math.round(c)))}e.colorStops.forEach(({offset:m,color:k})=>{let R=this._window.document.createElementNS("http://www.w3.org/2000/svg","stop");R.setAttribute("offset",100*m+"%"),R.setAttribute("stop-color",k),E.appendChild(R)}),_.setAttribute("fill",`url('#${v}')`),this._defs.appendChild(E)}else t&&_.setAttribute("fill",t);this._element.appendChild(_)}}J.instanceCount=0;let tt=J,nt="canvas",lt={};for(let l=0;l<=40;l++)lt[l]=l;let ht={type:nt,shape:"square",width:300,height:300,data:"",margin:0,qrOptions:{typeNumber:lt[0],mode:void 0,errorCorrectionLevel:"Q"},imageOptions:{saveAsBlob:!0,hideBackgroundDots:!0,imageSize:.4,crossOrigin:void 0,margin:0},dotsOptions:{type:"square",color:"#000",roundSize:!0},backgroundOptions:{round:0,color:"#fff"}};function ut(l){let e=Object.assign({},l);if(!e.colorStops||!e.colorStops.length)throw"Field 'colorStops' is required in gradient";return e.rotation?e.rotation=Number(e.rotation):e.rotation=0,e.colorStops=e.colorStops.map(t=>Object.assign(Object.assign({},t),{offset:Number(t.offset)})),e}function ct(l){let e=Object.assign({},l);return e.width=Number(e.width),e.height=Number(e.height),e.margin=Number(e.margin),e.imageOptions=Object.assign(Object.assign({},e.imageOptions),{hideBackgroundDots:!!e.imageOptions.hideBackgroundDots,imageSize:Number(e.imageOptions.imageSize),margin:Number(e.imageOptions.margin)}),e.margin>Math.min(e.width,e.height)&&(e.margin=Math.min(e.width,e.height)),e.dotsOptions=Object.assign({},e.dotsOptions),e.dotsOptions.gradient&&(e.dotsOptions.gradient=ut(e.dotsOptions.gradient)),e.cornersSquareOptions&&(e.cornersSquareOptions=Object.assign({},e.cornersSquareOptions),e.cornersSquareOptions.gradient&&(e.cornersSquareOptions.gradient=ut(e.cornersSquareOptions.gradient))),e.cornersDotOptions&&(e.cornersDotOptions=Object.assign({},e.cornersDotOptions),e.cornersDotOptions.gradient&&(e.cornersDotOptions.gradient=ut(e.cornersDotOptions.gradient))),e.backgroundOptions&&(e.backgroundOptions=Object.assign({},e.backgroundOptions),e.backgroundOptions.gradient&&(e.backgroundOptions.gradient=ut(e.backgroundOptions.gradient))),e}var at=g(873),pt=g.n(at);function it(l){if(!l)throw new Error("Extension must be defined");l[0]==="."&&(l=l.substring(1));let e={bmp:"image/bmp",gif:"image/gif",ico:"image/vnd.microsoft.icon",jpeg:"image/jpeg",jpg:"image/jpeg",png:"image/png",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",webp:"image/webp",pdf:"application/pdf"}[l.toLowerCase()];if(!e)throw new Error(`Extension "${l}" is not supported`);return e}class u{constructor(e){e?.jsdom?this._window=new e.jsdom("",{resources:"usable"}).window:this._window=window,this._options=e?ct(q(ht,e)):ht,this.update()}static _clearContainer(e){e&&(e.innerHTML="")}_setupSvg(){if(!this._qr)return;let e=new tt(this._options,this._window);this._svg=e.getElement(),this._svgDrawingPromise=e.drawQR(this._qr).then(()=>{var t;this._svg&&((t=this._extension)===null||t===void 0||t.call(this,e.getElement(),this._options))})}_setupCanvas(){var e,t;this._qr&&(!((e=this._options.nodeCanvas)===null||e===void 0)&&e.createCanvas?(this._nodeCanvas=this._options.nodeCanvas.createCanvas(this._options.width,this._options.height),this._nodeCanvas.width=this._options.width,this._nodeCanvas.height=this._options.height):(this._domCanvas=document.createElement("canvas"),this._domCanvas.width=this._options.width,this._domCanvas.height=this._options.height),this._setupSvg(),this._canvasDrawingPromise=(t=this._svgDrawingPromise)===null||t===void 0?void 0:t.then(()=>{var o;if(!this._svg)return;let n=this._svg,r=new this._window.XMLSerializer().serializeToString(n),s=btoa(r),b=`data:${it("svg")};base64,${s}`;if(!((o=this._options.nodeCanvas)===null||o===void 0)&&o.loadImage)return this._options.nodeCanvas.loadImage(b).then(v=>{var S,_;v.width=this._options.width,v.height=this._options.height,(_=(S=this._nodeCanvas)===null||S===void 0?void 0:S.getContext("2d"))===null||_===void 0||_.drawImage(v,0,0)});{let v=new this._window.Image;return new Promise(S=>{v.onload=()=>{var _,E;(E=(_=this._domCanvas)===null||_===void 0?void 0:_.getContext("2d"))===null||E===void 0||E.drawImage(v,0,0),S()},v.src=b})}}))}async _getElement(e="png"){if(!this._qr)throw"QR code is empty";return e.toLowerCase()==="svg"?(this._svg&&this._svgDrawingPromise||this._setupSvg(),await this._svgDrawingPromise,this._svg):((this._domCanvas||this._nodeCanvas)&&this._canvasDrawingPromise||this._setupCanvas(),await this._canvasDrawingPromise,this._domCanvas||this._nodeCanvas)}update(e){u._clearContainer(this._container),this._options=e?ct(q(this._options,e)):this._options,this._options.data&&(this._qr=pt()(this._options.qrOptions.typeNumber,this._options.qrOptions.errorCorrectionLevel),this._qr.addData(this._options.data,this._options.qrOptions.mode||function(t){switch(!0){case/^[0-9]*$/.test(t):return"Numeric";case/^[0-9A-Z $%*+\-./:]*$/.test(t):return"Alphanumeric";default:return"Byte"}}(this._options.data)),this._qr.make(),this._options.type===nt?this._setupCanvas():this._setupSvg(),this.append(this._container))}append(e){if(e){if(typeof e.appendChild!="function")throw"Container should be a single DOM node";this._options.type===nt?this._domCanvas&&e.appendChild(this._domCanvas):this._svg&&e.appendChild(this._svg),this._container=e}}applyExtension(e){if(!e)throw"Extension function should be defined.";this._extension=e,this.update()}deleteExtension(){this._extension=void 0,this.update()}async getRawData(e="png"){if(!this._qr)throw"QR code is empty";let t=await this._getElement(e),o=it(e);if(!t)return null;if(e.toLowerCase()==="svg"){let n=`<?xml version="1.0" standalone="no"?>\r
${new this._window.XMLSerializer().serializeToString(t)}`;return typeof Blob>"u"||this._options.jsdom?Buffer.from(n):new Blob([n],{type:o})}return new Promise(n=>{let r=t;if("toBuffer"in r)if(o==="image/png")n(r.toBuffer(o));else if(o==="image/jpeg")n(r.toBuffer(o));else{if(o!=="application/pdf")throw Error("Unsupported extension");n(r.toBuffer(o))}else"toBlob"in r&&r.toBlob(n,o,1)})}async download(e){if(!this._qr)throw"QR code is empty";if(typeof Blob>"u")throw"Cannot download in Node.js, call getRawData instead.";let t="png",o="qr";typeof e=="string"?(t=e,console.warn("Extension is deprecated as argument for 'download' method, please pass object { name: '...', extension: '...' } as argument")):typeof e=="object"&&e!==null&&(e.name&&(o=e.name),e.extension&&(t=e.extension));let n=await this._getElement(t);if(n)if(t.toLowerCase()==="svg"){let r=new XMLSerializer().serializeToString(n);r=`<?xml version="1.0" standalone="no"?>\r
`+r,C(`data:${it(t)};charset=utf-8,${encodeURIComponent(r)}`,`${o}.svg`)}else C(n.toDataURL(it(t)),`${o}.${t}`)}}let p=u})(),y.default})())});var Ct="extools_qr_presets_v1";var Vt=[{id:"default-extools",isGradient:!0,singleColor:"#a3e635",color1:"#a3e635",color2:"#2dd4bf",isRounded:!0,dotType:"rounded"},{id:"default-cyan",isGradient:!0,singleColor:"#40e0d0",color1:"#40e0d0",color2:"#12a5d1",isRounded:!0,dotType:"rounded"},{id:"default-black",isGradient:!1,singleColor:"#000000",color1:"#000000",color2:"#000000",isRounded:!0,dotType:"rounded"}],Kt=new Set(["script","foreignobject","iframe","object","embed","set","animate","animatetransform","animatemotion","feimage","handler","listener","base","meta","link","audio","video"]),Zt=new Set(["href","xlink:href","src","action","formaction"]),Mt=new Set(["rounded","dots","classy-rounded","square","extra-rounded"]),Jt=/^#[0-9a-f]{6}$/i;function mt(x,d){return typeof x=="string"&&Jt.test(x.trim())?x.trim().toLowerCase():d}function At(x){return x.replace(/@import\b[^;]*(;|$)/gi,"").replace(/expression\s*\([^)]*\)/gi,"").replace(/-moz-binding\s*:[^;]*(;|$)/gi,"").replace(/url\(\s*(['"]?)(?!#)[^)]*\1\s*\)/gi,"none")}function te(x){if(!x||typeof x!="object")return null;let d=x,g=typeof d.id=="string"&&d.id.trim()?d.id.slice(0,64):"";if(!g)return null;let y=typeof d.dotType=="string"?d.dotType:"rounded",w=Mt.has(y)?y:"rounded";return{id:g,isGradient:!!d.isGradient,singleColor:mt(d.singleColor,"#ffffff"),color1:mt(d.color1,"#a3e635"),color2:mt(d.color2,"#2dd4bf"),isRounded:typeof d.isRounded=="boolean"?d.isRounded:w!=="square",dotType:w}}function zt(x){if(typeof x!="string"||x.trim().length===0||x.length>5242880||typeof DOMParser>"u"||typeof XMLSerializer>"u")return null;try{let d=new DOMParser().parseFromString(x,"image/svg+xml"),g=d.querySelector("svg");if(!g||d.querySelector("parsererror"))return null;let y=[g,...Array.from(g.querySelectorAll("*"))];for(let w of y){let q=(w.tagName||w.nodeName||"").toLowerCase();if(Kt.has(q)){w.remove();continue}if(q==="style"&&w.textContent&&(w.textContent=At(w.textContent)),!!w.attributes)for(let C of Array.from(w.attributes)){let P=C.name.toLowerCase(),X=(C.value||"").replace(/[\x00-\x20]+/g,"").toLowerCase();if(P.startsWith("on")){w.removeAttribute(C.name);continue}if(Zt.has(P)){X.startsWith("#")||w.removeAttribute(C.name);continue}if(P==="style"){let j=At(C.value||"");j!==C.value&&w.setAttribute(C.name,j);continue}/url\(\s*['"]?(?!#)/i.test(C.value||"")&&w.removeAttribute(C.name)}}return new XMLSerializer().serializeToString(g)}catch{return null}}function Rt(x){let d=Math.max(200,Math.min(2e3,Math.round(x.size||320))),g=Math.max(.1,Math.min(.55,Number(x.logoSize)||.26)),y=Math.max(0,Math.min(16,Math.round(x.logoMargin||0))),w=Mt.has(x.dotType)?x.dotType:"rounded",q=(x.data||" ").slice(0,2e3);return{width:d,height:d,data:q,image:x.processedLogoUrl||void 0,qrOptions:{errorCorrectionLevel:x.errorCorrection},imageOptions:{hideBackgroundDots:x.hideDotsBehindLogo,imageSize:g,margin:y,crossOrigin:"anonymous"},dotsOptions:x.isGradient?{type:w,gradient:{type:"linear",rotation:.785398,colorStops:[{offset:0,color:mt(x.color1,"#a3e635")},{offset:1,color:mt(x.color2,"#2dd4bf")}]}}:{type:w,gradient:void 0,color:mt(x.singleColor,"#ffffff")},cornersSquareOptions:{type:x.isRounded?"extra-rounded":"square"},backgroundOptions:{color:x.bgColor??"transparent"}}}function Pt(x){return new Promise(d=>{if(!x.rawLogoUrl){d("");return}let g=new Image;g.crossOrigin="anonymous";let y=()=>{g.onload=null,g.onerror=null};g.onload=()=>{y();let w=document.createElement("canvas");try{w.width=512,w.height=512;let C=w.getContext("2d");if(!C){d("");return}C.clearRect(0,0,512,512);let P;x.logoShape==="auto"?x.dotType==="dots"?P="circle":x.dotType==="square"?P="square":P="rounded":P=x.logoShape;let X=P==="circle"?512/2:P==="rounded"?512*.22:0,j=()=>{C.beginPath(),X>0&&typeof C.roundRect=="function"?C.roundRect(0,0,512,512,X):X>0?C.arc(512/2,512/2,X,0,Math.PI*2):C.rect(0,0,512,512)},K=x.logoBgColor==="transparent"?"transparent":mt(x.logoBgColor,"#ffffff");K!=="transparent"&&(C.fillStyle=K,j(),C.fill()),C.save(),j(),C.clip();let F=(g.naturalWidth||1)/(g.naturalHeight||1),I=K!=="transparent"?x.logoBgPadding*(512/100):0,A=512-I*2,Y=A,W=A,U=I,Q=I;F>1?(W=A/F,Q=I+(A-W)/2):(Y=A*F,U=I+(A-Y)/2),C.drawImage(g,U,Q,Y,W),C.restore(),d(w.toDataURL("image/png"))}catch{d("")}finally{w.width=0,w.height=0}},g.onerror=()=>{y(),d("")},g.src=x.rawLogoUrl})}async function Dt(){try{if(typeof chrome<"u"&&chrome.storage?.local){let d=(await chrome.storage.local.get(Ct))[Ct];if(Array.isArray(d)){let g=d.map(y=>te(y)).filter(y=>y!==null).slice(0,16);if(g.length>0)return g}}}catch{}return structuredClone(Vt)}async function St(x){try{typeof chrome<"u"&&chrome.storage?.local&&await chrome.storage.local.set({[Ct]:x.slice(0,16)})}catch{}}var kt=Yt(Bt(),1);function Ot(x){return new Promise((d,g)=>{let y=new FileReader;y.onloadend=()=>{let w=typeof y.result=="string"?y.result:"",q=w.indexOf(",");d(q>=0?w.slice(q+1):w)},y.onerror=()=>g(new Error("Failed to encode binary data")),y.readAsDataURL(x)})}var ee="http://www.w3.org/2000/svg";function ft(x,d){let g=document.createElementNS(ee,x);for(let[y,w]of Object.entries(d))g.setAttribute(y,w);return g}function Nt(x,d="#a3e635",g="#2dd4bf",y="0 0 20 20"){let w=ft("svg",{viewBox:y,fill:"none"}),q=ft("defs",{}),C=ft("linearGradient",{id:x,x1:"0%",y1:"0%",x2:"100%",y2:"100%"});return C.appendChild(ft("stop",{offset:"0%","stop-color":d})),C.appendChild(ft("stop",{offset:"100%","stop-color":g})),q.appendChild(C),w.appendChild(q),{svg:w,strokeUrl:`url(#${x})`}}var $t='system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';var oe=["utm_","ga_","hsa_","pk_","mtm_","matomo_","mc_","oly_","pd_rd_","pf_rd_","stm_","vero_","wicked","_hs","_ga","_gl","ns_","at_"],re=new Set(["fbclid","gclid","gbraid","wbraid","dclid","msclkid","yclid","twclid","ttclid","li_fat_id","epik","igshid","igsh","si","s_cid","mkt_tok","rb_clickid","ref_src","ref_url","spm","scm","scid","hsctatracking","trk","trkcampaign","trackingid","share_id","share_source","sender_device","sender_web_id","is_from_webapp","web_id","rdid","share_url","mibextid","fb_action_ids","fb_action_types","fb_source","fb_ref","_kx","icid","irclickid","irgwc","guccounter","guce_referrer","guce_referrer_sig","ncid","cmpid","cvid"]),ne=new Set(["pp","feature","kw"]),ie=new Set(["s","t"]),se=new Set(["rdt","context"]),ae=new Set(["ref","ref_","tag","qid","sr","dib","dib_tag","crid","sprefix","keywords","psc","linkcode","camp","creative","creativeasin","ascsubtag","content-id","hvadid","hvdev","hvlocphy","hvnetw","hvqmt","hvtargid","hydadcr"]);function Tt(x){return/(^|\.)amazon\.[a-z.]{2,}$/i.test(x)}function de(x){return/(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/i.test(x)}function le(x){return/(^|\.)(x\.com|twitter\.com)$/i.test(x)}function ce(x){return/(^|\.)reddit\.com$/i.test(x)}function he(x,d){let g=x.toLowerCase();if(re.has(g))return!0;for(let y of oe)if(g.startsWith(y))return!0;return!!(de(d)&&ne.has(g)||le(d)&&ie.has(g)||ce(d)&&se.has(g)||Tt(d)&&ae.has(g))}function qt(x){let d;try{d=new URL(x)}catch{return{cleanUrl:x,removedCount:0,removedParams:[],changed:!1}}if(d.protocol!=="http:"&&d.protocol!=="https:")return{cleanUrl:x,removedCount:0,removedParams:[],changed:!1};let g=d.hostname.toLowerCase(),y=[];Tt(g)&&/\/ref=[^/]+/i.test(d.pathname)&&(d.pathname=d.pathname.replace(/\/ref=[^/]+.*$/i,""),y.push("ref"));let w=[];for(let[P]of d.searchParams.entries())he(P,g)&&w.push(P);let q=new Set;for(let P of w)q.has(P)||(q.add(P),d.searchParams.delete(P),y.push(P));let C=d.toString();return{cleanUrl:C,removedCount:y.length,removedParams:y,changed:y.length>0&&C!==x}}var ue=10*1024*1024,ge=/\.(svg|png|jpe?g|webp|ico|gif|bmp)$/i,fe=[{label:"Rounded",value:"rounded"},{label:"Dots",value:"dots"},{label:"Classy",value:"classy-rounded"},{label:"Square",value:"square"},{label:"Extra round",value:"extra-rounded"}],me=[{label:"Auto (match QR)",value:"auto"},{label:"Circle",value:"circle"},{label:"Rounded",value:"rounded"},{label:"Square",value:"square"}],ve=[{label:"White",color:"#ffffff"},{label:"Dark",color:"#090d16"},{label:"Transparent",color:"transparent"}],It=[.2,.26,.34,.4,.5],wt={H:"High (30% recovery)",Q:"Quartile (25% recovery)",M:"Medium (15% recovery)",L:"Low (7% recovery)"},be=`
  * {
    box-sizing: border-box;
    font-family: ${$t};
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
`;function we(){let{svg:x,strokeUrl:d}=Nt("extools-qr-hgrad"),g=[["3","3","5.5","5.5","1.2"],["11.5","3","5.5","5.5","1.2"],["3","11.5","5.5","5.5","1.2"]];for(let[w,q,C,P,X]of g)x.appendChild(ft("rect",{x:w,y:q,width:C,height:P,rx:X,stroke:d,"stroke-width":"1.6"}));let y=[["12.2","12.2"],["15.5","12.2"],["12.2","15.5"],["15.5","15.5"]];for(let[w,q]of y)x.appendChild(ft("circle",{cx:w,cy:q,r:"1.1",fill:d}));return x}function xe(x,d){let g=URL.createObjectURL(x),y=document.createElement("a");y.href=g,y.download=d,y.style.display="none",document.body.appendChild(y),y.click(),y.remove(),window.setTimeout(()=>{try{URL.revokeObjectURL(g)}catch{}},5e3)}var _t=class{constructor(d){this.opts=d;this.data=d.initialData.trim().slice(0,2e3)||"https://example.com",this.mount()}data;size=320;isGradient=!0;singleColor="#ffffff";color1="#a3e635";color2="#2dd4bf";isRounded=!0;dotType="rounded";errorCorrection="H";rawLogoUrl="";processedLogoUrl="";logoFileName="";logoSize=.26;logoMargin=4;logoShape="auto";logoBgColor="#ffffff";logoBgPadding=10;hideDotsBehindLogo=!0;presets=[];qrInstance=null;logoProcessSeq=0;logoUploadSeq=0;statusTimer=null;copyTimer=null;updateRafId=null;onKeyDownBound=null;disposed=!1;qrMountEl;previewMetaEl;statusEl;cleanLinkBtn;payloadInput;ecSelect;ecReadout;gradCheckbox;colorWrap;dotButtons=new Map;sizeSlider;sizeReadout;logoAreaEl;presetsWrapEl;presetsSectionEl;copyBtn;mount(){let d=document.createElement("style");d.textContent=be,this.opts.container.appendChild(d);let g=document.createElement("div");g.className=`qr-backdrop${this.opts.standalone?" standalone":""}`,this.opts.standalone||g.addEventListener("click",m=>{m.target===g&&this.close()});let y=document.createElement("div");y.className="qr-shell",y.setAttribute("role","dialog"),y.setAttribute("aria-label","QR code generator");let w=document.createElement("div");w.className="qr-topbar";let q=document.createElement("div");q.className="qr-title-group";let C=document.createElement("div");C.className="qr-logo-badge",C.appendChild(we());let P=document.createElement("div"),X=document.createElement("h2");X.className="qr-title",X.textContent="QR code generator";let j=document.createElement("div");j.className="qr-subtitle",j.textContent="Custom logos, gradients, patterns, presets, and PNG or SVG export",P.appendChild(X),P.appendChild(j),q.appendChild(C),q.appendChild(P);let K=document.createElement("div");K.className="qr-top-actions";let F=document.createElement("button");if(F.type="button",F.className="qr-btn qr-btn-sm",F.textContent="Save preset",F.addEventListener("click",()=>{this.handleSavePreset()}),K.appendChild(F),!this.opts.standalone){let m=document.createElement("button");m.type="button",m.className="qr-close-btn",m.setAttribute("aria-label","Close"),m.textContent="\xD7",m.addEventListener("click",()=>this.close()),K.appendChild(m)}w.appendChild(q),w.appendChild(K),y.appendChild(w);let I=document.createElement("div");I.className="qr-body";let A=document.createElement("div");A.className="qr-controls";let Y=document.createElement("div");Y.className="qr-sec";let W=document.createElement("div");W.className="qr-sec-head";let U=document.createElement("label");U.className="qr-label",U.textContent="Payload (URL or text)",this.cleanLinkBtn=document.createElement("button"),this.cleanLinkBtn.type="button",this.cleanLinkBtn.className="qr-inline-link",this.cleanLinkBtn.textContent="Strip tracking params",this.cleanLinkBtn.addEventListener("click",()=>{let m=qt(this.data);m.changed&&(this.data=m.cleanUrl,this.payloadInput.value=this.data,this.updateCleanLinkHint(),this.updateQr(),this.flashStatus(`Removed ${m.removedCount} tracker${m.removedCount===1?"":"s"}`))}),W.appendChild(U),W.appendChild(this.cleanLinkBtn),this.payloadInput=document.createElement("input"),this.payloadInput.type="text",this.payloadInput.className="qr-input",this.payloadInput.maxLength=2e3,this.payloadInput.value=this.data,this.payloadInput.placeholder="https://example.com",this.payloadInput.addEventListener("input",()=>{this.data=this.payloadInput.value.slice(0,2e3),this.updateCleanLinkHint(),this.updateQr()}),Y.appendChild(W),Y.appendChild(this.payloadInput),A.appendChild(Y);let Q=document.createElement("div");Q.className="qr-sec";let J=document.createElement("div");J.className="qr-sec-head";let tt=document.createElement("span");tt.className="qr-label",tt.textContent="Center logo / SVG",J.appendChild(tt),Q.appendChild(J),this.logoAreaEl=document.createElement("div"),this.logoAreaEl.className="qr-card-sub",Q.appendChild(this.logoAreaEl),A.appendChild(Q);let nt=document.createElement("div");nt.className="qr-sec";let lt=document.createElement("div");lt.className="qr-sec-head";let ht=document.createElement("label");ht.className="qr-label",ht.textContent="Error correction level",this.ecReadout=document.createElement("span"),this.ecReadout.className="qr-hint qr-hint-teal",this.ecReadout.textContent=wt[this.errorCorrection],lt.appendChild(ht),lt.appendChild(this.ecReadout),this.ecSelect=document.createElement("select"),this.ecSelect.className="qr-select";let ut=[["H","High (H - 30% recovery, best for logos)"],["Q","Quartile (Q - 25% recovery)"],["M","Medium (M - 15% recovery)"],["L","Low (L - 7% recovery, no logo)"]];for(let[m,k]of ut){let R=document.createElement("option");R.value=m,R.textContent=k,this.ecSelect.appendChild(R)}this.ecSelect.value=this.errorCorrection,this.ecSelect.addEventListener("change",()=>{this.errorCorrection=this.ecSelect.value,this.ecReadout.textContent=wt[this.errorCorrection],this.updateQr()}),nt.appendChild(lt),nt.appendChild(this.ecSelect),A.appendChild(nt);let ct=document.createElement("div");ct.className="qr-sec";let at=document.createElement("div");at.className="qr-sec-head";let pt=document.createElement("span");pt.className="qr-label",pt.textContent="QR pattern colors";let it=document.createElement("label");it.className="qr-check-row",this.gradCheckbox=document.createElement("input"),this.gradCheckbox.type="checkbox",this.gradCheckbox.checked=this.isGradient,this.gradCheckbox.addEventListener("change",()=>{this.isGradient=this.gradCheckbox.checked,this.renderColorPickers(),this.updateQr()});let u=document.createElement("span");u.textContent="Use gradient",it.appendChild(this.gradCheckbox),it.appendChild(u),at.appendChild(pt),at.appendChild(it),this.colorWrap=document.createElement("div"),this.colorWrap.className="qr-color-row",ct.appendChild(at),ct.appendChild(this.colorWrap),A.appendChild(ct);let p=document.createElement("div");p.className="qr-sec";let l=document.createElement("span");l.className="qr-label",l.textContent="Dot pattern style";let e=document.createElement("div");e.className="qr-chip-row";for(let m of fe){let k=document.createElement("button");k.type="button",k.className=`qr-chip${m.value===this.dotType?" active":""}`,k.textContent=m.label,k.addEventListener("click",()=>{this.dotType=m.value,this.isRounded=m.value!=="square",this.syncDotButtons(),this.reprocessLogoAndUpdate()}),this.dotButtons.set(m.value,k),e.appendChild(k)}p.appendChild(l),p.appendChild(e),A.appendChild(p);let t=document.createElement("div");t.className="qr-sec";let o=document.createElement("div");o.className="qr-sec-head";let n=document.createElement("label");n.className="qr-label",n.textContent="Export resolution",this.sizeReadout=document.createElement("span"),this.sizeReadout.className="qr-hint qr-hint-teal",this.sizeReadout.textContent=`${this.size} \xD7 ${this.size} px`,o.appendChild(n),o.appendChild(this.sizeReadout),this.sizeSlider=document.createElement("input"),this.sizeSlider.type="range",this.sizeSlider.className="qr-range",this.sizeSlider.min="200",this.sizeSlider.max="2000",this.sizeSlider.step="40",this.sizeSlider.value=String(this.size),this.sizeSlider.addEventListener("input",()=>{this.size=Number(this.sizeSlider.value)||320,this.sizeReadout.textContent=`${this.size} \xD7 ${this.size} px`}),this.sizeSlider.addEventListener("change",()=>{this.updateQr()}),t.appendChild(o),t.appendChild(this.sizeSlider),A.appendChild(t),this.presetsSectionEl=document.createElement("div"),this.presetsSectionEl.className="qr-sec";let r=document.createElement("span");r.className="qr-label",r.textContent="Saved presets",this.presetsWrapEl=document.createElement("div"),this.presetsWrapEl.className="qr-presets-grid",this.presetsSectionEl.appendChild(r),this.presetsSectionEl.appendChild(this.presetsWrapEl),A.appendChild(this.presetsSectionEl);let s=document.createElement("div");s.className="qr-preview-col";let b=document.createElement("div");b.className="qr-preview-box",this.qrMountEl=document.createElement("div"),this.qrMountEl.className="qr-canvas-mount",b.appendChild(this.qrMountEl),this.previewMetaEl=document.createElement("div"),this.previewMetaEl.className="qr-preview-meta";let v=document.createElement("div");v.className="qr-export-grid";let S=document.createElement("button");S.type="button",S.className="qr-btn qr-btn-primary",S.textContent="Download PNG",S.addEventListener("click",()=>void this.handleDownload("png"));let _=document.createElement("button");if(_.type="button",_.className="qr-btn",_.textContent="Download SVG",_.addEventListener("click",()=>void this.handleDownload("svg")),this.copyBtn=document.createElement("button"),this.copyBtn.type="button",this.copyBtn.className="qr-btn",this.copyBtn.textContent="Copy PNG",this.copyBtn.addEventListener("click",()=>void this.handleCopyPng()),v.appendChild(S),v.appendChild(_),v.appendChild(this.copyBtn),this.opts.onSendToDock){let m=document.createElement("button");m.type="button",m.className="qr-btn",m.textContent="Add to PNG dock",m.addEventListener("click",()=>void this.handleSendToDock()),v.appendChild(m)}else this.copyBtn.classList.add("qr-btn-full");this.statusEl=document.createElement("div"),this.statusEl.className="qr-status-toast",this.statusEl.setAttribute("aria-live","polite"),s.appendChild(b),s.appendChild(this.previewMetaEl),s.appendChild(v),s.appendChild(this.statusEl),I.appendChild(A),I.appendChild(s),y.appendChild(I);let E=document.createElement("div");E.className="qr-accent-line",y.appendChild(E),g.appendChild(y),this.opts.container.appendChild(g),this.updateCleanLinkHint(),this.renderColorPickers(),this.renderLogoControls(),this.initQrInstance(),Dt().then(m=>{this.disposed||(this.presets=m,this.renderPresets())}),this.opts.standalone||(this.onKeyDownBound=m=>{m.key==="Escape"&&(m.preventDefault(),this.close())},window.addEventListener("keydown",this.onKeyDownBound,!0))}updateCleanLinkHint(){let d=qt(this.data);this.cleanLinkBtn.style.display=d.changed?"inline-block":"none"}syncDotButtons(){for(let[d,g]of this.dotButtons)g.classList.toggle("active",d===this.dotType)}renderColorPickers(){this.colorWrap.textContent="";let d=(g,y,w)=>{let q=document.createElement("div");q.className="qr-color-box";let C=document.createElement("input");C.type="color",C.className="qr-color-input",C.value=g,C.title=y;let P=document.createElement("span");return P.className="qr-color-hex",P.textContent=g.toLowerCase(),C.addEventListener("input",()=>{P.textContent=C.value.toLowerCase(),w(C.value)}),q.appendChild(C),q.appendChild(P),q};this.isGradient?(this.colorWrap.appendChild(d(this.color1,"Gradient start color",g=>{this.color1=g,this.updateQr()})),this.colorWrap.appendChild(d(this.color2,"Gradient end color",g=>{this.color2=g,this.updateQr()}))):this.colorWrap.appendChild(d(this.singleColor,"Pattern color",g=>{this.singleColor=g,this.updateQr()}))}renderLogoControls(){this.logoAreaEl.textContent="";let d=document.createElement("input");if(d.type="file",d.accept=".svg,.png,.jpg,.jpeg,.webp,.ico",d.className="qr-hidden-input",d.addEventListener("change",()=>{let o=d.files?.[0];o&&this.handleLogoFile(o),d.value=""}),this.logoAreaEl.appendChild(d),!this.rawLogoUrl){let o=document.createElement("div");o.className="qr-dropzone",o.tabIndex=0,o.setAttribute("role","button");let n=document.createElement("div");n.className="qr-dropzone-title",n.textContent="Click or drop an SVG or image logo";let r=document.createElement("div");r.className="qr-dropzone-sub",r.textContent="Supports .svg, .png, .jpg, .webp (sanitized locally)",o.appendChild(n),o.appendChild(r),o.addEventListener("click",()=>d.click()),o.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),d.click())}),o.addEventListener("dragover",s=>{s.preventDefault(),o.classList.add("dragging")}),o.addEventListener("dragleave",()=>{o.classList.remove("dragging")}),o.addEventListener("drop",s=>{s.preventDefault(),o.classList.remove("dragging");let b=s.dataTransfer?.files?.[0];b&&this.handleLogoFile(b)}),this.logoAreaEl.appendChild(o);return}let g=document.createElement("div");g.className="qr-logo-row";let y=document.createElement("img");y.className=`qr-logo-thumb${this.logoShape==="circle"||this.logoShape==="auto"&&this.dotType==="dots"?" round":""}`,y.src=this.processedLogoUrl||this.rawLogoUrl,y.alt="Center logo preview";let w=document.createElement("div");w.className="qr-logo-meta";let q=document.createElement("div");q.className="qr-logo-name",q.textContent=this.logoFileName||"Custom logo";let C=document.createElement("div");C.className="qr-logo-status",C.textContent="Auto-shaped to QR roundness",w.appendChild(q),w.appendChild(C);let P=document.createElement("button");P.type="button",P.className="qr-btn qr-btn-sm",P.textContent="Change",P.addEventListener("click",()=>d.click());let X=document.createElement("button");X.type="button",X.className="qr-btn qr-btn-sm",X.textContent="Remove",X.addEventListener("click",()=>this.removeLogo()),g.appendChild(y),g.appendChild(w),g.appendChild(P),g.appendChild(X),this.logoAreaEl.appendChild(g);let j=document.createElement("div");j.className="qr-sec";let K=document.createElement("span");K.className="qr-hint",K.textContent="Logo corner roundness";let F=document.createElement("div");F.className="qr-chip-row";for(let o of me){let n=document.createElement("button");n.type="button",n.className=`qr-chip${o.value===this.logoShape?" active":""}`,n.textContent=o.label,n.addEventListener("click",()=>{this.logoShape=o.value,this.reprocessLogoAndUpdate(!0)}),F.appendChild(n)}j.appendChild(K),j.appendChild(F),this.logoAreaEl.appendChild(j);let I=document.createElement("div");I.className="qr-sec";let A=document.createElement("span");A.className="qr-hint",A.textContent="Logo background badge";let Y=document.createElement("div");Y.className="qr-chip-row";for(let o of ve){let n=document.createElement("button");n.type="button",n.className=`qr-chip${this.logoBgColor===o.color?" active":""}`,n.textContent=o.label,n.addEventListener("click",()=>{this.logoBgColor=o.color,this.reprocessLogoAndUpdate(!0)}),Y.appendChild(n)}if(this.logoBgColor!=="transparent"){let o=document.createElement("input");o.type="color",o.className="qr-color-input",o.value=this.logoBgColor.startsWith("#")?this.logoBgColor:"#ffffff",o.title="Custom badge color",o.addEventListener("input",()=>{this.logoBgColor=o.value,this.reprocessLogoAndUpdate(!1)}),Y.appendChild(o)}I.appendChild(A),I.appendChild(Y),this.logoAreaEl.appendChild(I);let W=document.createElement("div");W.className="qr-sec";let U=document.createElement("div");U.className="qr-sec-head";let Q=document.createElement("span");Q.className="qr-hint",Q.textContent="Logo size";let J=document.createElement("span");J.className="qr-hint qr-hint-teal",J.textContent=`${Math.round(this.logoSize*100)}%`,U.appendChild(Q),U.appendChild(J);let tt=document.createElement("input");tt.type="range",tt.className="qr-range",tt.min="0.10",tt.max="0.55",tt.step="0.01",tt.value=String(this.logoSize);let nt=document.createElement("div"),lt=()=>{J.textContent=`${Math.round(this.logoSize*100)}%`,nt.className=`qr-hint${this.logoSize>.35?" qr-hint-warn":""}`,nt.textContent=this.logoSize>.35?"Large logo (>35%): keep payload short for reliable scanning.":"Standard range (20 to 34%): optimal for instant camera scanning."},ht=document.createElement("div");ht.className="qr-chip-row";let ut=[],ct=()=>{It.forEach((o,n)=>{ut[n]?.classList.toggle("active",Math.abs(this.logoSize-o)<.01)})};for(let o of It){let n=document.createElement("button");n.type="button",n.className="qr-chip",n.textContent=`${Math.round(o*100)}%`,n.addEventListener("click",()=>{this.logoSize=o,tt.value=String(o),lt(),ct(),this.updateQr()}),ut.push(n),ht.appendChild(n)}tt.addEventListener("input",()=>{this.logoSize=parseFloat(tt.value)||.26,lt(),ct(),this.updateQr()}),lt(),ct(),W.appendChild(U),W.appendChild(tt),W.appendChild(ht),W.appendChild(nt),this.logoAreaEl.appendChild(W);let at=document.createElement("div");at.className="qr-sec";let pt=document.createElement("div");pt.className="qr-sec-head";let it=document.createElement("span");it.className="qr-hint",it.textContent="Logo safe margin";let u=document.createElement("span");u.className="qr-hint qr-hint-teal",u.textContent=`${this.logoMargin}px`,pt.appendChild(it),pt.appendChild(u);let p=document.createElement("input");p.type="range",p.className="qr-range",p.min="0",p.max="16",p.step="1",p.value=String(this.logoMargin),p.addEventListener("input",()=>{this.logoMargin=parseInt(p.value,10)||0,u.textContent=`${this.logoMargin}px`,this.updateQr()}),at.appendChild(pt),at.appendChild(p),this.logoAreaEl.appendChild(at);let l=document.createElement("label");l.className="qr-check-row";let e=document.createElement("input");e.type="checkbox",e.checked=this.hideDotsBehindLogo,e.addEventListener("change",()=>{this.hideDotsBehindLogo=e.checked,this.updateQr()});let t=document.createElement("span");t.textContent="Clear QR dots behind logo (recommended)",l.appendChild(e),l.appendChild(t),this.logoAreaEl.appendChild(l)}handleLogoFile(d){if(d.size===0||d.size>ue){this.flashStatus("Logo file must be under 10 mb");return}let g=d.type==="image/svg+xml"||d.name.toLowerCase().endsWith(".svg");if(!(g||d.type.startsWith("image/")||ge.test(d.name))){this.flashStatus("Unsupported logo format");return}let w=++this.logoUploadSeq;if(this.revokeRawLogoUrl(),this.logoFileName=d.name||"custom_logo",g){let q=new FileReader;q.onload=()=>{if(this.disposed||w!==this.logoUploadSeq)return;let C=zt(String(q.result||""));if(!C){this.flashStatus("Could not parse SVG file");return}this.revokeRawLogoUrl();let P=new Blob([C],{type:"image/svg+xml"});this.rawLogoUrl=URL.createObjectURL(P),this.errorCorrection="H",this.ecSelect.value="H",this.ecReadout.textContent=wt.H,this.reprocessLogoAndUpdate(!0)},q.onerror=()=>{this.disposed||w!==this.logoUploadSeq||this.flashStatus("Could not read SVG file")},q.readAsText(d);return}this.rawLogoUrl=URL.createObjectURL(d),this.errorCorrection="H",this.ecSelect.value="H",this.ecReadout.textContent=wt.H,this.reprocessLogoAndUpdate(!0)}removeLogo(){this.logoUploadSeq++,this.revokeRawLogoUrl(),this.processedLogoUrl="",this.logoFileName="",this.renderLogoControls(),this.updateQr()}revokeRawLogoUrl(){if(this.rawLogoUrl&&this.rawLogoUrl.startsWith("blob:"))try{URL.revokeObjectURL(this.rawLogoUrl)}catch{}this.rawLogoUrl=""}async reprocessLogoAndUpdate(d=!1){let g=++this.logoProcessSeq;if(!this.rawLogoUrl){this.processedLogoUrl="",this.updateQr();return}let y=await Pt({rawLogoUrl:this.rawLogoUrl,logoShape:this.logoShape,logoBgColor:this.logoBgColor,logoBgPadding:this.logoBgPadding,dotType:this.dotType});this.disposed||g!==this.logoProcessSeq||(this.processedLogoUrl=y,d&&this.renderLogoControls(),this.updateQr())}buildCurrentOptions(d){return Rt({size:d??this.size,data:this.data,processedLogoUrl:this.processedLogoUrl,errorCorrection:this.errorCorrection,hideDotsBehindLogo:this.hideDotsBehindLogo,logoSize:this.logoSize,logoMargin:this.logoMargin,dotType:this.dotType,isGradient:this.isGradient,color1:this.color1,color2:this.color2,singleColor:this.singleColor,isRounded:this.isRounded,bgColor:"transparent"})}initQrInstance(){let d=Math.min(this.size,360);try{this.qrInstance=new kt.default(this.buildCurrentOptions(d)),this.qrMountEl.textContent="",this.qrInstance.append(this.qrMountEl)}catch{this.flashStatus("Payload too long for this error correction level")}this.updatePreviewMeta()}updateQr(){this.disposed||!this.qrInstance||(this.updateRafId!==null&&window.cancelAnimationFrame(this.updateRafId),this.updateRafId=window.requestAnimationFrame(()=>{if(this.updateRafId=null,this.disposed||!this.qrInstance)return;let d=Math.min(this.size,360);try{this.qrInstance.update(this.buildCurrentOptions(d))}catch{this.flashStatus("Payload too long for this error correction level")}this.updatePreviewMeta()}))}updatePreviewMeta(){this.previewMetaEl.textContent="";let d=document.createTextNode("Error correction: "),g=document.createElement("strong");g.textContent=`${this.errorCorrection} (${wt[this.errorCorrection].split("(")[1]?.replace(")","")||""})`,this.previewMetaEl.appendChild(d),this.previewMetaEl.appendChild(g),this.rawLogoUrl&&this.previewMetaEl.appendChild(document.createTextNode(" \xB7 Logo active"))}async renderExportBlob(d){let y=await new kt.default(this.buildCurrentOptions(this.size)).getRawData(d);return y?y instanceof Blob?y:new Blob([new Uint8Array(y)],{type:d==="svg"?"image/svg+xml":"image/png"}):null}async handleDownload(d){try{let g=await this.renderExportBlob(d);if(!g){this.flashStatus("Could not render QR code");return}let y=`extools_qr_${this.size}px.${d}`;xe(g,y),this.flashStatus(`Saved ${y}`)}catch{this.flashStatus("Download failed")}}async handleCopyPng(){try{let d=await this.renderExportBlob("png");if(!d){this.flashStatus("Could not render PNG");return}if(typeof navigator<"u"&&navigator.clipboard&&typeof ClipboardItem<"u"){await navigator.clipboard.write([new ClipboardItem({"image/png":d})]),this.copyBtn.textContent="Copied!",this.flashStatus(`Copied ${this.size} \xD7 ${this.size} PNG to clipboard`),this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copyTimer=null,this.disposed||(this.copyBtn.textContent="Copy PNG")},1800);return}this.flashStatus("Clipboard image write unavailable")}catch{this.flashStatus("Clipboard write blocked on this page")}}async handleSendToDock(){if(this.opts.onSendToDock)try{let d=await this.renderExportBlob("png");if(!d)return;let g=await Ot(d);this.opts.onSendToDock(g,`extools_qr_${this.size}px.png`),this.flashStatus("Added QR code to top-right PNG dock")}catch{this.flashStatus("Could not add to PNG dock")}}async handleSavePreset(){let d={id:`qr_${Date.now().toString(36)}`,isGradient:this.isGradient,singleColor:this.singleColor,color1:this.color1,color2:this.color2,isRounded:this.isRounded,dotType:this.dotType};this.presets=[d,...this.presets].slice(0,16),this.renderPresets(),await St(this.presets),this.flashStatus("Preset saved")}renderPresets(){this.presetsWrapEl.textContent="",this.presetsSectionEl.style.display=this.presets.length>0?"flex":"none";for(let d of this.presets){let g=document.createElement("div");g.className="qr-preset-item";let y=document.createElement("button");y.type="button",y.className="qr-preset-swatch",y.title="Apply preset",y.style.borderRadius=d.isRounded?"50%":"5px",y.style.background=d.isGradient?`linear-gradient(135deg, ${d.color1}, ${d.color2})`:d.singleColor,y.addEventListener("click",()=>{this.isGradient=d.isGradient,this.singleColor=d.singleColor,this.color1=d.color1,this.color2=d.color2,this.isRounded=d.isRounded,this.dotType=d.dotType,this.gradCheckbox.checked=this.isGradient,this.renderColorPickers(),this.syncDotButtons(),this.reprocessLogoAndUpdate(!!this.rawLogoUrl),this.flashStatus("Preset applied")});let w=document.createElement("button");w.type="button",w.className="qr-preset-del",w.title="Delete preset",w.setAttribute("aria-label","Delete preset"),w.textContent="\xD7",w.addEventListener("click",()=>{this.presets=this.presets.filter(q=>q.id!==d.id),this.renderPresets(),St(this.presets)}),g.appendChild(y),g.appendChild(w),this.presetsWrapEl.appendChild(g)}}flashStatus(d){this.statusEl.textContent=d,this.statusTimer!==null&&window.clearTimeout(this.statusTimer),this.statusTimer=window.setTimeout(()=>{this.statusTimer=null,this.disposed||(this.statusEl.textContent="")},2600)}close(){this.dispose(),this.opts.onClose?.()}dispose(){if(!this.disposed){if(this.disposed=!0,this.logoUploadSeq++,this.logoProcessSeq++,this.statusTimer!==null&&(window.clearTimeout(this.statusTimer),this.statusTimer=null),this.copyTimer!==null&&(window.clearTimeout(this.copyTimer),this.copyTimer=null),this.updateRafId!==null&&(window.cancelAnimationFrame(this.updateRafId),this.updateRafId=null),this.onKeyDownBound&&(window.removeEventListener("keydown",this.onKeyDownBound,!0),this.onKeyDownBound=null),this.revokeRawLogoUrl(),this.processedLogoUrl="",this.qrMountEl){for(let d of Array.from(this.qrMountEl.querySelectorAll("canvas")))d.width=0,d.height=0;this.qrMountEl.textContent=""}this.qrInstance=null}}};var Ut=document.getElementById("qrRoot");if(Ut){let g=(new URLSearchParams(window.location.search).get("data")||"").trim().slice(0,2e3)||"https://example.com",y=new _t({container:Ut,initialData:g,standalone:!0});window.addEventListener("pagehide",()=>y.dispose(),{once:!0})}
