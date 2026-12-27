/*
苇原   /   ASHINA
第一人称三维漫步作品
场景布局、建筑建模、芦穗、旗帜纹样、状态变化与操作界面为本项目制作。未使用《只狼》的原版游戏模型、地图、人物、音乐或预渲染背景。游戏名称只用于说明灵感来源。作品与原游戏开发商无隶属关系。

技术与交互参考
Kōenji Station, Tokyo — norio，MIT
https://github.com/norio/tokyo-platform
参考了该项目的步行节奏、植被弯曲与画面合成思路。星体的流动曲面、折射光带、空间收缩与冲击波采用 WebGL 2 与 GLSL 实现。
Three.js r180，MIT
https://threejs.org/
两份 MIT 授权文本附后。

实拍贴图、三维扫描和天空
Poly Haven，CC0
https://polyhaven.com/license
https://polyhaven.com/a/evening_road_01_puresky
https://polyhaven.com/a/wasteland_clouds_puresky
https://polyhaven.com/a/qwantani_moonrise_puresky
https://polyhaven.com/a/brown_mud
https://polyhaven.com/a/rocky_trail
https://polyhaven.com/a/forrest_ground_01
https://polyhaven.com/a/mossy_rock
https://polyhaven.com/a/rock_face_03
https://polyhaven.com/a/bark_brown_02
https://polyhaven.com/a/weathered_brown_planks
https://polyhaven.com/a/pine_tree_01
https://polyhaven.com/a/namaqualand_cliff_02
https://polyhaven.com/a/mountainside
https://polyhaven.com/a/rock_face_02
https://polyhaven.com/a/rock_moss_set_01
https://polyhaven.com/a/rock_moss_set_02
岩壁及苔岩采用实景扫描网格，已经减面，压缩并将环境光遮蔽烘焙进贴图。
云层取自 HDR 天空，用作着色器采样。纹理已压缩，松针由树枝图集取样。

月面
NASA’s Scientific Visualization Studio, CGI Moon Kit
NASA / GSFC / Arizona State University，LROC WAC
https://svs.gsfc.nasa.gov/4720/

地形
日本上高地周边高程栅格经重采样、旋转和比例调整用于远山。取自 Mapzen Terrain Tiles / AWS Open Data，Terrarium，z12 x3612–3615 y1603–1606。
Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.
Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration.
https://registry.opendata.aws/terrain-tiles/
https://github.com/tilezen/joerd/blob/master/docs/attribution.md

自然录音
以下源文件均在 Freesound 标注 CC0。项目从中选取片段，剪辑、增益、变速和循环后在浏览器内按场景混音。
林间风声 / Anya_Media
https://freesound.org/people/Anya_Media/sounds/523389/
草径脚步 / Simonus18
https://freesound.org/people/Simonus18/sounds/529692/
远雷 / LordFluffeh
https://freesound.org/people/LordFluffeh/sounds/812185/
篝火 / myLoop
https://freesound.org/people/myLoop/sounds/852107/
https://creativecommons.org/publicdomain/zero/1.0/


The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

MIT License

Copyright (c) 2026 norio

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const {MEDIA,SCANS}=ASHINA;
(()=>{var Gf=Object.defineProperty;var Wf=(i,e,t)=>e in i?Gf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Hn=(i,e,t)=>Wf(i,typeof e!="symbol"?e+"":e,t);var Wh=0,hc=1,qh=2;var uc=1,Xh=2,ni=3,Yn=0,jt=1,Rn=2,Mi=0,os=1,ii=2,fc=3,dc=4,Yh=5,Fi=100,Zh=101,Jh=102,$h=103,Kh=104,jh=200,Qh=201,eu=202,tu=203,Va=204,Ha=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,ho=0,ps=1,uo=2,ls=3,fo=4,po=5,mo=6,go=7,pc=0,uu=1,fu=2,Si=0,du=1,pu=2,mu=3,gu=4,vu=5,xu=6,_u=7;var mc=300,ms=301,gs=302,vo=303,xo=304,Xr=306,Oi=1e3,Qn=1001,Ga=1002,yn=1003,yu=1004;var Yr=1005;var dn=1006,_o=1007;var Gi=1008,gc=1008,Pn=1009,vc=1010,xc=1011,Qs=1012,yo=1013,In=1014,si=1015,Wi=1016,bo=1017,Mo=1018,er=1020,_c=35902,yc=35899,bc=1021,Mc=1022,pn=1023,Gs=1026,tr=1027,Zr=1028,So=1029,Sc=1030,wo=1031;var To=1033,Jr=33776,$r=33777,Kr=33778,jr=33779,Ao=35840,Eo=35841,Co=35842,Ro=35843,Po=36196,Io=37492,Lo=37496,Do=37808,Uo=37809,No=37810,Fo=37811,Oo=37812,zo=37813,Bo=37814,ko=37815,Vo=37816,Ho=37817,Go=37818,Wo=37819,qo=37820,Xo=37821,Yo=36492,Zo=36494,Jo=36495,$o=36283,Ko=36284,jo=36285,Qo=36286;var Ir=2300,Wa=2301,Ba=2302,sc=2400,rc=2401,ac=2402;var bu=3200,Mu=3201;var Su=0,wu=1,wi="",An="srgb",xi="srgb-linear",Lr="linear",bt="srgb";var rs=7680;var oc=519,Tu=512,Au=513,Eu=514,wc=515,Cu=516,Ru=517,Pu=518,Iu=519,lc=35044;var Tc="300 es",Xn=2e3,Dr=2001;var _i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,qa=180/Math.PI;function Qr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function qf(i,e){return(i%e+e)%e}function Dl(i,e,t){return(1-t)*i+t*e}function Ar(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==p||u!==g){let m=1-o,d=c*f+l*p+u*g+h*v,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,d*_);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let x=o*_;if(c=c*m+f*x,l=l*m+p*x,u=u*m+g*x,h=h*m+v*x,m===1-o){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-o*p,e[t+2]=l*g+u*p+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new G,Eh=new yi,tt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],y=s[4],x=s[7],T=s[2],E=s[5],A=s[8];return r[0]=a*v+o*_+c*T,r[3]=a*m+o*y+c*E,r[6]=a*d+o*x+c*A,r[1]=l*v+u*_+h*T,r[4]=l*m+u*y+h*E,r[7]=l*d+u*x+h*A,r[2]=f*v+p*_+g*T,r[5]=f*m+p*y+g*E,r[8]=f*d+p*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,g=t*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new tt;function Ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){let i=Ws("canvas");return i.style.display="block",i}var Ch={};function qs(i){i in Ch||(Ch[i]=!0,console.warn(i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var mt=Xf();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Ws("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yf=0,Xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fl(s[a].image)):r.push(Fl(s[a]))}else r=Fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zf=0,Ol=new G,an=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=dn,a=Gi,o=pn,c=Pn,l=i.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Qr(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oi:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oi:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=mc;an.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,T=(d+1)/2,E=(u+f)/4,A=(h+v)/4,I=(g+m)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=A/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=I/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new an(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ur=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ys=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ba.subVectors(this.max,Er),Ps.subVectors(e.a,Er),Is.subVectors(e.b,Er),Ls.subVectors(e.c,Er),Ri.subVectors(Is,Ps),Pi.subVectors(Ls,Is),ts.subVectors(Ps,Ls);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-ts.z,ts.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,ts.z,0,-ts.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-ts.y,ts.x,0];return!zl(t,Ps,Is,Ls,ba)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,Ps,Is,Ls,ba))?!1:(Ma.crossVectors(Ri,Pi),t=[Ma.x,Ma.y,Ma.z],zl(t,Ps,Is,Ls,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new G,new G,new G,new G,new G,new G,new G,new G],Gn=new G,ya=new zi,Ps=new G,Is=new G,Ls=new G,Ri=new G,Pi=new G,ts=new G,Er=new G,ba=new G,Ma=new G,ns=new G;function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Jf=new zi,Cr=new G,Bl=new G,Bi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Bl)),this.expandByPoint(Cr.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new G,kl=new G,Sa=new G,Ii=new G,Vl=new G,wa=new G,Hl=new G,Za=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kl.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(kl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),o=Ii.dot(this.direction),c=-Ii.dot(Sa),l=Ii.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kl).addScaledVector(Sa,f),p}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){Vl.subVectors(t,e),wa.subVectors(n,e),Hl.crossVectors(Vl,wa);let a=this.direction.dot(Hl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ii.subVectors(this.origin,e);let c=o*this.direction.dot(wa.crossVectors(Ii,wa));if(c<0)return null;let l=o*this.direction.dot(Vl.cross(Ii));if(l<0||c+l>a)return null;let u=-o*Ii.dot(Hl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,p,g,v,m)}set(e,t,n,s,r,a,o,c,l,u,h,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f-v*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=o*u,v=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,Kf)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Li.crossVectors(n,wn),Li.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Li.crossVectors(n,wn)),Li.normalize(),Ta.crossVectors(wn,Li),s[0]=Li.x,s[4]=Ta.x,s[8]=wn.x,s[1]=Li.y,s[5]=Ta.y,s[9]=wn.y,s[2]=Li.z,s[6]=Ta.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],y=n[7],x=n[11],T=n[15],E=s[0],A=s[4],I=s[8],M=s[12],b=s[1],R=s[5],D=s[9],N=s[13],O=s[2],k=s[6],H=s[10],Z=s[14],V=s[3],j=s[7],ne=s[11],le=s[15];return r[0]=a*E+o*b+c*O+l*V,r[4]=a*A+o*R+c*k+l*j,r[8]=a*I+o*D+c*H+l*ne,r[12]=a*M+o*N+c*Z+l*le,r[1]=u*E+h*b+f*O+p*V,r[5]=u*A+h*R+f*k+p*j,r[9]=u*I+h*D+f*H+p*ne,r[13]=u*M+h*N+f*Z+p*le,r[2]=g*E+v*b+m*O+d*V,r[6]=g*A+v*R+m*k+d*j,r[10]=g*I+v*D+m*H+d*ne,r[14]=g*M+v*N+m*Z+d*le,r[3]=_*E+y*b+x*O+T*V,r[7]=_*A+y*R+x*k+T*j,r[11]=_*I+y*D+x*H+T*ne,r[15]=_*M+y*N+x*Z+T*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*c*h-s*l*h-r*o*f+n*l*f+s*o*p-n*c*p)+v*(+t*c*p-t*l*f+r*a*f-s*a*p+s*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+n*a*p+r*o*u-n*l*u)+d*(-s*o*u-t*c*h+t*o*f+s*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],_=h*m*l-v*f*l+v*c*p-o*m*p-h*c*d+o*f*d,y=g*f*l-u*m*l-g*c*p+a*m*p+u*c*d-a*f*d,x=u*v*l-g*h*l+g*o*p-a*v*p-u*o*d+a*h*d,T=g*h*c-u*v*c-g*o*f+a*v*f+u*o*m-a*h*m,E=t*_+n*y+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=_*A,e[1]=(v*f*r-h*m*r-v*s*p+n*m*p+h*s*d-n*f*d)*A,e[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*d+n*c*d)*A,e[3]=(h*c*r-o*f*r-h*s*l+n*f*l+o*s*p-n*c*p)*A,e[4]=y*A,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*A,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*d-t*c*d)*A,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*p+t*c*p)*A,e[8]=x*A,e[9]=(g*h*r-u*v*r-g*n*p+t*v*p+u*n*d-t*h*d)*A,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*d+t*o*d)*A,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*p-t*o*p)*A,e[12]=T*A,e[13]=(u*v*s-g*h*s+g*n*f-t*v*f-u*n*m+t*h*m)*A,e[14]=(g*o*s-a*v*s-g*n*c+t*v*c+a*n*m-t*o*m)*A,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,g=r*h,v=a*u,m=a*h,d=o*h,_=c*l,y=c*u,x=c*h,T=n.x,E=n.y,A=n.z;return s[0]=(1-(v+d))*T,s[1]=(p+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(f+d))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+y)*A,s[9]=(m-_)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),a=Ds.set(s[4],s[5],s[6]).length(),o=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let l=1/r,u=1/a,h=1/o;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,t.setFromRotationMatrix(Wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Xn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Dr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Xn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Dr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ds=new G,Wn=new kt,$f=new G(0,0,0),Kf=new G(1,1,1),Li=new G,Ta=new G,wn=new G,Ih=new kt,Lh=new yi,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jf=0,Dh=new G,Us=new yi,pi=new kt,Aa=new G,Rr=new G,Qf=new G,ed=new yi,Uh=new G(1,0,0),Nh=new G(0,1,0),Fh=new G(0,0,1),Oh={type:"added"},td={type:"removed"},Ns={type:"childadded",child:null},Gl={type:"childremoved",child:null},On=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new ei,n=new yi,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new tt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Rr,Aa,this.up):pi.lookAt(Aa,Rr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(pi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Qf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};On.DEFAULT_UP=new G(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new G,mi=new G,Wl=new G,gi=new G,Fs=new G,Os=new G,zh=new G,ql=new G,Xl=new G,Yl=new G,Zl=new It,Jl=new It,$l=new It,Ni=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),mi.subVectors(n,t),Wl.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(mi),c=qn.dot(Wl),l=mi.dot(mi),u=mi.dot(Wl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Zl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),mi.subVectors(e,t),qn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,n),Os.subVectors(r,n),ql.subVectors(e,n);let c=Fs.dot(ql),l=Os.dot(ql);if(c<=0&&l<=0)return t.copy(n);Xl.subVectors(e,s);let u=Fs.dot(Xl),h=Os.dot(Xl);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Fs,a);Yl.subVectors(e,r);let p=Fs.dot(Yl),g=Os.dot(Yl);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Os,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return zh.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(zh,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=qf(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kl(a,r,e+1/3),this.g=Kl(a,r,e),this.b=Kl(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=Uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return mt.workingToColorSpace(sn.copy(this),e),Math.round(lt(sn.r*255,0,255))*65536+Math.round(lt(sn.g*255,0,255))*256+Math.round(lt(sn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=An){mt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Ea);let n=Dl(Di.h,Ea.h,t),s=Dl(Di.s,Ea.s,t),r=Dl(Di.l,Ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new xt;xt.NAMES=Uu;var nd=0,cs=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=os,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ha,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hs=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new G,Ca=new gt,id=0,_n=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var Fr=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var fn=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},sd=0,Fn=new kt,jl=new On,zs=new G,Tn=new zi,Pr=new zi,Zt=new G,zn=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ac(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(Tn.min,Pr.min),Tn.expandByPoint(Zt),Zt.addVectors(Tn.max,Pr.max),Tn.expandByPoint(Zt)):(Tn.expandByPoint(Pr.min),Tn.expandByPoint(Pr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Zt.fromBufferAttribute(o,l),c&&(zs.fromBufferAttribute(e,l),Zt.add(zs)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new G,c[I]=new G;let l=new G,u=new G,h=new G,f=new gt,p=new gt,g=new gt,v=new G,m=new G;function d(I,M,b){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[I].add(v),o[M].add(v),o[b].add(v),c[I].add(m),c[M].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,M=_.length;I<M;++I){let b=_[I],R=b.start,D=b.count;for(let N=R,O=R+D;N<O;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new G,x=new G,T=new G,E=new G;function A(I){T.fromBufferAttribute(s,I),E.copy(T);let M=o[I];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(E,M);let R=x.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,M=_.length;I<M;++I){let b=_[I],R=b.start,D=b.count;for(let N=R,O=R+D;N<O;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,h=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new _n(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bh=new kt,is=new Za,Ra=new Bi,kh=new G,Pa=new G,Ia=new G,La=new G,Ql=new G,Da=new G,Vh=new G,Ua=new G,Kt=class extends On{constructor(e=new zn,t=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Ql.fromBufferAttribute(h,e),a?Da.addScaledVector(Ql,u):Da.addScaledVector(Ql.sub(t),u))}t.add(Da)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Ra.containsPoint(is.origin)===!1&&(is.intersectSphere(Ra,kh)===null||is.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),is.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,T=y;x<T;x+=3){let E=o.getX(x),A=o.getX(x+1),I=o.getX(x+2);s=Na(this,d,e,n,l,u,h,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Na(this,a,e,n,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,T=y;x<T;x+=3){let E=x,A=x+1,I=x+2;s=Na(this,d,e,n,l,u,h,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=m,y=m+1,x=m+2;s=Na(this,a,e,n,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function rd(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Yn,o),c===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ua);return l<t.near||l>t.far?null:{distance:l,point:Ua.clone(),object:i}}function Na(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Pa),i.getVertexPosition(c,Ia),i.getVertexPosition(l,La);let u=rd(i,e,t,n,Pa,Ia,La,Vh);if(u){let h=new G;Ni.getBarycoord(Vh,Pa,Ia,La,h),s&&(u.uv=Ni.getInterpolatedAttribute(s,o,c,l,h,new gt)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,o,c,l,h,new gt)),a&&(u.normal=Ni.getInterpolatedAttribute(a,o,c,l,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new G,materialIndex:0};Ni.getNormal(Pa,Ia,La,f.normal),u.face=f,u.barycoord=h}return u}var Zs=class i extends zn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(h,2));function g(v,m,d,_,y,x,T,E,A,I,M){let b=x/A,R=T/I,D=x/2,N=T/2,O=E/2,k=A+1,H=I+1,Z=0,V=0,j=new G;for(let ne=0;ne<H;ne++){let le=ne*R-N;for(let xe=0;xe<k;xe++){let $e=xe*b-D;j[v]=$e*_,j[m]=le*y,j[d]=O,l.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[d]=E>0?1:-1,u.push(j.x,j.y,j.z),h.push(xe/A),h.push(1-ne/I),Z+=1}}for(let ne=0;ne<I;ne++)for(let le=0;le<A;le++){let xe=f+le+k*ne,$e=f+le+k*(ne+1),Ze=f+(le+1)+k*(ne+1),Ne=f+(le+1)+k*ne;c.push(xe,$e,Ne),c.push($e,Ze,Ne),V+=6}o.addGroup(p,V,M),p+=V,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function ad(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Nu={clone:vs,merge:on},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zr=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new G,Hh=new gt,Gh=new gt,rn=class extends zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Gh),t.subVectors(Gh,Hh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bs=-90,ks=1,Ja=class extends On{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Bs,ks,e,t);s.layers=this.layers,this.add(s);let r=new rn(Bs,ks,e,t);r.layers=this.layers,this.add(r);let a=new rn(Bs,ks,e,t);a.layers=this.layers,this.add(a);let o=new rn(Bs,ks,e,t);o.layers=this.layers,this.add(o);let c=new rn(Bs,ks,e,t);c.layers=this.layers,this.add(c);let l=new rn(Bs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Br=class extends an{constructor(e=[],t=ms,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zs(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Mi});r.uniforms.tEquirect.value=t;let a=new Kt(s,r),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=dn),new Ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},as=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new as;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var us=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $s=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,c,l=yn,u=yn,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends _n{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ec=new G,hd=new G,ud=new tt,jn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ec.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Bi,fd=new gt(.5,.5),Fa=new G,kr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],_=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-a,p-u,d-g,T-_).normalize(),s[1].setComponents(l+a,p+u,d+g,T+_).normalize(),s[2].setComponents(l+o,p+h,d+v,T+y).normalize(),s[3].setComponents(l-o,p-h,d-v,T-y).normalize(),n)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,p-f,d-m,T-x).normalize();else if(s[4].setComponents(l-c,p-f,d-m,T-x).normalize(),t===Xn)s[5].setComponents(l+c,p+f,d+m,T+x).normalize();else if(t===Dr)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=fd.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vr=class extends an{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class extends an{constructor(e,t,n=In,s,r,a,o=yn,c=yn,l,u=Gs,h=1){if(u!==Gs&&u!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ka=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new gt:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,c=new kt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(lt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(lt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Cc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Oa=new G,tc=new Cc,nc=new Cc,ic=new Cc,Ks=class extends Ka{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),l=Oa);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),tc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),nc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),ic.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),nc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ic.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(tc.calc(c),nc.calc(c),ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var bi=class i extends zn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let _=d*f-a;for(let y=0;y<l;y++){let x=y*h-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){let y=_+l*d,x=_+l*(d+1),T=_+1+l*(d+1),E=_+1+l*d;p.push(y,x,E),p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new fn(g,3)),this.setAttribute("normal",new fn(v,3)),this.setAttribute("uv",new fn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gr=class i extends zn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new G,f=new G,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,x=0;d===0&&a===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let E=T/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),h.y=e*Math.cos(a+y*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+x,1-y),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let y=u[d][_+1],x=u[d][_],T=u[d+1][_],E=u[d+1][_+1];(d!==0||a>0)&&p.push(y,x,E),(d!==n-1||c<Math.PI)&&p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new fn(g,3)),this.setAttribute("normal",new fn(v,3)),this.setAttribute("uv",new fn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ja=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function za(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eo=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:r=e,o=2*t-n;break;case ac:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rc:a=e,c=2*n-t;break;case ac:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+_*a[l+T]+y*a[c+T]+x*a[h+T];return r}},to=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},no=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&dd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Wa;var ki=class extends Cn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ir;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="color";var so=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="number";var ro=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)yi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ir;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="vector";var ka={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},oo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fu=new oo,js=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,lo=class extends js{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ka.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Vs.get(a);h===void 0&&(h=[],Vs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ws("img");function c(){u(),t&&t(this);let h=Vs.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ka.remove(`image:${e}`);let f=Vs.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(h)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ka.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var qr=class extends js{constructor(e){super(e)}load(e,t,n,s){let r=new an,a=new lo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ds=class extends zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Hi=class extends zn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var co=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rc="\\[\\]\\.:\\/",pd=new RegExp("["+Rc+"]","g"),Pc="[^"+Rc+"]",md="[^"+Rc.replace("\\.","")+"]",gd=/((?:WC+[\/:])*)/.source.replace("WC",Pc),vd=/(WCOD+)?/.source.replace("WCOD",md),xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),_d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),yd=new RegExp("^"+gd+vd+xd+_d+"$"),bd=["material","materials","bones","map"],cc=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pd,"")}static parseTrackName(e){let t=yd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=cc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);function Ic(i,e,t,n){let s=Md(n);switch(t){case bc:return i*e;case Zr:return i*e/s.components*s.byteLength;case So:return i*e/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case wo:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case To:return i*e*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ro:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yo:case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $o:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Md(i){switch(i){case Pn:case vc:return{byteLength:1,components:1};case Qs:case xc:case Wi:return{byteLength:2,components:1};case bo:case Mo:return{byteLength:2,components:4};case In:case yo:case si:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function of(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wd(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$d=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Up=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_m=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Im=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,n0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:Td,alphahash_pars_fragment:Ad,alphamap_fragment:Ed,alphamap_pars_fragment:Cd,alphatest_fragment:Rd,alphatest_pars_fragment:Pd,aomap_fragment:Id,aomap_pars_fragment:Ld,batching_pars_vertex:Dd,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:zd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:qd,color_pars_vertex:Xd,color_vertex:Yd,common:Zd,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:ep,colorspace_fragment:tp,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:vp,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:dp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:_p,lights_phong_fragment:yp,lights_phong_pars_fragment:bp,lights_physical_fragment:Mp,lights_physical_pars_fragment:Sp,lights_fragment_begin:wp,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Pp,map_fragment:Ip,map_pars_fragment:Lp,map_particle_fragment:Dp,map_particle_pars_fragment:Up,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Op,morphcolor_vertex:zp,morphnormal_vertex:Bp,morphtarget_pars_vertex:kp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Gp,normal_pars_fragment:Wp,normal_pars_vertex:qp,normal_vertex:Xp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Kp,opaque_fragment:jp,packing:Qp,premultiplied_alpha_fragment:em,project_vertex:tm,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:fm,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:vm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:ym,uv_pars_vertex:bm,uv_vertex:Mm,worldpos_vertex:Sm,background_vert:wm,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:Em,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Im,distanceRGBA_vert:Lm,distanceRGBA_frag:Dm,equirect_vert:Um,equirect_frag:Nm,linedashed_vert:Fm,linedashed_frag:Om,meshbasic_vert:zm,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:Vm,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:qm,meshphong_vert:Xm,meshphong_frag:Ym,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:$m,meshtoon_frag:Km,points_vert:jm,points_frag:Qm,shadow_vert:e0,shadow_frag:t0,sprite_vert:n0,sprite_frag:i0},me={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ri={basic:{uniforms:on([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:on([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xt(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:on([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:on([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:on([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new xt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:on([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:on([me.points,me.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:on([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:on([me.common,me.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:on([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:on([me.sprite,me.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:on([me.common,me.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:on([me.lights,me.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ri.physical={uniforms:on([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var el={r:0,b:0,g:0},xs=new ei,s0=new kt;function r0(i,e,t,n,s,r,a){let o=new xt(0),c=r===!0?0:1,l,u,h=null,f=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,T=g(y);T===null?d(o,c):T&&T.isColor&&(d(T,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===Xr)?(u===void 0&&(u=new Kt(new Zs(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:vs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xs.copy(x.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(xs)),u.material.toneMapped=mt.getTransfer(T.colorSpace)!==bt,(h!==T||f!==T.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Kt(new bi(2,2),new En({name:"BackgroundMaterial",uniforms:vs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(T.colorSpace)!==bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,x){y.getRGB(el,Ec(i)),n.buffers.color.setClear(el.r,el.g,el.b,x,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(o,c)},render:v,addToRenderList:m,dispose:_}}function a0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,R,D,N,O){let k=!1,H=h(N,D,R);r!==H&&(r=H,l(r.object)),k=p(b,N,D,O),k&&g(b,N,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(b,R,D,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,R,D){let N=D.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let k=O[R.id];k===void 0&&(k={},O[R.id]=k);let H=k[N];return H===void 0&&(H=f(c()),k[N]=H),H}function f(b){let R=[],D=[],N=[];for(let O=0;O<t;O++)R[O]=0,D[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function p(b,R,D,N){let O=r.attributes,k=R.attributes,H=0,Z=D.getAttributes();for(let V in Z)if(Z[V].location>=0){let ne=O[V],le=k[V];if(le===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),ne===void 0||ne.attribute!==le||le&&ne.data!==le.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(b,R,D,N){let O={},k=R.attributes,H=0,Z=D.getAttributes();for(let V in Z)if(Z[V].location>=0){let ne=k[V];ne===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));let le={};le.attribute=ne,ne&&ne.data&&(le.data=ne.data),O[V]=le,H++}r.attributes=O,r.attributesNum=H,r.index=N}function v(){let b=r.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function m(b){d(b,0)}function d(b,R){let D=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;D[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),O[b]!==R&&(i.vertexAttribDivisor(b,R),O[b]=R)}function _(){let b=r.newAttributes,R=r.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==b[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(b,R,D,N,O,k,H){H===!0?i.vertexAttribIPointer(b,R,D,O,k):i.vertexAttribPointer(b,R,D,N,O,k)}function x(b,R,D,N){v();let O=N.attributes,k=D.getAttributes(),H=R.defaultAttributeValues;for(let Z in k){let V=k[Z];if(V.location>=0){let j=O[Z];if(j===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let ne=j.normalized,le=j.itemSize,xe=e.get(j);if(xe===void 0)continue;let $e=xe.buffer,Ze=xe.type,Ne=xe.bytesPerElement,J=Ze===i.INT||Ze===i.UNSIGNED_INT||j.gpuType===yo;if(j.isInterleavedBufferAttribute){let Q=j.data,Me=Q.stride,ke=j.offset;if(Q.isInstancedInterleavedBuffer){for(let Ce=0;Ce<V.locationSize;Ce++)d(V.location+Ce,Q.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ce=0;Ce<V.locationSize;Ce++)y(V.location+Ce,le/V.locationSize,Ze,ne,Me*Ne,(ke+le/V.locationSize*Ce)*Ne,J)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)d(V.location+Q,j.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Q=0;Q<V.locationSize;Q++)y(V.location+Q,le/V.locationSize,Ze,ne,le*Ne,le/V.locationSize*Q*Ne,J)}}else if(H!==void 0){let ne=H[Z];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(V.location,ne);break;case 3:i.vertexAttrib3fv(V.location,ne);break;case 4:i.vertexAttrib4fv(V.location,ne);break;default:i.vertexAttrib1fv(V.location,ne)}}}}_()}function T(){I();for(let b in n){let R=n[b];for(let D in R){let N=R[D];for(let O in N)u(N[O].object),delete N[O];delete R[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let D in R){let N=R[D];for(let O in N)u(N[O].object),delete N[O];delete R[D]}delete n[b.id]}function A(b){for(let R in n){let D=n[R];if(D[b.id]===void 0)continue;let N=D[b.id];for(let O in N)u(N[O].object),delete N[O];delete D[b.id]}}function I(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function o0(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function l0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==si&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function c0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,y=_*4,x=d.clippingState||null;c.value=x,x=u(g,f,y,p);for(let T=0;T!==y;++T)x[T]=t[T];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==v;++y,x+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function h0(i){let e=new WeakMap;function t(a,o){return o===vo?a.mapping=ms:o===xo&&(a.mapping=gs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===vo||o===xo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new $a(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ir=4,Ou=[.125,.215,.35,.446,.526,.582],bs=20,Lc=new ds,zu=new xt,Dc=null,Uc=0,Nc=0,Fc=!1,ys=(1+Math.sqrt(5))/2,nr=1/ys,Bu=[new G(-ys,nr,0),new G(ys,nr,0),new G(-nr,0,ys),new G(nr,0,ys),new G(0,ys,-nr),new G(0,ys,nr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],u0=new G,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=u0}=r;Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Uc,Nc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Wi,format:pn,colorSpace:xi,depthBuffer:!1},s=ku(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ku(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(r)),this._blurMaterial=d0(r,e,t)}return s}_compileMaterial(e){let t=new Kt(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,n,s,r){let c=new rn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(zu),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new hs({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new Kt(new Zs,v),d=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,d=!0):(v.color.copy(zu),d=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let T=this._cubeSize;tl(s,x*T,y>2?T:0,T,T),h.setRenderTarget(s),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ms||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;tl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Lc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bu[(s-r-1)%Bu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Kt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*bs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let d=[],_=0;for(let A=0;A<bs;++A){let I=A/v,M=Math.exp(-I*I/2);d.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-ir?s-y+ir:0),E=4*(this._cubeSize-x);tl(t,T,E,3*x,2*x),c.setRenderTarget(t),c.render(h,Lc)}};function f0(i){let e=[],t=[],n=[],s=i,r=i-ir+1+Ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-ir?c=Ou[a-i+ir-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,_=new Float32Array(v*g*p),y=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,I=E>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(M,v*g*E),y.set(f,m*g*E);let b=[E,E,E,E,E,E];x.set(b,d*g*E)}let T=new zn;T.setAttribute("position",new _n(_,v)),T.setAttribute("uv",new _n(y,m)),T.setAttribute("faceIndex",new _n(x,d)),e.push(T),s>ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ku(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function d0(i,e,t){let n=new Float32Array(bs),s=new G(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Vu(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Hu(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Xc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function p0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===vo||c===xo,u=c===ms||c===gs;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new il(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new il(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function m0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g0(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let y=0,x=_.length;y<x;y+=3){let T=_[y+0],E=_[y+1],A=_[y+2];f.push(T,E,E,A,A,T)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let T=y+0,E=y+1,A=y+2;f.push(T,E,E,A,A,T)}}else return;let m=new(Ac(f)?Or:Fr)(f,1);m.version=v;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function v0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*v[_];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function x0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _0(i,e,t){let n=new WeakMap,s=new It;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*T*4*h),A=new Ur(E,x,T,h);A.type=si,A.needsUpdate=!0;let I=y*4;for(let b=0;b<h;b++){let R=m[b],D=d[b],N=_[b],O=x*T*4*b;for(let k=0;k<R.count;k++){let H=k*I;p===!0&&(s.fromBufferAttribute(R,k),E[O+H+0]=s.x,E[O+H+1]=s.y,E[O+H+2]=s.z,E[O+H+3]=0),g===!0&&(s.fromBufferAttribute(D,k),E[O+H+4]=s.x,E[O+H+5]=s.y,E[O+H+6]=s.z,E[O+H+7]=0),v===!0&&(s.fromBufferAttribute(N,k),E[O+H+8]=s.x,E[O+H+9]=s.y,E[O+H+10]=s.z,E[O+H+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new gt(x,T)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function y0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var lf=new an,Gu=new ti(1,1),cf=new Ur,hf=new Ys,uf=new Br,Wu=[],qu=[],Xu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function T0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Yt(t,n)}}function A0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Yt(t,n)}}function E0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),Yt(t,n)}}function C0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function L0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function F0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=wc,r=Gu):r=lf,t.setTexture2D(e||r,s)}function O0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hf,s)}function z0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||uf,s)}function B0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cf,s)}function k0(i){switch(i){case 5126:return b0;case 35664:return M0;case 35665:return S0;case 35666:return w0;case 35674:return T0;case 35675:return A0;case 35676:return E0;case 5124:case 35670:return C0;case 35667:case 35671:return R0;case 35668:case 35672:return P0;case 35669:case 35673:return I0;case 5125:return L0;case 36294:return D0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return B0}}function V0(i,e){i.uniform1fv(this.addr,e)}function H0(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function G0(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function W0(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function q0(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X0(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y0(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Z0(i,e){i.uniform1iv(this.addr,e)}function J0(i,e){i.uniform2iv(this.addr,e)}function $0(i,e){i.uniform3iv(this.addr,e)}function K0(i,e){i.uniform4iv(this.addr,e)}function j0(i,e){i.uniform1uiv(this.addr,e)}function Q0(i,e){i.uniform2uiv(this.addr,e)}function eg(i,e){i.uniform3uiv(this.addr,e)}function tg(i,e){i.uniform4uiv(this.addr,e)}function ng(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||lf,r[a])}function ig(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hf,r[a])}function sg(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||uf,r[a])}function rg(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cf,r[a])}function ag(i){switch(i){case 5126:return V0;case 35664:return H0;case 35665:return G0;case 35666:return W0;case 35674:return q0;case 35675:return X0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return $0;case 35669:case 35673:return K0;case 5125:return j0;case 36294:return Q0;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}var zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k0(t.type)}},Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ag(t.type)}},kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function og(i,e,t){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ju(t,l===void 0?new zc(o,i,e):new Bc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new kc(o),Ju(t,h)),t=h}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);og(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lg=37297,cg=0;function hg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ku=new tt;function ug(i){mt._getMatrix(Ku,mt.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hg(i.getShaderSource(e),o)}else return r}function fg(i,e){let t=ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dg(i,e){let t;switch(e){case du:t="Linear";break;case pu:t="Reinhard";break;case mu:t="Cineon";break;case gu:t="ACESFilmic";break;case xu:t="AgX";break;case _u:t="Neutral";break;case vu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new G;function pg(){mt.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function gg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ea(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(i){return i.replace(xg,yg)}var _g=new Map;function yg(i,e){let t=st[e];if(t===void 0){let n=_g.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vc(t)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(bg,Mg)}function Mg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function wg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case Xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ag(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pc:e="ENVMAP_BLENDING_MULTIPLY";break;case uu:e="ENVMAP_BLENDING_MIX";break;case fu:e="ENVMAP_BLENDING_ADD";break}return e}function Eg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Sg(t),l=wg(t),u=Tg(t),h=Ag(t),f=Eg(t),p=mg(t),g=gg(r),v=s.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),d.length>0&&(d+=`
`)):(m=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),d=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?st.tonemapping_pars_fragment:"",t.toneMapping!==Si?dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,fg("linearToOutputTexel",t.outputColorSpace),pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=Vc(a),a=Qu(a,t),a=ef(a,t),o=Vc(o),o=Qu(o,t),o=ef(o,t),a=tf(a),o=tf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+m+a,x=_+d+o,T=$u(s,s.VERTEX_SHADER,y),E=$u(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",O=s.getShaderInfoLog(E)||"",k=D.trim(),H=N.trim(),Z=O.trim(),V=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,E);else{let ne=ju(s,T,"vertex"),le=ju(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ne+`
`+le)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||Z==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:H,prefix:m},fragmentShader:{log:Z,prefix:d}})}s.deleteShader(T),s.deleteShader(E),I=new sr(s,v),M=vg(s,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,lg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}var Rg=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gc(e),t.set(e,n)),n}},Gc=class{constructor(e){this.id=Rg++,this.code=e,this.usedTimes=0}};function Pg(i,e,t,n,s,r,a){let o=new Nr,c=new Hc,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,R,D,N){let O=D.fog,k=N.geometry,H=M.isMeshStandardMaterial?D.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),V=Z&&Z.mapping===Xr?Z.image.height:null,j=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=ne!==void 0?ne.length:0,xe=0;k.morphAttributes.position!==void 0&&(xe=1),k.morphAttributes.normal!==void 0&&(xe=2),k.morphAttributes.color!==void 0&&(xe=3);let $e,Ze,Ne,J;if(j){let yt=ri[j];$e=yt.vertexShader,Ze=yt.fragmentShader}else $e=M.vertexShader,Ze=M.fragmentShader,c.update(M),Ne=c.getVertexShaderID(M),J=c.getFragmentShaderID(M);let Q=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,rt=!!M.map,Se=!!M.matcap,L=!!Z,Oe=!!M.aoMap,be=!!M.lightMap,ge=!!M.bumpMap,te=!!M.normalMap,Je=!!M.displacementMap,pe=!!M.emissiveMap,Ie=!!M.metalnessMap,ht=!!M.roughnessMap,Mt=M.anisotropy>0,P=M.clearcoat>0,S=M.dispersion>0,B=M.iridescence>0,$=M.sheen>0,K=M.transmission>0,Y=Mt&&!!M.anisotropyMap,Te=P&&!!M.clearcoatMap,ue=P&&!!M.clearcoatNormalMap,Le=P&&!!M.clearcoatRoughnessMap,De=B&&!!M.iridescenceMap,ce=B&&!!M.iridescenceThicknessMap,ye=$&&!!M.sheenColorMap,qe=$&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,ve=!!M.specularColorMap,it=!!M.specularIntensityMap,U=K&&!!M.transmissionMap,he=K&&!!M.thicknessMap,fe=!!M.gradientMap,Ae=!!M.alphaMap,ae=M.alphaTest>0,ee=!!M.alphaHash,Pe=!!M.extensions,Ke=Si;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let At={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:Ze,defines:M.defines,customVertexShaderID:Ne,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xi,alphaToCoverage:!!M.alphaToCoverage,map:rt,matcap:Se,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:V,aoMap:Oe,lightMap:be,bumpMap:ge,normalMap:te,displacementMap:f&&Je,emissiveMap:pe,normalMapObjectSpace:te&&M.normalMapType===wu,normalMapTangentSpace:te&&M.normalMapType===Su,metalnessMap:Ie,roughnessMap:ht,anisotropy:Mt,anisotropyMap:Y,clearcoat:P,clearcoatMap:Te,clearcoatNormalMap:ue,clearcoatRoughnessMap:Le,dispersion:S,iridescence:B,iridescenceMap:De,iridescenceThicknessMap:ce,sheen:$,sheenColorMap:ye,sheenRoughnessMap:qe,specularMap:Ue,specularColorMap:ve,specularIntensityMap:it,transmission:K,transmissionMap:U,thicknessMap:he,gradientMap:fe,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ae,alphaHash:ee,combine:M.combine,mapUv:rt&&v(M.map.channel),aoMapUv:Oe&&v(M.aoMap.channel),lightMapUv:be&&v(M.lightMap.channel),bumpMapUv:ge&&v(M.bumpMap.channel),normalMapUv:te&&v(M.normalMap.channel),displacementMapUv:Je&&v(M.displacementMap.channel),emissiveMapUv:pe&&v(M.emissiveMap.channel),metalnessMapUv:Ie&&v(M.metalnessMap.channel),roughnessMapUv:ht&&v(M.roughnessMap.channel),anisotropyMapUv:Y&&v(M.anisotropyMap.channel),clearcoatMapUv:Te&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:qe&&v(M.sheenRoughnessMap.channel),specularMapUv:Ue&&v(M.specularMap.channel),specularColorMapUv:ve&&v(M.specularColorMap.channel),specularIntensityMapUv:it&&v(M.specularIntensityMap.channel),transmissionMapUv:U&&v(M.transmissionMap.channel),thicknessMapUv:he&&v(M.thicknessMap.channel),alphaMapUv:Ae&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(te||Mt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(rt||Ae),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:xe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:rt&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===bt,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rn,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(_(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let b=g[M.type],R;if(b){let D=ri[b];R=Nu.clone(D.uniforms)}else R=M.uniforms;return R}function T(M,b){let R;for(let D=0,N=u.length;D<N;D++){let O=u[D];if(O.cacheKey===b){R=O,++R.usedTimes;break}}return R===void 0&&(R=new Cg(i,b,M,r),u.push(R)),R}function E(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:I}}function Ig(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,p,g,v,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function o(h,f,p,g,v,m){let d=a(h,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,f,p,g,v,m){let d=a(h,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||Lg),n.length>1&&n.sort(f||sf),s.length>1&&s.sort(f||sf)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Dg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rf,i.set(n,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new xt};break;case"SpotLight":t={position:new G,direction:new G,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fg=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zg(i){let e=new Ug,t=Ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new kt,a=new kt;function o(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,_=0,y=0,x=0,T=0,E=0,A=0;l.sort(Og);for(let M=0,b=l.length;M<b;M++){let R=l[M],D=R.color,N=R.intensity,O=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*N,h+=D.g*N,f+=D.b*N;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],N);A++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=R.shadow.matrix,_++}n.directional[p]=H,p++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(D).multiplyScalar(N),H.distance=O,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[v]=H;let Z=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,Z.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=Z.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=k,x++}v++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(D).multiplyScalar(N),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let Z=R.shadow,V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=H,g++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(N),H.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=A,n.version=Fg++)}function c(l,u){let h=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let y=l[d];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function af(i){let e=new zg(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Bg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new af(i),e.set(s,[o])):r>=a.length?(o=new af(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Hg(i,e,t){let n=new kr,s=new gt,r=new gt,a=new It,o=new ja({depthPacking:Mu}),c=new Qa,l={},u=t.maxTextureSize,h={[Yn]:jt,[jt]:Yn,[Rn]:Rn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:kg,fragmentShader:Vg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new zn;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let d=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=d!==ni&&this.type===ni,O=d===ni&&this.type!==ni;for(let k=0,H=E.length;k<H;k++){let Z=E[k],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();if(s.multiply(j),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,V.mapSize.y=r.y)),V.map===null||N===!0||O===!0){let le=this.type!==ni?{minFilter:yn,magFilter:yn}:{};V.map!==null&&V.map.dispose(),V.map=new bn(s.x,s.y,le),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ne=V.getViewportCount();for(let le=0;le<ne;le++){let xe=V.getViewport(le);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),D.viewport(a),V.updateMatrices(Z,le),n=V.getFrustum(),x(A,I,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===ni&&_(V,I),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,R)};function _(E,A){let I=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,I,p,v,null)}function y(E,A,I,M){let b=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=I.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,N=A.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let k=O[N];k===void 0&&(k=b.clone(),O[N]=k,A.addEventListener("dispose",T)),b=k}if(b.visible=A.visible,b.wireframe=A.wireframe,M===ni?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=I}return b}function x(E,A,I,M,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ni)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let N=e.update(E),O=E.material;if(Array.isArray(O)){let k=N.groups;for(let H=0,Z=k.length;H<Z;H++){let V=k[H],j=O[V.materialIndex];if(j&&j.visible){let ne=y(E,j,M,b);E.onBeforeShadow(i,E,A,I,N,ne,V),i.renderBufferDirect(I,null,N,ne,E,V),E.onAfterShadow(i,E,A,I,N,ne,V)}}}else if(O.visible){let k=y(E,O,M,b);E.onBeforeShadow(i,E,A,I,N,k,null),i.renderBufferDirect(I,null,N,k,E,null),E.onAfterShadow(i,E,A,I,N,k,null)}}let D=E.children;for(let N=0,O=D.length;N<O;N++)x(D[N],A,I,M,b)}function T(E){E.target.removeEventListener("dispose",T);for(let I in l){let M=l[I],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Gg={[ho]:ps,[uo]:mo,[fo]:go,[ls]:po,[ps]:ho,[mo]:uo,[go]:fo,[po]:ls};function Wg(i,e){function t(){let U=!1,he=new It,fe=null,Ae=new It(0,0,0,0);return{setMask:function(ae){fe!==ae&&!U&&(i.colorMask(ae,ae,ae,ae),fe=ae)},setLocked:function(ae){U=ae},setClear:function(ae,ee,Pe,Ke,At){At===!0&&(ae*=Ke,ee*=Ke,Pe*=Ke),he.set(ae,ee,Pe,Ke),Ae.equals(he)===!1&&(i.clearColor(ae,ee,Pe,Ke),Ae.copy(he))},reset:function(){U=!1,fe=null,Ae.set(-1,0,0,0)}}}function n(){let U=!1,he=!1,fe=null,Ae=null,ae=null;return{setReversed:function(ee){if(he!==ee){let Pe=e.get("EXT_clip_control");ee?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=ee;let Ke=ae;ae=null,this.setClear(Ke)}},getReversed:function(){return he},setTest:function(ee){ee?Q(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ee){fe!==ee&&!U&&(i.depthMask(ee),fe=ee)},setFunc:function(ee){if(he&&(ee=Gg[ee]),Ae!==ee){switch(ee){case ho:i.depthFunc(i.NEVER);break;case ps:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=ee}},setLocked:function(ee){U=ee},setClear:function(ee){ae!==ee&&(he&&(ee=1-ee),i.clearDepth(ee),ae=ee)},reset:function(){U=!1,fe=null,Ae=null,ae=null,he=!1}}}function s(){let U=!1,he=null,fe=null,Ae=null,ae=null,ee=null,Pe=null,Ke=null,At=null;return{setTest:function(yt){U||(yt?Q(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(yt){he!==yt&&!U&&(i.stencilMask(yt),he=yt)},setFunc:function(yt,ui,Kn){(fe!==yt||Ae!==ui||ae!==Kn)&&(i.stencilFunc(yt,ui,Kn),fe=yt,Ae=ui,ae=Kn)},setOp:function(yt,ui,Kn){(ee!==yt||Pe!==ui||Ke!==Kn)&&(i.stencilOp(yt,ui,Kn),ee=yt,Pe=ui,Ke=Kn)},setLocked:function(yt){U=yt},setClear:function(yt){At!==yt&&(i.clearStencil(yt),At=yt)},reset:function(){U=!1,he=null,fe=null,Ae=null,ae=null,ee=null,Pe=null,Ke=null,At=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,y=null,x=null,T=null,E=null,A=new xt(0,0,0),I=0,M=!1,b=null,R=null,D=null,N=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Z>=2);let j=null,ne={},le=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),$e=new It().fromArray(le),Ze=new It().fromArray(xe);function Ne(U,he,fe,Ae){let ae=new Uint8Array(4),ee=i.createTexture();i.bindTexture(U,ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<fe;Pe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(he+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ee}let J={};J[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(ls),ge(!1),te(hc),Q(i.CULL_FACE),Oe(Mi);function Q(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Me(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ke(U,he){return h[U]!==he?(i.bindFramebuffer(U,he),h[U]=he,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=he),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(U,he){let fe=p,Ae=!1;if(U){fe=f.get(he),fe===void 0&&(fe=[],f.set(he,fe));let ae=U.textures;if(fe.length!==ae.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Pe=ae.length;ee<Pe;ee++)fe[ee]=i.COLOR_ATTACHMENT0+ee;fe.length=ae.length,Ae=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(fe)}function rt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Se={[Fi]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};Se[$h]=i.MIN,Se[Kh]=i.MAX;let L={[jh]:i.ZERO,[Qh]:i.ONE,[eu]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(U,he,fe,Ae,ae,ee,Pe,Ke,At,yt){if(U===Mi){v===!0&&(Me(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),U!==Yh){if(U!==m||yt!==M){if((d!==Fi||x!==Fi)&&(i.blendEquation(i.FUNC_ADD),d=Fi,x=Fi),yt)switch(U){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,T=null,E=null,A.set(0,0,0),I=0,m=U,M=yt}return}ae=ae||he,ee=ee||fe,Pe=Pe||Ae,(he!==d||ae!==x)&&(i.blendEquationSeparate(Se[he],Se[ae]),d=he,x=ae),(fe!==_||Ae!==y||ee!==T||Pe!==E)&&(i.blendFuncSeparate(L[fe],L[Ae],L[ee],L[Pe]),_=fe,y=Ae,T=ee,E=Pe),(Ke.equals(A)===!1||At!==I)&&(i.blendColor(Ke.r,Ke.g,Ke.b,At),A.copy(Ke),I=At),m=U,M=!1}function be(U,he){U.side===Rn?Me(i.CULL_FACE):Q(i.CULL_FACE);let fe=U.side===jt;he&&(fe=!fe),ge(fe),U.blending===os&&U.transparent===!1?Oe(Mi):Oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ae=U.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function te(U){U!==Wh?(Q(i.CULL_FACE),U!==R&&(U===hc?i.cullFace(i.BACK):U===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),R=U}function Je(U){U!==D&&(H&&i.lineWidth(U),D=U)}function pe(U,he,fe){U?(Q(i.POLYGON_OFFSET_FILL),(N!==he||O!==fe)&&(i.polygonOffset(he,fe),N=he,O=fe)):Me(i.POLYGON_OFFSET_FILL)}function Ie(U){U?Q(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function ht(U){U===void 0&&(U=i.TEXTURE0+k-1),j!==U&&(i.activeTexture(U),j=U)}function Mt(U,he,fe){fe===void 0&&(j===null?fe=i.TEXTURE0+k-1:fe=j);let Ae=ne[fe];Ae===void 0&&(Ae={type:void 0,texture:void 0},ne[fe]=Ae),(Ae.type!==U||Ae.texture!==he)&&(j!==fe&&(i.activeTexture(fe),j=fe),i.bindTexture(U,he||J[U]),Ae.type=U,Ae.texture=he)}function P(){let U=ne[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(U){$e.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function qe(U){Ze.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ze.copy(U))}function Ue(U,he){let fe=l.get(he);fe===void 0&&(fe=new WeakMap,l.set(he,fe));let Ae=fe.get(U);Ae===void 0&&(Ae=i.getUniformBlockIndex(he,U.name),fe.set(U,Ae))}function ve(U,he){let Ae=l.get(he).get(U);c.get(he)!==Ae&&(i.uniformBlockBinding(he,Ae,U.__bindingPointIndex),c.set(he,Ae))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,ne={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,y=null,x=null,T=null,E=null,A=new xt(0,0,0),I=0,M=!1,b=null,R=null,D=null,N=null,O=null,$e.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:Me,bindFramebuffer:ke,drawBuffers:Ce,useProgram:rt,setBlending:Oe,setMaterial:be,setFlipSided:ge,setCullFace:te,setLineWidth:Je,setPolygonOffset:pe,setScissorTest:Ie,activeTexture:ht,bindTexture:Mt,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:De,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:ve,texStorage2D:ue,texStorage3D:Le,texSubImage2D:$,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:ye,viewport:qe,reset:it}}function qg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):Ws("canvas")}function v(P,S,B){let $=1,K=Mt(P);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor($*K.width),Te=Math.floor($*K.height);h===void 0&&(h=g(Y,Te));let ue=S?g(Y,Te):h;return ue.width=Y,ue.height=Te,ue.getContext("2d").drawImage(P,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+Te+")."),ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,S,B,$,K=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=S;if(S===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),S===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){let Te=K?Lr:mt.getTransfer($);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Te===bt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(P,S){let B;return P?S===null||S===In||S===er?B=i.DEPTH24_STENCIL8:S===si?B=i.DEPTH32F_STENCIL8:S===Qs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===In||S===er?B=i.DEPTH_COMPONENT24:S===si?B=i.DEPTH_COMPONENT32F:S===Qs&&(B=i.DEPTH_COMPONENT16),B}function T(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){let S=P.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&u.delete(S)}function A(P){let S=P.target;S.removeEventListener("dispose",A),b(S)}function I(P){let S=n.get(P);if(S.__webglInit===void 0)return;let B=P.source,$=f.get(B);if($){let K=$[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(P),Object.keys($).length===0&&f.delete(B)}n.remove(P)}function M(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let B=P.source,$=f.get(B);delete $[S.__cacheKey],a.memory.textures--}function b(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let K=0;K<S.__webglFramebuffer[$].length;K++)i.deleteFramebuffer(S.__webglFramebuffer[$][K]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=P.textures;for(let $=0,K=B.length;$<K;$++){let Y=n.get(B[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(P)}let R=0;function D(){R=0}function N(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function O(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function k(P,S){let B=n.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,P,S);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function H(P,S){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){J(B,P,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function Z(P,S){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){J(B,P,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function V(P,S){let B=n.get(P);if(P.version>0&&B.__version!==P.version){Q(B,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let j={[Oi]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},ne={[yn]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},le={[Tu]:i.NEVER,[Iu]:i.ALWAYS,[Au]:i.LESS,[wc]:i.LEQUAL,[Eu]:i.EQUAL,[Pu]:i.GEQUAL,[Cu]:i.GREATER,[Ru]:i.NOTEQUAL};function xe(P,S){if(S.type===si&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===_o||S.magFilter===Yr||S.magFilter===Gi||S.minFilter===dn||S.minFilter===_o||S.minFilter===Yr||S.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,j[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ne[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ne[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==Yr&&S.minFilter!==Gi||S.type===si&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $e(P,S){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));let $=S.source,K=f.get($);K===void 0&&(K={},f.set($,K));let Y=O(S);if(Y!==P.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[Y].usedTimes++;let Te=K[P.__cacheKey];Te!==void 0&&(K[P.__cacheKey].usedTimes--,Te.usedTimes===0&&M(S)),P.__cacheKey=Y,P.__webglTexture=K[Y].texture}return B}function Ze(P,S,B){return Math.floor(Math.floor(P/B)/S)}function Ne(P,S,B,$){let Y=P.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,$,S.data);else{Y.sort((ce,ye)=>ce.start-ye.start);let Te=0;for(let ce=1;ce<Y.length;ce++){let ye=Y[Te],qe=Y[ce],Ue=ye.start+ye.count,ve=Ze(qe.start,S.width,4),it=Ze(ye.start,S.width,4);qe.start<=Ue+1&&ve===it&&Ze(qe.start+qe.count-1,S.width,4)===ve?ye.count=Math.max(ye.count,qe.start+qe.count-ye.start):(++Te,Y[Te]=qe)}Y.length=Te+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ce=0,ye=Y.length;ce<ye;ce++){let qe=Y[ce],Ue=Math.floor(qe.start/4),ve=Math.ceil(qe.count/4),it=Ue%S.width,U=Math.floor(Ue/S.width),he=ve,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,it,U,he,fe,B,$,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function J(P,S,B){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let K=$e(P,S),Y=S.source;t.bindTexture($,P.__webglTexture,i.TEXTURE0+B);let Te=n.get(Y);if(Y.version!==Te.__version||K===!0){t.activeTexture(i.TEXTURE0+B);let ue=mt.getPrimaries(mt.workingColorSpace),Le=S.colorSpace===wi?null:mt.getPrimaries(S.colorSpace),De=S.colorSpace===wi||ue===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ce=v(S.image,!1,s.maxTextureSize);ce=ht(S,ce);let ye=r.convert(S.format,S.colorSpace),qe=r.convert(S.type),Ue=y(S.internalFormat,ye,qe,S.colorSpace,S.isVideoTexture);xe($,S);let ve,it=S.mipmaps,U=S.isVideoTexture!==!0,he=Te.__version===void 0||K===!0,fe=Y.dataReady,Ae=T(S,ce);if(S.isDepthTexture)Ue=x(S.format===tr,S.type),he&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,ye,qe,null));else if(S.isDataTexture)if(it.length>0){U&&he&&t.texStorage2D(i.TEXTURE_2D,Ae,Ue,it[0].width,it[0].height);for(let ae=0,ee=it.length;ae<ee;ae++)ve=it[ae],U?fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ve.width,ve.height,ye,qe,ve.data):t.texImage2D(i.TEXTURE_2D,ae,Ue,ve.width,ve.height,0,ye,qe,ve.data);S.generateMipmaps=!1}else U?(he&&t.texStorage2D(i.TEXTURE_2D,Ae,Ue,ce.width,ce.height),fe&&Ne(S,ce,ye,qe)):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,ye,qe,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ue,it[0].width,it[0].height,ce.depth);for(let ae=0,ee=it.length;ae<ee;ae++)if(ve=it[ae],S.format!==pn)if(ye!==null)if(U){if(fe)if(S.layerUpdates.size>0){let Pe=Ic(ve.width,ve.height,S.format,S.type);for(let Ke of S.layerUpdates){let At=ve.data.subarray(Ke*Pe/ve.data.BYTES_PER_ELEMENT,(Ke+1)*Pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ke,ve.width,ve.height,1,ye,At)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,ce.depth,ye,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Ue,ve.width,ve.height,ce.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,ce.depth,ye,qe,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Ue,ve.width,ve.height,ce.depth,0,ye,qe,ve.data)}else{U&&he&&t.texStorage2D(i.TEXTURE_2D,Ae,Ue,it[0].width,it[0].height);for(let ae=0,ee=it.length;ae<ee;ae++)ve=it[ae],S.format!==pn?ye!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ve.width,ve.height,ye,qe,ve.data):t.texImage2D(i.TEXTURE_2D,ae,Ue,ve.width,ve.height,0,ye,qe,ve.data)}else if(S.isDataArrayTexture)if(U){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ue,ce.width,ce.height,ce.depth),fe)if(S.layerUpdates.size>0){let ae=Ic(ce.width,ce.height,S.format,S.type);for(let ee of S.layerUpdates){let Pe=ce.data.subarray(ee*ae/ce.data.BYTES_PER_ELEMENT,(ee+1)*ae/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,ye,qe,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,qe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,ye,qe,ce.data);else if(S.isData3DTexture)U?(he&&t.texStorage3D(i.TEXTURE_3D,Ae,Ue,ce.width,ce.height,ce.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,qe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,ye,qe,ce.data);else if(S.isFramebufferTexture){if(he)if(U)t.texStorage2D(i.TEXTURE_2D,Ae,Ue,ce.width,ce.height);else{let ae=ce.width,ee=ce.height;for(let Pe=0;Pe<Ae;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ue,ae,ee,0,ye,qe,null),ae>>=1,ee>>=1}}else if(it.length>0){if(U&&he){let ae=Mt(it[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ue,ae.width,ae.height)}for(let ae=0,ee=it.length;ae<ee;ae++)ve=it[ae],U?fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ye,qe,ve):t.texImage2D(i.TEXTURE_2D,ae,Ue,ye,qe,ve);S.generateMipmaps=!1}else if(U){if(he){let ae=Mt(ce);t.texStorage2D(i.TEXTURE_2D,Ae,Ue,ae.width,ae.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,qe,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ue,ye,qe,ce);m(S)&&d($),Te.__version=Y.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Q(P,S,B){if(S.image.length!==6)return;let $=$e(P,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);let Y=n.get(K);if(K.version!==Y.__version||$===!0){t.activeTexture(i.TEXTURE0+B);let Te=mt.getPrimaries(mt.workingColorSpace),ue=S.colorSpace===wi?null:mt.getPrimaries(S.colorSpace),Le=S.colorSpace===wi||Te===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let De=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!De&&!ce?ye[ee]=v(S.image[ee],!0,s.maxCubemapSize):ye[ee]=ce?S.image[ee].image:S.image[ee],ye[ee]=ht(S,ye[ee]);let qe=ye[0],Ue=r.convert(S.format,S.colorSpace),ve=r.convert(S.type),it=y(S.internalFormat,Ue,ve,S.colorSpace),U=S.isVideoTexture!==!0,he=Y.__version===void 0||$===!0,fe=K.dataReady,Ae=T(S,qe);xe(i.TEXTURE_CUBE_MAP,S);let ae;if(De){U&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,it,qe.width,qe.height);for(let ee=0;ee<6;ee++){ae=ye[ee].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){let Ke=ae[Pe];S.format!==pn?Ue!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,Ke.width,Ke.height,Ue,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,it,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,Ke.width,Ke.height,Ue,ve,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,it,Ke.width,Ke.height,0,Ue,ve,Ke.data)}}}else{if(ae=S.mipmaps,U&&he){ae.length>0&&Ae++;let ee=Mt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,it,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,Ue,ve,ye[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,it,ye[ee].width,ye[ee].height,0,Ue,ve,ye[ee].data);for(let Pe=0;Pe<ae.length;Pe++){let At=ae[Pe].image[ee].image;U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,At.width,At.height,Ue,ve,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,it,At.width,At.height,0,Ue,ve,At.data)}}else{U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ue,ve,ye[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,it,Ue,ve,ye[ee]);for(let Pe=0;Pe<ae.length;Pe++){let Ke=ae[Pe];U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,Ue,ve,Ke.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,it,Ue,ve,Ke.image[ee])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),Y.__version=K.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Me(P,S,B,$,K,Y){let Te=r.convert(B.format,B.colorSpace),ue=r.convert(B.type),Le=y(B.internalFormat,Te,ue,B.colorSpace),De=n.get(S),ce=n.get(B);if(ce.__renderTarget=S,!De.__hasExternalTextures){let ye=Math.max(1,S.width>>Y),qe=Math.max(1,S.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Y,Le,ye,qe,S.depth,0,Te,ue,null):t.texImage2D(K,Y,Le,ye,qe,0,Te,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,ce.__webglTexture,0,Je(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,ce.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(P,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let $=S.depthTexture,K=$&&$.isDepthTexture?$.type:null,Y=x(S.stencilBuffer,K),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Je(S);pe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Y,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,P)}else{let $=S.textures;for(let K=0;K<$.length;K++){let Y=$[K],Te=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),Le=y(Y.internalFormat,Te,ue,Y.colorSpace),De=Je(S);B&&pe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Le,S.width,S.height):pe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Le,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let K=$.__webglTexture,Y=Je(S);if(S.depthTexture.format===Gs)pe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(S.depthTexture.format===tr)pe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function rt(P){let S=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=$}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?Ce(S.__webglFramebuffer[0],P):Ce(S.__webglFramebuffer,P)}else if(B){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),ke(S.__webglDepthbuffer[$],P,!1);else{let K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else{let $=P.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ke(S.__webglDepthbuffer,P,!1);else{let K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,S,B){let $=n.get(P);S!==void 0&&Me($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&rt(P)}function L(P){let S=P.texture,B=n.get(P),$=n.get(S);P.addEventListener("dispose",A);let K=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Te=K.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ue]=[];for(let Le=0;Le<S.mipmaps.length;Le++)B.__webglFramebuffer[ue][Le]=i.createFramebuffer()}else B.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)B.__webglFramebuffer[ue]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ue=0,Le=K.length;ue<Le;ue++){let De=n.get(K[ue]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&pe(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ue=0;ue<K.length;ue++){let Le=K[ue];B.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ue]);let De=r.convert(Le.format,Le.colorSpace),ce=r.convert(Le.type),ye=y(Le.internalFormat,De,ce,Le.colorSpace,P.isXRRenderTarget===!0),qe=Je(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,ye,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,B.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),xe(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Le=0;Le<S.mipmaps.length;Le++)Me(B.__webglFramebuffer[ue][Le],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le);else Me(B.__webglFramebuffer[ue],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,Le=K.length;ue<Le;ue++){let De=K[ue],ce=n.get(De),ye=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ce.__webglTexture),xe(ye,De),Me(B.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+ue,ye,0),m(De)&&d(ye)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,$.__webglTexture),xe(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Le=0;Le<S.mipmaps.length;Le++)Me(B.__webglFramebuffer[Le],P,S,i.COLOR_ATTACHMENT0,ue,Le);else Me(B.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ue,0);m(S)&&d(ue),t.unbindTexture()}P.depthBuffer&&rt(P)}function Oe(P){let S=P.textures;for(let B=0,$=S.length;B<$;B++){let K=S[B];if(m(K)){let Y=_(P),Te=n.get(K).__webglTexture;t.bindTexture(Y,Te),d(Y),t.unbindTexture()}}}let be=[],ge=[];function te(P){if(P.samples>0){if(pe(P)===!1){let S=P.textures,B=P.width,$=P.height,K=i.COLOR_BUFFER_BIT,Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(P),ue=S.length>1;if(ue)for(let De=0;De<S.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Le=P.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let De=0;De<S.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let ce=n.get(S[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,K,i.NEAREST),c===!0&&(be.length=0,ge.length=0,be.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(be.push(Y),ge.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ge)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let De=0;De<S.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let ce=n.get(S[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Je(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(P){let S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function ht(P,S){let B=P.colorSpace,$=P.format,K=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==xi&&B!==wi&&(mt.getTransfer(B)===bt?($!==pn||K!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Se,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=pe}function Xg(i,e){function t(n,s=wi){let r,a=mt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return i.BYTE;if(n===xc)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===pn)return i.RGBA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===Zr)return i.RED;if(n===So)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===Jr||n===$r||n===Kr||n===jr)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Eo||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Io||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Io)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===Uo||n===No||n===Fo||n===Oo||n===zo||n===Bo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===qo||n===Xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zo||n===Jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Ko||n===jo||n===Qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:Yg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Wc,d={},_=t.getContextAttributes(),y=null,x=null,T=[],E=[],A=new gt,I=null,M=new rn;M.viewport=new It;let b=new rn;b.viewport=new It;let R=[M,b],D=new co,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=T[J];return Q===void 0&&(Q=new Js,T[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=T[J];return Q===void 0&&(Q=new Js,T[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=T[J];return Q===void 0&&(Q=new Js,T[J]=Q),Q.getHandSpace()};function k(J){let Q=E.indexOf(J.inputSource);if(Q===-1)return;let Me=T[Q];Me!==void 0&&(Me.update(J.inputSource,J.frame,l||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<T.length;J++){let Q=E[J];Q!==null&&(E[J]=null,T[J].disconnect(Q))}N=null,O=null,m.reset();for(let J in d)delete d[J];e.setRenderTarget(y),p=null,f=null,h=null,s=null,x=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ke=null,Ce=null;_.depth&&(Ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=_.stencil?tr:Gs,ke=_.stencil?er:In);let rt={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new bn(f.textureWidth,f.textureHeight,{format:pn,type:Pn,depthTexture:new ti(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new bn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let Q=0;Q<J.removed.length;Q++){let Me=J.removed[Q],ke=E.indexOf(Me);ke>=0&&(E[ke]=null,T[ke].disconnect(Me))}for(let Q=0;Q<J.added.length;Q++){let Me=J.added[Q],ke=E.indexOf(Me);if(ke===-1){for(let rt=0;rt<T.length;rt++)if(rt>=E.length){E.push(Me),ke=rt;break}else if(E[rt]===null){E[rt]=Me,ke=rt;break}if(ke===-1)break}let Ce=T[ke];Ce&&Ce.connect(Me)}}let V=new G,j=new G;function ne(J,Q,Me){V.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(Me.matrixWorld);let ke=V.distanceTo(j),Ce=Q.projectionMatrix.elements,rt=Me.projectionMatrix.elements,Se=Ce[14]/(Ce[10]-1),L=Ce[14]/(Ce[10]+1),Oe=(Ce[9]+1)/Ce[5],be=(Ce[9]-1)/Ce[5],ge=(Ce[8]-1)/Ce[0],te=(rt[8]+1)/rt[0],Je=Se*ge,pe=Se*te,Ie=ke/(-ge+te),ht=Ie*-ge;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ht),J.translateZ(Ie),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ce[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Mt=Se+Ie,P=L+Ie,S=Je-ht,B=pe+(ke-ht),$=Oe*L/P*Mt,K=be*L/P*Mt;J.projectionMatrix.makePerspective(S,B,$,K,Mt,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function le(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Q=J.near,Me=J.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),D.near=b.near=M.near=Q,D.far=b.far=M.far=Me,(N!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,O=D.far),D.layers.mask=J.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let ke=J.parent,Ce=D.cameras;le(D,ke);for(let rt=0;rt<Ce.length;rt++)le(Ce[rt],ke);Ce.length===2?ne(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),xe(J,D,ke)};function xe(J,Q,Me){Me===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return d[J]};let $e=null;function Ze(J,Q){if(u=Q.getViewerPose(l||a),g=Q,u!==null){let Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ke=!1;Me.length!==D.cameras.length&&(D.cameras.length=0,ke=!0);for(let L=0;L<Me.length;L++){let Oe=Me[L],be=null;if(p!==null)be=p.getViewport(Oe);else{let te=h.getViewSubImage(f,Oe);be=te.viewport,L===0&&(e.setRenderTargetTextures(x,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(x))}let ge=R[L];ge===void 0&&(ge=new rn,ge.layers.enable(L),ge.viewport=new It,R[L]=ge),ge.matrix.fromArray(Oe.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Oe.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(be.x,be.y,be.width,be.height),L===0&&(D.matrix.copy(ge.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ke===!0&&D.cameras.push(ge)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let L=h.getDepthInformation(Me[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<Me.length;L++){let Oe=Me[L].camera;if(Oe){let be=d[Oe];be||(be=new Hr,d[Oe]=be);let ge=h.getCameraImage(Oe);be.sourceTexture=ge}}}}for(let Me=0;Me<T.length;Me++){let ke=E[Me],Ce=T[Me];ke!==null&&Ce!==void 0&&Ce.update(ke,Q,l||a)}$e&&$e(J,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Ne=new of;Ne.setAnimationLoop(Ze),this.setAnimationLoop=function(J){$e=J},this.dispose=function(){}}},_s=new ei,Jg=new kt;function $g(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ec(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===jt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===jt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,_s.copy(x),_s.x*=-1,_s.y*=-1,_s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(_s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(_,T);let E=e.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function u(_){let y=h();_.__bindingPointIndex=y;let x=i.createBuffer(),T=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=x.length;E<A;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,b=I.length;M<b;M++){let R=I[M];if(p(R,E,M,T)===!0){let D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],O=0;for(let k=0;k<N.length;k++){let H=N[k],Z=v(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+O,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,x,T){let E=_.value,A=y+"_"+x;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let I=T[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(_){let y=_.uniforms,x=0,T=16;for(let A=0,I=y.length;A<I;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,R=M.length;b<R;b++){let D=M[b],N=Array.isArray(D.value)?D.value:[D.value];for(let O=0,k=N.length;O<k;O++){let H=N[O],Z=v(H),V=x%T,j=V%Z.boundary,ne=V+j;x+=j,ne!==0&&T-ne<Z.storage&&(x+=T-ne),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=Z.storage}}}let E=x%T;return E>0&&(x+=T-E),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var sl=class{constructor(e={}){let{canvas:t=Lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=An;let E=0,A=0,I=null,M=-1,b=null,R=new It,D=new It,N=null,O=new xt(0),k=0,H=t.width,Z=t.height,V=1,j=null,ne=null,le=new It(0,0,H,Z),xe=new It(0,0,H,Z),$e=!1,Ze=new kr,Ne=!1,J=!1,Q=new kt,Me=new G,ke=new It,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Se(){return I===null?V:1}let L=n;function Oe(w,F){return t.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ae,!1),L===null){let F="webgl2";if(L=Oe(F,w),L===null)throw Oe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let be,ge,te,Je,pe,Ie,ht,Mt,P,S,B,$,K,Y,Te,ue,Le,De,ce,ye,qe,Ue,ve,it;function U(){be=new m0(L),be.init(),Ue=new Xg(L,be),ge=new l0(L,be,e,Ue),te=new Wg(L,be),ge.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),Je=new x0(L),pe=new Ig,Ie=new qg(L,be,te,pe,ge,Ue,Je),ht=new h0(x),Mt=new p0(x),P=new wd(L),ve=new a0(L,P),S=new g0(L,P,Je,ve),B=new y0(L,S,P,Je),ce=new _0(L,ge,Ie),ue=new c0(pe),$=new Pg(x,ht,Mt,be,ge,ve,ue),K=new $g(x,pe),Y=new Dg,Te=new Bg(be),De=new r0(x,ht,Mt,te,B,p,c),Le=new Hg(x,B,ge),it=new Kg(L,Je,ge,te),ye=new o0(L,be,Je),qe=new v0(L,be,Je),Je.programs=$.programs,x.capabilities=ge,x.extensions=be,x.properties=pe,x.renderLists=Y,x.shadowMap=Le,x.state=te,x.info=Je}U();let he=new qc(x,L);this.xr=he,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(H,Z,!1))},this.getSize=function(w){return w.set(H,Z)},this.setSize=function(w,F,q=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,Z=F,t.width=Math.floor(w*V),t.height=Math.floor(F*V),q===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(H*V,Z*V).floor()},this.setDrawingBufferSize=function(w,F,q){H=w,Z=F,V=q,t.width=Math.floor(w*q),t.height=Math.floor(F*q),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(le)},this.setViewport=function(w,F,q,X){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,F,q,X),te.viewport(R.copy(le).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(xe)},this.setScissor=function(w,F,q,X){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,F,q,X),te.scissor(D.copy(xe).multiplyScalar(V).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){te.setScissorTest($e=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){ne=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,q=!0){let X=0;if(w){let z=!1;if(I!==null){let oe=I.texture.format;z=oe===To||oe===wo||oe===So}if(z){let oe=I.texture.type,_e=oe===Pn||oe===In||oe===Qs||oe===er||oe===bo||oe===Mo,Re=De.getClearColor(),we=De.getClearAlpha(),We=Re.r,Xe=Re.g,ze=Re.b;_e?(g[0]=We,g[1]=Xe,g[2]=ze,g[3]=we,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=We,v[1]=Xe,v[2]=ze,v[3]=we,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),q&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),De.dispose(),Y.dispose(),Te.dispose(),pe.dispose(),ht.dispose(),Mt.dispose(),B.dispose(),ve.dispose(),it.dispose(),$.dispose(),he.dispose(),he.removeEventListener("sessionstart",Kn),he.removeEventListener("sessionend",bh),Qi.stop()};function fe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Je.autoReset,F=Le.enabled,q=Le.autoUpdate,X=Le.needsUpdate,z=Le.type;U(),Je.autoReset=w,Le.enabled=F,Le.autoUpdate=q,Le.needsUpdate=X,Le.type=z}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let F=w.target;F.removeEventListener("dispose",ee),Pe(F)}function Pe(w){Ke(w),pe.remove(w)}function Ke(w){let F=pe.get(w).programs;F!==void 0&&(F.forEach(function(q){$.releaseProgram(q)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,q,X,z,oe){F===null&&(F=Ce);let _e=z.isMesh&&z.matrixWorld.determinant()<0,Re=Of(w,F,q,X,z);te.setMaterial(X,_e);let we=q.index,We=1;if(X.wireframe===!0){if(we=S.getWireframeAttribute(q),we===void 0)return;We=2}let Xe=q.drawRange,ze=q.attributes.position,ct=Xe.start*We,St=(Xe.start+Xe.count)*We;oe!==null&&(ct=Math.max(ct,oe.start*We),St=Math.min(St,(oe.start+oe.count)*We)),we!==null?(ct=Math.max(ct,0),St=Math.min(St,we.count)):ze!=null&&(ct=Math.max(ct,0),St=Math.min(St,ze.count));let Bt=St-ct;if(Bt<0||Bt===1/0)return;ve.setup(z,X,Re,q,we);let Rt,wt=ye;if(we!==null&&(Rt=P.get(we),wt=qe,wt.setIndex(Rt)),z.isMesh)X.wireframe===!0?(te.setLineWidth(X.wireframeLinewidth*Se()),wt.setMode(L.LINES)):wt.setMode(L.TRIANGLES);else if(z.isLine){let Ve=X.linewidth;Ve===void 0&&(Ve=1),te.setLineWidth(Ve*Se()),z.isLineSegments?wt.setMode(L.LINES):z.isLineLoop?wt.setMode(L.LINE_LOOP):wt.setMode(L.LINE_STRIP)}else z.isPoints?wt.setMode(L.POINTS):z.isSprite&&wt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))wt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ve=z._multiDrawStarts,Ft=z._multiDrawCounts,vt=z._multiDrawCount,Mn=we?P.get(we).bytesPerElement:1,Cs=pe.get(X).currentProgram.getUniforms();for(let Sn=0;Sn<vt;Sn++)Cs.setValue(L,"_gl_DrawID",Sn),wt.render(Ve[Sn]/Mn,Ft[Sn])}else if(z.isInstancedMesh)wt.renderInstances(ct,Bt,z.count);else if(q.isInstancedBufferGeometry){let Ve=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ft=Math.min(q.instanceCount,Ve);wt.renderInstances(ct,Bt,Ft)}else wt.render(ct,Bt)};function At(w,F,q){w.transparent===!0&&w.side===Rn&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,_a(w,F,q),w.side=Yn,w.needsUpdate=!0,_a(w,F,q),w.side=Rn):_a(w,F,q)}this.compile=function(w,F,q=null){q===null&&(q=w),d=Te.get(q),d.init(F),y.push(d),q.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),w!==q&&w.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let X=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let oe=z.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let Re=oe[_e];At(Re,q,z),X.add(Re)}else At(oe,q,z),X.add(oe)}),d=y.pop(),X},this.compileAsync=function(w,F,q=null){let X=this.compile(w,F,q);return new Promise(z=>{function oe(){if(X.forEach(function(_e){pe.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){z(w);return}setTimeout(oe,10)}be.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let yt=null;function ui(w){yt&&yt(w)}function Kn(){Qi.stop()}function bh(){Qi.start()}let Qi=new of;Qi.setAnimationLoop(ui),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(w){yt=w,he.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},he.addEventListener("sessionstart",Kn),he.addEventListener("sessionend",bh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,I),d=Te.get(w,y.length),d.init(F),y.push(d),Q.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ze.setFromProjectionMatrix(Q,Xn,F.reversedDepth),J=this.localClippingEnabled,Ne=ue.init(this.clippingPlanes,J),m=Y.get(w,_.length),m.init(),_.push(m),he.enabled===!0&&he.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&Pl(oe,F,-1/0,x.sortObjects)}Pl(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(j,ne),rt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,rt&&De.addToRenderList(m,w),this.info.render.frame++,Ne===!0&&ue.beginShadows();let q=d.state.shadowsArray;Le.render(q,w,F),Ne===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(d.setupLights(),F.isArrayCamera){let oe=F.cameras;if(z.length>0)for(let _e=0,Re=oe.length;_e<Re;_e++){let we=oe[_e];Sh(X,z,w,we)}rt&&De.render(w);for(let _e=0,Re=oe.length;_e<Re;_e++){let we=oe[_e];Mh(m,w,we,we.viewport)}}else z.length>0&&Sh(X,z,w,F),rt&&De.render(w),Mh(m,w,F);I!==null&&A===0&&(Ie.updateMultisampleRenderTarget(I),Ie.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,F),ve.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],Ne===!0&&ue.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Pl(w,F,q,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ze.intersectsSprite(w)){X&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);let _e=B.update(w),Re=w.material;Re.visible&&m.push(w,_e,Re,q,ke.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ze.intersectsObject(w))){let _e=B.update(w),Re=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ke.copy(_e.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(Re)){let we=_e.groups;for(let We=0,Xe=we.length;We<Xe;We++){let ze=we[We],ct=Re[ze.materialIndex];ct&&ct.visible&&m.push(w,_e,ct,q,ke.z,ze)}}else Re.visible&&m.push(w,_e,Re,q,ke.z,null)}}let oe=w.children;for(let _e=0,Re=oe.length;_e<Re;_e++)Pl(oe[_e],F,q,X)}function Mh(w,F,q,X){let z=w.opaque,oe=w.transmissive,_e=w.transparent;d.setupLightsView(q),Ne===!0&&ue.setGlobalState(x.clippingPlanes,q),X&&te.viewport(R.copy(X)),z.length>0&&xa(z,F,q),oe.length>0&&xa(oe,F,q),_e.length>0&&xa(_e,F,q),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Sh(w,F,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new bn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Wi:Pn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let oe=d.state.transmissionRenderTarget[X.id],_e=X.viewport||R;oe.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);let Re=x.getRenderTarget(),we=x.getActiveCubeFace(),We=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(O),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),rt&&De.render(q);let Xe=x.toneMapping;x.toneMapping=Si;let ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),Ne===!0&&ue.setGlobalState(x.clippingPlanes,X),xa(w,q,X),Ie.updateMultisampleRenderTarget(oe),Ie.updateRenderTargetMipmap(oe),be.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let St=0,Bt=F.length;St<Bt;St++){let Rt=F[St],wt=Rt.object,Ve=Rt.geometry,Ft=Rt.material,vt=Rt.group;if(Ft.side===Rn&&wt.layers.test(X.layers)){let Mn=Ft.side;Ft.side=jt,Ft.needsUpdate=!0,wh(wt,q,X,Ve,Ft,vt),Ft.side=Mn,Ft.needsUpdate=!0,ct=!0}}ct===!0&&(Ie.updateMultisampleRenderTarget(oe),Ie.updateRenderTargetMipmap(oe))}x.setRenderTarget(Re,we,We),x.setClearColor(O,k),ze!==void 0&&(X.viewport=ze),x.toneMapping=Xe}function xa(w,F,q){let X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,oe=w.length;z<oe;z++){let _e=w[z],Re=_e.object,we=_e.geometry,We=_e.group,Xe=_e.material;Xe.allowOverride===!0&&X!==null&&(Xe=X),Re.layers.test(q.layers)&&wh(Re,F,q,we,Xe,We)}}function wh(w,F,q,X,z,oe){w.onBeforeRender(x,F,q,X,z,oe),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(x,F,q,X,w,oe),z.transparent===!0&&z.side===Rn&&z.forceSinglePass===!1?(z.side=jt,z.needsUpdate=!0,x.renderBufferDirect(q,F,X,z,w,oe),z.side=Yn,z.needsUpdate=!0,x.renderBufferDirect(q,F,X,z,w,oe),z.side=Rn):x.renderBufferDirect(q,F,X,z,w,oe),w.onAfterRender(x,F,q,X,z,oe)}function _a(w,F,q){F.isScene!==!0&&(F=Ce);let X=pe.get(w),z=d.state.lights,oe=d.state.shadowsArray,_e=z.state.version,Re=$.getParameters(w,z.state,oe,F,q),we=$.getProgramCacheKey(Re),We=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?Mt:ht).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",ee),We=new Map,X.programs=We);let Xe=We.get(we);if(Xe!==void 0){if(X.currentProgram===Xe&&X.lightsStateVersion===_e)return Ah(w,Re),Xe}else Re.uniforms=$.getUniforms(w),w.onBeforeCompile(Re,x),Xe=$.acquireProgram(Re,we),We.set(we,Xe),X.uniforms=Re.uniforms;let ze=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=ue.uniform),Ah(w,Re),X.needsLights=Bf(w),X.lightsStateVersion=_e,X.needsLights&&(ze.ambientLightColor.value=z.state.ambient,ze.lightProbe.value=z.state.probe,ze.directionalLights.value=z.state.directional,ze.directionalLightShadows.value=z.state.directionalShadow,ze.spotLights.value=z.state.spot,ze.spotLightShadows.value=z.state.spotShadow,ze.rectAreaLights.value=z.state.rectArea,ze.ltc_1.value=z.state.rectAreaLTC1,ze.ltc_2.value=z.state.rectAreaLTC2,ze.pointLights.value=z.state.point,ze.pointLightShadows.value=z.state.pointShadow,ze.hemisphereLights.value=z.state.hemi,ze.directionalShadowMap.value=z.state.directionalShadowMap,ze.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ze.spotShadowMap.value=z.state.spotShadowMap,ze.spotLightMatrix.value=z.state.spotLightMatrix,ze.spotLightMap.value=z.state.spotLightMap,ze.pointShadowMap.value=z.state.pointShadowMap,ze.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Xe,X.uniformsList=null,Xe}function Th(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Ah(w,F){let q=pe.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Of(w,F,q,X,z){F.isScene!==!0&&(F=Ce),Ie.resetTextureUnits();let oe=F.fog,_e=X.isMeshStandardMaterial?F.environment:null,Re=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xi,we=(X.isMeshStandardMaterial?Mt:ht).get(X.envMap||_e),We=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xe=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,St=!!q.morphAttributes.color,Bt=Si;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Bt=x.toneMapping);let Rt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,wt=Rt!==void 0?Rt.length:0,Ve=pe.get(X),Ft=d.state.lights;if(Ne===!0&&(J===!0||w!==b)){let un=w===b&&X.id===M;ue.setState(X,w,un)}let vt=!1;X.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Ft.state.version||Ve.outputColorSpace!==Re||z.isBatchedMesh&&Ve.batching===!1||!z.isBatchedMesh&&Ve.batching===!0||z.isBatchedMesh&&Ve.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ve.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ve.instancing===!1||!z.isInstancedMesh&&Ve.instancing===!0||z.isSkinnedMesh&&Ve.skinning===!1||!z.isSkinnedMesh&&Ve.skinning===!0||z.isInstancedMesh&&Ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ve.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ve.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ve.instancingMorph===!1&&z.morphTexture!==null||Ve.envMap!==we||X.fog===!0&&Ve.fog!==oe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ue.numPlanes||Ve.numIntersection!==ue.numIntersection)||Ve.vertexAlphas!==We||Ve.vertexTangents!==Xe||Ve.morphTargets!==ze||Ve.morphNormals!==ct||Ve.morphColors!==St||Ve.toneMapping!==Bt||Ve.morphTargetsCount!==wt)&&(vt=!0):(vt=!0,Ve.__version=X.version);let Mn=Ve.currentProgram;vt===!0&&(Mn=_a(X,F,z));let Cs=!1,Sn=!1,Tr=!1,Ot=Mn.getUniforms(),Un=Ve.uniforms;if(te.useProgram(Mn.program)&&(Cs=!0,Sn=!0,Tr=!0),X.id!==M&&(M=X.id,Sn=!0),Cs||b!==w){te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ot.setValue(L,"projectionMatrix",w.projectionMatrix),Ot.setValue(L,"viewMatrix",w.matrixWorldInverse);let vn=Ot.map.cameraPosition;vn!==void 0&&vn.setValue(L,Me.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&Ot.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ot.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Sn=!0,Tr=!0)}if(z.isSkinnedMesh){Ot.setOptional(L,z,"bindMatrix"),Ot.setOptional(L,z,"bindMatrixInverse");let un=z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ot.setValue(L,"boneTexture",un.boneTexture,Ie))}z.isBatchedMesh&&(Ot.setOptional(L,z,"batchingTexture"),Ot.setValue(L,"batchingTexture",z._matricesTexture,Ie),Ot.setOptional(L,z,"batchingIdTexture"),Ot.setValue(L,"batchingIdTexture",z._indirectTexture,Ie),Ot.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Ot.setValue(L,"batchingColorTexture",z._colorsTexture,Ie));let Nn=q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ce.update(z,q,Mn),(Sn||Ve.receiveShadow!==z.receiveShadow)&&(Ve.receiveShadow=z.receiveShadow,Ot.setValue(L,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Un.envMap.value=we,Un.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Un.envMapIntensity.value=F.environmentIntensity),Sn&&(Ot.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&zf(Un,Tr),oe&&X.fog===!0&&K.refreshFogUniforms(Un,oe),K.refreshMaterialUniforms(Un,X,V,Z,d.state.transmissionRenderTarget[w.id]),sr.upload(L,Th(Ve),Un,Ie)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(sr.upload(L,Th(Ve),Un,Ie),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ot.setValue(L,"center",z.center),Ot.setValue(L,"modelViewMatrix",z.modelViewMatrix),Ot.setValue(L,"normalMatrix",z.normalMatrix),Ot.setValue(L,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let un=X.uniformsGroups;for(let vn=0,Il=un.length;vn<Il;vn++){let es=un[vn];it.update(es,Mn),it.bind(es,Mn)}}return Mn}function zf(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Bf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,F,q){let X=pe.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),pe.get(w.texture).__webglTexture=F,pe.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let q=pe.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let kf=L.createFramebuffer();this.setRenderTarget=function(w,F=0,q=0){I=w,E=F,A=q;let X=!0,z=null,oe=!1,_e=!1;if(w){let we=pe.get(w);if(we.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(we.__webglFramebuffer===void 0)Ie.setupRenderTarget(w);else if(we.__hasExternalTextures)Ie.rebindTextures(w,pe.get(w.texture).__webglTexture,pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ze=w.depthTexture;if(we.__boundDepthTexture!==ze){if(ze!==null&&pe.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(w)}}let We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(_e=!0);let Xe=pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?z=Xe[F][q]:z=Xe[F],oe=!0):w.samples>0&&Ie.useMultisampledRTT(w)===!1?z=pe.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?z=Xe[q]:z=Xe,R.copy(w.viewport),D.copy(w.scissor),N=w.scissorTest}else R.copy(le).multiplyScalar(V).floor(),D.copy(xe).multiplyScalar(V).floor(),N=$e;if(q!==0&&(z=kf),te.bindFramebuffer(L.FRAMEBUFFER,z)&&X&&te.drawBuffers(w,z),te.viewport(R),te.scissor(D),te.setScissorTest(N),oe){let we=pe.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,q)}else if(_e){let we=F;for(let We=0;We<w.textures.length;We++){let Xe=pe.get(w.textures[We]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+We,Xe.__webglTexture,q,we)}}else if(w!==null&&q!==0){let we=pe.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,we.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(w,F,q,X,z,oe,_e,Re=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){te.bindFramebuffer(L.FRAMEBUFFER,we);try{let We=w.textures[Re],Xe=We.format,ze=We.type;if(!ge.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&q>=0&&q<=w.height-z&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(F,q,X,z,Ue.convert(Xe),Ue.convert(ze),oe))}finally{let We=I!==null?pe.get(I).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,X,z,oe,_e,Re=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we)if(F>=0&&F<=w.width-X&&q>=0&&q<=w.height-z){te.bindFramebuffer(L.FRAMEBUFFER,we);let We=w.textures[Re],Xe=We.format,ze=We.type;if(!ge.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(F,q,X,z,Ue.convert(Xe),Ue.convert(ze),0);let St=I!==null?pe.get(I).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,St);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Du(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.deleteBuffer(ct),L.deleteSync(Bt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,q=0){let X=Math.pow(2,-q),z=Math.floor(w.image.width*X),oe=Math.floor(w.image.height*X),_e=F!==null?F.x:0,Re=F!==null?F.y:0;Ie.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,_e,Re,z,oe),te.unbindTexture()};let Vf=L.createFramebuffer(),Hf=L.createFramebuffer();this.copyTextureToTexture=function(w,F,q=null,X=null,z=0,oe=null){oe===null&&(z!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=z,z=0):oe=0);let _e,Re,we,We,Xe,ze,ct,St,Bt,Rt=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(q!==null)_e=q.max.x-q.min.x,Re=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,Xe=q.min.y,ze=q.isBox3?q.min.z:0;else{let Nn=Math.pow(2,-z);_e=Math.floor(Rt.width*Nn),Re=Math.floor(Rt.height*Nn),w.isDataArrayTexture?we=Rt.depth:w.isData3DTexture?we=Math.floor(Rt.depth*Nn):we=1,We=0,Xe=0,ze=0}X!==null?(ct=X.x,St=X.y,Bt=X.z):(ct=0,St=0,Bt=0);let wt=Ue.convert(F.format),Ve=Ue.convert(F.type),Ft;F.isData3DTexture?(Ie.setTexture3D(F,0),Ft=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ie.setTexture2DArray(F,0),Ft=L.TEXTURE_2D_ARRAY):(Ie.setTexture2D(F,0),Ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let vt=L.getParameter(L.UNPACK_ROW_LENGTH),Mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Cs=L.getParameter(L.UNPACK_SKIP_PIXELS),Sn=L.getParameter(L.UNPACK_SKIP_ROWS),Tr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,We),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze);let Ot=w.isDataArrayTexture||w.isData3DTexture,Un=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Nn=pe.get(w),un=pe.get(F),vn=pe.get(Nn.__renderTarget),Il=pe.get(un.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,vn.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Il.__webglFramebuffer);for(let es=0;es<we;es++)Ot&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(w).__webglTexture,z,ze+es),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(F).__webglTexture,oe,Bt+es)),L.blitFramebuffer(We,Xe,_e,Re,ct,St,_e,Re,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||pe.has(w)){let Nn=pe.get(w),un=pe.get(F);te.bindFramebuffer(L.READ_FRAMEBUFFER,Vf),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Hf);for(let vn=0;vn<we;vn++)Ot?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nn.__webglTexture,z,ze+vn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Nn.__webglTexture,z),Un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,oe,Bt+vn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,oe),z!==0?L.blitFramebuffer(We,Xe,_e,Re,ct,St,_e,Re,L.COLOR_BUFFER_BIT,L.NEAREST):Un?L.copyTexSubImage3D(Ft,oe,ct,St,Bt+vn,We,Xe,_e,Re):L.copyTexSubImage2D(Ft,oe,ct,St,We,Xe,_e,Re);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Un?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ft,oe,ct,St,Bt,_e,Re,we,wt,Ve,Rt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ft,oe,ct,St,Bt,_e,Re,we,wt,Rt.data):L.texSubImage3D(Ft,oe,ct,St,Bt,_e,Re,we,wt,Ve,Rt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,oe,ct,St,_e,Re,wt,Ve,Rt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,oe,ct,St,Rt.width,Rt.height,wt,Rt.data):L.texSubImage2D(L.TEXTURE_2D,oe,ct,St,_e,Re,wt,Ve,Rt);L.pixelStorei(L.UNPACK_ROW_LENGTH,vt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Cs),L.pixelStorei(L.UNPACK_SKIP_ROWS,Sn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tr),oe===0&&F.generateMipmaps&&L.generateMipmap(Ft),te.unbindTexture()},this.initRenderTarget=function(w){pe.get(w).__webglFramebuffer===void 0&&Ie.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ie.setTextureCube(w,0):w.isData3DTexture?Ie.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ie.setTexture2DArray(w,0):Ie.setTexture2D(w,0),te.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,te.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var{sin:W,cos:ie,sqrt:Yc,pow:Ts,abs:_t,PI:Et,max:Ye,min:ot,atan2:Dn,hypot:ut,floor:Ct,exp:dt}=Math,ft=2*Et,Qg=G,He=(...i)=>new Qg(...i),Ge=91687;function re(){return Ge=Math.imul(Ge,1664525)+1013904223>>>0,Ge/4294967296}var C=(i,e)=>i+(e-i)*re(),_f=i=>i[Ct(re()*i.length)],at=(i,e,t)=>i+(e-i)*t,pa=i=>ot(1,Ye(0,i)),de=(i,e,t)=>{let n=pa((t-i)/(e-i));return n*n*(3-2*n)},yf=Float32Array.from({length:65536},()=>re());function ln(i,e){let t=Ct(i),n=Ct(e),s=de(0,1,i-t),r=de(0,1,e-n),a=(o,c)=>yf[o&255|(c&255)<<8];return at(at(a(t,n),a(t+1,n),s),at(a(t,n+1),a(t+1,n+1),s),r)}function gn(i,e,t=5){let n=0,s=.548;for(let r=0;r<t;r++){n+=s*ln(i,e);let a=i;i=i*1.71-e*1.241+23.2,e=a*1.241+e*1.71+6.7,s*=.48}return n}var Fe=i=>document.getElementById(i),Ln=Fe("world"),Lt=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&innerWidth<900,Ut,qi,Zc,ph,al;var Jc,Be;var xl=new us,Qe=new rn(59,1,.055,760),ma=[],Xi=[],ih=[];var Yi=[],sh=[],ji=[];var yr={},e1=He(-.153,.354,-1).normalize(),bf=He(-.48,.585,-.84).normalize(),Ee=i=>({value:i}),se={clock:Ee(0),windTime:Ee(0),wavePolarity:Ee(1),waveAge:Ee(50),epicenter:Ee(He()),war:Ee(0),pulse:Ee(0),bolt:Ee(0),meteorLight:Ee(0),phase:Ee(-1),dir:Ee(1),sun:Ee(bf),moon:Ee(e1),player:Ee(He()),smat:Ee(new kt),sdepth:Ee(null),ashDepth:Ee(null),relief:Ee(null),rv:Ee(new gt(1,1)),flames:Ee([]),lamps:Ee([]),noiseTex:Ee(null),capture:Ee(0),master:Ee(1),origin:Ee(He()),heart:Ee(He()),ascent:Ee(He()),drift:Ee(He()),drop:Ee(0),radiusM:Ee(0),charge:Ee(0),strike:Ee(He()),residue:Ee(0),quality:Ee(1),ripple:Ee(-1)},_l=59,ca=0,Vn=0,qt=0;function t1(i){return new Promise((e,t)=>new qr().load(MEDIA[i],n=>{n.wrapS=n.wrapT=Oi,n.anisotropy=ot(Ut.capabilities.getMaxAnisotropy(),Lt?4:8),["cloud","storm","sky"].includes(i)&&(n.wrapT=Qn),yr[i]=n,se["tx_"+i]=Ee(n),e(n)},void 0,t))}function n1(){let i=new Uint8Array(262144);for(let t=0;t<i.length;t++)i[t]=re()*255;let e=new $s(i,256,256,pn);e.magFilter=dn,e.minFilter=gc,e.generateMipmaps=!0,e.wrapS=e.wrapT=Oi,e.needsUpdate=!0,se.noiseTex.value=e}function Dt(i,e,t={},n={}){return new En({uniforms:{...se,...n},vertexShader:i,fragmentShader:e,side:Rn,...t})}function $i(i,e,t=!1,n=xl){let s=new Kt(i,e);return n.add(s),t&&sh.push(s),s}function ga(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Vr(n);return s.anisotropy=ot(Ut.capabilities.getMaxAnisotropy(),Lt?4:8),s}var $c=(i,e,t,n)=>i.setAttribute(e,new fn(t,n)),et=class{constructor(){Hn(this,"p",[]);Hn(this,"c",[]);Hn(this,"u",[]);Hn(this,"i",[])}v(e,t,n,s=0,r=0,a=[1,1,1]){return this.p.push(e,t,n),this.c.push(...a),this.u.push(s,r),this.p.length/3-1}plane(e,t,n,s,r,a=1,o=1,c=0){let l=this.v(...e,c,0,r);this.v(...t,c+a,0,r),this.v(...n,c+a,o,r),this.v(...s,c,o,r),this.i.push(l,l+1,l+2,l,l+2,l+3)}grid(e,t,n){let s=this.p.length/3;for(let r=0;r<=t;r++)for(let a=0;a<=e;a++)if(n(a/e,r/t,a,r),a*r){let o=s+r*(e+1)+a;this.i.push(o-e-2,o-e-1,o,o-e-2,o,o-1)}}box(e,t,n,s,r,a,o,c=0,l=1){let u=ie(c),h=W(c),f=(E,A,I)=>[e+(E*s*u+I*a*h)*.5,t+A*r*.5,n+(-E*s*h+I*a*u)*.5],p=(...E)=>this.plane(...E.slice(0,4),o,E[4]/l,E[5]/l,C(0,1)),g=f(-1,-1,1),v=f(1,-1,1),m=f(1,1,1),d=f(-1,1,1),_=f(-1,-1,-1),y=f(1,-1,-1),x=f(1,1,-1),T=f(-1,1,-1);p(g,v,m,d,s,r),p(y,_,T,x,s,r),p(_,g,d,T,a,r),p(v,y,x,m,a,r),p(d,m,x,T,s,a),p(_,y,v,g,s,a)}tube(e,t,n,s,r,a=7,o=1,c=!0){e=He(...e),t=He(...t);let l=t.clone().sub(e),u=l.length();l.normalize();let h=He().crossVectors(l,_t(l.y)>.92?He(0,0,1):He(0,1,0)).normalize(),f=He().crossVectors(l,h),p=this.p.length/3;if(this.grid(a,1,(g,v)=>{let m=at(n,s,v),d=(v?t:e).clone().addScaledVector(h,ie(g*ft)*m).addScaledVector(f,W(g*ft)*m);this.v(...d.toArray(),g*ft*n/o,v*u/o,r)}),!c)for(let g=1;g<a-1;g++)this.i.push(p,p+g+1,p+g,p+a+1,p+a+1+g,p+a+2+g)}geom(){let e=new zn;return $c(e,"position",this.p,3),$c(e,"tint",this.c,3),$c(e,"uv",this.u,2),e.setIndex(this.i),e.computeVertexNormals(),this.p=[],this.c=[],this.u=[],this.i=[],e}make(e,t){if(this.i.length)return $i(this.geom(),e,t)}};function hn(i,e){return i.map(t=>t*e)}var ff=(i,e,t)=>[W(i)*e,t,-ie(i)*e],$n=(i,e)=>ut(i/29,(e+17.4)/37);function nt(i,e){let t=ut(i,e*1.01),n=$n(i,e),s=de(12,26,t),r=.09*W(i*.55+e*.24)+.05*ie(e*.78-i*.16)+.34*(gn(i*.106+1,e*.106,4)-.5)+.28*de(6,16,t)*(.35+W(i*.5)*.75)+.48*de(13,20,t)*(.55+W(e*.57)*.36),a=dt(-((i+10)**2/183+(e+37)**2/104)),o=.61+.49*W(i*.186+e*.145)+.52*W(e*.279)+3.85*a+1.52*dt(-((i-19)**2/74+(e+17)**2/113))+.72*(gn(i*.093,e*.098,3)-.5);return r+s*(o-.466)+de(.87,1,n)*(.48+.33*ie(i*.59))-6.8*de(1.02,1.115,n)}var As=i=>.68*W(i*.55)+.56*ie(i*.25)+.6+de(12,30,-i)*(2.8*W(i*.236+2.14)-.68)+de(29,47,-i)*5;function ws(i,e){let t=ut(i+.24,e-.05),n=(gn(i*.62+3,e*.62,4)-.5)*1.45,s=_t(i-As(e))-.387-n*.481-.117*ie(e*1.23)+Ye(0,1.23-e)*1.16,r=ut((i+.48)*.933,e-.62)-2.38-n*.77-.247*W(i*.76-e*.93),a=de(9.5,14.3,e),o=ut(i+10,e+37)-1.12-n*.26;return de(-.22,.546,ot(s-a*.24,r,o))*(.784+.275*ln(i*.48,e*.48))}function Es(i,e,t){ma.push([i,e,t])}function mr(i,e,t,n,s=n,r=0){ih.push({x:i,y:e,z:t,s:n,w:s,base:r})}var Tt=2.52,je=5.38,ha=8.55,mh=32,Mf=je+ha+.84;function i1(i,e){return .31*W(i*.78+e*.25)+.28*W(e*.89-i*.34)+.096*W(2.12*i-.86*e)}function br(i,e){let t=ut(i-mn.x,e-mn.z);return-ha*Math.expm1(-(t+i1(i,e)*de(0,3.3,t))/mh)}function s1(i,e){let t=se.residue.value;if(!t)return 0;let n=ut(i-se.strike.value.x,e-se.strike.value.z);return t*(.154*dt(-((n-1.57)**2)*10.6)-.587*(1-de(.23,1.552,n)))}function rh(i,e){if(pt<0)return se.war.value;let t=de(-.054,.31,pt-je-br(i,e));return zt?1-t:t}var Gt=`
uniform float clock, windTime, waveAge, wavePolarity, war, pulse, meteorLight, bolt, phase, dir, ripple, quality, capture;
uniform vec3 sun,moon,player,origin,epicenter,heart,ascent,drift,strike;
uniform float drop,radiusM,charge,residue;
uniform sampler2D noiseTex;
uniform vec2 rv;
const float PI=3.14159265;
// Project a single world-space centre to a camera-parallel plane. The
// pupil is an exact circle even near the side of an ultra-wide viewport.
vec2 horizonOffset(vec3 ray,vec3 axis,mat3 rotation){
 vec3 q=transpose(rotation)*ray;
 vec3 v=transpose(rotation)*axis;
 return q.xy*max(.01,-v.z)/max(.002,-q.z)-v.xy;
}
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float n2(vec2 p){return texture2D(noiseTex,(p+.5)/256.).r;}
float nL(vec2 p){return textureLod(noiseTex,(p+.5)/256.,0.).r;}
float fbn(vec2 p){mat2 r=mat2(1.74,1.19,-1.19,1.74);float a=n2(p)*.54;p=r*p+7.4;a+=n2(p)*.27;p=r*p+31.;a+=n2(p)*.13;return a+.06*n2(r*p+12.);}
float hsh(vec2 a){vec3 p=fract(vec3(a.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
vec3 safeN(vec3 v){return v*inversesqrt(max(dot(v,v),.000001));}
const float TOUCH=${Tt},BURST=${je},SPAN=${ha},RANGE=${mh}.;
float scallop(vec2 p){
 return .31*sin(p.x*.78+p.y*.25)+.28*sin(p.y*.89-p.x*.34)+.096*sin(2.12*p.x-.86*p.y);
}
float fireDist(vec2 p,vec2 center){
 float d=length(p-center);
 return d+smoothstep(0.,3.3,d)*scallop(p);
}
float suction(){
   float q=smoothstep(TOUCH+.223,BURST-.36,phase);
   return (smoothstep(TOUCH+.151,TOUCH+.89,phase)*.31+.69*q)*(1.-smoothstep(BURST-.101,BURST+.266,phase));
}
float crater(vec2 p){
 if(residue<=0.)return 0.;
 float r=distance(p,strike.xz);
 return residue*(.154*exp(-sq(r-1.57)*10.6)-.587*(1.-smoothstep(.23,1.552,r)));
}
float arrivalTime(float d){return SPAN*(1.-exp(-d/RANGE));}
float elapsed(vec2 p){
 return phase-BURST-arrivalTime(fireDist(p,origin.xz));
}
float era(float age){
 float f=smoothstep(-.045,.279,age);
 return dir>0.?f:1.-f;
}
float scars(vec3 p){
 if(phase<0.)return war;
 return era(elapsed(p.xz));
}
vec3 hotHue(){return dir>0.?vec3(1.36,.438,.075):vec3(.291,.648,1.018);}
float cinders(vec2 p){
 // A fixed map shared by soot, grass and straw. It never advects with the wind.
 vec2 q=p+vec2(nL(.319*p),nL(.359*p+74.))*1.52;
 float windrow=.55*nL(vec2(.139*q.x+.061*q.y,.32*q.y-.096*q.x)+26.)+.28*nL(q*.556)+.17*nL(q*1.473+31.);
 float d=length(p-strike.xz);
 return max(1.-smoothstep(2.85,6.7,d),smoothstep(.292,.619,windrow+.111*(1.-smoothstep(4.,16.,d))));
}
float pressureAt(vec3 p){
 if(waveAge>SPAN+4.5)return 0.;
 float r=fireDist(p.xz,epicenter.xz);
 float lag=waveAge-arrivalTime(r);
 float onset=smoothstep(-.24,.42,lag)*smoothstep(0.,.29,waveAge);
 float release=smoothstep(.85,3.32,lag);
 return onset*(1.-release)*(.41+.59*exp(-r*.025));
}
float waveAt(vec3 p){
 if(ripple<0.)return 0.;
 return (1.-smoothstep(.999,1.07,length((p.xz+vec2(0.,17.4))/vec2(29.,37.))))*exp(-abs(elapsed(p.xz))*7.12)*smoothstep(0.,.16,phase-BURST);
}
vec3 starTint(){return mix(vec3(.378,.775,1.),mix(vec3(.74,.764,1.),vec3(1.,.397,.093),smoothstep(TOUCH-.12,BURST-.17,phase)),dir*.5+.5);}
float radiance(vec3 p){
 if(meteorLight<=0.)return 0.;
 vec3 delta=heart-p;
 return meteorLight*min(1.5,mix(39.,17.,smoothstep(2.77,3.39,phase))/(mix(25.,5.,smoothstep(2.77,3.39,phase))+dot(delta,delta)));
}
float flicker(vec2 q){
 return .28+.34*nL(q*1.29+phase*2.)+.38*nL(q*.635-phase*2.76);
}
`,va=`
uniform vec4 flames[11],lamps[10];
uniform mat4 smat;
uniform sampler2D sdepth,ashDepth;
float shade(vec3 p,vec3 n){
 vec3 v=(smat*vec4(p+n*.028,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(v-.5),vec3(.499))))return 1.;
 float b=v.z-.00044;
 vec4 s;
 if(scars(p)<.5)s=vec4(textureLod(sdepth,v.xy+vec2(-.00028,.00013),0.).r,textureLod(sdepth,v.xy+vec2(.00013,.00028),0.).r,textureLod(sdepth,v.xy+vec2(.00028,-.00013),0.).r,textureLod(sdepth,v.xy+vec2(-.00013,-.00028),0.).r);
 else s=vec4(textureLod(ashDepth,v.xy+vec2(-.00028,.00013),0.).r,textureLod(ashDepth,v.xy+vec2(.00013,.00028),0.).r,textureLod(ashDepth,v.xy+vec2(.00028,-.00013),0.).r,textureLod(ashDepth,v.xy+vec2(-.00013,-.00028),0.).r);
 return .16+.84*dot(smoothstep(b-.00024,b+.00024,s),vec4(.25));
}
float points(vec3 p){
 float a=0.;
 for(int i=0;i<10;i++){vec3 d=p-lamps[i].xyz;a+=lamps[i].w/(.38+dot(d,d));}
 if(war>.001||phase>BURST)for(int i=0;i<11;i++){vec3 d=p-flames[i].xyz;a+=flames[i].w/(1.4+dot(d,d));}
 return a;
}
vec3 mist(vec3 c,vec3 p){
 vec3 off=p-cameraPosition;
 float d=length(off);
 vec3 rd=off/max(.01,d);
 float g=pow(sat(dot(moon,rd)),6.);
 float lo=exp(-max(p.y,0.)*.152);
 float h=nL(p.xz*.052+vec2(clock*.034,0.));
 vec3 air=mix(mix(vec3(.286,.399,.585),vec3(.784,.622,.612),g*.81),mix(vec3(.38,.245,.29),vec3(1.,.42,.16),g*.64+lo*.22),war);
 float f=(.0031+.0053*lo*(.26+.99*h)+war*.00045)*max(0.,d-3.);
 f+=smoothstep(32.,125.,d)*lo*(.21+h*.79);
 f+=smoothstep(.6,18.,-p.y)*.81;
 if(p.y< -1.5){
   vec2 loc=p.xz*vec2(.081,.13)+vec2(-.092,.023)*clock;
   float cloud=.54*nL(loc)+.27*nL(loc*2.34+3.28)+.138*nL(loc*4.82)+.052*nL(loc*11.);
   float depth=smoothstep(1.5,12.4,-p.y);
   float bank=smoothstep(.266,.766,cloud);
   f+=depth*(.184+1.59*bank);
   air=mix(air,air*(.573+.757*bank)+vec3(.072,.054,.041)*bank,depth);
 }
 air+=bolt*vec3(.65,.75,.96);
 return mix(c,air,1.-exp(-f))+waveAt(p)*hotHue()*.188;
}
`;function r1(){let i=Dt(`varying vec3 ray;
 void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,Gt+`
 varying vec3 ray;uniform sampler2D tx_cloud,tx_storm,tx_luna,tx_sky;
 float skyNoise(vec2 p){mat2 r=mat2(1.74,1.19,-1.19,1.74);float a=nL(p)*.54;p=r*p+7.4;a+=nL(p)*.27;p=r*p+31.;a+=nL(p)*.13;return a+.06*nL(r*p+12.);}
 void main(){
 vec3 r=normalize(ray);
 float elev=asin(clamp(r.y,-1.,1.)),azi=atan(r.z,r.x)-atan(moon.z,moon.x);
 float h=sat(elev*.63662),m=distance(moon,r),face=dot(moon,r);
 float th=azi*.159155+clock*.000068;
 vec2 c=vec2(th+.611,.001+min(.998,h*1.12));
 vec3 photo=textureLod(tx_cloud,c,.13).rgb;
 vec3 wet=textureLod(tx_storm,vec2(th+.591+clock*.00024,h*.96),.14).rgb;
 vec3 stars=textureLod(tx_sky,vec2(azi*.159155+.6003,clamp(h*.85+.003,.003,.999)),.25).rgb;
 float detail=photo.r-photo.b*.66;
 float cl=smoothstep(.042,.39,detail);
 float dsky=pow(1.-sat(elev*.85),3.);
 float hglow=exp(-abs(r.y-.042)*6.);
 float hl=pow(sat(face),5.);
 vec3 blue=mix(vec3(.024,.062,.146),vec3(.284,.45,.67),dsky);
 vec3 dusk=mix(blue,vec3(.96,.605,.48),hglow*(.45+.48*hl));
 dusk+=vec3(1.,.508,.25)*hl*exp(-abs(elev-.15)*6.)*.24;
 vec3 cloud=mix(vec3(.091,.141,.276),vec3(.551,.428,.445),sat(.12+(.5*hl+.51*hglow)+.45*(photo.g-.5)));
 cloud+=(photo.g-.55)*vec3(.57,.53,.54);
 dusk=mix(dusk,cloud,.86*cl);
 dusk+=max(vec3(0.),(stars-.65))*.97*smoothstep(.1,.43,h);
 float st=hsh(floor(vec2(th*1024.,h*288.)));
 dusk+=smoothstep(.999,.99997,st)*smoothstep(.18,.47,h)*(.34+.21*sin(clock*1.25+st*10030.))*(1.-cl);
 float seam=1.-smoothstep(-3.141593,-2.61,atan(r.z,r.x));
 vec2 sootP=vec2(th*45.+clock*.017,h*14.+wet.r*1.6);
 float soot=skyNoise(sootP);
 if(seam>0.)soot=mix(soot,skyNoise(sootP+vec2(45.,0.)),seam);
 float sc=smoothstep(.16,.8,.64*soot+.42*wet.r);
 vec3 black=mix(vec3(.04,.047,.085),vec3(.31,.185,.24),sat(dsky+.54*(soot-.4)));
 vec3 burn=black*(.44+sc*.98)+vec3(1.,.264,.044)*pow(hglow,.72)*(.35+sc*.97)*(.62+hl*.78);
 burn+=vec3(.45,.128,.075)*max(0.,photo.r*.72+wet.g*.64+soot*.79-.994)*(.42+hl);
 burn=mix(burn,burn*.52,smoothstep(.34,.84,soot)*smoothstep(.09,.39,elev));
 vec2 scuv=vec2(th*29.-clock*.042,h*14.+wet.r*.89);
 float stormLayer=skyNoise(scuv*1.41+vec2(.49,soot));
 if(seam>0.)stormLayer=mix(stormLayer,skyNoise((scuv+vec2(29.,0.))*1.41+vec2(.49,soot)),seam);
 float ragged=smoothstep(.28,.672,stormLayer+.07*soot);
 vec3 mass=mix(vec3(.068,.073,.135),vec3(.167,.121,.145),soot);
 burn=mix(burn,mass,smoothstep(.0,.5,h+.4*ragged-.136)*.836);
 burn+=vec3(.879,.19,.023)*exp(-abs(r.y-.074)*13.)*(.29+.42*sc);
 // The glow in the cloud bank climbs outwards and up from the strike.
 float skyEra=war;
 if(phase>BURST){
    vec3 dst=origin-cameraPosition;
    vec3 axis=normalize(vec3(dst.x,.12,dst.z)+vec3(.0001));
    float sweep=1.-sat(.5+.5*dot(r,axis));
    float height=smoothstep(-.111,1.23,elev);
    float lag=1.16+3.43*sweep+2.21*height+1.19*(soot+stormLayer-.948);
    float line=phase-BURST-lag;
    float local=smoothstep(-.68,1.72,line);
    skyEra=mix(war,dir>0.?local:1.-local,.84);
    dusk+=hotHue()*.196*exp(-abs(line-.13)*2.3)*(.37+.63*sc);
 }
 vec3 col=mix(dusk,burn,skyEra);
 col+=mix(vec3(1.,.93,.8),vec3(1.,.37,.126),skyEra)*(.169*exp(-m*5.)+.215*exp(-m*16.)+.106*exp(-abs(m-.062)*85.));
 vec3 mx=normalize(cross(moon,vec3(0.,1.,0.))),my=cross(mx,moon);
 vec2 md=vec2(dot(mx,r),dot(my,r))/.061;
 if(m<.065){
 vec2 uv=vec2(atan(md.x,sqrt(max(.0001,1.-dot(md,md))))*.159155,asin(clamp(md.y,-1.,1.))*.31831)+.5;
 float terrain=texture2D(tx_luna,uv).r;
 vec3 white=mix(vec3(1.29,1.216,1.08),vec3(1.74,.87,.47),skyEra);
 col=mix(col,white*(.31+1.218*terrain)*(1.- .26*smoothstep(.79,1.,length(md))),1.-smoothstep(.060,.0618,m));}
 col=mix(col,col*.18+vec3(.059,.038,.074),skyEra*.84*ragged*smoothstep(.08,.28,r.y));col+=bolt*(.3+wet.g*.8+cl*.61)*vec3(.76,.83,1.);
 // Shafts of moonlight in the moving bank of high clouds
 vec2 beam=md*vec2(.92,1.);
 float falloff=smoothstep(.074,.18,m)*(1.-smoothstep(.24,.85,m));
 float facingDown=smoothstep(.0,.21,-beam.y);
 float angle=beam.x/max(.39,-beam.y);
 float rays=.61*nL(vec2(angle*8.,.49*clock*.14))+.27*nL(vec2(angle*23.,.071*clock+7.53))+.12*nL(vec2(angle*91.,0.));
 float shafts=(.079+.026*photo.b)*smoothstep(.23,.86,rays)*falloff*facingDown*exp(-.49*abs(angle));
 col+=mix(vec3(1.,.808,.688),vec3(1.,.49,.17),skyEra)*shafts;
 col=mix(col,mix(vec3(.052,.088,.186),vec3(.049,.048,.091),skyEra),smoothstep(.685,.993,h));
 if(meteorLight>0.){
   vec3 beam=normalize(heart-cameraPosition);
   float g=length(r-beam);
   float fire=(.46+.6*photo.r+.38*wet.r+cl*.34);
   float flare=exp(-abs(phase-BURST)*4.5);
   col*=1.-.49*meteorLight;
   col+=starTint()*meteorLight*(exp(-g*3.47)*.524*fire+.29*flare*(.39+hglow));
 }
 gl_FragColor=vec4(col,1.);
 }`,{side:jt,depthWrite:!1});Jc=$i(new Gr(1,40,24),i),Jc.frustumCulled=!1,Jc.renderOrder=8}var a1=Gt+`
 attribute vec3 tint;
 varying vec2 vUV;
 varying vec3 P,N,C;
 varying float sh,pt;
 void main(){P=position;N=normal;C=tint;vUV=uv;
 #if defined(LAND) || defined(GRAVEL)
 P.y+=crater(P.xz);
 #endif
 #ifdef PAPER
 P.xz+=vec2(cos(uv.x),sin(uv.x))*uv.y*(.08+.052*sin(clock*3.+P.z*5.));
 P.x+=uv.y*uv.y*(.071+.08*sin(clock*3.+P.z*2.));
 P.y+=uv.y*.034*sin(clock*2.71+P.x);
 P.xz+=safeN(P-heart).xz*(radiance(P)*.13+pressureAt(P)*.29)*uv.y;
 #endif
 #if defined(FLAG) || defined(RIPPED)
 float free=pow(1.-uv.y,1.27);
 float a=P.x*1.9+P.z*.8+windTime*2.56+uv.y*5.;
 P.x+=free*(.42+.35*war+.23*sin(a)+.15*meteorLight+pressureAt(P)*.12);
 P.xz+=safeN(P-heart).xz*free*(radiance(P)*.26+pressureAt(P)*.79);
 P.xz+=safeN(origin-P).xz*suction()*free*1.31*(1.-smoothstep(1.31,8.,distance(P.xz,origin.xz)));
 P.z+=free*(.189*sin(2.*a+uv.x*4.)+.17*cos(.78*a+uv.x*3.));
 P.y+=free*(.16+.1*sin(1.3*a)+.06*cos(uv.x*13.+a)+.17*war);
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,o1=Gt+va+`
 varying vec3 P,N,C;
 varying vec2 vUV;
 uniform sampler2D tx_soil,tx_soilN,tx_grit,tx_gritN,tx_dirt,tx_dirtN,tx_cloud,texMap,normMap,tx_crag,tx_cragN,tx_banner,contact;
 vec3 dNormal(vec3 n,vec3 p,vec2 uv,vec3 t){
 vec3 v1=dFdx(p),v2=dFdy(p),c1=cross(v2,n),c2=cross(n,v1);vec2 a=dFdx(uv),b=dFdy(uv);
 vec3 tx=c1*a.x+c2*b.x,ty=c1*a.y+c2*b.y;
 float sc=inversesqrt(max(.00000001,max(dot(tx,tx),dot(ty,ty))));
 return normalize(n*max(.25,t.z)+(tx*t.x+ty*t.y)*sc);}
 void main(){
 vec3 E=cameraPosition-P,V=normalize(E),n=normalize(N),tint=C;
 float dst=length(E);float season=scars(P);
 if(dot(n,V)<0.)n*=-1.;
 vec3 al=tint;float wet=0.,ao=1.,gloss=0.,metal=0.;
 #ifdef LAND
 vec2 a=P.xz*.327,b=P.zx*.279;
 float j=fbn(P.xz*.83+51.);
 float field=smoothstep(.12,.85,C.r*.68+j*.56);
 float stone=smoothstep(.32,.64,j*.68+n2(P.xz*1.1)*.34);
 vec3 mud=texture2D(tx_soil,a).rgb, grit=texture2D(tx_grit,b).rgb;
 vec3 weeds=texture2D(tx_dirt,a*.77).rgb;
 vec3 tn=mix(texture2D(tx_soilN,a).xyz,texture2D(tx_gritN,b).yxz,stone);
 vec3 tn2=texture2D(tx_dirtN,a*.77).rgb;
 vec2 grainUV=mat2(.828,.563,-.563,.828)*P.xz*1.978;
 float microBlend=(1.-smoothstep(3.73,10.,dst))*(.51+.49*quality/(quality+.28));
 vec3 gritFine=texture2D(tx_grit,grainUV).rgb;
 vec3 fineBump=texture2D(tx_soilN,grainUV*.865+tn.x*.02).xzy*2.-1.;
 wet=smoothstep(.53,.578,.76*fbn(P.xz*.66+vec2(21.,3.))+n2(P.xz*3.)*.072+.095-P.y*.29+(mud.r-.39)*.22)*(1.-field);
 n=normalize(n+(mix(tn,tn2,field).xzy*2.-1.)*vec3(.83,.11,.83)*(1.-.92*wet));
 al=mix(mix(mud*1.04,grit*.77,stone),weeds*vec3(.57,.54,.55),field)*(.76+.48*n2(P.xz*.562));
 vec3 pebbles=texture2D(tx_dirt,grainUV*.647).rgb;
 float grains=mix(gritFine.g,pebbles.g,field);
 al*=1.+microBlend*clamp((grains-.411)*.66,-.23,.24);
 n=normalize(n+fineBump*vec3(.448,.061,.448)*microBlend*(1.-wet*.84));
 al*=1.-.33*wet;float leavesAO=texture2D(contact,.5+(P.xz+vec2(0.,17.4))/vec2(68.,84.)).r;
 ao=(1.-.28*C.r)*(.58+.42*leavesAO);gloss=.48*leavesAO;
 float loss=season;
 float fieldEdge=1.-smoothstep(.971,1.034,length((P.xz+vec2(0.,17.4))/vec2(29.,37.)));
 loss*=fieldEdge;
 float touched=cinders(P.xz);
 vec2 smelt=P.xz-strike.xz;
 float rimD=length(smelt);
 float rimGap=rimD+1.36*(j-.5)+.24*(tn.y-.43);
 float carbon=max(loss,residue)*(1.-smoothstep(1.62,3.13,rimGap));
 float wheel=atan(smelt.y,smelt.x);
 float lane=abs(sin(13.*wheel+.71+tn.y*4.51+rimD*.416+j*6.));
 float vein=1.-smoothstep(.011,.134,lane);
 float rimL=abs(rimGap-1.39);
 float corona=1.-smoothstep(.0,.17,rimL);
 float hot=carbon*(.07+1.02*vein+corona*.47)*smoothstep(.36,.65,j*.51+tn.y*.64);
 float ash=smoothstep(.22,.57,touched*.55+.31*j+.37*n2(P.xz*.347));
 float charcoal=loss*(.39+.61*max(.47*ash,touched));
 float pattern=fbn(a*5.+tn.xy*.09);
 float split=abs(pattern-.506);
 vec3 raw=texture2D(tx_crag,a*1.64).rgb;
 al=mix(al,(.077+.56*raw.g+microBlend*(grains-.38)*.18)*mix(vec3(.188,.172,.173),vec3(.686,.652,.656),smoothstep(.40,.69,pattern)),charcoal);
 float coals=loss*ash*(1.-smoothstep(.002,.018,split))*smoothstep(.51,.75,n2(P.xz*1.6));
 al=mix(al,vec3(.052,.033,.038)+raw*.103,carbon);
 float fineAsh=smoothstep(.422,.764,pattern*.55+gritFine.r*.56+.16*touched);
 al=mix(al,al*vec3(.52,.51,.57)+vec3(.066,.061,.061)*fineAsh,loss*touched);
 wet*=1.-loss*.87;
 wet*=1.-.79*loss;
 ao=mix(ao,.71,loss*.41);
 #elif defined(RIPPED)
 vec4 fg=texture2D(tx_banner,vUV);float rag=fbn(vUV*vec2(22.,4.)+C.r*26.);
 if(fg.a<.33||rag+vUV.y*1.26<.692||rag<.149)discard;
 n=normalize(cross(dFdx(P),dFdy(P)));if(dot(n,V)<0.)n=-n;
 al=fg.rgb*C*(.42+.73*rag);
 #elif defined(FLAG)
 vec4 fg=texture2D(tx_banner,vUV);if(fg.a<.35)discard;
 n=normalize(cross(dFdx(P),dFdy(P)));if(dot(n,V)<0.)n=-n;
 al=fg.rgb*(.78+.35*n2(vUV*250.))*C;
 #elif defined(SCAN)
 vec3 raw=texture2D(texMap,vUV).rgb;
 vec3 vn=texture2D(normMap,vUV).rgb*2.-1.;
 n=dNormal(n,P,vUV,vn*vec3(.78,.78,1.));
 float luma=dot(raw,vec3(.28,.59,.13));
 #ifdef CLIFF
 const float farRock=1.;
 #else
 const float farRock=0.;
 #endif
 float tones=fbn(vec2(P.x*.67+P.z*.57,P.y*.79)+vn.xy*.35);
 al=mix(raw,vec3(luma)*vec3(.95,.99,1.),.27+.37*farRock)*C;
 vec3 tr=pow(abs(n),vec3(4.)); tr/=dot(tr,vec3(1.));
 vec3 q=P*mix(.836,.214,farRock);
 vec3 fine=texture2D(tx_crag,q.zy).rgb*tr.x+texture2D(tx_crag,q.xz).rgb*tr.y+texture2D(tx_crag,q.xy).rgb*tr.z;
 vec2 fn=texture2D(tx_cragN,q.zy).xy*2.-1.,gn=texture2D(tx_cragN,q.xz).xy*2.-1.,hn=texture2D(tx_cragN,q.xy).xy*2.-1.;
 vec3 dd=vec3(0.,fn.y,fn.x)*tr.x+vec3(gn.x,0.,gn.y)*tr.y+vec3(hn,0.)*tr.z;
 n=normalize(n+dd*mix(.59,.34,farRock));
 al*=mix(vec3(.86,.938,1.),vec3(.77,.8,.847)*(.67+.61*tones),farRock)*(.43+1.13*fine.g);
 al*=mix(.74,1.097,smoothstep(.18,.48,luma));
 #ifndef CLIFF
 vec3 fineP=q*3.097;
 vec3 dx=texture2D(tx_cragN,fineP.zy).rgb*2.-1.,dy=texture2D(tx_cragN,fineP.xz).rgb*2.-1.,dz=texture2D(tx_cragN,fineP.xy).rgb*2.-1.;
 float nearRock=1.-smoothstep(2.,7.5,dst);
 vec3 bumps=vec3(0.,dx.y,dx.x)*tr.x+vec3(dy.x,0.,dy.y)*tr.y+vec3(dz.x,dz.y,0.)*tr.z;
 n=normalize(n+nearRock*.65*bumps);
 float micro=texture2D(tx_crag,fineP.zy).r*tr.x+texture2D(tx_crag,fineP.xz).r*tr.y+texture2D(tx_crag,fineP.xy).r*tr.z;
 float speckle=texture2D(texMap,vUV*5.13).g;
 float cavity=smoothstep(.1,.38,speckle+.27*(micro-.42));
 al*=mix(1.,.53+1.06*micro+.16*cavity,nearRock);
 float slope=n.y*.34+tones*.61+.68*(micro-.46)+.21*(raw.g-raw.b)-.094;
 float growth=smoothstep(.441,.689,slope);
 float path=.68*sin(P.z*.55)+.56*cos(P.z*.25)+.6;
 float scuff=(1.-smoothstep(.42,.88,abs(P.x-path)+.24*(tones-.5)))*smoothstep(10.31,10.88,P.z);
 growth*=1.-scuff;
 al*=.635+.696*micro;
 al=mix(al,al*vec3(.892,1.,.667)+vec3(.05,.048,.011)*micro,growth*.76*(1.-war*.86));
 al=mix(al,al*vec3(.72,.61,.54)+vec3(.135,.111,.089)*(.44+micro),scuff);
 wet=scuff*smoothstep(.36,.58,micro+tones*.12);
 #endif
 ao=.73+.27*smoothstep(-.2,.85,P.y);
 gloss=.13+wet*.41;
 #elif defined(ROCK)
 vec3 w=pow(abs(n),vec3(5.));w/=dot(w,vec3(1.));
 vec3 o=P*mix(.709,.167,smoothstep(9.,45.,dst));
 vec3 t0=texture2D(texMap,o.zy).rgb,t1=texture2D(texMap,o.xz).rgb,t2=texture2D(texMap,o.xy).rgb;
 vec3 tex=t0*w.x+t1*w.y+t2*w.z;
 vec2 a=texture2D(normMap,o.zy).xy*2.-1.,b=texture2D(normMap,o.xz).xy*2.-1.,c=texture2D(normMap,o.xy).xy*2.-1.;
 al=tex*C;
 vec3 slate=P*2.1;
 float patina=texture2D(tx_crag,slate.zy).g*w.x+texture2D(tx_crag,slate.xz).g*w.y+texture2D(tx_crag,slate.xy).g*w.z;
 al*=mix(1.,.52+.921*patina,1.-smoothstep(4.,14.,dst));
 if(dst>24.){float shale=fbn(P.xz*.411+P.y*.76);al*=.74+.63*shale;al=mix(al,al*vec3(.43,.68,.623),smoothstep(.54,.72,shale));}
 gloss=.25;
 n=normalize(n+(vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c,0.)*w.z)*.77);
 ao=.73+.27*smoothstep(-.2,.85,P.y);
 #elif defined(MOUNT)
 vec3 rock=texture2D(tx_crag,vUV*1.38).rgb;
 vec3 cr=texture2D(tx_crag,P.zy*.145).rgb;
 float striate=fbn(P.xz*.21+cr.gb*.74);
 float mask=.28*n.y+.27*(rock.g-.44)+.13*(striate-.45)+.0163*(P.y-22.);
 float crest=smoothstep(.349,.44,mask);
 float g=smoothstep(.06,.67,dot(n,normalize(vec3(-.72,.18,-.75))));
 vec3 shale=vec3(.045,.101,.192)+(.6*rock.grb+.426*cr.rgb)*C;
 vec3 snow=vec3(.733,.796,.96)*(.734+.56*rock.b)*(.87+.32*g);
 al=mix(shale,snow,crest);
 al=mix(al,vec3(.067,.121,.179)*(.62+striate*.74),.72*(1.-smoothstep(6.,22.,P.y)));
 al*=.72+.46*striate;
 #elif defined(BARK) || defined(ASHWOOD)
 vec3 barkSample=texture2D(texMap,vUV).rgb;
 vec3 ridged=texture2D(texMap,vUV*vec2(2.37,1.612)+vec2(.14,.69)).rgb;
 vec3 normBark=texture2D(normMap,vUV).xyz*2.-1.;
 vec3 fineBark=texture2D(normMap,vUV*vec2(3.89,3.16)).xyz*2.-1.;
 normBark.xy+=fineBark.xy*.398*(1.-smoothstep(2.1,8.,dst));
 n=dNormal(n,P,vUV,normBark*vec3(1.08,1.08,1.));
 float split=smoothstep(.225,.414,barkSample.g*.762+ridged.g*.291);
 al=C*barkSample*vec3(.87,.933,1.)*(.616+.753*ridged.g)*(.51+.545*split);
 float lichen=fbn(P.xz*1.68+P.y*.8)+.275*n.y+.7*(ridged.g-ridged.r);
 al=mix(al,al*vec3(.718,.907,.636)+vec3(.013,.038,.013),.754*smoothstep(.494,.762,lichen));
 ao=.69+.31*smoothstep(-.06,1.335,P.y);
 gloss=.173;
 #ifdef ASHWOOD
 float silver=smoothstep(.41,.721,.67*ridged.g+.6*lichen);
 al=(.36+.41*silver)*al*vec3(.84,.662,.696);
 float seam=smoothstep(.238,.054,barkSample.g)*smoothstep(.68,.914,fbn(P.xy*.8+P.zz*.41)+.051*sin(clock*1.43));
 float flame=seam*(.68+.32*sin(3.*clock+P.y));
 #endif
 #elif defined(PAPER)
 al=C*(.96+.216*n2(vUV*37.));gloss=.27;
 #elif defined(SOLID)
 vec4 tex=texture2D(texMap,vUV);al=tex.rgb*C;
 n=dNormal(n,P,vUV,(texture2D(normMap,vUV).xyz*2.-1.)*vec3(.68,.68,1.));gloss=.25;
 #elif defined(BROKEN)
 if(C.r>1.49){
 vec3 flame=C*vec3(.87,.48,.145)*(.79+.18*sin(4.*clock+P.x*6.4+P.y*8.));
 gl_FragColor=vec4(mist(flame,P),1.);return;}
 vec3 pix=texture2D(texMap,vUV).rgb;
 float soot=fbn(P.xy*.6+P.zz*.34);
 if(P.y>10.&&soot<.347)discard;
 al=C*pix*mix(vec3(.29,.24,.23),vec3(1.76,1.593,1.56),smoothstep(.32,.79,soot));
 #elif defined(LANTERN)
 vec2 screenUV=vec2(vUV.x*9.77,vUV.y*7.407);
 float paper=nL(vUV*126.)*.37+.63*fbn(vUV*37.);
 float frame=smoothstep(.012,.076,abs(fract(screenUV.x)-.5));
 float ash=scars(P);
 float wick=smoothstep(0.,.74,sin(3.14159*screenUV.y))*(.944+.056*sin(clock*4.1+P.x+paper*2.));
 vec3 glow=mix(vec3(1.46,.673,.24),vec3(2.56,1.62,.861),wick)*(.85+.34*paper);
 vec3 coal=mix(vec3(.045,.035,.046),vec3(.218,.129,.087),paper)*(.39+.6*wick);
 coal+=vec3(.52,.108,.023)*smoothstep(.614,.849,paper)*(.4+.54*wick);
 vec3 pane=mix(glow,coal,ash)*(.45+.55*frame);
 gl_FragColor=vec4(mist(pane,P),1.);return;
 #elif defined(BUILD)
 if(C.r>1.5){vec3 g=C*(1.+war*(.4+.65*sin(5.*clock+P.y)))*(.86+.12*sin(clock*1.8+P.z));
 gl_FragColor=vec4(mist(g,P),1.);return;}
 al=C*(texture2D(texMap,vUV).rgb*.85+vec3(.67,.75,.8));
 if(C.b>C.r*1.14)gloss=.53;
 #elif defined(SWORD)
 al=C;gloss=1.;metal=1.;
 #endif
 float sh=1.;
 #ifndef MOUNT
 if(dst<61.)sh=mix(shade(P,n),.9,season*.48);
 #endif
 float direct=dot(n,sun);float cosL=sat(.55*max(0.,direct)+.45*smoothstep(-.04,.26,direct));
 float nd=sat(dot(n,V)),up=.5+.5*n.y;
 float l=cosL*sh;
 vec3 scatter=vec3(.476,.586,.831)*(.585+.36*up);
 vec3 irradiance=mix(scatter+vec3(.569,.427,.361)*l,vec3(.291,.246,.313)*(.56+.54*up)+vec3(.616,.322,.209)*l,season);
 irradiance*=1.-.34*meteorLight;
 float pool=0.;
 #ifndef MOUNT
 if(dst<51.)pool=points(P);
 #endif
 vec3 heat=vec3(1.,.46,.138)*min(pool,2.5);
 irradiance+=heat*(.64+.27*up)+bolt*vec3(.7,.89,1.);
 float fres=pow(1.-nd,3.);
 float spec=pow(sat(dot(n,normalize(sun+V))),38.)*sh;
 vec3 col=al*irradiance*ao;
 col+=gloss*(vec3(1.,.83,.59)*spec*.5+fres*(irradiance*.21+heat*.39));
 col+=pow(1.-nd,4.)*vec3(.34,.355,.37)*l;
 col+=metal*(vec3(.172,.216,.298)*up+.615*pow(sat(dot(n,normalize(moon+V))),16.)+.03);
 #ifdef SCAN
 col=mix(col,col*vec3(.664,.698,.871)+vec3(.013,.016,.026)*(.35+.65*up),farRock*war);
 col=mix(col,vec3(.105,.127,.181)+war*vec3(.064,-.044,-.059),farRock*.22);
 col+=mix(vec3(.029,.046,.086),vec3(.043,.019,.022),war)*farRock*exp(-abs(P.y-3.)*.124);
 col+=farRock*vec3(.242,.071,.018)*war*pow(sat(dot(n,normalize(vec3(-.73,.23,.48)))),4.)*(.37+.7*tones);
 #endif
 #ifdef ASHWOOD
 col+=vec3(1.492,.219,.019)*flame;
 #endif
 #ifdef LAND
 if(phase>=TOUCH&&fieldEdge>.035){
   float nearHit=length(P.xz-origin.xz);
   float stroke=abs(nearHit-1.772-.34*(pattern-.5));
   float acc=smoothstep(TOUCH,TOUCH+.09,phase)*(1.-smoothstep(BURST,BURST+.38,phase));
   float crack=atan(P.z-origin.z,P.x-origin.x);
   float seam=abs(sin(11.*crack+1.76*j+tn.x*1.87+nearHit*.29));
   float fractures=(1.-smoothstep(.0,.29,seam))*(1.-smoothstep(.6,4.12,nearHit));
   float lava=(.25+.95*charge+exp(-abs(phase-TOUCH-.03)*6.))*(.28*exp(-nearHit*.61)+.46*exp(-stroke*4.84));
   col+=hotHue()*acc*(lava*(.28+.72*j)+fractures*(.64+charge*1.51));
   float since=elapsed(P.xz);
   float lightUp=fieldEdge*(exp(-abs(since+.039*(j-.5))*11.)+.57*exp(-abs(since-.09)*3.5));
   col+=hotHue()*lightUp*smoothstep(BURST,BURST+.175,phase)*(.056+.327*pattern);
   if(dir>0.)col+=vec3(.967,.13,.014)*smoothstep(.51,.736,n2(P.xz*13.2))*smoothstep(.588,.788,pattern)*exp(-abs(since-.27)*1.28);
 }
 col+=vec3(1.64,.279,.034)*hot*(.75+.16*sin(3.*clock+rimD*2.));
 vec3 rr=reflect(-V,n);float e=max(.0,rr.y);
 vec2 tuv=vec2(atan(rr.z,rr.x)*.159155+.873+clock*.000068,.005+.53*e);
 vec3 reflected=texture2D(tx_cloud,tuv).rgb;
 vec3 glint=mix(vec3(.56,.664,.8),vec3(.65,.274,.128),season)*(.4+.98*reflected);
 glint+=pow(sat(dot(moon,rr)),155.)*vec3(1.79,1.32,.88)+heat*.61;
 col+=vec3(1.164,.212,.02)*coals*(.64+.31*sin(clock*5.+P.x*35.));col+=glint*(.1+.67*fres)*wet*sh*leavesAO+.061*fres*sh*leavesAO*vec3(.81,.88,1.)*(1.-field)*(1.-loss);
 #endif
 #ifdef MOUNT
 col*=.76-.28*smoothstep(.18,.64,nL(P.xz*.063));col+=vec3(.019,.035,.066);
 #endif
 if(meteorLight>0.){
   float force=radiance(P);
   vec3 rayDir=safeN(heart-P);
   float angleGlow=.16+.62*sat(dot(n,rayDir));
   float swirl=flicker(P.xz-origin.xz);
   col+=starTint()*force*angleGlow*(.56+.64*swirl);
   #ifdef LAND
   vec3 refl=reflect(-V,n);
   float glint=pow(sat(dot(refl,rayDir)),10.);
   col+=force*starTint()*(.095+.42*swirl)*(.35+glint*1.69+glint*wet);
   #endif
 }
 gl_FragColor=vec4(mist(col,P),1.);
 }`;function Ht(i,e="plank"){return Dt(a1,o1,{defines:{[i]:1,...["slab","shelf","gorge"].includes(e)?{CLIFF:1}:{}}},{texMap:Ee(yr[e]),normMap:Ee(yr[e+"N"])})}function l1(){let i=Lt?2048:3072,e=xl.overrideMaterial,t=new us,n=new hs({side:Rn});for(let a of sh){let o=new Kt(a.geometry,n);t.add(o)}Zc=new bn(i,i,{depthBuffer:!0,depthTexture:new ti(i,i,In)}),qi=new ds(-35,35,35,-35,.2,134),qi.position.copy(bf).multiplyScalar(65).add(He(0,0,-17)),qi.lookAt(0,0,-17),qi.updateMatrixWorld(!0),Ut.setRenderTarget(Zc),Ut.render(t,qi),Ut.setRenderTarget(null);let s=new us;for(let a of[...sh.filter(o=>!vh.includes(o)),...xh])a.material.defines?.RIPPED||s.add(new Kt(a.geometry,n));let r=new bn(i,i,{depthBuffer:!0,depthTexture:new ti(i,i,In)});Ut.setRenderTarget(r),Ut.render(s,qi),Ut.setRenderTarget(null),se.ashDepth.value=r.depthTexture,se.smat.value.multiplyMatrices(qi.projectionMatrix,qi.matrixWorldInverse),se.sdepth.value=Zc.depthTexture,n.dispose()}function c1(){let i=yr.dem.image,e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.drawImage(i,0,0);let n=t.getImageData(0,0,1024,1024).data,s=new Float32Array(1024*1024);for(let l=0;l<s.length;l++)s[l]=n[l*4]*16+Math.round(n[l*4+1]/15);function r(l,u){let h=Ct(u)*1024+Ct(l),f=l%1,p=u%1;return at(at(s[h],s[h+1],f),at(s[h+1024],s[h+1025],f),p)}let a=new et,o=Lt?688:1190,c=Ge;a.grid(o,Lt?116:206,(l,u,h,f)=>{let p=l*ft,g=p+.833,v=16+u*(174+296*u),m=501+W(g)*v,d=506-ie(g)*v,_=r(m,d),y=53+v*1.31,x=(_-1687)*.041-15*(1-de(15,78,v))+(gn(m*.52,d*.52,3)-.5)*1.63;x+=ot(v*.009,1)*3.4;let T=W(p)*y,E=-ie(p)*y,A=gn(m*.182,d*.182,3),I=1-.34*pa((r(m-4,d-5)+r(m+7,d+10)+r(m+7,d-7)+r(m-7,d+2)-_*4)/221);a.v(T,x,E,m*.066,d*.066,hn([.47,.574,.71],I*(.77+.55*A))),x>-8&&x<27&&v<154&&ln(m*.091,d*.091)>.35&&re()<.37&&Mr.push([T,x-.74,E,C(1.42,3.84)])}),a.grid(Lt?463:794,68,(l,u)=>{let h=l*ft,f=h+.481,p=115+u*123,g=501+W(f)*p,v=506-ie(f)*p,m=r(g,v),d=351+u*181,_=(m-1500)*.064-312*Ye(0,.265-u)+(gn(g,v,3)-.5)*3.75,y=.86+.16*gn(g*.23,v*.23,3);a.v(W(h)*d,_,-ie(h)*d,g*.159,v*.159,hn([.52,.63,.83],y))}),a.make(Ht("MOUNT")),Ge=c}var hl={},ua=[];function h1(){for(let i of Object.keys(SCANS))for(let e of SCANS[i]){let t=atob(e.data),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);e.buf=new Uint16Array(n.buffer)}}function ur(i,e,t,n,s,r,a,o,c,l=1,u=0,h=0,f=0){let p=SCANS[i][e],g=p.buf,v=ie(c),m=W(c),d=p.size,_=i+"_"+Math.floor((Dn(s,t)+Et)*1.26)+"_"+($n(t,s)<1.049?0:1),y=hl[_]??(hl[_]=new et),x=y.p.length/3,T=i==="moss"||i==="basalt",E=T?[.966,1.02,1.06]:[.86,.921,1.01],A=new Map;T&&a>.41&&$n(t,s)<1.04&&ua.push([t,s,r*.702,o*.719,.91]);for(let I=0;I<p.n;I++){let M=I*5,b=(g[M]/65535-.5)*r,R=(g[M+2]/65535-.5)*o,D=g[M+1]/65535,N=D*a+b*u+R*h;if(!T){let j=de(.32,.51,_t(b/r));R-=.57*o*j+.22*o*de(.836,1,D)*de(.24,.08,R/o),N-=j*1.4+de(.36,0,D)*7.1,i==="slab"&&(R+=o*.22*de(.81,0,D)),i==="gorge"&&(R+=o*.74*de(.83,.21,D))}let O=t+b*v+R*m,k=n+N,H=s-b*m+R*v,Z=T?de(.03,.64,D):de(.05,.83,D),V=l*(.42+.59*Z)*(i==="slab"?.695:i==="gorge"?1.23:1);if(!T){let j=ln(O*.159+3,H*.159);V*=1-.44*de(.32,.728,j)*de(.52,.92,D)}if(y.v(O,k,H,g[M+3]/65535,g[M+4]/65535,[V*E[0],V*E[1],V*E[2]]),f&&D>(i==="gorge"?.868:.856)){let j=Ct(b/.79),ne=Ct(R/.89),le=j*1e3+ne;(!A.has(le)||A.get(le)[1]<k)&&A.set(le,[O,k,H])}}for(let I=5*p.n;I<g.length;I++)y.i.push(g[I]+x);if(f)for(let[I,M,b]of A.values()){let R=ln(I*.159+3,b*.159);R>.24&&re()<.65*f&&Mr.push([I,M-.741,b,C(1.4,3.71)*(.63+R*.81)])}}function u1(i,e,t,n,s){let r=Ge,a=Dn(-i,-e);function o(l,u,h,f,p,g,v,m,d,_){let y=i+ie(a)*u+W(a)*h,x=e-W(a)*u+ie(a)*h;ur(l,0,y,t+f-g,x,p,g,v,a+m,C(.89,1.04),d,0,_)}let c=t+7;if(i===23)o("slab",1,10.1,.38,40,24,11,.092,-.141,.91),o("gorge",-5.7,14.9,-3.94,24.8,25,8.1,.11,.046,.67),o("gorge",7.41,12.86,-6.4,-20.2,22,8.8,.381,-.39,.87),o("shelf",-16,11.7,-8,14,22,12,-.51,.164,.34),o("shelf",1.8,22.31,-11.1,18.7,17,8.4,.016,.22,.75),o("gorge",-10.4,19.7,-11.5,-16.8,18,7,-.26,-.127,.87),o("slab",-6,26.1,-16.7,38.8,12,8,-.21,.028,.76);else if(i===-2)o("slab",.5,7.4,-.55,34,10,8,-.05,.13,.33);else{let l=i>0?1:-1;o("slab",0,13,.67,43,c,16,.04,-l*.154,.85),o("gorge",l*7.2,14.4,-1.22,20,c+1,10,.12*l,-l*.181,.27),o("shelf",l*-9,14,-2.6,21,c+3,11,.14*l,.11*l,.2)}Ge=r}function f1(){let i=Ge;Ge=281117;function e(t,n,s,r,a,o=!1){let c=nt(t,n),l=Ct(C(0,6)),u=o?"moss":"basalt",h=SCANS[u][l].size;o&&(a=C(-Et,Et));let f=r*C(.98,1.26);if(ur(u,l,t,c-r*.236,n,s*(o?1.87:2.16),f,s*(o?1.81:1.57),a,C(.838,1.09),C(-.172,.157),C(-.15,.16)),r>.68&&$n(t,n)<1&&Es(t,n,s*.93),o)for(let p=0;p<7;p++){let g=C(-Et,Et),v=t+ie(g)*s,m=n+W(g)*s,d=C(.283,.91);ur("basalt",Ct(C(0,7)),v,nt(v,m)-d*.27,m,d*1.42,d*C(.59,1.17),d*1.28,g,C(.68,1))}}for(let t=0;t<101;t++){let n=t*ft/101,s=C(.959,1.018),r=s*29*W(n),a=-17.4-s*37*ie(n),o=de(-.48,.62,a/Ye(1,ut(r,a)));if(_t(r)<3.1&&a>0||a<-17&&ln(r*.145,a*.19)<.51)continue;let c=C(.76,2.25),l=C(.61,1.24)*(.51+o*1.56);e(r,a,c,l,n+re()*.71)}for(let[t,n,s,r]of[[-18.6,-18.4,2.15,1.74],[-17.4,-17,1.3,.85],[18.6,-24.6,2.28,1.56],[16.65,-23.16,1.26,.94],[-14,-37.4,2,1.21],[12.6,-40.06,1.66,1.36],[-5.7,-26,1.36,.89],[7.62,-13.82,1.78,.94],[-7.94,-40.16,1.18,1.22],[1.66,-46.04,1.39,.97]])e(t,n,s,r,0,!0);for(let[t,n,s,r]of[[-10.65,-7.85,2.37,1.97],[-9.52,-6.8,1.82,1.11],[12.7,-8,2.6,1.49],[9.51,2,1.46,1.25],[-12,8,2.28,1.47],[-9.3,11.4,1.66,1.42],[8,10.4,2.47,1.46],[9.34,8.8,1.92,1.41],[6,15.8,2.34,1.42],[-3.87,14.1,1.11,.89],[-5.19,16.1,1.66,1.36],[4,15.83,1.26,1.15]])e(t,n,s,r,0,!0);for(let t=0;t<197;t++){let n=C(-47,17),s=As(n)+C(.63,1.89)*(t%2?-1:1),r=C(0,Et),a=.067+.221*re()**3;ua.push([s,n,a*.96,a*.816,.94]),ur("basalt",t%7,s,nt(s,n)-a*.304,n,a*1.24,a*C(.36,.75),a,r,C(.58,.824))}for(let t=0;t<10;t++){let n=10.91+t*.658,s=.81*As(n)+.102*W(.9*t),r=nt(s,n);ur("basalt",[3,4,1,6,5][t%5],s,r-.208,n,C(1.46,1.77),C(.309,.356),C(.778,.945),C(-.122,.122)+Et*(t%2),C(1.09,1.23),C(-.023,.028),C(-.026,.026))}for(let[t,n]of Object.entries(hl)){let s=t.split("_");n.make(Ht("SCAN",s[0]),s[2]==="0")}Ge=i}var Ss=new et,gh=new et,Sf=new et,ci=new et,ah=new et,Mr=[],cn=new et,$t=new et;function wf(i,e,t,n,s,r,a,o=0,c=10,l=[.86,.85,.85]){let u=re()*37,h=re()*24,f=ie(o),p=W(o),g=C(-.32,.32),v=C(.53,.93),m=Ye(3,Ct(c*.64)),d=_=>Math.sign(_)*_t(_)**v;i.grid(c,m,(_,y,x,T)=>{let E=_*ft,A=(y-.5)*Et,I=d(ie(A)),M=d(ie(E))*I,b=d(W(A)),R=d(W(E))*I,D=gn(u+M*1.7+b*.9,h+R*1.8+b*1.12,3),N=.65+.68*D,O=M*s*N,k=R*a*N,H=b*r*(N*.92+.08)+g*r*M,Z=.74+.33*D+.1*b;i.v(e+O*f+k*p,t+H,n-O*p+k*f,_*s*1.19,y*r*.51,hn(l,Z))})}function ai(i,e,t,n,s,r=28){let a=re()*139,o=Ge,c=Sf,l=e>0;function u(h,f){let p=ft*h,g=ie(p),v=W(p),m=gn(g*2+a+f*.64,v*2+f*.5,5),d=gn(g*11+f*1.37,v*11+a,5),_=ot(1,f/.866),y=(.795+m*.353+.132*(d-.5)+.572*(1-f)**1.4)*de(1,.727,f),x=t+r*(_-1)+(m-.56)*3.2*de(.98,.76,f)+(d-.5)*.65;if(l){y=(.681+.164*m+.173*(d-.5)+1.36*(1-f)**2.24)*de(1,.611,f);let T=de(.54,.83,f)*de(1,.84,f);x=(t+13)*de(0,.869,f)-13+(7.8*(m-.47)+2.11*(d-.51))*T,i===23&&(x-=1.07*T)}return[i+n*y*g,x,e+s*y*v]}c.grid(135,71,(h,f)=>{let p=u(h,f);c.v(...p,h*n,f*r*.158,hn([.288,.401,.455],.46+.66*gn(p[0]*.18,p[1]*.13,3)))});for(let h=0;h<(l?1125:258);h++){let[f,p,g]=u(re(),l?C(.33,.945):C(.788,.974));if(l){let v=ln(f*.163,g*.163+3);if(p<-1.9||v<.343||ut(f,g)<26||ut(f-i,g-e)<3)continue;let m=C(1.12,3.53)*(.48+.85*v);Mr.push([f,p-.84,g,m+.55])}else ln(f*.17,g*.17)>.26&&re()<.86&&Mr.push([f,p-.49,g,C(1.83,6.1)])}l?u1(i,e,t,n,s):(i<0||i>=70)&&ur("slab",0,i-n*.54*Math.sign(i),-14,e,t>9?n*2.34:n*2.14,t+14,s,Dn(-i,-e),.75,.066,-.024,.75),Ge=o}function d1(){let i=Ge,e=new et,t=Lt?[308,59]:[481,81];e.grid(...t,(n,s,r,a)=>{let o=n*ft,c=W(o),l=-ie(o),u=1.022+.52*s+2.85*s*s,h=c*29*u,f=-17.4+l*37*u,p=gn(c*19+s*6.2,l*17+s*2,4),g=gn(c*6+s*2,l*6+s*3.1,4),v=de(1.046,1.32,u),m=(g-.5)*6.55+(p-.49)*2.82;h+=c*m*v,f+=l*m*v;let d=gn(.049*h,.051*f,5),_=gn(.023*h+11,.026*f-33,5),y=de(1.196,2.016,u),x=-12.1+(p-.5)*3.6+8*(g-.5),T=-9.82+(d-.5)*15.8+(_-.51)*17.8,E=nt(c*29*1.018,l*37*1.018-17.4)-.449,A=at(E,at(x,T,y),de(1.02,1.283,u))+(p-.48)*ot(1,v*4.7)*2.29;A=ot(A,-1.34+5.48*(1-de(1.04,1.21,u)))-de(3.15,4.34,u)*65,e.v(h,A,f,h*.27,f*.27,hn([.35,.445,.531],.47+p*.79+d*.347)),A<-1.85&&u<2.796&&re()<.184&&d>.426&&p>.317&&ln(h*.114,f*.126)>.338&&Mr.push([h,A-.73,f,C(1.32,4.58)])}),e.make(Ht("ROCK","crag")),Ge=i}function p1(){let i=new et;i.grid(244,308,(e,t)=>{let n=(e-.5)*66,s=(t-.5)*84-17.4;i.v(n,nt(n,s)-22*de(1.044,1.132,$n(n,s)),s,e,t,[ws(n,s),0,1])}),i.make(Ht("LAND")),c1(),h1(),ai(39,-109,6.8,30,16,38),ai(14,-116,2.5,12,18),ai(-48,-71,.8,18,14),ai(-74,-26,15,18,23,50),ai(-41,31,9.5,20,13,46),ai(-2,58,3.8,17,12),ai(23,48,21,16,15,45),ai(53,20,13,17,18,48),ai(82,-32,4,22,16,32),ai(113,-75,10,24,24),Sf.make(Ht("ROCK","crag")),d1(),f1(),Ge=2273456257;for(let e=0;e<2600;e++){let t=C(-16,16),n=C(-17,17);if(ws(t,n)>.56&&re()<.62)continue;let s=.013+.067*Ts(re(),4);wf(gh,t,nt(t,n)-.008,n,s,s*C(.22,.55),s*C(.49,1.15),C(0,ft),5,hn([.94,.91,.88],C(.65,1.22)))}}function m1(){Ss.make(Ht("ROCK","stone"),!0);let i=Ht("ROCK","crag");i.defines.GRAVEL=1,gh.make(i)}function g1(){let i=Ge,e=new et,t=ga(2048,2048,(s,r,a)=>{s.fillStyle="white",s.fillRect(0,0,r,a),s.scale(r/68,a/84),s.translate(34,24.6),s.scale(1,-1);let o=(c,l,u,h,f)=>{s.save(),s.translate(c,l),s.scale(u,h);let p=s.createRadialGradient(0,0,.12,0,0,1);p.addColorStop(0,"rgba(5,5,5,"+f+")"),p.addColorStop(1,"rgba(1,1,1,0)"),s.fillStyle=p,s.fillRect(-1,-1,2,2),s.restore()};for(let c of ua)o(...c);for(let[c,l,u]of ma)o(c,l,u*1.73,u*1.7,.82);for(let c=0;c<10;c++)o(.81*As(10.91+c*.658)+.102*W(.9*c),10.91+c*.658,1.07,.61,.933);for(let c=0;c<13200;c++){let l=C(-29,29),u=C(-54,19);if($n(l,u)>1)continue;let h=ws(l,u);if(!(h<.16)){h>.36&&o(l,u,.36,.37,.29);for(let f=0;f<6;f++){let p=l+C(-.34,.34),g=u+C(-.35,.35),v=ws(p,g);if(v<.18)continue;let m=C(-.24,.75),d=C(.34,1.14),_=v*.95;s.lineWidth=C(.008,.032),s.strokeStyle="rgba(10,10,10,"+C(.15,.39)+")",s.beginPath(),s.moveTo(p,g),s.quadraticCurveTo(p+.4*_,g+_*.62,p+_*(m+.39),g+_*(d+1.02)),s.stroke()}}}for(let c=0;c<21836;c++){let l=C(-28,28),u=C(-53,18);if($n(l,u)>.975)continue;let h=ws(l,u),f=h>.05?C(.073,.31)*(.19+h):C(.011,.065);if(h<.07&&re()<.76)continue;let p=_f([[.29,.241,.189],[.367,.39,.238],[.45,.404,.32],[.48,.444,.307],[.31,.27,.26]]),g=h<.17||re()<.26,v=C(0,ft),m=nt(l,u)-.017;for(let d=0;d<(g?2:5);d++){let _=v+(g?.22:1.81)*d,y=W(_),x=ie(_),T=g?C(.071,.331):f*C(.62,1.42),E=g?C(.002,.012):C(.005,.014),A=hn(p,C(.67,1.19)*(g?1.64:1.04)),I=g?.94:C(.27,.85),M=1.04-I*.58,b=g?m+.027:m,R=(Z,V)=>{let j=T*(.19*Z+(I-.18)*Z*Z)+.02,ne=l+j*y+V*x*E*(1-Z),le=u+j*x-V*y*E*(1-Z),xe=g?nt(ne,le)+.012+.008*W(Z*Et):b+T*(Z*1.2-.73*(1-M+.21)*Z*Z*Z);return[ne,xe,le]},D=R(0,-1),N=R(0,1),O=R(.61,-1),k=R(.61,1),H=R(1,0);e.plane(D,N,k,O,A),e.plane(O,k,H,H,hn(A,1.1))}}});se.contact.value=t;let n=Dt(Gt+va+`
 attribute vec3 tint;varying vec3 c;
 void main(){vec3 p=position;p.y+=crater(p.xz);float burn=scars(p)*cinders(p.xz);vec3 h=vec3(.85,.893,.994)*(1.-war*.533);
 c=(1.-burn*.869)*tint*(h*.675+vec3(1.,.47,.147)*points(p)*.67)*(1.-meteorLight*.61);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}");e.make(n),Ge=i}var fa=[.762,.772,.783],en=[.169,.15,.143],fr=[.18,.229,.294],ul=[.78,.515,.249];var v1=[2.035,1.07,.45];function yl(i,e,t,n,s,r,a=0,o=!0){let c=ie(a),l=W(a),u=(v,m,d)=>[i+c*v+l*d,e+m,t-l*v+c*d],h=Ye(0,n-s)*.41,f=(v,m,d,_)=>$t.tube(v,m,d,d,_,5,1.1);function p(v,m){let d=(y,x)=>{let T=v?s/2*(1-x):at(n/2,h,x),E=v?at(n/2,h,x):s/2*(1-x),A=y*2-1,I=T*A,M=m*E,b=r*(.72*x+.28*x*x)+Ts(_t(A),3.2)*(1-x)*s*.068;return v?u(M,b,I):u(I,b,M)},_=o?22:10;$t.grid(_,5,(y,x,T,E)=>{let A=d(y,x);$t.v(...A,y*n*.7,x*s*.48,hn(fr,(T%2?.86:1.08)*(.55+.59*(1-x))))});for(let y=0;y<_;y++){let x=d(y/_,0),T=d((y+1)/_,0),E=A=>[A[0],A[1]-.047*s,A[2]];$t.plane(x,T,E(T),E(x),en),o&&f(x,T,s*.013,[.42,.444,.48])}if(!v)for(let y of[0,1]){for(let A=0;A<5;A++)f(d(y,A/5),d(y,(A+1)/5),s*.018,[.26,.312,.37]);let x=d(y,0),T=d(y,.08),E=[x[0]*1.32-T[0]*.32,x[1]+.039*s,x[2]*1.32-T[2]*.32];$t.tube(x,E,.021*s,.011*s,fr,6)}}for(let v of[-1,1])p(!1,v),p(!0,v);let g=u(0,r,0);$t.box(...g,h*2+.082*s,.069*s,.061*s,en,a);for(let v of[-1,1]){let m=u(v*h,r,0),d=u(v*(h+.045*s),r+.083*s,0),_=u(v*(h+.01*s),r+.119*s,0);$t.tube(m,d,.037*s,.022*s,fr,6),$t.tube(d,_,.026*s,.002*s,o?ul:fr,5)}}function Jn(i,e,t,n,s,r=0,a=1){let o=ie(r),c=W(r),l=(h,f,p)=>[i+o*h+c*p,e+f,t-c*h+o*p],u=s>3?1:.75;for(let h=0;h<s;h++){let f=(14.4-h*1.95)*n*a,p=(10.5-h*1.22)*n,g=(h===0?3.45:3.16)*n,v=h===s-1,m=(d,_,y,x,T,E,A)=>cn.box(...l(d,_,y),x,T,E,A,r,1.4);m(0,g*.48,0,f,g,p,v&&s>2?en:fa),m(0,.1*n,0,f+.42*n,.45*n,p+.42*n,en),m(0,g*.85,0,f+.37*n,.38*n,p+.37*n,en);for(let d of[-1,1])for(let _=0;_<2;_++){let y=_?p:f,x=Ye(3,Ct(y/(1.14*n)));for(let T=0;T<x;T++){let E=((T+.5)/x-.5)*y,A=v&&s>2,I=_?(f/2+.04*n)*d:E,M=_?E:d*(p/2+.04*n),b=re()<.48||A&&re()<.46?hn(v1,C(.82,1.21)):[.074,.07,.062];m(I,g*.52,M,_?.09*n:n*.57,g*(A?.47:.32),_?n*.55:.08*n,b),!_&&n>.67&&m(I,g*.53,M+d*n*.076,.065*n,g*.4,.07*n,en),T%2===0&&n>.5&&m(I-(_?0:.52*n),g*.52,M-(_?.52*n:0),.092*n,g*.92,.093*n,en)}}if(yl(i,e+g-.12*n,t,f+4.4*n,p+3.93*n,(v?3.37:2.14)*n,r,n>=.69),(h===0||h===2)&&n>.62&&s>1){let d=s>3&&h===0?2:1;for(let _=0;_<d;_++){let y=d>1?(_-.5)*f*.52:0,x=f*(d>1?.29:.54),T=p*.48,E=g+2.45*n,A=l(y-x*.5,g+.38*n,T),I=l(y+x*.5,g+.38*n,T),M=l(y,E,T);cn.plane(A,I,M,M,fa);for(let b of[-1,1]){let R=l(y+b*x*.58,g+.32*n,T+n*.2),D=l(y,E+.18*n,T+.18*n);$t.plane(D,R,l(y+b*x*.58,g+.32*n,T-2.31*n),l(y,E+.18*n,T-2.31*n),en),$t.tube(D,R,.165*n,.12*n,fr,6),$t.tube(M,l(y,g,T),n*.12,n*.12,en,5)}}}e+=g+1.15*n}}function df(i,e,t,n,s,r){let a=new et;for(let o=0;o<4;o++){let c=(l,u,h)=>[i+(l?n:r)*u*h*.5,e+(1-h)*s,t+(l?r:n)*0];a.grid(12,7,(l,u)=>{let h=1.14-u*.26-.12*W(u*Et),f=l-.5,p=o%2?1:-1,g=o>1;a.v(i+n*(g?f:p*.5)*h,e+u*s,t+r*(g?.5*p:f)*h,l*n*.3,u*s*.32,[.78,.77,.75])})}a.make(Ht("SOLID","stone"))}function x1(){df(40,2,-109,22,7.6,16),Jn(40,9.6,-109,1.08,5,-.245),Jn(25,6.5,-105,.69,2,-.13),Jn(52,6,-102,.64,2,-.18),Jn(11,2.48,-115,.59,2,-.37),Jn(62,4,-108,.69,1,.03);for(let i=0;i<4;i++){let e=17+i*13,t=4.08+i*.4,n=-99+i*.98;df(e,t-8,n,16,8,6),cn.box(e,t+.95,n,14,1.9,3,fa,-.066,1.6),yl(e,t+1.9,n,15,4.6,1.1,-.066,!1);for(let s=-5;s<=6;s+=1.53)cn.box(e+s,t+.76,n+1.67+.066*s,.34,.6,.24,en)}for(let[i,e,t,n]of[[-54,.68,-72,.67],[-74,15,-26,.65],[-44,9,34,.58],[20,20.6,48,.57],[54,12.5,23,.48],[81,3.7,-33,.6],[-4,3.72,58,.58]])Jn(i,e,t,n,re()>.68?2:1,C(-.42,.42),1.2),mr(i,e+1.25,t,4.26,7.13);for(let i=0;i<15;i++){let e=C(9,62),t=C(4,6)+(_t(e-41)<8?C(4,15):0);mr(e,t,-96-re()*8,C(2.8,6.4),C(3.8,8.4))}for(let i=0;i<33;i++){let e=C(0,ft),t=C(54,84);mr(t*ie(e),C(-5,-1.6),t*W(e),C(2.6,6.4),C(3.4,7.6))}}function Tf(i,e,t,n,s=16,r=!1){let a=i;for(let o=1;o<=s;o++){let c=o/s,l=[at(i[0],e[0],c),at(i[1],e[1],c)-W(Et*c)*t,at(i[2],e[2],c)];if(ci.tube(a,l,n,n,[1.33,1.24,1.06],6,.28),r&&o%3===1){let u=l;for(let h=0;h<5;h++){let f=[u[0]+(h%2?.065:-.036),u[1]-.077,u[2]+.02];cn.plane(u,[u[0]+.067,u[1],u[2]],[f[0]+.067,f[1],f[2]],f,fa),u=f}}a=l}}function _1(){let i=14.54,e=nt(0,i)-.15;for(let t of[-1,1]){let n=t*2.15;Es(n,i,.45),ci.tube([n,e-.48,i],[n*.91,e+4.65,i],.238,.177,[1.47,.71,.54],18,1.13,!1);for(let s of[.28,.86,3.35,4.34]){let r=s<1?.27:.224,a=n*(1-s*.02);cn.tube([a,e+s-.15,i],[a,e+s+.05,i],r,r*.97,en,14,.8,!0)}ci.box(n*.913,e+4.26,i,.62,.25,.67,[1.33,.7,.5]);for(let s=0;s<4;s++)re();for(let[s,r,a,o]of[[-.27,.193,.452,.443],[.19,.247,.443,.36],[.245,.387,.356,.345],[.384,.424,.347,.309],[.424,.465,.309,.302]])Ss.tube([n,e+s,i],[n,e+r,i],a,o,[.779,.81,.868],12,1,!1)}ci.box(0,e+3.36,i,5.84,.29,.205,[1.4,.64,.44]),ci.box(0,e+3.89,i,.31,.84,.21,[1.4,.6,.45]);for(let t=-8;t<8;t++){let n=t/8,s=(t+1)/8,r=3.53,a=(c,l)=>[r*c,e+4.58+.34*c**4+l,i];ci.tube(a(n,-.14),a(s,-.14),.169,.169,[1.45,.604,.48],8);let o=(c,l,u)=>[r*c,a(c,l)[1],i+.39*u];for(let c of[-1,1])cn.plane(o(n,-.05,c),o(s,-.05,c),o(s,.11,c),o(n,.11,c),en),cn.plane(o(n,.11,c),o(s,.11,c),o(s,.23,0),o(n,.23,0),fr)}Tf([-2,e+3.27,i-.15],[2,e+3.27,i-.15],.43,.047,22,!0);for(let t=0;t<63;t++)re()}var Af=new et;function Ef(i,e,t){let n=nt(i,e)-.083,s=t*.255;Xi.push([i,n+t*.76,e,t]),Es(i,e,s*.92);let r=[[0,.87],[.077,.95],[.108,.92],[.17,.54],[.215,.52],[.236,.38],[.48,.28],[.515,.43],[.55,.45],[.586,.87],[.63,.88],[.66,.68],[.69,.68],[.71,.54],[.845,.54],[.85,1.04],[.89,1.05],[.91,.82],[.958,.36],[.975,.245],[.994,.245],[1.015,.163],[1.046,.23],[1.096,.102],[1.135,.014]];for(let a=1;a<r.length;a++){let[o,c]=r[a-1],[l,u]=r[a],h=a===14,f=[i,n+t*o,e];if(h){let p=f[1],g=n+t*l,v=s*c;Af.tube(f,[i,g,e],v*.946,v*.946,[1,1,1],8,t,!1);for(let m=0;m<8;m++){let d=i+W(m*Et/4)*v,_=e+ie(m*Et/4)*v;if(Ss.tube([d,p-.008,_],[d,g+.01,_],.018*t,.017*t,[.752,.713,.654],6,.72,!1),m%2===0)for(let y of[p,g-.024*t])Ss.tube([d,y,_],[d,y+.024*t,_],.024*t,.024*t,[.605,.547,.46],6,.68,!1)}for(let m of[p,g-.014*t])Ss.tube([i,m-.003,e],[i,m+.017*t,e],v*1.09,v*1.069,[.81,.764,.73],8,.74,!1)}else Ss.tube(f,[i,n+t*l,e],c*s,u*s,[.98,.98,.95],8,.84,!1)}}function y1(){let i=Ge;for(let n of[[.71,-18.11,1.21],[-9.34,-35.49,1.39],[-12.84,-26.46,1.53],[13.32,-32.58,1.57],[4.03,-45.72,1.26]])Ef(...n);let e=[-12.74,nt(-12.74,-38.56),-38.56],t=[-7.25,nt(-7.25,-39.24),-39.24];for(let[n,s,r]of[e,t]){Es(n,r,.27);for(let[a,o,c,l]of[[-.37,.21,.311,.29],[.19,.29,.255,.268],[.27,.37,.213,.163],[.35,2.67,.14,.126],[2.64,2.74,.143,.182],[2.72,2.78,.22,.219],[2.774,2.91,.245,.038],[2.91,3.04,.082,.01]])Ss.tube([n,s+a,r],[n,s+o,r],c,l,[.97,1,1.08],8,.78,!1);for(let a=0;a<5;a++)ci.tube([n,s+2.34+a*.046,r],[n,s+2.388+a*.046,r],.15,.15,[1.19,1.15,.94],13,.24)}e[1]+=2.49,t[1]+=2.49,Tf(e,t,.43,.061,27,!0);for(let n of[[-4.3,-19.51,2.86,.2,-.07],[13.1,-29.2,2.4,-.48,.09],[-19,-25.62,2.9,1.7,-.03],[6.8,-46.71,3.3,2.98,.052]])ar(...n);for(let n of[[-12.6,-32.65],[11.78,-30.14],[4.37,-42.9],[-16,-19.8],[9.89,-21.25],[-2.83,-25.16],[.92,-48.33],[-22.84,-23.7]])for(let s=0;s<6;s++){let r=n[0]+C(-1,1),a=n[1]+C(-.58,.58);mr(r,nt(r,a)-.1,a,C(.93,2.66),C(.73,1.41),1)}Ge=i}function b1(){return ga(256,768,(i,e,t)=>{i.fillStyle="#95241b",i.fillRect(0,0,e,t),i.fillStyle="#54181a";for(let n of[6,239])i.fillRect(n,0,10,t);i.fillStyle="#e3c993",i.strokeStyle="#e3c993",i.lineWidth=6,i.beginPath(),i.arc(128,181,86,0,ft),i.stroke();for(let n=0;n<3;n++)i.save(),i.translate(128,181),i.rotate(ft*n/3),i.beginPath(),i.moveTo(-8,-6),i.quadraticCurveTo(-66,-68,34,-65),i.quadraticCurveTo(40,-29,-8,-6),i.fill(),i.restore();for(let n=0;n<3;n++)i.fillRect(25,320+n*20,206,9);i.globalCompositeOperation="destination-out";for(let n=0;n<1400;n++)i.fillRect(C(0,e),C(0,t),C(.5,2),C(.5,5));for(let n=0;n<80;n++){let s=C(0,e);i.beginPath(),i.moveTo(s,t),i.lineTo(s+C(-10,4),t-C(0,175)),i.lineTo(s+C(1,17),t),i.fill()}})}function ar(i,e,t,n,s=.065){let r=nt(i,e),a=t*.204,o=ie(n),c=W(n),l=(u,h)=>[i+a*o*u+s*t*h,r+t*h,e+a*c*u];ci.tube(l(0,-.09),l(0,1.05),.047,.027,[.9,.74,.68],8),ci.tube(l(-.14,.96),l(1.14,.96),.029,.026,[.96,.8,.73],7);for(let u=0;u<5;u++)cn.tube(l(.06+u*.218,.929),l(.06+u*.218,.97),.012,.014,en,5);ah.grid(16,31,(u,h)=>{let f=l(u,.29+h*.653),p=.07*(1-h);f[2]+=W(u*13+h*2)*.041,ah.v(...f,u,h,[1,1,1])}),Es(i,e,.18)}function M1(){x1(),_1(),Ei($t.make(Ht("BUILD"))),Ei(cn.make(Ht("BUILD"),!0)),se.tx_banner=Ee(b1());for(let[i,e,t]of[[-2.38,6.18,1.36],[3.55,-3.3,1.43],[-3.25,-10,1.16],[2.95,13.54,1.59],[-2.96,14.12,1.65]])Ef(i,e,t);ar(-5.09,-3.68,3.54,.24,-.084),ar(-6.3,-4.42,2.48,-.2,.13),ar(7.82,.66,2.66,.47,.104),ar(9.57,-10.13,3.28,-.12,.06),ar(-6.8,9.25,3.64,-.4,-.13),y1(),w1(-.62,.71);for(let[i,e,t]of[[-8.5,-5.4,2.41],[9.7,-7.7,2.32],[1.1,-15.6,1.58],[-13,4.8,2.25],[11.4,7.68,2.41],[-6.31,13,1.86],[7.36,14.8,1.77],[7.34,1.62,1.37],[-9.45,1.21,1.53],[14.7,-.23,2.13],[-13.1,-11,2.05]]){Yi.push([i,nt(i,e)+.65,e,t]);for(let n=0;n<6;n++){let s=i+C(-1,1)*t*.55,r=e+C(-1,1)*t*.36;mr(s,nt(s,r)-.105,r,t*C(.42,1.076),t*C(.36,.77),1)}}}function S1(){Af.make(Ht("LANTERN"),!0),Ei(ci.make(Ht("SOLID","plank"),!0)),Ei(cn.make(Ht("BUILD"),!0)),Ei(ah.make(Ht("FLAG"))),se.lamps.value=Xi.map(([i,e,t,n])=>new It(i,e,t,n*.68)),se.flames.value=Yi.map(([i,e,t,n])=>new It(i,e,t,n*1.05))}function w1(i,e){let t=nt(i,e),n=new et,s=He(-.285,1,.162).normalize(),r=He(1,.258,.156);r.addScaledVector(s,-s.dot(r)).normalize();let a=r.clone().cross(s),o=(A,I,M)=>He(i,t,e).addScaledVector(s,I).addScaledVector(r,A-.067*(I-.417)**2).addScaledVector(a,M).toArray(),c=[.075,.053,.052],l=[.592,.504,.365],u=[.622,.394,.184],h=[.179,.154,.123],f=[.148,.133,.133],p=[.325,.089,.055],g=.856,v=[[-1,1e-4,.55],[-.867,.0054,.69],[-.658,.0096,.188],[-.45,.0079,.236],[-.34,.009,.28],[-.237,.01,.122],[.781,.0019,.94],[.966,7e-4,1.16],[1,0,1.37]];for(let A of[-1,1])for(let I=1;I<v.length;I++){let[M,b,R]=v[I-1],[D,N,O]=v[I];n.grid(1,132,(k,H)=>{let Z=at(-.17,.813,H),V=at(M,D,k),j=0;for(let[ne,le,xe]of[[.508,.24,.012],[.257,.37,.017],[.242,.12,.008],[.167,.13,.008],[.661,.13,.006],[.062,.46,.02],[.567,.089,.009]])j+=Ye(0,1-_t(ne-Z)/xe)*le;n.v(...o((V-j*de(.52,1,V))*(.029+.005*H),Z,at(b,N,k)*A),.5+.5*V,Z,[at(R,O,k),2,A])})}function m(A,I,M,b,R,D=0){let N=[[A,1-D],[A+.001,1],[I-.001,1],[I,1-D]];for(let O=1;O<4;O++)n.grid(52,1,(k,H)=>{let Z=k*ft,[V,j]=N[O-1+H];n.v(...o(ie(Z)*M*j,V,W(Z)*b*j),k,V,R)});for(let[O,k]of[N[0],N[3]])n.grid(52,1,(H,Z)=>n.v(...o(ie(H*ft)*M*k*Z,O,W(H*ft)*b*k*Z),H,Z,R))}m(.781,.839,.042,.016,u,.09);for(let A=0;A<4;A++)m(.792+A*.004,.794+A*.004,.0423,.0163,h,.01);m(.836,.843,.061,.034,l,.08),m(.842,.869,.057,.038,h,.03);function d(A,I,M){return o(I*ie(A),g+M,.887*I*W(A))}let _=A=>.119+.006*ie(A*6),y=(A,I,M,b,R=7)=>{for(let D=0;D<R;D++)n.tube(A(D/R),A((D+1)/R),b,b,I,M,.036)};for(let A=0;A<6;A++){let I=A*Et/3,M=Et/3;for(let b of[1,-1])y(D=>d(I+b*.277*W(D*Et),.034+.069*D,.001),h,9,.009,14),y(D=>d(I+b*.277*W(D*Et),.034+.069*D,.009),u,6,.00167,14);for(let b of[-1,1])y(R=>d(I+M*R,_(I+M*R),.007*b),u,6,.0026,16);y(b=>d(I+M*b,_(I+M*b)-.008,0),h,10,.012,16),n.tube(d(I,.103,-.011),d(I,.103,.012),.006,.006,u,9,.02,!1)}m(.868,.874,.058,.032,u,.09),m(.873,.902,.042,.029,h,.075),m(.9,.905,.042,.029,u,.07),m(.905,1.239,.031,.021,l,.04);for(let A=-2;A<=12;A++)for(let I of[-1,1])n.grid(10,56,(M,b)=>{let R=ft*b,D=ot(1.238,Ye(.904,.919+.031*A+.062*I*(b-.125)+.018*(M-.5))),N=.0031+.0016*ie(Et*(M-.5))+43e-5*ie(M*Et*16)+.0012*I*ie(R*2+.6);n.v(...o((.032+N)*ie(R),D,(.021+N)*W(R)),M,b,hn(f,.92+.3*W(M*Et)+.15*ie(7*M)))});for(let A of[.906,1.227])m(A,A+.012,.037,.027,c,.08);m(1.235,1.239,.039,.029,u,.04),m(1.239,1.266,.038,.028,h,.05),m(1.264,1.271,.032,.026,u,.13);for(let A of[-1,1])for(let I of[0,1,2]){let M=(I-1)*.007;n.tube(o(M,1.249,.026*A),o(M,1.249,.03*A),.004,.003,u,8,.02,!1)}for(let A=0;A<5;A++)m(.932+A*.005,.938+A*.005,.038+.002*W(A),.029,hn(p,.67+.23*W(A*2)),.04);let x=Gt+`
 attribute vec3 tint;varying vec3 c,p,n;varying vec2 v;
 void main(){
  c=tint;p=position;v=uv;n=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,T=Gt+va+`
 varying vec3 c,p,n;varying vec2 v;
 uniform sampler2D tx_crag;
 void main(){
  vec3 V=normalize(cameraPosition-p),N=normalize(n);
  if(dot(V,N)<0.)N=-N;
  vec3 r=reflect(-V,N);
  float grain=fbn(v*vec2(39.,317.)+p.xy*.87);
  float age=texture2D(tx_crag,v*vec2(.196,2.13)).r;
  float edge=pow(1.-sat(dot(N,V)),3.);
  vec3 col;
  if(c.g>1.5){
    float hamon=.704+.022*sin(80.*v.y)+.016*cos(142.*v.y)+.034*grain;
    float edgeLine=smoothstep(hamon-.016,hamon+.024,v.x);
    float fresh=smoothstep(.16,.63,p.y);
    float metal=.21+.39*(.48+.44*r.y)+.13*edgeLine+.15*edge;
    float reflection=.41+.35*sat(.53+r.y)+.216*smoothstep(-.15,.21,r.x);
    float scratches=n2(v*vec2(178.,7.31));
    metal*=.49+.46*c.r+.19*reflection+.24*(age-.5)+.176*(scratches-.5);
    metal+=.09*exp(-abs(v.x-hamon)*116.)+.09*exp(-abs(v.x-.183)*136.);
    metal+=.16*smoothstep(.93,1.,v.x);
    col=metal*vec3(.886,.929,.985);
    float stain=smoothstep(.55,.79,grain*.57+age*.62+.14*(1.-fresh));
    col=mix(col,col*vec3(.69,.492,.342),stain*.88)*(.63+fresh*.37);
  }else{
    float shine=pow(sat(dot(N,normalize(V+sun))),14.);
    col=c*(.34+.34*sat(N.y*.63+.35)+.41*grain+.15*age+.065*sin(226.*v.x));
    col+=.27*c*shine+.061*edge;
  }
  col*=mix(vec3(.91,.968,1.),vec3(.882,.623,.503),war);
  col+=points(p)*.122*vec3(1.,.48,.21);
  gl_FragColor=vec4(mist(col,p),1.);
 }`;n.make(Dt(x,T),!0);let E=Ge;for(let A=0;A<27;A++){let I=C(0,ft),M=.046+.267*re()**2,b=i+ie(I)*M,R=e+W(I)*M,D=C(.018,.087)*(.997-M);wf(gh,b,nt(b,R)-D*.02,R,D,D*.45,D*.86,I,7,[.74,.703,.69]),ua.push([b,R,D*1.42,D*1.31,.93])}ua.push([i-.015,e,.257,.184,.99],[i-.01,e,.132,.075,.991]),Ge=E,Es(i-.145,e+.084,.314)}function T1(){return ga(2048,471,(i,e,t)=>{i.lineCap="round",i.lineJoin="round";for(let n=0;n<8;n++){let s=128+n*256,r=C(4,38),a=C(-21,21),o=(l,u,h,f,p,g)=>{i.lineWidth=p,i.strokeStyle="rgb("+g+","+g+","+g+")",i.beginPath(),i.moveTo(l,u),i.lineTo(h,f),i.stroke()};o(s+a,r,s,t,8,76);let c=C(13,24);for(let l=0;l<c;l++){let u=(l+.18)/c,h=u*.907,f=s+a*(1-h),p=(9+92*u**.763)*(.85+.14*ie(33*u+n*7.4));for(let g of[-1,1]){if(re()<.142&&u>.3)continue;let v=at(r,t-7,h)+C(-9,10),m=p*C(.51,1.164),d=C(-.09,.467)+.12*W(u*5),_=Ct(C(54,147));o(f,v,f+m*g,v+m*d,4,_);for(let y=0;y<23;y++){let x=re(),T=f+m*g*x,E=v+m*d*x,A=g*C(.06,1.1),I=C(.66,1.34)*(14+13*u+x*3),M=W(A)*I,b=-ie(A)*I+17*x;o(T,E,T+M,E+b,3,_);for(let R=0;R<8;R++){let D=T+M*R/8,N=E+b*R/8,O=C(-1.04,1.67),k=C(3,13);o(D,N,D+W(O)*k*g,N-ie(O)*k,2.4,_+13)}}}}}})}function A1(){return ga(2048,728,(i,e,t)=>{let n=yr.twig.image;i.lineCap="round";function s(a,o,c,l,u){i.beginPath(),i.strokeStyle="rgb(79,61,46)",i.lineWidth=u,i.moveTo(a,o),i.lineTo(c,l),i.stroke()}function r(a,o,c,l){i.save(),i.translate(a,o),i.rotate(c),i.drawImage(n,10,4,215,446,-l*.203,-l,l*.409,l*1.034),i.strokeStyle="rgba(78,112,73,.97)",i.lineWidth=3;for(let u=0;u<13;u++){let h=(u+2)/17;i.beginPath(),i.moveTo(0,-l*h),i.lineTo((.106+.192*re())*l*(u%2?-1:1),-l*(h+.213*(1-h)+.098*re())),i.stroke()}i.restore()}for(let a=0;a<4;a++){i.save(),i.translate(256+512*a,0),i.beginPath(),i.rect(-246,0,492,t),i.clip();let o=C(129,204),c=C(-64,64),l=h=>[c*h*h+18*W(h*6+a)*h,t-h*(t-o)];for(let h=1;h<=15;h++){let f=h/15,[p,g]=l(f);if(s(...l((h-1)/15),p,g,9-6*f),h>1)for(let v of[-1,1]){if(re()<.38||h<4&&a===1)continue;let m=(.42+.62*W(Et*f))*C(116,236),d=v*C(.412,1.13),_=p+W(d)*m,y=g-ie(d)*m,x=at(p,_,.6),T=at(g,y,.31);s(p,g,x,T,5.6),s(x,T,_,y,3.3);for(let E=0;E<6;E++){let A=E*.17+.21;r(at(x,_,A),at(T,y,A),d*.62+(E%2?1:-1)*C(.21,1.07),C(51,96))}r(_,y,d*.74,C(87,127))}if(h>4)for(let v of[-1,1])r(p,g,C(.16,.92)*v,C(72,133))}for(let h=-2;h<3;h++)r(...l(1),h*.31,C(93,127));let u=i.createLinearGradient(-246,0,246,0);for(let[h,f]of[[0,0],[.112,1],[.883,1],[1,0]])u.addColorStop(h,"rgba(0,0,0,"+f+")");i.globalCompositeOperation="destination-in",i.fillStyle=u,i.fillRect(-246,0,492,t),i.restore()}})}function E1(){let i=Ge;Ge=712829;let e=new et,t=new et,n=new et,s=new et,r=new et,a=new et;function o(d,_,y,x,T,E=1,A=1,I=!1){let b=new Ks(_,!1,"centripetal").getPoints(x),R=[],D=0,N=He(0,0,1),O=re()*47;for(let k=0;k<b.length;k++){let H=b[ot(x,k+1)].clone().sub(b[Ye(0,k-1)]).normalize(),Z=He().crossVectors(H,N).normalize();N=He().crossVectors(Z,H).normalize(),k&&(D+=b[k-1].distanceTo(b[k])),R.push([Z,N,D])}return d.grid(T,x,(k,H,Z,V)=>{let[j,ne,le]=R[V],xe=H*(_.length-1),$e=ot(Ct(xe),y.length-2),Ze=at(y[$e],y[$e+1],xe-$e),Ne=k*ft,J=ln(ie(Ne)*4.3+O+le*.7,W(Ne)*4.3+le*.963),Q=W(5*Ne+.53*le+O)+.76*ie(8*Ne-.485*le)+.53*W(12*Ne+.73*le+O),Me=1+(I?.062:.042)*Q+(I?.096:.056)*(J-.5),ke=b[V].clone().addScaledVector(j,ie(Ne)*Ze*Me).addScaledVector(ne,W(Ne)*Ze*Me),Ce=A*(.866+.142*J+.049*Q)*(.712+.29*de(0,.31,le));d.v(...ke.toArray(),k*Ye(.56,y[0]*ft*.63/E),le/E,hn([.918,.881,.893],Ce))}),b}function c(d,_,y,x,T=.12){let E=Lt?6:8,A=x*C(.794,1.22);for(let I=0;I<E;I++){let M=_+2.395*I+C(-.25,.26),b=y*C(.602,1.13),R=b*C(.223,.367),D=C(-.19,.421)+T,N=C(-.735,.735),O=C(-.33,.33),k=re()<.5?-1:1,H=Ct(C(0,4))*.25,Z=A*C(.77,1.19)*(1+D*.135),V=ie(M),j=W(M),ne=C(-.065,.065);n.grid(1,2,(le,xe)=>{let $e=(le*2-1)*R*(.42+.58*xe),Ze=b*(xe*ie(D)+ne*xe*xe),Ne=d.x+V*Ze-j*$e,J=d.z+j*Ze+V*$e,Q=d.y+b*(W(D)*xe-.23*xe*(1-xe)+O*xe*xe*.5)+N*$e;n.v(Ne,Q,J,H+.125+(le-.5)*.244*k,xe,[Z*(.73+.255*xe),Z,Z*(.914+.136*xe)])})}}function l(d,_,y){let x=d[_],T=d[_+1].clone().sub(d[_-1]).normalize(),E=[];for(let R=0;R<24;R++){let D=y+(_*25+R)*3,N=He(t.p[D],t.p[D+1],t.p[D+2]);E.push(N.addScaledVector(N.clone().sub(x).normalize(),.059))}let A=new Ks(E,!0,"centripetal"),I=R=>A.getPoint(R%1),M=19,b=(R,D)=>{let N=I(R),O=R*ft*M+D*ft/3,k=N.clone().sub(x).normalize();return N.addScaledVector(k,.03*ie(O)).addScaledVector(T,.03*W(O)).toArray()};for(let R=0;R<171;R++){let D=R/171,N=(R+1)/171;r.tube(I(D).toArray(),I(N).toArray(),.044,.044,[1.48,1.163,.773],7,.13);for(let O=0;O<3;O++)r.tube(b(D,O),b(N,O),.027,.027,[2.05,1.824,1.313],6,.169)}for(let R=0;R<9;R++){let D=R/9+.024,N=I(D),O=C(.64,1.12),k=Dn(N.z-x.z,N.x-x.x),H=ie(k),Z=W(k),V=(ne,le)=>[N.x-Z*ne*.078*O+H*(.024+.128*le),N.y-le*.484*O,N.z+H*ne*.078*O+Z*(.024+.128*le)],j=[[0,.012],[0,.221],[.63,.345],[-.05,.473],[.674,.617],[.058,.762],[.054,.945]];for(let ne=1;ne<j.length;ne++){let[le,xe]=j[ne-1],[$e,Ze]=j[ne];for(let[J,Q]of[[le-.55,xe],[le+.55,xe],[$e+.55,Ze],[$e-.55,Ze]])a.v(...V(J,Q),k,Q,hn([1.03,.943,.804],ne%2?.843:1.073));let Ne=a.p.length/3-4;a.i.push(Ne,Ne+1,Ne+2,Ne,Ne+2,Ne+3)}}}function u(d,_,y,x,T,E,A,I){let M=He(_,nt(_,y)-.263,y),b=x,R=(Se,L,Oe)=>He(_+x*(Se*ie(T)+Oe*W(T)),M.y+x*L,y+x*(Oe*ie(T)-Se*W(T))),D=E.map(Se=>R(...Se)),N=t.p.length,O=o(t,D,E.map(Se=>Se[3]*x),6*(E.length-1),24,.946,1.26,!0);Es(_,y,x*.076);for(let Se=0;Se<11;Se++){let L=Se*2.4,Oe=ie(L),be=W(L),ge=C(.114,.259),te=R(Oe*ge,0,be*ge);te.y=nt(te.x,te.z)-.091;let Je=R(Oe*ge*.64,.024,be*ge*.757);Je.y=nt(Je.x,Je.z)+.119,o(t,[O[5],R(Oe*.07,.053,be*.066),Je,te],[.043*x,.032*x,.016*x,.004*x],10,8,.62,.84)}let k=Ge,H=[6,4,4,5,5,5,5,6,4][d],Z=E[H][3],V=Z*x,j=D[H].clone().sub(D[H-1]).normalize(),ne=D[H],le=[];for(let Se=0;Se<24;Se++)le.push(C(-.25,.57)+(Se%3===0?.46:0));let xe=H*6,$e=e.p.length/3;e.grid(24,xe,(Se,L,Oe,be)=>{let ge=N+(be*25+Oe)*3,te=t.p[ge],Je=t.p[ge+1],pe=t.p[ge+2],Ie=de(xe-5,xe,be),ht=le[Oe%24]*Ie;e.v(te+.39*ht*j.x,Je+ht,pe+.39*ht*j.z,t.u[ge/3*2],t.u[ge/3*2+1],hn([.96,.864,.77],.83+.61*Ie))});let Ze=$e+xe*25,Ne=e.v(ne.x,ne.y-.24,ne.z,0,0,[.436,.31,.238]);for(let Se=0;Se<24;Se++)e.i.push(Ze+Se,Ze+Se+1,Ne);function J(Se,L,Oe,be,ge,te){let Je=[Se],pe=[ge],Ie=Se;for(let ht=1;ht<=5;ht++)L+=C(-.38,.34),Oe+=C(-.24,.34),Ie=Ie.clone().addScaledVector(He(ie(L)*ie(Oe),W(Oe),W(L)*ie(Oe)),be*.2),Je.push(Ie),pe.push(ge*(1-.948*Ts(ht*.2,1.218))),te>0&&(ht===2||ht===4||ht===3&&re()<.53)&&J(Ie,L+(ht===2?1:-1)*C(.48,1.52),C(-.22,.99),be*C(.29,.587),ge*C(.236,.414),te-1);o(e,Je,pe,te===2?13:6,te===2?8:5,.46,C(.737,1.164))}for(let[Se,L,Oe,be,ge]of A)Se>=H||J(D[Se],L-T,Oe+.12,be*x*C(.493,.83),ge*x,2);for(let Se=0;Se<3;Se++){let L=(Se+1)*2.4-d*.8;J(O[xe-2-Se*4],L,C(.12,.64),C(.126,.245)*x,V*.43,Se===0?1:2)}let Q=T-.19,Me=D[1].clone(),ke=[],Ce=[];for(let Se=0;Se<6;Se++){let L=Se/5,Oe=Me.x+ie(Q)*x*L*.47,be=Me.z+W(Q)*x*L*.47,ge=nt(Oe,be)+at(.41,.093,L);ke.push(He(Oe,ge,be)),Ce.push(x*(.047-.029*L)),L>.21&&L<.86&&J(ke[Se],Q+C(.77,2.25),C(.13,.71),x*C(.077,.136),x*.011,1),L>.17&&ut(Oe,be)<16&&Zi.push([Oe,be,Ce[Se]+.073])}o(e,ke,Ce,18,13,.82,1,!0),Ge=k,(d===0||d===6)&&l(O,11,N),d===4&&l(O,12,N);function rt(Se,L,Oe,be,ge,te,Je){let pe=te===0?7:te===1?5:3,Ie=[Se],ht=[ge],Mt=L,P=C(-.26,.42),S=te===0?C(.1,.29):.079,B=Se;for(let K=1;K<=pe;K++){let Y=K/pe;Mt+=C(-.267,.269)+P/pe;let Te=Oe+C(-.175,.127)+(Y-.43)*S*2.8;B=B.clone().addScaledVector(He(ie(Mt)*ie(Te),W(Te),W(Mt)*ie(Te)),be/pe),Ie.push(B),ht.push(ge*Ts(1-Y*.964,.829))}o(t,Ie,ht,te===0?18:te===1?8:4,te===0?10:te===1?6:4,te===0?.556:.309,te===0?1.06:.82);let $=re()<.5?-1:1;if(te<2)for(let K=2;K<=pe;K++){let Y=K/pe,Te=Dn(Ie[K].z-Ie[K-1].z,Ie[K].x-Ie[K-1].x);$=-$;let ue=be*C(.31,.579)*(1-.465*Y);rt(Ie[K],Te+$*C(.443,1.53),C(-.086,.404),ue,ht[K]*.48+.002,te+1,Je),te===0&&re()<.47&&rt(Ie[K],Te-$*C(.669,1.23),C(-.13,.223),ue*.769,ht[K]*.38+.003,te+1,Je)}(te===2||te===1)&&c(B,Mt,C(.041,.077)*x*(te===2?.883:1.15),Je*I,te===1?.197:.086),(te===1||te===0)&&c(Ie[pe-1],Mt,C(.052,.079)*x,Je*I),te===0&&c(B,Mt,.083*x,Je*I,.26)}for(let[Se,L,Oe,be,ge]of A){let te=O[Se*6];rt(te,L-T,Oe,be*x,ge*x,0,.74+.38*Se/E.length)}for(let Se=0;Se<9;Se++){let L=Ct(C(18,O.length-7)),Oe=C(0,ft),be=O[L],ge=He(ie(Oe),C(-.53,.31),W(Oe)),te=be.clone().addScaledVector(ge,x*C(.068,.171)),Je=be.clone().lerp(te,.78).add(He(0,C(-.18,.081),0)),pe=x*C(.003,.009);o(t,[be,Je,te],[pe,pe*.66,.007],5,6,.263,.814),Se%3===0&&o(t,[Je,Je.clone().add(He(.08,.22,.11))],[pe*.352,.003],2,4,.221,.87)}}let h=[[0,0,0,.081],[-.009,.115,.002,.051],[.021,.251,.012,.046],[.103,.29,.025,.042],[.092,.372,-.008,.037],[.046,.438,-.012,.033],[.038,.515,-.048,.03],[.118,.606,-.096,.027],[.237,.648,-.116,.021],[.267,.714,-.144,.014],[.239,.771,-.165,.011],[.272,.835,-.162,.008],[.349,.859,-.157,.002]],f=[[3,.08,.014,.398,.022],[4,3.44,.124,.424,.018],[5,-1.483,.21,.309,.013],[6,.438,.224,.288,.014],[6,3.16,.23,.368,.021],[7,1.32,-.042,.371,.012],[8,-.29,.049,.323,.016],[9,2.62,.298,.267,.013],[10,-1.681,.128,.229,.009],[11,3.249,.22,.174,.007],[12,-.11,.171,.135,.004],[12,1.58,.369,.141,.004]],p=[[0,0,0,.079],[.023,.113,0,.051],[.003,.246,.002,.048],[.048,.327,-.01,.041],[.168,.387,-.072,.034],[.243,.481,-.036,.029],[.222,.563,-.012,.023],[.268,.649,.045,.019],[.37,.685,.041,.013],[.38,.755,-.011,.009],[.343,.812,.013,.009],[.418,.87,.031,.006]],g=[[2,-.48,.189,.361,.023],[3,2.8,.48,.28,.018],[4,1.66,-.06,.299,.015],[5,3.86,.236,.386,.018],[5,-.29,-.17,.479,.019],[6,2.11,.121,.358,.016],[7,-2.29,.396,.363,.009],[8,.311,-.047,.322,.012],[9,1.663,.318,.201,.009],[10,3.33,.287,.243,.006],[11,-.18,.13,.195,.007]],v=[[0,0,0,.093],[-.027,.104,-.005,.06],[.007,.253,-.011,.046],[.06,.327,-.068,.038],[-.044,.458,-.089,.036],[-.037,.536,-.095,.028],[.021,.606,-.074,.024],[.027,.693,-.032,.02],[.126,.736,-.025,.016],[.138,.824,-.046,.011],[.18,.886,-.065,.007],[.169,.936,-.1,.002]],m=[[3,3.18,.053,.454,.018],[4,-.36,-.021,.426,.022],[4,1.461,.229,.295,.012],[5,2.63,.36,.39,.018],[6,-1.356,.12,.329,.011],[7,.194,-.021,.461,.016],[8,3.843,-.14,.42,.014],[8,1.712,.174,.211,.011],[9,-.561,.439,.295,.009],[10,3.42,.24,.283,.008],[11,.718,.19,.162,.004]];u(0,-11.83,-4.99,9.41,-.05,h,f,1.16),u(1,14.18,-5.9,7.86,3.17,p,g,.988),u(2,-14.1,4.6,6.74,4.672,v,m,1.21),u(3,10.61,10.89,8.07,.455,h.map(([d,_,y,x],T)=>[d*.63,_*1.14,y-.159*W(T*.39),x]),f.map(([d,_,y,x,T])=>[d,-_+.53,y+.086,x*.86,T]),1.07),u(4,-7.67,13.8,6.48,3.31,v.map(([d,_,y,x],T)=>[d*1.175,_,y+.11*W(T*.59),x]),m.map(([d,_,y,x,T])=>[d,_-.411,y-.065,x*.92,T]),1),u(5,4.6,17.45,5.26,-1.418,p.map(([d,_,y,x])=>[d,_*1.088,y,x]),g.map(([d,_,y,x,T])=>[d,-_,y,x*.86,T]),.924),u(6,-15.9,-33.6,8.54,.292,v,m,.96),u(7,19.1,-26.16,7.25,3.72,h,f,.94),u(8,10.4,-43.33,6.21,1.79,p,g,1.13),Ml(e.make(Ht("ASHWOOD","bark"))),Ei(t.make(Ht("BARK","bark"),!0)),Ei(r.make(Ht("SOLID","plank"),!0)),Ei(a.make(Ht("PAPER"))),Ge=123457;for(let[d,_,y,x]of Mr){let T=ut(d,y);if(T>205&&re()<.56)continue;let E=x*C(.222,.352),A=Dn(d,-y),I=hn([.473,.646,.811],C(.39,.91));for(let M=0;M<(T<58?2:1);M++){let b=A+(M?.992:0),R=re()*.086-.043,D=(N,O)=>[d+ie(b)*N*E+O*R*x,_+O*x,y+W(b)*N*E];s.plane(D(-1,0),D(1,0),D(1,1),D(-1,1),I,.125,1,.125*Ct(C(0,8)))}}C1(t,n,s),Ge=i}function C1(i,e,t){function n(s,r,a){let o=Dt(Gt+va+`
 attribute vec3 tint;
 varying vec3 c; varying vec2 vUv;
 void main(){
 vec3 p=position;
 float tug=radiance(p);
 float shake=sin(2.1*clock+p.x*.91+p.z)+.57*sin(3.17*clock+p.z*2.4);
 float echo=pressureAt(p);
 p.x+=uv.y*uv.y*(.025+war*.057+.046*tug)*shake;
 p.xz+=uv.y*uv.y*safeN(heart-p).xz*(-.113*tug-.29*echo);
 p.y+=uv.y*(.012+.028*tug)*sin(3.11*clock+p.x*2.+p.z*.81);

 float zen=sat(.56*normal.y+.59);
 float glint=sat(dot(normal,sun));
 vec3 a=tint*(.52+.49*uv.y)*mix(vec3(.114,.173,.211),vec3(.141,.083,.087),war);
 a*=.79+.43*zen;
 a+=vec3(.032,.029,.032)*glint;
 if(length(p)<32.)a+=vec3(.24,.079,.021)*points(p)*uv.y;
 #ifndef FAR
 float tintW=nL(p.xz*.73+p.y*.54);
 float ao=.72+.28*nL(p.yz*.58);
 float rim=.34+.38*zen+.28*tintW;
 vec3 cool=mix(vec3(.042,.072,.123),vec3(.104,.183,.224),rim*rim);
 vec3 moonEdge=vec3(.183,.257,.251)*smoothstep(.56,.988,dot(normal,sun))*.49;
 float crown=smoothstep(1.4,7.67,p.y);
 float edge=uv.y*uv.y;
 a=tint*ao*((.495+.553*crown+.116*edge)*cool+moonEdge*(.27+.73*edge)+vec3(.036,.061,.035)*tintW*edge);
 a+=starTint()*tug*(.26+.25*uv.y)*(.61+.39*zen);
 a+=vec3(.54,.31,.157)*points(p)*uv.y*.741;
 #else
 if(length(p.xz)<83.){
   float shadeG=nL(p.xz*.174+8.);
   a+=mix(vec3(.019,.031,.039),vec3(.052,.019,.013),war)*(.55+.54*shadeG+uv.y*.48);
   a+=mix(vec3(.033,.047,.081),vec3(.047,.024,.021),war)*exp(-max(0.,p.y)*.163);
 }
 #endif
 c=mist(a+bolt*.17,p);vUv=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,`varying vec3 c;varying vec2 vUv;uniform sampler2D pic;
 void main(){vec4 t=texture2D(pic,vUv);
 #ifdef FAR
 if(t.a<.396)discard;
 #else
 float fiber=clamp((t.r+t.b)*2.1,.0,1.);
 float coverage=t.a*(.86+.27*fiber);
 if(coverage<.459)discard;
 #endif
 gl_FragColor=vec4(c*(.594+1.18*t.g)+.049*c*t.r,1.);}`,{defines:a===2?{FAR:1}:{}},{pic:Ee(r)}),c=s.make(o);a===1&&Ei(c),c.renderOrder=a}n(e,A1(),1),n(t,T1(),2)}function R1(){return ga(2048,1024,(i,e,t)=>{i.lineCap="round";let n=(s,r,a,o,c,l,u,h,f=255)=>{i.strokeStyle="rgba("+f+","+f+","+f+","+h+")",i.lineWidth=u,i.beginPath(),i.moveTo(s,r),i.quadraticCurveTo(a,o,c,l),i.stroke()};for(let s=0;s<8;s++){let r=s===4||s===5,a=256,o=a*(s+.5),c=s>5?s===6?-43:55:C(-17,32),l=(f,p)=>f[0]*(1-p)**2+2*f[1]*(1-p)*p+f[2]*p*p,u=[o,o+c*.26,o+c],h=[1023,516,63];n(o,1023,u[1],516,u[2],63,r?3.3:3.8,.93,188);for(let f=0;f<(r?16:s===6?19:s===7?34:29);f++){let p=re()*.87,g=f%2?1:-1,v=l(u,p),m=l(h,p),d=C(.22,.95),_=ot(m*C(.38,.82),(r?275:s===7?283:423)*d),y=ot(1,_/193,m/355),x=g*C(11,r?56:s===7?63:s===6?45:88)*y,T=[v,v+x*C(.03,.42),v+x],E=[m,m-_*.61,m-_];n(v,m,T[1],E[1],T[2],E[2],C(1.08,2.9),C(.6,.93),C(171,250)|0);for(let A=0;A<(r?48:59);A++){let I=C(.11,1),M=l(T,I),b=l(E,I),R=ot(C(19,109),b*C(.26,.93)),D=C(-.53,.6)+g*.28,N=M+D*R*.6+(T[2]-v)*.094,O=Ye(7,b-R),k=Ct(C(199,255));n(M,b,M+(N-M)*.31,b-R*.67,N,O,C(.58,1.92),C(.43,.91),k),A%3===0&&n(M,b,M+(N-M)*.15,b-R*.32,M+(N-M)*.53,b-R*.57,C(2.4,4.5),C(.149,.274),k)}}for(let f=0;f<62;f++){let p=re()*.92,g=l(u,p),v=l(h,p),m=ot(v*C(.41,.98),C(63,346)),d=C(-88,96)*ot(1,v/311);n(g,v,g+d*.19,v-m*.65,g+d,Ye(v-m,5),C(.38,1.42),.62,248)}}})}function Kc(i){let e=new et;for(let n=0;n<=(i===2?6:i?3:0);n++){let s=i===2?6:i?4:3;e.grid(1,s,(r,a)=>e.v(r*2-1,a,n,r,a,[1,0,0]))}let t=e.geom();return t.setAttribute("part",t.attributes.tint),t}function P1(i){let e=Ge;Ge=75401;let t=new et;for(let s=0;s<496;s++){let r=C(-31,31),a=C(-51,19),o=C(.96,6.94),c=re();t.grid(1,4,(l,u)=>t.v(r,o,a,l,u,[s*.731,c,yf[s]]))}let n=t.make(Dt(Gt+`
   varying vec2 tex;varying vec4 c;attribute vec3 tint;
   void main(){
    float t=windTime,a=tint.x,b=tint.y;
    vec3 p=position;
    p.x=mod(p.x+32.+t*(.37+.69*b),64.)-32.;
    float w=.534*sin(t*.71+p.z*.52+a)+.136*sin(1.39*t+a*1.78);
    p.y+=w+.83*war;
    p.z+=.483*cos(t*.68+a*.72)+.79*sin(p.x*.29+t*.12);
    float kick=pressureAt(p);
    p.xz+=safeN(p-epicenter).xz*1.84*kick;
    p.y+=1.794*kick;
    float scene=scars(p);float d=distance(p,cameraPosition);
    float light=pow(sat(dot(moon,normalize(p-cameraPosition))),4.);
    float open=smoothstep(.88,2.54,d)*(1.-smoothstep(18.,41.,d));
    float spin=.13+1.11*w+.49*cos(a+.79*t);
    float span=(.059+.122*tint.z)*(.86+.94*smoothstep(4.,21.,d));
    vec2 r=vec2(uv.y-.5,(uv.x-.5)*.366+.12*sq(uv.y));
    vec2 dis=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*r;
    vec4 q=viewMatrix*vec4(p,1.);
    q.xy+=dis*span;
    gl_Position=projectionMatrix*q;
    tex=vec2((floor(b*3.94)+uv.x)*.125,uv.y);
    c=vec4(mix(vec3(.911,.914,1.023)*(.98+.64*light),vec3(.95,.482,.206),scene),(.49+.39*b)*open*(1.-.86*scene));
   }`,`
   uniform sampler2D heads;
   varying vec2 tex;varying vec4 c;
   void main(){
     vec4 plume=texture2D(heads,tex);
     float a=smoothstep(.013,.56,plume.a);
     if(a<.016)discard;
     gl_FragColor=vec4(c.rgb*(.53+.61*plume.r),c.a*a);
   }`,{transparent:!0,depthWrite:!1,forceSinglePass:!0},{heads:Ee(i)}));n.frustumCulled=!1,n.renderOrder=15,Ge=e}var I1=Gt+va+`
 attribute vec4 root;
 attribute vec4 shape;
 attribute vec3 details;
 varying vec4 col;
 varying vec2 vUV;
 varying float f,seedId;
 void main(){
 vec3 base=root.xyz;
 float height=root.w,ran=shape.x,ang=ran*6.283185,spread=shape.y;
 vec2 pp=base.xz;
 // Smooth, advected wind bands. A change in the weather changes phase velocity only.
 float time=windTime;
 // A broad swell casts a moving ribbon of moonlight along its crest.
 // Smaller fronts shear past it instead of repeating one travelling sine.
 float bands=shape.z;
 float windAxis=dot(pp,vec2(.846,-.468));
 float crosswind=dot(pp,vec2(.468,.846));
 float eddy=nL(pp*.162+vec2(-time*.184,time*.061));
 float gust=nL(pp*.318+vec2(-time*.364,time*.111));
 float shoulder=sin(.412*crosswind+.123*time+eddy*1.41);
 float fold=windAxis+2.05*shoulder+2.4*eddy+.73*gust;
 float bendLine=.742*fold-time*1.463+.324*sin(.591*windAxis-.934*time);
 float swell=smoothstep(-.64,.91,sin(.361*fold-time*.814+shoulder*.66));
 float force=smoothstep(-.96,.95,sin(bendLine));
 float front=force*(.24+.39*gust+.42*swell+.21*eddy);
 float clouds=nL(.119*pp+vec2(-.19*time,.056*time));
 float pocket=nL(.556*pp);
 float p=sin(time*.857+pp.y*.39-pp.x*.76)+.43*sin(time*1.367+pp.y*.76-pp.x*.339);
 float shimmer=sin(ang*4.+time*1.64+pp.y*.788);
 float tug=radiance(base);
 float offsetTime=phase>BURST-.4?elapsed(pp):-30.;
 float localEra=phase<0.?war:era(offsetTime);
 float speed=.012+localEra*.1+.035*p+.093*(gust-.52)+.017*shimmer+.401*front+.15*swell;
 float course=.092+.459*shoulder+.411*sin(.257*windAxis-.39*time)-.35*front+.59*(eddy-.48);
 vec2 wind=vec2(cos(course),sin(course))*speed;
 wind+=vec2(.174*(bands-.38),.148*(pocket-.54)-.056*p);
 vec2 away=base.xz-player.xz;
 float press=1.-smoothstep(.046,1.043,length(away));
 wind+=away/max(.253,length(away))*.575*press;
 vec2 lean=vec2(cos(ang),sin(ang))*spread*(1.-.24*front);
  float id=details.x;float u=uv.y;
 float t=position.y,side=position.x;
 float leaf=step(1.5,id),fluff=step(.5,id)*(1.-leaf);
 float offset=position.z; float strength=1.;
 vec2 eye=normalize(vec2(viewMatrix[0].x,viewMatrix[2].x)+.0001);
 float size=shape.z;
 float h=t;
 float dist=distance(cameraPosition,base);
 vec2 axis=eye;
 vec2 curl=vec2(0.);
 if(leaf>.5){
 float a=ang+id*2.40+u*.34*sin(ang*9.+u);
 vec2 L=vec2(cos(a),sin(a));
 float k=fract(ran*27.723+1.73*id);
 float curlVal=.18+.62*fract(ran*2.15+id*.31);
 float start=(id==2.?.32:id==3.?.17:.009);
 t=start+(.40+k*.363)*u;
 h=t-curlVal*.457*u*u*u;
 curl=L*(.014+.12*u+.25*curlVal*u*u);
 axis=vec2(-L.y,L.x);
 axis=mix(axis,eye*sign(dot(axis,eye)+.001),.305+u*.36);
 size=(.006+.006*k)*(.63+.63*sin(u*3.59))*(1.-pow(u,4.));
 size+=.000145*dist*(1.-u);
 }else{
 if(fluff>.5){
 float ff=.201+.163*fract(ran*5.81)+.082*bands;
 float j=fract(ran*9.354+offset*.371);
 float leanA=ang+offset*2.4;
 float stem=.768;
 float shared=u;
 if(offset>.5){
   shared=mix(.067+.054*offset,.53+.21*j+.042*offset,u);
   strength=1.-smoothstep(4.15,9.84,dist);
 }
 t=stem+ff*shared;
 float taper=(.027+.018*fract(21.25*ran))*(.793+.423*bands);
 float droop=fract(ran*8.34);
 curl=(vec2(.132,.02)+wind*.92+.54*lean)*shared*shared*(.108+.18*droop);
 h=t-(.018+.072*droop*droop+.03*front)*shared*shared;
 if(offset>.5){
   curl+=vec2(cos(leanA),sin(leanA))*u*(.039+.029*j)*(.46+.54*u);
   h-=.041*u*u*u;
   taper*=.331+.14*bands;
 }
 size=taper*(1.-.46*smoothstep(.56,1.,u))*min(1.74,1.+dist*.031);
 axis=eye;
 }else{size=.00165+.000195*min(dist,17.);h=t;}
 }
 // The roots stay put. A wave travels at the same speed as the flash, but the
 // response of the fibres trails it, rising softly before the stems relax.
 vec2 ray=pp-epicenter.xz;
 float distanceToHit=length(ray);base.y+=crater(pp);
 float arrival=waveAge-arrivalTime(fireDist(pp,epicenter.xz));
 float lag=arrival-.091*clamp(t,0.,1.)-.064*(ran-.5)-.087*(pocket-.5);
 float softness=.913+.193*ran+.159*(pocket-.5);
 float descent=smoothstep(-.307,.355*softness,lag)*smoothstep(.0,.266,waveAge);
 float lift=smoothstep(.771*softness,3.27*softness,lag);
 float settle=smoothstep(2.53,3.27,lag)*(1.-smoothstep(3.27,4.23,lag));
 float response=descent*(1.-lift)-.044*settle;
 float extent=(1.-smoothstep(9.,57.,distanceToHit)*.7);
 float pressure=response*extent;
 vec2 radial=ray/max(.205,distanceToHit);
 // Element loss is stable in world space. Some plants keep a
 // stripped stem, some lodge flat, and hot pockets burn to the roots.
 float toss=fract(17.11*ran);
 float type=fract(41.83*ran);
 float burnArea=cinders(pp);
 float hotSpot=1.-smoothstep(2.,4.8,distance(pp,strike.xz));
 float damage=sat(.086+.761*burnArea+.18*(.47-bands)+.116*(.55-pocket)+.127*(.5-ran)+.52*hotSpot);
 float highFire=smoothstep(.16,.69,details.z);
 damage=max(damage,.94*highFire);
 float vulnerable=smoothstep(.052,.205,damage-.45*toss+.18);
 float cut=smoothstep(.394,.57,damage+.165*(type-.52));
 float scorch=phase<0.?war:smoothstep(-.058+.12*toss,.791+.33*type,offsetTime);
 if(phase>=0.&&dir<0.)scorch=1.-scorch;
 float fired=phase<0.?war:smoothstep(-.081,.352+.193*type,offsetTime);
 if(phase>=0.&&dir<0.)fired=1.-fired;
 float lodged=(1.-smoothstep(.26,.45,toss))*(.27+.73*vulnerable)*(1.-hotSpot);
 float stubble=cut*(1.-lodged);
 float hard=stubble*smoothstep(.574,.922,damage+.35*(ran-.5));
 float husk=mix(.693+.234*type,.11+.274*toss,stubble);
 husk=mix(husk,.042+.127*type,hard);
 husk=mix(husk,.71+.17*ran,lodged);
 height*=mix(1.,husk,scorch);
 float missing=max(cut,smoothstep(.241,.416,damage+.242*(type-.5)));
 strength*=1.-fired*max(missing,.67*lodged);
 if(leaf>.5)size*=1.-scorch*(.688*cut+.103*vulnerable);
 if(leaf<.5&&fluff<.5)size*=1.+scorch*(1.5*stubble+.38*lodged);
 if(fluff>.5&&strength<=.002){gl_Position=vec4(2.,2.,2.,1.);return;}
 if(leaf>.5&&hard>.99&&scorch>.999&&id>2.5){gl_Position=vec4(2.,2.,2.,1.);return;}
 // Circular-arc integral for constant stem length. The lower stem turns first
 // and the plume trails behind. The curvature eases out when nearly flat.
 vec2 pushAway=pp-strike.xz;
 vec2 fallen=pushAway/max(.11,length(pushAway))+vec2(.306*sin(ang*17.),.32*cos(ang*5.));
 fallen/=max(.14,length(fallen));
 vec2 sway=(wind+lean*.94)*(1.-.88*pressure);
 if(phase>=TOUCH){
   vec2 dr=pp-origin.xz;
   float r=length(dr);
   float age=phase-TOUCH-r*.046-t*.037;
   float smash=smoothstep(-.031,.135,age)*(1.-smoothstep(.144,.941,age))*(1.-smoothstep(1.18,6.82,r));
   float tugIn=suction()*(1.-smoothstep(3.06,11.98,r));
   sway*=(1.-.81*smash)*(1.-.79*tugIn);
   sway+=(dr*(1.535*smash-1.438*tugIn)+vec2(-dr.y,dr.x)*(.556*tugIn))/max(.05,r);
   float blast=phase-BURST-.03*r;
   sway+=dr/max(.05,r)*1.21*smoothstep(-.02,.23,blast)*(1.-smoothstep(.35,1.32,blast))*(1.-smoothstep(.89,8.33,r));
 }
 sway+=radial*(pressure*(1.278+.163*pocket));
 float deadMotion=sat(.26+vulnerable*.47+.47*cut);
 vec2 dead=wind*(1.-deadMotion)+lean*(.62+type)+fallen*(.043+.255*damage+.32*type);
 dead=mix(dead,fallen*(1.358+.072*type),lodged);
 sway=mix(sway,dead,scorch*(1.-.29*pressure));
 float theta=min(1.39,length(sway));
 vec2 direction=sway/max(.001,length(sway));
 float rootAngle=theta*mix(.135,.828,smoothstep(.263,1.32,theta));
 float omega=(theta-rootAngle)*t;
 float arc=t*(1.-omega*omega*.16666667+.008333*sq(omega*omega));
 float angle=rootAngle+omega;
 float extension=arc*sin(angle);
 float altitude=arc*cos(angle);
 vec3 w=base+vec3(0.,height*max(.014*t,altitude+(h-t)*(1.-.61*pressure)),0.);
 vec2 tip=curl*(1.-.45*pressure);
 w.xz+=height*(direction*extension+tip+side*axis*size);
 if(fluff>.5){
   w.y-=side*size*dot(axis,direction)*sin(rootAngle+omega*2.)*height;
   w.xz-=side*axis*size*height*sq(dot(axis,direction))*(1.-cos(rootAngle+omega*2.));
   float g=offset>.5?4.+floor(2.*fract(ran*12.+offset*.5)):floor(4.*fract(ran*5.72));
   if(offset<.5&&fract(29.82*ran)>.53+.27*bands)g=6.+floor(2.*fract(ran*8.414));
   vUV=vec2((.024+uv.x*.952+g)*.125,u);
 }
 else vUV=uv;
  f=fluff;seedId=ran;
 vec3 view=normalize(cameraPosition-w);
 float backlit=pow(sat(dot(-view,moon)),4.5);
 float shade1=shape.w;
 float sideLight=.64+.22*dot(axis,sun.xz)+.15*side;
 float varr=.851+.277*fract(12.13*ran);
 vec3 wheat=mix(vec3(.192,.199,.21),vec3(.467,.445,.39),ran*.64+.25*sideLight);
 wheat=mix(wheat,vec3(.591,.502,.376),smoothstep(.31,.91,t)*.5);
 vec3 lampCol=vec3(1.,.41,.095)*min(2.3,details.y*(1.-localEra)+localEra*details.z);
 vec3 cool=mix(vec3(.62,.724,.836),vec3(.496,.344,.302),localEra);
 vec3 key=mix(vec3(1.,.882,.693),vec3(1.,.436,.14),localEra);
 vec3 c=wheat*(cool*(.29+.26*sideLight)+key*(.37+.57*backlit)*sideLight*shade1+lampCol)*(.32+1.22*t);
 c*=.73+.29*clouds+.17*pocket+.13*front;
 if(fluff>.5){
 float g=.126+shade1*(.244+.506*backlit+.224*gust+.248*front);
 vec3 ambient=mix(vec3(.664,.741,.902),vec3(.571,.425,.343),localEra);
 float roll=(.591+.347*clouds+.15*pocket+.337*front+.126*swell)*(.73+.382*bands);
 float rim=.043+(.087+.212*backlit)*pow(sat(.5+.49*sin(bendLine-.56)),8.);
 c=(ambient*(.482+.13*clouds)+key*g*(.45+.607*u)+lampCol*.46)*(.711+.354*u)*roll;
 c+=mix(vec3(.991,.939,.842),vec3(.965,.417,.186),localEra)*rim*shade1*(.29+.71*u);
 c*=.782+.26*smoothstep(.0,.35,u);
  }else if(leaf<.5){c*=1.35;}
 c*=varr*(1.-meteorLight*.29);c+=bolt*vec3(.62,.76,1.)*(.23+.57*t);
 c=mix(c,mix(vec3(.51,.603,.735),vec3(.56,.245,.187),localEra),min(1.,.0096*dist));
 vec3 chaff=vec3(.25,.194,.16)*(.385+.56*toss+.476*t)+vec3(.167,.058,.024)*details.z;
 vec3 blackened=mix(c*vec3(.57,.442,.385),chaff*.47,damage);
 blackened+=vec3(.237,.089,.033)*smoothstep(.67,.8,t)*(.3+.78*toss)*(1.-hard);
 c=mix(c,blackened,fired*(.4+.6*vulnerable));
 if(phase>BURST){
   float flashLag=phase-BURST;
   float distPulse=length(pp-origin.xz);
   float windHeat=exp(-abs(distPulse-14.524*(1.-exp(-1.64*flashLag)))*.336)*(1.-smoothstep(.279,1.277,flashLag));
   c+=hotHue()*windHeat*(.119+.59*fluff)*(.439+.631*t);
   float glow=exp(-abs(offsetTime+.088-.129*t-.04*ran)*8.96);
   float ember=exp(-abs(offsetTime-.177)*3.1);
   c+=hotHue()*(glow*(.18+.317*t+.226*fluff)+.123*ember)*(.72+.49*toss)*smoothstep(0.,.14,phase-BURST);
 }
 float live=smoothstep(.89,1.,type)*cut*smoothstep(.54,.738,t)*(1.-smoothstep(.748,.893,t));
 c+=vec3(1.4,.223,.039)*live*scorch*(.377+.367*sin(clock*2.42+ang));
 if(meteorLight>.0)c+=starTint()*tug*(.155+.365*fluff+.181*sideLight)*(.29+.7*t)*(.87+.13*sin(clock*6.-base.x*2.+base.z*.64));
 if(fluff>.5){
   vec3 excess=max(c-.81,vec3(0.));
   c=min(c,vec3(.81))+.32*(1.-exp(-excess*2.56))+.21*excess;
   c*=.937+.037*sin(base.y+pp.x*1.41+ran);
   c+=vec3(.038,.044,.069)*(.51+.49*clouds)*(1.-localEra)*(1.-scorch)*(.42+.5*u);
 }
 col=vec4(c,strength);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`,pf=Gt+`
 uniform sampler2D heads;
 varying vec4 col;varying vec2 vUV;
 varying float f,seedId;
 void main(){
 vec4 a=col;
 if(f>.5){
 vec4 tex=texture2D(heads,vUV);
 a.a=clamp(pow(tex.a,.787)*1.325,0.,1.)*col.a;
 if(a.a<.028)discard;
 a.rgb*=.335+tex.r*.687;
 a.rgb+=vec3(.087,.067,.056)*(1.-tex.a);
 }else{
 float d=abs(vUV.x-.5);
 a.rgb*=.87+.18*step(.5,vUV.x)+.21*exp(-d*39.);
 }
 gl_FragColor=a;
 }`;function ol(i,e){let t=new et,n=[];for(let r=0;r<2+e;r++){if(r===1)continue;let a=i;t.grid(1,a,(o,c)=>{t.v(o*2-1,r===0?c*.779:c,0,o,c,[r,0,0])})}let s=t.geom();return s.setAttribute("part",s.attributes.tint),s}function L1(){let i=Ge,e=R1();Ge=i,P1(e);let t=I1.replace("attribute vec3 details;","attribute vec3 part; attribute vec2 lighting;").replaceAll("details.x","part.x").replaceAll("details.y","lighting.x").replaceAll("details.z","lighting.y"),n=Dt(t,pf,{},{heads:Ee(e)}),s=Dt(t,pf,{transparent:!0,depthWrite:!1,forceSinglePass:!0},{heads:Ee(e)}),r=Kc(2),a=Kc(1),o=Kc(0),c=ol(8,5),l=ol(4,4),u=ol(3,3),h=ol(2,1),f=new Map,p=0;for(let g=0;g<17900;g++){let v=C(-29.4,29.4),m=C(-54.75,20);if($n(v,m)>1.021)continue;let d=v+.96*W(m*.447)+1.96*ln(v*.175,m*.209),_=m+.64*W(v*.66)+1.86*ln(m*.159,v*.142),y=.364*d+.62*_+2.46*ln(d*.153,_*.223),x=de(.18,.82,.43*ln(d*.258,_*.34)+.36*ln(d*.115,_*.162)+.21*(.5+.5*W(y))),T=de(-.77,.98,W(y)),E=C(4,10)*(1-.237*de(15,24,ut(v,m))),A=.853+.492*x+.168*T+.096*W(v*.49+m*.36)+.062*W(m*.52);for(let I=0;I<E;I++){let M=v+C(-.335,.335),b=m+C(-.34,.34),R=ws(M,b);if(R<.065||R*.84+.29<re())continue;let D=nt(M,b)-.026,N=Ye(.118,A*C(.84,1.163)*Ts(R,.72))*(.964+.086*ie(b*.52+M*.106));if(N*=.838+.162*de(.57,2.21,ut(M+1.41,b-8.85)),N*=.735+.265*de(.23,1.45,ut(M+2.38,b-6.18)),N*=.65+.35*de(.43,2.26,ut(M+.13,b-3.47)),b>10.33&&_t(M-.81*As(b))<.64&&b<17.21){re(),re();continue}let O=0,k=0,H=1;for(let[xe,$e,Ze,Ne]of Xi){let J=(M-xe)**2+(b-Ze)**2;O+=Ne*.178/(1.06+J),J<.693&&(N*=.11+.89*de(.047,.693,J))}for(let[xe,$e,Ze,Ne]of Yi)k+=Ne*.349/(3.06+(M-xe)**2+(b-Ze)**2);for(let[xe,$e,Ze]of ma){let Ne=ut(M-xe-Ze*.53,b-$e-Ze*.85);Ze>.7&&(H*=.32+.68*de(Ze*.42,Ze*1.75,Ne))}let Z=.327+.366*ln(M*.51,b*.51)+.396*de(.63,1.27,N),V=Ct(M/4.5),j=Ct(b/4.5),ne=V*100+j;f.has(ne)||f.set(ne,{x:V*4.5+2.25,z:j*4.5+2.25,r:[],s:[],l:[]});let le=f.get(ne);le.r.push(M,D,b,N),le.s.push(re(),C(.032,.224),x,Z*H),le.l.push(O,k),p++}}for(let g of f.values()){let v=new Hi;v.instanceCount=g.r.length/4,v.setAttribute("root",new Zn(new Float32Array(g.r),4)),v.setAttribute("shape",new Zn(new Float32Array(g.s),4)),v.setAttribute("lighting",new Zn(new Float32Array(g.l),2)),v.boundingSphere=new Bi(He(g.x,nt(g.x,g.z)+.68,g.z),5.65);let m=$i(v,n);m.renderOrder=4;let d=new Hi;d.instanceCount=v.instanceCount,d.boundingSphere=v.boundingSphere;for(let x of["root","shape","lighting"])d.setAttribute(x,v.attributes[x]);let _=$i(d,s);_.renderOrder=14,_.layers.set(1);let y=null;g.update=()=>{let x=ut(g.x-Qe.position.x,g.z-Qe.position.z);Vn===4&&(x*=.832);let T=x<(Lt?5.1:7.1)&&Vn!==1?c:x<(Lt?10:12.23)&&Vn!==1?l:x<(Lt||Vn===1?13:20)?u:h,E=Math.ceil(g.r.length/4*(1-.74*de(15,45,x))*(1-(Lt||Vn===1?.23:0)));if(v.instanceCount=d.instanceCount=E,y!==T){v.setIndex(T.index);for(let I of["position","uv","part"])v.setAttribute(I,T.attributes[I]);let A=T===c?r:T===l?a:o;d.setIndex(A.index);for(let I of["position","uv","part"])d.setAttribute(I,A.attributes[I]);y=T}},g.update(),ji.push(g.update)}return p}var vh=[],xh=[],Zi=[],bl=new Set;function Cf(i,e){if(!i)return;let t=i.material,n=`varying vec3 changed;
`;t.vertexShader=n+t.vertexShader.replace("gl_Position=","changed=position;gl_Position=");let s=t.fragmentShader,r=s.includes("float scars(")?"":Gt;t.fragmentShader=r+n+s.replace(/void main\(\)\s*\{/,`void main(){
  if(phase>0.){
   float value=scars(changed);
   float grain=.05+.9*n2(changed.xz*3.+changed.y*2.47);
   if(value ${e?"<":">"} grain) discard;
  }`),e?xh.push(i):vh.push(i)}function Ei(i){Cf(i,!1)}function Ml(i){Cf(i,!0)}var gr,Ji,Bn,Sl,oh,ia,mf,dr=[.382,.31,.292],vr=[.222,.203,.193],D1=[.969,.44,.291];var U1=[.201,.216,.257];function hi(i,e,t,n=t,s=dr,r=gr){let a=He(...i),o=He(...e),c=o.clone().sub(a),l=c.length();c.normalize();let u=He().crossVectors(c,_t(c.y)<.978?He(0,1,0):He(1,0,0)).normalize(),h=He().crossVectors(c,u),f=(g,v,m)=>(m?o:a).clone().addScaledVector(u,g*t*.5).addScaledVector(h,v*n*.5).toArray(),p=[];for(let[g,v]of[[1,1],[-1,1],[-1,-1],[1,-1],[1,1]]){let m=f(g,v,0),d=f(g,v,1);p.length&&r.plane(p[0],p[1],d,m,s,l/1.28,t,C(0,1)),p=[m,d]}for(let g=0;g<2;g++)r.plane(f(-1,-1,g),f(1,-1,g),f(1,1,g),f(-1,1,g),s,t,n)}function N1(){let i=cn,e=$t;cn=new et,$t=new et,Jn(40,9.6,-109,1.08,2,-.245),Jn(25,6.4,-105,.69,1,-.13),Jn(52,6,-102,.64,1,-.18),Jn(11,2.48,-115,.59,1,-.37);for(let[n,s,r,a]of[[-54,.68,-72,.67],[-74,15,-26,.65],[-44,9,34,.58],[20,20.6,48,.57],[54,12.5,23,.48],[81,3.7,-33,.6],[-4,3.72,58,.58]])Jn(n,s,r,a,1,.1,1.2);for(let n=0;n<4;n++){let s=17+n*13,r=4.08+n*.4,a=-99+n*.98;n!==1&&cn.box(s,r+1,a,13.85,1.9,3,fa,-.066),yl(s,r+(n===1?.16:1.9),a,15,4.6,1.1,-.066,!1)}let t=(n,s,r,a,o,c)=>{for(let l=s;l<n.p.length;l+=3){let u=n.p[l]-r,h=n.p[l+1]-a;n.p[l]=r+u*ie(o)-h*W(o),n.p[l+1]=a+u*W(o)+h*ie(o)+W(n.p[l+2]*.61)*.24,n.p[l+2]+=c}};for(let n=0;n<4;n++){let s=$t.p.length;yl(39.8,n===0?21.7:n===1?22.7:n===2?13.6:4,-106,12.87-n*1.3,8.95,2.84,-.24),t($t,s,40,n<2?21:13,[-.495,-.53,.86,-.94][n],[0,-1.2,4.1,7.1][n])}for(let n=0;n<24;n++){let s=C(32,47),r=C(-113,-102),a=C(17.6,26.7);hi([s,13,r],[s+C(-2.44,1.13),a,r+.8],C(.17,.43),.34,vr),n%3===0&&hi([s,a,r],[s+5.2,a-2.7,r+2],.31,.31,vr)}for(let n=0;n<25;n++){let s=C(13,67),r=C(-99,-94),a=C(3,6);hi([s,a,r],[s+C(-4,4),a+C(1.2,4),r-1],.42,.51)}for(let n=0;n<6;n++)mr(C(34,44),C(12.9,16.78),C(-102,-99),C(2.13,4.42),C(3.08,5.1));Ml(cn.make(Ht("BROKEN"))),Ml($t.make(Ht("BROKEN"))),cn=i,$t=e}function F1(){let i=[.93,.33,.22],e=14.55;Ji.tube([-2.14,-.2,e],[-2.06,1.61,e],.24,.202,i,13,1,!1),Ji.tube([2.14,-.2,e],[1.48,3.01,e],.24,.202,i,13,1,!1);for(let t=-4;t<=4;t++)Zi.push([t*.623,14.36,.39]);hi([-3.47,.25,e-.34],[3.23,3.82,e-.34],.52,.388,i),hi([-3.61,.56,e-.36],[3.33,4.17,e-.36],.67,.231,vr),hi([-.47,.046,e],[3.1,2.2,e],.245,.22,i);for(let t=0;t<7;t++)hi([-2.1+C(-.19,.18),1.24,e],[-1.96+C(-.23,.243),C(1.71,2.34),e+.17],.091,.12,dr)}function O1(){Ge=321312,gr=new et,Ji=new et,Bn=new et,Sl=new et,oh=new et,ia=new et,mf=new et,N1(),F1(),Ge=618868342,z1();for(let[i,e,t]of[[gr,"SOLID","plank"],[mf,"SOLID","plank"],[Bn,"BUILD","plank"],[Ji,"SOLID","bark"],[Sl,"RIPPED","plank"],[oh,"SWORD","plank"],[ia,"BUILD","plank"]])Ml(i.make(Ht(e,t)));ji.push(()=>{for(let i of vh)i.visible=pt<0?!zt:zt?pt>je-.05:!0;for(let i of xh)i.visible=pt<0?zt:zt?!0:pt>je-.05}),B1()}function z1(){function i(r,a,o,c,l,u,h=!1){Zi.push([r,a,.21]);let f=nt(r,a),p=[r,f-.18,a],g=[r+c,f+o,a+l],v=He(...g).sub(He(...p)).normalize(),m=He(.93,0,C(-.56,.469)).normalize();m.addScaledVector(v,-m.dot(v)).normalize();function d(_,y){return He(...p).lerp(He(...g),y).addScaledVector(m,u*_).toArray()}Ji.tube(p,g,.062,.043,[.714,.474,.348],9,.46),Bn.tube(d(0,.971),d(0,1.061),.089,0,[.48,.351,.192],6,.45),Bn.tube(d(-.17,.968),d(1.12,.968),.039,.029,vr,6);for(let _ of[0,.31,.62,.93])Bn.tube(d(_,.92),d(_,.983),.021,.021,ul,4);Sl.grid(22,38,(_,y)=>{let x=d(_,.21+.74*y);x[2]+=.079*W(11*_+y*5.47),x[0]+=(1-y)*(.57*W(y*4)+.236),x[1]+=.124*W(_*8.97+y*.74)*(1-y),Sl.v(...x,_,y,h?[.241,.48,.742]:[1.41,.92,.764])})}for(let r of[[-4.92,3.12,4.44,.95,-.2,1.16],[-6.6,2.46,3.13,-.61,.17,.87,!0],[-4.83,-5.56,2.8,-1.46,.22,1.12,!0],[7.16,-2.56,3.27,-.23,.24,1.04],[9.7,-3,2.88,1.31,.31,1.11,!0],[-5.71,11,3.03,.9,-.3,.85],[6.32,11.5,3.53,-.96,.34,1.07,!0],[10.62,6.46,3.64,-.36,.2,.93],[-14.1,-2,4.29,-.93,-.09,.95,!0],[-6.42,-14.6,3.78,.52,.12,.93],[2.76,-14.42,3.37,-.97,.52,.81,!0]])i(...r);function e(r,a,o,c){let l=nt(r,a),u=(f,p,g)=>[r+c*(f*ie(o)+g*W(o)),l+p*c,a+c*(g*ie(o)-f*W(o))];for(let f=-3;f<=3;f++){let p=u(f*.46,.3,0);Zi.push([p[0],p[2],c*.45])}let h=C(1.31,1.99);for(let f of[.65,.83])Ji.tube(u(-h,f,.13),u(h+.11,f*.84,.03),.09,.081,[.728,.59,.472],8,.67,!1);for(let f=-3;f<=3;f++){let p=f*.425,g=C(1.04,2.55),v=C(-.38,.53),m=C(.073,.113),d=u(p-C(-.19,.22),-.1,.26),_=u(p+v,g,-.48);if(Ji.tube(d,_,m*c,m*.92*c,[.87,.69,.526],8,.69,!1),gr.tube(_,u(p+v*1.14,g+.286,-.56),m*.89*c,.003,[1.37,1.169,.78],8,.42),f%2===0){Ji.tube(u(p,0,-.42),u(p-.47,1.57,.36),m,m*.86,dr,8);for(let y=0;y<4;y++)Bn.tube(u(p-.14,.572+y*.05,-.235),u(p-.04,.78+y*.052,.241),.023,.023,y%2?en:ul,5)}}}for(let r of[[-4.6,2.5,.36,1.29],[-8.33,1.7,-.35,.93],[5.49,-3.76,-.27,1.24],[9.45,-4.19,.146,.96],[-4.69,-10.2,-.09,.92],[-8.17,-10.42,.13,.91],[6.3,9.2,1.1,.76],[-5.77,12.4,.48,.76],[-12.4,-4.9,1.67,1.14],[11.46,.66,1.35,1.26]])e(...r);let t=Ge;for(let[r,a,o]of[[-14.25,-31.48,.25],[12.42,-29.3,.68],[7.53,-43.37,.13],[-16,-19.8,1.37],[9.89,-21.25,.25],[-2.83,-25.16,-.78],[-22.84,-23.7,.1]]){e(r,a,o,C(.76,1.24)),i(r-.54,a+.79,C(2.5,4.13),C(-1.1,1.18),.2,C(.75,1.17),re()<.4);for(let c=0;c<19;c++){let l=r+C(-2,2),u=a+C(-2,2),h=l+C(-1.4,1.4),f=u+C(-1.4,1.4);hi([l,nt(l,u),u],[h,nt(h,f)+C(.02,.16),f],.091,.054,c%2?vr:dr)}}Ge=t;function n(r,a,o,c,l){Zi.push([r,a,o*.84]);let u=nt(r,a)+o*.86;function h(p,g){let v=p*o,m=g*o,d=m*l;return[r+v*ie(c)+d*W(c),u+m,a+v*W(c)-d*ie(c)]}let f=h(0,0);for(let p=0;p<28;p++){let g=p/28*ft,v=(p+1)/28*ft,m=h(ie(g),W(g)),d=h(ie(v),W(v));p%3===0&&gr.tube(f,m,.032,.034,[.87,.573,.33],5,.64),gr.tube(m,d,.074,.074,[.851,.592,.386],8,.51),Bn.tube(h(ie(g)*1.08,W(g)*1.08),h(ie(v)*1.08,W(v)*1.08),.033,.033,U1,6)}Bn.tube([r-.13*W(c),u,a+.13*ie(c)],[r+.13*W(c),u,a-.13*ie(c)],.149,.156,en,9,1.3,!1)}n(3.55,-1.18,.813,-.51,.29),n(-3.05,4.52,.684,.44,-.61),n(-2.11,-10.6,.729,-.71,.61);for(let r=0;r<7;r++)hi([3.46+r*.044,.056,-1.49-r*.13],[5.2+r*.065,.76-.09*r,-.36-r*.23],.134,.08,[.9,.69,.53]);function s(r,a,o,c,l){let u=nt(r,a),h=ie(c),f=W(c),p=(g,v=0)=>[r+l*h*g-v*f,u+o*g,a+l*f*g+h*v];ia.tube(p(-.09),p(1),.0084,.008,[.235,.144,.092],5);for(let g of[.79,.82,.98])ia.tube(p(g),p(g+.024),.012,.012,D1,5);for(let g of[-1,1])ia.plane(p(.81),p(.87,g*.037),p(.976,g*.039),p(.968),[.647,.621,.569])}for(let r=0;r<235;r++){let a=C(-13,13),o=C(-12,15);_t(a-As(o))<.76&&re()<.87||s(a,o,C(.46,1.24),C(-.89,.47),C(-.43,-.1))}for(let[r,a,o]of[[2.54,5.6,-.48],[-2.06,2.72,.36],[2.72,-3.02,.24],[-1.86,-6.02,-.71],[-5.22,6.6,-.12],[-3.8,11.51,.74],[5.6,5.44,-.5]]){Zi.push([r,a,.23]);let c=nt(r,a),l=(u,h=0)=>[r+o*u+h,c+u,a-h*.32];Bn.tube(l(-.12),l(1.31),.029,.024,dr,7),Bn.tube(l(1.31),l(1.52),.031,.023,ul,8);for(let u=0;u<6;u++)Bn.tube(l(1.29+u*.043),l(1.31+u*.043),.032,.033,en,8);for(let u of[-1,1])oh.plane(l(1.52),l(1.618,u*.048),l(1.97),l(1.61),u===1?[.661,.697,.712]:[.234,.242,.258]);Bn.tube(l(1.36,-.126),l(1.36,.126),.026,.026,en)}for(let r=0;r<312;r++){let a=C(-14.5,14.5),o=C(-13.8,13.3);if(_t(a-As(o))<1.15)continue;let c=C(.12,1.37),l=re()*ft,u=nt(a,o),h=C(.045,.132),f=a+c*ie(l),p=o+c*W(l);hi([a,u,o],[f,nt(f,p)+C(-.05,.188),p],h,h*.68,re()<.67?vr:dr)}}function B1(){let i=[];for(let s=0;s<34;s++){let r=He(C(24,73),C(12,34),C(-89,-15)),a=He(C(-46,-5),C(-2,1),C(-64,12)),o=C(1.65,3.6),c=C(0,11.6),l=new et,u=h=>r.clone().lerp(a,h).add(He(0,16*W(Et*h),0));for(let h=0;h<94;h++){let f=h/93,p=u(f),g=.024+(1-f)*.026,v=l.v(p.x,p.y+g,p.z,f,0,[c,o,re()]);l.v(p.x,p.y-g,p.z,f,1,[c,o,re()]),h&&l.i.push(v-2,v-1,v,v-1,v,v+1)}i.push(l)}let e=Dt(Gt+`
 varying vec2 v;varying vec2 t;attribute vec3 tint;
 void main(){v=uv;t=tint.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,Gt+`
 varying vec2 v;varying vec2 t;
 void main(){float d=mod(clock+t.x,13.)/t.y-v.x;
 if(d<0.||d>.136)discard;
 float a=exp(-d*29.)*smoothstep(.01,.1,v.x)*(1.-smoothstep(.89,1.,v.x));
 gl_FragColor=vec4(vec3(1.83,.423+.65*a,.164),war*a);}`,{transparent:!0,depthWrite:!1,blending:ii}),t=new et;for(let s of i){let r=t.p.length/3;t.p.push(...s.p),t.c.push(...s.c),t.u.push(...s.u),t.i.push(...s.i.map(a=>r+a))}let n=t.make(e);n.renderOrder=16,ji.push(()=>n.visible=se.war.value>.03)}function k1(){let i=new bi(1,1);function e(h,f,p,g={},v=null){let m=new Hi;m.setIndex(i.index);for(let T of["position","uv"])m.setAttribute(T,i.attributes[T]);let d=[],_=[];for(let T=0;T<h.length;T++){let E=h[T];d.push(...E.slice(0,4)),_.push(...E.slice(4,8))}m.setAttribute("pos",new Zn(new Float32Array(d),4)),m.setAttribute("meta",new Zn(new Float32Array(_),4)),m.instanceCount=h.length;let y=Dt(Gt+"attribute vec4 pos,meta;varying vec2 v;varying vec4 m;varying vec3 p;"+(v||`
 void main(){
 v=uv;m=meta;p=pos.xyz;
 vec3 up=mix(vec3(0.,1.,0.),vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),smoothstep(4.4,17.,cameraPosition.y));
 vec3 w=pos.xyz+vec3(0.,.5*pos.w,0.)+up*position.y*pos.w+vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*meta.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`),Gt+"varying vec2 v;varying vec4 m;varying vec3 p;"+f,{transparent:!0,depthWrite:!1,side:Yn,...g}),x=$i(m,y);return x.renderOrder=p,x.frustumCulled=!1,x}let t=[];for(let h=0;h<118;h++){let f=h*2.397,p=C(29,96),g=ff(f,p,C(-5.5,1.4));t.push([...g,C(3,10),C(21,48),re()*57,C(.182,.552),0])}for(let h=0;h<17;h++){let f=ff(h*2.18,C(8,22),C(.23,.78));t.push([...f,C(.61,2.12),C(7,16),re()*34,C(.11,.26),0])}let n=Ge;for(let h=0;h<12;h++){let f=C(-30,31),p=C(21.2,28.3),g=_t(f)>.5?1:.7;t.push([f,-1.8+C(.3,3.9),p,C(5,8.6),C(16,35),re()*32,C(.171,.372)*g,0])}for(let h=0;h<24;h++){let f=C(-24,24),p=C(-52,-17);t.push([f,nt(f,p)+.05,p,C(1.14,2.18),C(12,26),re()*67,C(.09,.22),0])}Ge=n,e(t,`
 void main(){
 vec2 q=v*2.-1.;
 float per=fbn(vec2(v.x*5.11-clock*.096,v.y*2.4)+m.y);
 float a=(1.-smoothstep(.16,1.,dot(q,q)))*smoothstep(.22,.77,per)*m.z*smoothstep(1.7,9.,distance(p,cameraPosition));
 gl_FragColor=vec4(mix(vec3(.723,.779,.875),vec3(.779,.346,.198),scars(p))+bolt*.31,a*(1.-meteorLight*.62)*(1.-.56*smoothstep(4.,16.,cameraPosition.y)*float(p.y>-.3)));}`,10);let s=[],r=[],a=[],o=[];for(let[h,f,p,g]of Xi)a.push([h,f,p,g*.91,g*.94,re()*8,1,1]),o.push([h,f,p,g*.291,g*.39,re()*8,1,1]);for(let{x:h,y:f,z:p,s:g,w:v,base:m}of ih){let d=re()*147,_=m===1;r.push([h,f,p,g*1.13,v*1.09,d,_?.94:.9,0]),(!m||re()<.52)&&s.push([h,f+g*.29,p,g*(m?2.09:4.53),v*(m?3.52:4.52),d,m?.32:.52,0]),(!m||re()<.36)&&a.push([h,f+g*.48,p,g*2.19,v*2.49,d,m?.68:1,0])}let c=e(s,`
 void main(){
 float t=clock*.17;
 vec2 uv=vec2(v.x-.5,v.y);
 float d=length(p-cameraPosition);
 float turbulence=fbn(vec2(v.x*5.-t,v.y*2.4-t*.91)+m.y);
 float sway=sin(t*2.7+m.y+v.y*3.)*.038;
 float center=sway+(turbulence-.5)*.47;
 float width=.147+.44*v.y;
 float r=abs(uv.x-center);
 float cloud=(1.-smoothstep(.08*width,width,r))*smoothstep(.28,.716,turbulence);
 float a=cloud*m.z*smoothstep(.0,.18,v.y)*(1.-smoothstep(.4,1.,v.y))*smoothstep(.32,2.2,d);
 vec3 smoke=mix(vec3(.185,.142,.167),vec3(.045,.052,.079),turbulence);
 smoke+=vec3(.92,.262,.065)*exp(-v.y*4.5)*(.93+sin(clock*3.+m.y)*.21);
 gl_FragColor=vec4(smoke+bolt*.36,scars(p)*a);}`,11,{},`
 void main(){v=uv;m=meta;p=pos.xyz;
 vec3 w=pos.xyz+vec3(.37+.37*fract(meta.y),1.,.18)*uv.y*pos.w+vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*meta.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`),l=e(r,`
 void main(){
 vec2 uv=vec2(v.x-.5,v.y);
 float k=clock*(.77+m.z*.32);
 vec2 a=vec2(v.x*5.04-k*.42,v.y*2.57-k*1.66)+m.y;
 float coarse=fbn(a);
 float thin=fbn(a*2.17+coarse*1.37+vec2(0.,-k));
 float taper=1.-v.y*.71;
 float q=abs(uv.x+.33*(coarse-.43)+.097*(thin-.5))/.49;
 float z=(coarse*.91+thin*.58-.29)*1.41-v.y*.932-sq(q)*.89;
 float mask=smoothstep(.032,.18,z)*smoothstep(0.,.065,v.y)*(1.-smoothstep(.5,.99,v.y));
 float l=sat(z*.99);
 vec3 flame=mix(vec3(1.067,.121,.034),vec3(1.47,.711,.135),smoothstep(.064,.54,l));
 flame+=vec3(.46,.44,.51)*smoothstep(.47,.92,l);
 mask*=smoothstep(0.,.19,v.y+.1*thin+.04*coarse-.071);gl_FragColor=vec4(flame*(1.-meteorLight*.5)+bolt*.24,mask*scars(p)*smoothstep(.2,1.3,distance(p,cameraPosition))*m.z);
 }`,13,{},`
 void main(){v=uv;m=meta;p=pos.xyz;
 vec3 w=pos.xyz+vec3(.135+.254*fract(meta.y),1.,.06)*uv.y*pos.w+vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*meta.x;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`);e([...a,...o],`
 void main(){float d=length((v-.5)*2.);float f=.78+.15*sin(clock*4.2+m.y)+.065*cos(clock*8.52+m.y);
 float w=m.w>.5?1.-scars(p):scars(p);
 float a=max(0.,exp(-4.6*d*d)-.012)*m.z*f*w*mix(.295,.38,m.w);
 gl_FragColor=vec4(mix(vec3(1.,.276,.025),vec3(1.,.582,.194),m.w),a*smoothstep(.15,.9,length(p-cameraPosition)));}`,15,{blending:ii},`
 void main(){p=pos.xyz;v=uv;m=meta;vec4 q=viewMatrix*vec4(p,1.);
 q.xy+=position.xy*vec2(meta.x,pos.w);q.z+=mix(.15,.32,m.w);
 gl_Position=projectionMatrix*q;}`),ji.push(()=>{c.visible=l.visible=se.war.value>1e-4||pt>je});let u=[];for(let h=0;h<3010;h++)u.push([C(-29,29),C(.34,8.16),C(-54,21),re(),re()*32,re(),re(),h<1106?1:0]);for(let{x:h,y:f,z:p,s:g}of ih)for(let v=0;v<10;v++)u.push([h+C(-.55,.55)*g,f+C(.35,.8)*g,p+C(-.5,.5)*g,g*.7,re()*36,re(),re(),2]);e(u,`
 void main(){
 float d=length(v-.5)*2.;
 float a=exp(-d*d*3.32);float g=smoothstep(.22,.78,m.y);
 vec3 c=mix(mix(vec3(1.21,1.4,1.71),vec3(1.34,1.01,.32),g),mix(vec3(2.,.32,.04),vec3(1.79,1.04,.255),m.y),m.w);
 gl_FragColor=vec4(c,m.z*a);
 }`,17,{blending:ii},`
 void main(){
 float t=clock*(.24+meta.z*.186)+meta.x;
 float e=fract(t);
 vec3 w=pos.xyz;
 float len=1.;
 if(meta.w<1.5){
 w.x=mod(w.x+29.+windTime*(.59+meta.y*.64),58.)-29.;
 w.y+=sin(t*2.)*.37+war*e*.87;
 w.z+=sin(t*1.48)*.51;
 float k=pressureAt(w);
 w.xz+=safeN(w-epicenter).xz*k*.89;
 w.y+=k*(.83+meta.y)+radiance(w)*.51;
 len=.61+pos.w*.54;
 }else{
 w+=vec3(e*1.7+.29*sin(t*8.),e*3.6,.26*sin(t*6.))*pos.w;len=.93+pos.w*.124;
 }
 vec4 q=viewMatrix*vec4(w,1.);
 float fade=smoothstep(.47,2.37,-q.z)*(.4+meta.z*.68)*smoothstep(0.,.11,e)*(1.-smoothstep(.64,1.,e));
 float now=scars(meta.w<1.5?w:pos.xyz);
 fade*=meta.w==1.?1.:(meta.w>1.5?now:max(now,.29*meteorLight));
 if(meteorLight>.0&&meta.w<1.5)fade*=1.-meteorLight*.53;
 v=uv;m=vec4(meta.x,meta.y,fade,now);
 vec2 d=position.xy*vec2(.022+.009*meta.z,.053+war*.028+meteorLight*.046)*len*max(1.,-q.z*.073);
 float ang=t*1.21+2.35*meta.x;
 float tilt=mix(ang,-.67+.36*sin(t*3.),max(war,meteorLight));
 q.xy+=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*d;
 p=w;gl_Position=projectionMatrix*q;
 }`)}function V1(){let t=new Uint8Array(302820);for(let s=0;s<309;s++)for(let r=0;r<245;r++){let a=nt((r/244-.5)*66,(s/308-.5)*84-17.4),o=Math.round(pa((a+10)/22)*65025),c=4*(r+245*s);t[c]=Ct(o/255),t[c+1]=o%255,t[c+3]=255}let n=new $s(t,245,309,pn);n.minFilter=n.magFilter=dn,n.needsUpdate=!0,se.relief.value=n}var xr=Gt+`
uniform sampler2D relief;
float heightAt(vec2 p){
  vec2 uv=(p+vec2(33.,59.4))/vec2(66.,84.);
  vec2 code=textureLod(relief,(uv*vec2(244.,308.)+.5)/vec2(245.,309.),0.).rg;
  return 22.*dot(code,vec2(1.,1./255.))-10.;
}
float basinMask(vec2 p){
 float r=length((p+vec2(0.,17.4))/vec2(29.,37.));
 return 1.-smoothstep(.974,1.033,r);
}
// Invert the small spatial perturbation rather than merely animating a
// circle texture. Two corrections coincide with the terrain's char boundary.
vec2 traceFront(float a,float r){
 vec2 ray=vec2(cos(a),sin(a));
 vec2 p=origin.xz+r*ray;
 p+=ray*(r-fireDist(p,origin.xz));
 p+=ray*(r-fireDist(p,origin.xz));
 return p;
}
vec3 rightward(){return vec3(viewMatrix[0].x,0.,viewMatrix[2].x);}
`;function sa(i){let e=new bi(1,1),t=new Hi,n=new Float32Array(i*4);for(let s=0;s<i;s++)n.set([(s+.867*re())/i,re(),re(),re()],s*4);t.setAttribute("fate",new Zn(n,4)),t.setIndex(e.index);for(let s of["position","uv"])t.setAttribute(s,e.attributes[s]);return t.instanceCount=i,t}var wl=xr+`
 attribute vec4 fate;
 varying vec2 strand;
 varying vec4 pigment;
 vec3 alloy(float t){
    if(dir<0.)return mix(vec3(.117,.447,1.22),vec3(1.09,1.33,1.38),t);
    vec3 ruby=vec3(1.06,.033,.009);
    vec3 gold=vec3(1.61,.774,.114);
    return mix(mix(ruby,vec3(1.51,.214,.014),smoothstep(.26,.59,t)),
      mix(gold,vec3(1.73,1.33,.607),smoothstep(.82,1.,t)),smoothstep(.58,.87,t));
 }
 // Project the tangent into the moving camera, preserving direction in a dive.
 void mote(vec3 p,vec3 vel,float width,float span,vec3 color,float intensity){
  vec4 view=viewMatrix*vec4(p,1.);
  float d=max(.155,-view.z);
  vec3 v=mat3(viewMatrix)*vel;
  vec2 axis=normalize(v.xy+view.xy*v.z/d+vec2(.00001));
  float w=max(width,1.13*d/(rv.y*projectionMatrix[1].y));
  float stretch=w+min(1.,length(v.xy)/max(.001,length(v)))*(span-w);
  strand=uv*2.-1.;
  view.xy+=axis*stretch*strand.y+vec2(-axis.y,axis.x)*w*strand.x;
  pigment=vec4(color,intensity*smoothstep(.074,.68,d));
  gl_Position=projectionMatrix*view;
 }
`,lh=`
 varying vec2 strand;
 varying vec4 pigment;
 void main(){
   vec2 q=strand;
   float taper=.51+.49*smoothstep(-.94,.78,q.y);
   float d=dot(q*vec2(1./taper,1.),q*vec2(1./taper,1.));
   if(d>1.)discard;
   float light=(exp(-d*4.75)+.26*(1.-smoothstep(.0,.99,d)))*(.72+.5*q.y);
   gl_FragColor=vec4(pigment.rgb*light*pigment.a,1.);
 }`;function H1(){V1();let i=Ge;Ge=518731;let e=[];function t(c,l){c.layers.set(1),c.renderOrder=l,c.frustumCulled=!1,e.push(c)}let n={transparent:!0,depthWrite:!1,blending:ii,forceSinglePass:!0},s=sa(Lt?10500:23680),r=Dt(wl+`
 void main(){
   float j=fate.y,k=fate.z,z=fate.w;
   float selector=fract(j*72.356+13.*k);
   float spray=step(.71,selector);
   float dust=step(.916,selector);
   float cycle=phase*(1.37+.76*k-.713*spray)+z*16.2;
   float age=fract(cycle);
   float theta=fate.x*2.*PI;
   float spark=fract(k*31.513+floor(cycle)*.37);
   float twist=sin(theta*13.+ripple*.67)+.61*cos(theta*23.-ripple*.361);
   float w=.15+.23*spray+.43*dust;
   float ahead=.094+(.5-j)*w*2.+.117*twist;
   ahead+=(.08+.54*spray)*sin(PI*age)*k-age*age*(.405+1.24*spray+1.49*dust);
   float r=max(.026,ripple+ahead);
   float curl=.42*k-.13+.35*twist;
   float a=theta+(age*curl+spray*.51*age*age)/max(1.,r);
   vec2 n=vec2(cos(a),sin(a));
   vec2 p=traceFront(a,r);
   float groundY=heightAt(p);
   float basket=sin(theta*21.+.76*ripple)+.58*sin(theta*42.-ripple*.367)+.36*twist;
   float ridge=.5+.5*sin(theta*38.+ripple*.63+1.41*twist);
   float high=.198+.52*ridge+.11*basket;
   float sparkLift=(.115+.28*spray+1.89*dust)*(.27+.95*spark);
   float altitude=.072+max(.0,high)*(.272+.728*j)+sparkLift*(age*(1.-age)*4.)+.18*k;
   altitude*=.82+.18*sin(2.*a+.7*phase);
   vec3 pixel=vec3(p.x,groundY+altitude,p.y);
   vec3 vector=vec3(n.x-curl*n.y,(1.-2.*age)*sparkLift*2.31+.11,n.y+curl*n.x);
   float span=.016+.025*j+.035*spray+.159*pow(k,12.);
   float width=(.008+.013*sq(j)+.005*sq(k))*(1.-.27*dust);
   float t=sat(.029+.59*(1.-age)+.43*(1.-spray)+.144*twist-.12*k+.23*(z-.5));
   vec3 tone=alloy(t);
   float envelope=smoothstep(.0,.092,age)*(1.-smoothstep(.49,1.,age));
   float density=smoothstep(.0,.32,ripple)*(1.-smoothstep(66.,80.,ripple))*basinMask(p);
   float cull=smoothstep(-.03,.046,.054+min(.99,ripple*.047)-fract(j*19.71+k*.518));
   float gain=(.72+.552*k+.36*z)*(.79+.18*twist);
   mote(pixel,vector,width,span,tone,envelope*gain*density*cull);
 }`,lh,n);t($i(s,r),18);let a=new et;for(let c=0;c<319;c++){let l=ft*(c+re())/319,u=re(),h=re(),f=re();a.grid(1,12,(p,g)=>a.v(2*p-1,g,l,p,g,[u,h,f]))}let o=Dt(xr+`
 attribute vec3 tint;
 varying vec3 c;
 varying vec2 v;
 void main(){
   float f=position.y;
   float age=fract(tint.z+phase*(.93+.25*tint.y));
   float edge=position.z;
   float a=edge+(.19*age+f-.5)*(.29+1.23*tint.x)/max(2.,ripple);
   float s=sin(13.*a+ripple*.67)+.61*cos(23.*a-ripple*.361);
   float alt=.12+.46*tint.y+.177*s+.15*sin(f*3.14+age*1.46);
   float r=max(.02,ripple+.172*s+.08+.314*(tint.x-.5)-.22*age);
   vec2 q=traceFront(a,r);
   vec3 p=vec3(q.x,heightAt(q)+max(.011,alt),q.y);
   float d=distance(cameraPosition,p);
   vec3 side=normalize(vec3(cos(a),.281+.41*tint.y,sin(a)));
   p+=position.x*side*max(.008+tint.y*.014,d*.00073);
   float flicker=smoothstep(.01,.24,age)*(1.-smoothstep(.56,.96,age));
   v=vec2(position.x,uv.y);
   float h=smoothstep(.0,.68,ripple)*basinMask(q)*flicker*smoothstep(.1,.74,d);
   h*=.073+.578*smoothstep(1.,21.,ripple);
   c=(dir<0.?vec3(.33,.711,1.15):mix(vec3(1.67,.117,.029),vec3(2.,1.28,.271),tint.x))*h;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,`
 varying vec3 c;
 varying vec2 v;
 void main(){
   float g=sin(v.y*3.14159)*(1.-abs(v.x));
   gl_FragColor=vec4(c*g,1.);
 }`,n);t(a.make(o),17),ji.push(()=>{for(let c of e)c.visible=se.ripple.value>0&&se.ripple.value<80}),Ge=i}function G1(i,e){let t=new et;for(let a=0;a<308;a++){let o=t.p.length/3,c=re(),l=re(),u=re(),h=[[1,0,0],[-.89,.19,.04],[0,1.38,.07],[0,-.57,.14],[0,.23,.72],[.21,0,-.89]];for(let[f,p,g]of h)t.v(f*C(.76,1.22),p,g,0,0,[c,l,u]);for(let f of[[0,2,4],[4,2,1],[1,3,4],[4,3,0],[0,5,2],[5,1,2],[1,5,3],[3,5,0]])t.i.push(...f.map(p=>p+o))}i(t.geom(),Dt(xr+`
  attribute vec3 tint;
  varying vec3 c;
  void main(){
   float a=tint.x*2.*PI,j=tint.y,k=tint.z;
   float t=phase-TOUCH-.084*k;
   float r=.59+.64*k+max(0.,t)*(1.31+5.13*j);
   vec2 axis=vec2(cos(a),sin(a));
   vec2 p=origin.xz+axis*r;
   float y=origin.y+.03+t*(3.81+4.87*k)-7.936*t*t;
   float pull=smoothstep(.346,1.03+.32*j,t);
   p=mix(p,origin.xz,pull*.998)+vec2(axis.y,-axis.x)*sin(PI*pull)*.542;
   y=mix(y,origin.y+.081,pull);
   float sz=(.014+.071*pow(j,4.))*smoothstep(.4,4.,distance(cameraPosition,vec3(p.x,y,p.y)))*(1.-smoothstep(.76,1.04+.29*j,t))*step(0.,t);
   float angle=j*52.38+t*(13.+15.*j);
   mat2 m=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   vec3 cube=position;
   cube.xy=m*cube.xy;cube.xz=m*cube.xz;
   vec3 w=vec3(p.x,y,p.y)+cube*sz;
   c=vec3(.091,.063,.058)*(.49+k+cube.y*.19);
   c+=hotHue()*(.05+.31*j)*max(0.,dot(-axis,cube.xz))*(.32+exp(-abs(t)*6.1));
   gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  }`,"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"),2);let n=sa(84);i(n,Dt(xr+`
   attribute vec4 fate;
   varying vec2 v; varying vec3 info;
   void main(){
    float t=(phase-TOUCH-.112*fate.w)/(.68+.456*fate.z);
    float a=2.*PI*fate.x;
    float k=sat(t),r=1.05+(1.-exp(-4.67*k))*(.83+2.28*fate.y);
    vec2 q=origin.xz+r*vec2(cos(a),sin(a));
    vec3 w=vec3(q.x,heightAt(q),q.y);
    float width=(.72+1.59*k)*(.65+.81*fate.z);
    w.xz+=rightward().xz*position.x*width;
    w.y+=-.25+(.641+fate.y*.931)*sqrt(k)*(uv.y*1.54+.161);
    v=uv*2.-1.;
    info=vec3(fate.y*39.,k,smoothstep(.0,.165,t)*(1.-smoothstep(.166,.974,t)));
    gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
   }`,Gt+`
   varying vec2 v;varying vec3 info;
   void main(){
    if(info.z<.004)discard;
    float cloud=fbn(v*1.712+info.x-vec2(info.y*.56,info.y*1.74));
    float weight=1.-smoothstep(.091,.97,dot(v,v)*(.71+cloud));
    vec3 smoke=mix(vec3(.117,.092,.109),vec3(.347,.254,.209),cloud);
    smoke+=hotHue()*exp(-info.y*4.4)*.57;
    gl_FragColor=vec4(smoke,.29*weight*info.z*smoothstep(.221,.694,cloud));
   }`,{transparent:!0,depthWrite:!1,forceSinglePass:!0}),11);for(let a=0;a<2;a++){let o=sa(a===0?3597:Lt?1169:2418),c=Dt(wl+`
   void main(){
    float j=fate.y,k=fate.z,u=fate.w;
    float spray=fract(j*31.724+u*6.11);
    float a=fate.x*2.*PI;
    float arc=3.14*.5*(.31+.69*spray);
    #ifdef EXPLODE
     float t=phase-BURST-.146*sq(u);
     float jet=.5+.5*sin(19.*a+1.17*cos(8.*a));
     float vy=1.31+pow(j,2.)*(5.54+2.475*jet)+spray*1.32;
     float speed=3.31+4.96*k+10.27*spray;
     float gravity=9.;
     float life=.46+.982*k;
     float initial=.064;
     float softness=.841;
    #else
     float t=phase-TOUCH-.079*u;
     float vy=1.123+j*(3.34+3.62*spray);
     float speed=2.565+7.47*k;
     float gravity=11.;
     float life=.211+.482*spray;
     float initial=1.185;
     float softness=.973;
    #endif
    t=max(-.01,t);
    vec2 n=vec2(cos(a),sin(a));
    float travel=(1.-exp(-t*1.74))*.575;
    float y=.249+vy*t-gravity*t*t;
    vec2 q=origin.xz+n*(initial+travel*speed);
    vec3 w=vec3(q.x,y+origin.y,q.y);
    vec3 vel=vec3(n.x*speed*exp(-t*1.74),vy-2.*gravity*t,n.y*speed*exp(-t*1.74));
    float value=smoothstep(-.01,.014,t)*(1.-smoothstep(.36*life,life,t));
    float scale=.008+.015*sq(k)+.013*pow(spray,6.);
    float span=scale+.026*length(vel)*(.15+sq(spray));
    vec3 hue=alloy(sat(.926-.49*t-.31*u+.236*spray));
    mote(w,vel,scale,span,hue,value*softness);
   }`,lh,{...e,defines:a?{EXPLODE:1}:{}});i(o,c,17).layers.set(1)}let s=sa(Lt?1033:2218);i(s,Dt(wl+`
  void main(){
    float before=BURST-phase;
    float a=fate.x*PI*2.,k=fate.z,q=fate.w;
    float age=fract(fate.y+(phase-TOUCH)*(.85+1.15*k));
    float speed=1.-age*age;
    float r=(.116+speed*(1.67+4.25*k))*smoothstep(.162,.627,before);
    float theta=a+age*(1.643+q*.49)+phase*.56;
    vec2 n=vec2(cos(theta),sin(theta));
    vec2 p=origin.xz+r*n;
    float y=.158+speed*(.492+2.45*pow(q,2.))+.32*sin(PI*age);
    vec3 pos=vec3(p.x,origin.y+y,p.y);
    vec3 vel=vec3(-n.x-.651*n.y,-.231-.33*q,-n.y+.651*n.x);
    float gate=smoothstep(.171,.679,phase-TOUCH)*smoothstep(.149,.319,before);
    gate*=smoothstep(.0,.23,age)*(1.-smoothstep(.871,1.,age));
    mote(pos,vel,.009+.01*k,.044+.162*sq(age),alloy(.45+.548*q),gate*(.512+.57*age));
  }`,lh,e),16).layers.set(1);let r=new et;for(let a=0;a<48;a++){let o=ft*re(),c=re(),l=re();r.grid(1,52,(u,h)=>r.v(2*u-1,h,a,u,h,[o,c,l]))}i(r.geom(),Dt(xr+`
  attribute vec3 tint;varying vec3 line;
  void main(){
    float f=uv.y;
    float t=phase-TOUCH;
    float left=BURST-phase;
    float a=tint.x,j=tint.y,k=tint.z;
    float x=fract(k+t*.971);
    float r=.12+pow(f,1.35)*(2.+4.56*j)*smoothstep(.197,.68,left);
    float theta=a+f*(1.46+.68*k)-1.36*t;
    vec2 p=origin.xz+r*vec2(cos(theta),sin(theta));
    float y=.082+f*(.716+2.4*sq(k))*smoothstep(.06,.47,left)+.28*sin(6.6*f-t*4.1+a)*f;
    vec3 pos=vec3(p.x,origin.y+y,p.y);
    pos.y+=position.x*(.009+.011*j);
    float w=smoothstep(.224,.83,t)*smoothstep(.176,.34,left);
    w*=smoothstep(.0,.21,x)*(1.-smoothstep(.76,1.,x));
    w*=exp(-abs(f+x-1.)*5.)+.212;
    line=vec3(position.x,w*(1.-f),j);
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
  }`,Gt+`
   varying vec3 line;
   void main(){gl_FragColor=vec4((hotHue()+line.z*.64)*(1.-abs(line.x))*line.y,1.);}
  `,e),17).layers.set(1)}var W1=wl+`
 attribute vec4 group;
 float hash1(float x){return fract(sin(x)*43758.54531);}
 vec3 pigmentOf(float heat){
   if(dir<0.)return mix(vec3(.083,.243,1.116),vec3(.723,1.16,1.526),smoothstep(.1,.87,heat));
   vec3 a=mix(vec3(.867,.023,.012),vec3(1.794,.249,.028),smoothstep(.122,.493,heat));
   vec3 b=mix(vec3(1.693,.752,.071),vec3(1.631,1.381,.823),smoothstep(.766,1.,heat));
   return mix(a,b,smoothstep(.476,.723,heat));
 }
 void vanish(){strand=vec2(2.);pigment=vec4(0.);gl_Position=vec4(-3.,-3.,2.,1.);}
`,q1=`
 varying vec2 strand;
 varying vec4 pigment;
 void main(){
    vec2 v=strand;
    float r=abs(v.x)/(.694+.281*v.y);
    float f=r*r+v.y*v.y;
    if(f>1.)discard;
    float glow=exp(-f*3.69)*.43+.863*exp(-f*15.);
    gl_FragColor=vec4(pigment.rgb*(pigment.w*(.842+.44*v.y)*glow),1.);
 }`;function X1(){let i=Ge;Ge=637182;let e=[],t=[];function n(a,o,c,l,u){let h=sa(a),f=new Float32Array(a*4),p=[0,0,0,0];for(let m=0;m<a;m++)m%o===0&&(p=[C(0,ft),re(),re(),re()]),f.set(p,4*m);h.setAttribute("group",new Zn(f,4));let g=Dt(W1+c,q1,{transparent:!0,depthWrite:!1,blending:ii,forceSinglePass:!0}),v=$i(h,g);v.renderOrder=u,v.frustumCulled=!1,v.layers.set(1),l.push(v)}n(Lt?6900:15800,104,`
  void main(){
   float t=phase-TOUCH;
   float left=BURST-phase;
   float u=fate.y,v=fate.z,w=fate.w;
   float h=group.y,k=group.z,j=group.w;
   float start=.061+1.334*j+.607*u+.347*sq(w);
   float end=min(2.729,1.493+1.062*j+.916*u+.311*h);
   float age=(t-start)/max(.26,end-start);
   if(age<=0.||age>=1.){vanish();return;}
   float accel=pow(age,2.816);
   float inv=pow(1.-accel,1.156);
   float bright=smoothstep(.071,.39,age)*(1.-smoothstep(.868,1.,age));
   float scatter=pow(v,4.);
   float jitter=(w-.5)*(.123+.713*scatter);
   float radius=(2.29+7.46*h)*(.821+.166*v)+.561*jitter;
   float r=.241+radius*inv;
   float a=group.x+.244*t+(.716+1.899*age+.76*accel)*age+jitter;
   a+=.246*sin(r*.77+group.x*1.384)*k;
   vec2 n=vec2(cos(a),sin(a));
   vec2 p=origin.xz+n*r;
   float up=(.5+5.26*sq(k))*(.091+.909*sin(PI*pow(age,.78)))*(.984+jitter);
   float y=origin.y+.249+up*sqrt(inv)+.329*sin(PI*age)+.081*(v-.5);
   y+=.34*(1.-age)*(heightAt(p)-origin.y);
   vec3 world=vec3(p.x,y,p.y);
   vec3 vel=vec3(-n.y,.02-j*(age-.5),n.x)-vec3(n.x,.128+sq(k)*.524,n.y)*(accel*5.23);
   float size=(.012+.017*sq(w)+.015*scatter)*(.74+.47*age);
   float longAxis=(.019+.203*age*age)*(.42+.751*w);
   float value=bright*(.374+.959*sq(v))*(.763+1.22*age)*smoothstep(.085,.179,left);
   float heat=.136+.329*age+.492*sq(v)+.193*h;
   mote(world,vel,size,longAxis,pigmentOf(heat),value);
  }`,e,19),n(Lt?6940:18654,358,`
  void main(){
   float left=BURST-phase;
   float u=fate.y,v=fate.z,w=fate.w;
   float a=group.x,h=group.y,b=group.z,j=group.w;
   float t=phase-TOUCH;
   float roll=(1.-smoothstep(.13,.784,left));
   float delay=.546+.917*h+.319*j+u*.29;
   float finish=2.687-.248*sq(b)+.072*w;
   float age=(t-delay)/(finish-delay);
   if(age<=0.||age>=1.){vanish();return;}
   float life=smoothstep(.023,.329,age)*(1.-smoothstep(.861,1.,age));
   float k=1.-pow(age,2.365);
   float trail=fract(.391*u+v*.768+t*.36+.106*t*t);
   float head=1.-trail*trail;
   float s=k*(head*.961+.033);
   float scatter=pow(w,3.);
   float jitter=(fract(u*41.37)-.5)*(.026+.269*scatter);
   float r=(4.1+6.51*sq(j))*s;
   float loop=.68+1.63*b;
   float windup=a+t*.43+sq(t)*.46;
   float phi=windup+loop*log(.29+2.13*s)+.21*sin(4.11*s+2.1*a)+jitter;
   vec2 n=vec2(cos(phi),sin(phi));
   vec2 lateral=vec2(-n.y,n.x);
   vec2 q=origin.xz+n*r;
   float fly=(.428+6.386*pow(h,2.3))*(.782+.264*sin(7.*s+3.1*a+t));
   float arc=fly*pow(s,.84)+1.256*sin(PI*s)*b+.188;
   float alt=origin.y+arc+jitter*r*.717;
   vec3 centre=vec3(q.x,alt,q.y);
   vec2 xy=-n-lateral*loop*r/(1.81+r);
   vec3 vel=vec3(xy.x,-.116-fly*.168,xy.y);
   float line=sin(PI*trail)*(.363+.713*v);
   float ridges=.53+.47*sin(35.39*u+12.*t+a);
   float value=life*line*(.348+.674*ridges+.449*scatter)*(.394+.633*sq(age)+.716*roll);
   float width=.009+.013*w+.008*scatter;
   float len=width+.121*sq(trail)+.197*roll;
   mote(centre,vel,width,len,pigmentOf(.317+.333*sq(w)+.381*trail+.183*roll+.17*b),value);
  }`,e,20),n(Lt?16160:38360,68,`
  void main(){
   float u=fate.y,v=fate.z,w=fate.w;
   float a=group.x,h=group.y,b=group.z,j=group.w;
   float fan=step(.33,j);
   float lag=.023+.076*h+.057*b+.163*pow(u,3.)+.114*(1.-fan);
   float t=phase-BURST-lag;
   float life=.889+1.38*sq(v)+.413*b;
   if(t<0.||t>=life){vanish();return;}
   float loose=pow(w,4.);
   float jitter=(w-.46)*(.918+.652*loose);
   float cone=h*3.33+cos(a*8.56);
   float head=.55+.45*cos(7.*a+cone);
   float thrust=(.462+.36*fan+.117*h+.256*head);
   float speed=(10.78+4.06*b+3.65*v)*thrust*(1.-.417*sq(u));
   float drag=1.-exp(-t*(1.39+.326*h));
   float stretch=.819+.357*b+.314*loose;
   float rad=drag*speed;
   float advect=smoothstep(.124,1.86,t);
   float whirl=sin(rad*.825+a*6.7+3.*h);
   float angle=a+(.053+.218*sq(u)+.37*loose)*(v-.5)-.38*drag+.118*whirl*stretch;
   angle+=jitter*(.042+.158*drag+.496*advect);
   vec2 n=vec2(cos(angle),sin(angle));
   float r=rad+(.037+.208*drag)*sin(a*8.1+w*4.13);
   vec2 p=origin.xz+r*n;
   p.x+=advect*(.14+2.52*w);
   float roll=2.23*drag+.62*a+7.18*jitter;
   float tilt=.033+.131*sq(b)+.089*(1.-fan)+.184*head*sq(h);
   float hem=.473*sin(roll)+.316*whirl+.429*jitter;
   float lift=tilt*min(rad,7.)*(1.+.491*sin(drag*3.+a*5.1))+(.616+1.37*loose)*hem*drag;
   float y=.319+lift-.627*t*t+.184*drag;
   float alt=heightAt(p);
   float ground=mix(origin.y,alt,smoothstep(.18,1.,t));
   vec3 centre=vec3(p.x,ground+y,p.y);
   float nV=(1.-drag)*speed*1.57;
   vec3 vel=vec3(n.x-.24*n.y,tilt+.061*hem,n.y+.24*n.x)*nV;
   vel+=vec3(advect*1.33,-1.174*t+whirl*.821,.47*whirl);
   float normTime=t/life;
   float spark=smoothstep(.005,.076,t)*(1.-smoothstep(.245,.97,normTime));
   float shimmer=.574+.288*sin(31.17*t+19.74*u)+.192*sin(16.*t+93.*w);
   float gain=spark*(.419+.581*smoothstep(.0,.48,t))*(.212+.716*shimmer+.39*loose)*smoothstep(-.051,.201,centre.y-alt);
   float heat=.241+.387*(1.-normTime)+.364*(v-.5)+.186*(head-.47)+.277*loose-.277*t;
   float width=(.011+.015*w+.009*loose)*(.711+.447*v);
   float span=width+nV*(.00267+.0061*sq(b)+.00753*loose)*(.536+.868*u);
   mote(centre,vel,width,span,pigmentOf(heat),gain);
  }`,t,22),n(Lt?7180:16720,134,`
  void main(){
   float u=fate.y,v=fate.z,w=fate.w;
   float a=group.x,h=group.y,b=group.z,j=group.w;
   float d=(w-.5)*(.149+.852*sq(v))+.013*(u-.5);
   float dt=phase-BURST-.049*j-.117*sq(u)-.077*h;
   float dur=1.18+1.23*b+.71*v;
   if(dt<=0.||dt>=dur){vanish();return;}
   float fraction=dt/dur;
   float decel=1.-exp(-dt*(2.641-.527*h));
   float hgt=(1.26+2.815*h+2.62*sq(j))*(1.-.42*u);
   float reach=(2.32+6.19*b+1.74*j)*(1.-.414*sq(u));
   float dist=decel*reach;
   float a0=a+.42*decel-.094*u+.143*sin(dt*3.7+11.*a)+d*.224;
   a0+=.314*sin(dist*.829+3.71*h+dt*1.34)*sq(u)+d*dt*.174;
   vec2 n=vec2(cos(a0),sin(a0));
   float blade=sin(7.63*a+3.2*dt+14.21*d);
   vec2 p=origin.xz+n*(dist+.138*blade*decel);
   p.x+=dt*dt*(.398+.421*v);
   float up=(hgt+blade*.128+d*.491)*decel;
   float y=.182+up-1.43*dt*dt+dt*.443;
   vec3 pos=vec3(p.x,origin.y+y,p.y);
   vec3 axis=vec3(n.x*reach,hgt,n.y*reach)*(1.-decel)*2.84;
   axis+=vec3(-n.y+.38,1.18*blade-2.86*dt,n.x)*dt;
   float size=(.008+.014*v+.011*sq(w))*(.872+.356*u);
   float z=.123+.54*j+.331*sq(v)+.447*(1.-decel)-.278*dt;
   float value=smoothstep(.012,.187,dt)*(1.-smoothstep(.321,1.,fraction));
   value*=(.379+.451*sq(v)+.157*cos(19.*dt+u*57.4))*(.363+.637*smoothstep(.018,.38,dt));
   mote(pos,axis,size,size+.00413*length(axis)*v,pigmentOf(z),value);
  }`,t,23);let s=new et;for(let a=0;a<(Lt?285:543);a++){let o=re(),c=re(),l=re(),u=s.p.length/3;for(let[h,f,p]of[[1,0,0],[-.94,.13,.075],[.3,1.33,-.03],[.19,-.74,.291],[.11,.239,.624],[-.144,.3,-.86]])s.v(h*C(.74,1.25),f*C(.83,1.32),p*C(.728,1.31),0,0,[o,c,l]);for(let h of[[0,2,4],[4,2,1],[1,3,4],[4,3,0],[0,5,2],[5,1,2],[1,5,3],[3,5,0]])s.i.push(...h.map(f=>f+u))}let r=s.make(Dt(xr+`
 attribute vec3 tint;
 varying vec3 shade;
 void main(){
  float a=tint.x*6.283185,h=tint.y,k=tint.z;
  float t=phase-TOUCH;
  bool outwards=phase>=BURST;
  float start=.283+.853*h;
  float fin=2.317+.429*k;
  float age=sat((t-start)/(fin-start));
  float letgo=1.-pow(age,3.7);
  float n=phase-BURST-.056*h;
  float a0=outwards?a-.312*n:a+age*(.34+age*1.79);
  float r=outwards?.08+(1.-exp(-1.69*n))*(3.2+9.86*k):(.91+6.55*k)*letgo;
  vec2 dir=vec2(cos(a0),sin(a0));
  vec2 p=origin.xz+dir*r;
  float rise=smoothstep(.011,.582,age);
  float delta=mix(heightAt(p)-origin.y,0.,rise);
  float y=outwards?.37+(3.8+7.67*h)*n-7.4*n*n:delta-.33+rise*(1.06+h*2.473)*letgo+.173*rise*sin(3.2*phase+11.*a);
  float visible=outwards?step(.0,n)*(1.-smoothstep(1.03,1.65,n)):smoothstep(.028,.286,age)*(1.-smoothstep(.85,.993,age));
  float size=visible*(.005+.067*pow(fract(k*11.143),5.));
  size*=smoothstep(.339,4.32,distance(cameraPosition,vec3(p.x,y+origin.y,p.y)));
  vec3 v=position*size*vec3(.49,1.117,.713);
  float theta=phase*(outwards?12.:2.41)+a*311.+6.18*age*age;
  mat2 m=mat2(cos(theta),sin(theta),-sin(theta),cos(theta));
  v.xy=m*v.xy;v.zx=m*v.zx;
  vec3 w=vec3(p.x,y+origin.y,p.y)+v;
  float beam=max(0.,dot(normalize(-vec3(dir.x,.26,dir.y)),v)/max(.01,size));
  float glow=outwards?exp(-2.22*n):age*.818;
  shade=vec3(.082,.057,.061)*(.581+v.y*4.)+hotHue()*beam*(.12+glow);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`,"varying vec3 shade;void main(){gl_FragColor=vec4(shade,1.);}"));r.frustumCulled=!1,ji.push(()=>{let a=se.phase.value;for(let o of e)o.visible=a>Tt&&a<je;for(let o of t)o.visible=a>je&&a<je+2.923;r.visible=a>Tt+.268&&a<je+1.72}),Ge=i}var mn=se.origin.value,tn=se.heart.value,Rf=He(),Rl=!1,Sr=1e3,kn=0,fl=2.08;function ch(i){return je+br(i[0],i[1])}function Y1(){let i=Be.x,e=Be.z,t=Nt,n=Dn(i,e+17.4),s=1/0;for(let a of[0,.3,-.3,.64,-.64,1.12,-1.12,1.6,-1.6,2.02,-2.02,Dn(W(n-Nt),ie(n-Nt))]){let o=Nt+a;for(let c of[11.65,10,13.55,8.29,6.61,5.54])for(let l of[-2.81,-1.88,-.35,-1.21,.89,2.25]){let u=l*se.dir.value*ot(1,Qe.aspect),h=i-W(o)*c+ie(o)*u,f=e-ie(o)*c-W(o)*u;if($n(h,f)>.993)continue;let p=_t(a)*6.8+_t(c-11.65)*.195+_t(l+2.81)*.154+_t(nt(h,f)-nt(i,e))*.42;for(let[g,v,m]of ma){let d=ut(g-h,v-f)-m;p+=Ye(0,1.398-d)*2.86;let _=g-i,y=v-e,x=(_*(h-i)+y*(f-e))/(c*c+u*u);x>.04&&x<.97&&m>.38&&ut(_-(h-i)*x,y-(f-e)*x)<m+.268&&(p+=1.62)}p<s&&(s=p,t=o,mn.set(h,nt(h,f),f))}}_t(t-Nt)>.41&&(wr=t),Ci=ot(.087,Ye(.026,Ci)),ca=0,Sr=ut(i-mn.x,e-mn.z);let r=se.dir.value*ot(1,Qe.aspect*.68);se.ascent.value.set(-W(t)+1.04*r*ie(t),.965,-ie(t)-1.04*r*W(t)),se.drift.value.set(ie(t)*r*.65,-2.31,-W(t)*r*.65),fl=.78*ot(2.14,Sr*.193)*ot(1,.64+Qe.aspect*.36)}function _h(){pt<0||pt>Tt+.025&&!kn||(kn=kn>0?0:4.2,Fe("speed").textContent=kn?"\u6062\u590D\u65F6\u95F4":"\u653E\u6162\u65F6\u95F4",Fe("slowTouch").textContent=kn?"\u8F7B\u89E6\u9668\u661F\u6062\u590D\u65F6\u95F4":"\u8F7B\u89E6\u9668\u661F\u653E\u6162\u65F6\u95F4",Fe("dest").textContent=kn?"\u6062\u590D\u65F6\u95F4":"\u653E\u6162\u65F6\u95F4")}function gf(){if(yh){if(pt>=0){_h();return}se.dir.value=zt?-1:1,Rf.copy(se.strike.value),Y1(),Rl=!0,kn=0,vl=-1,pt=se.phase.value=0,Jt.enable(),Jt.approach(),Vt.add("calling","walked"),Vt.remove("menus"),Fe("stats").hidden=Fe("guide").hidden=!0,Fe("dest").textContent=Fe("speed").textContent="\u653E\u6162\u65F6\u95F4",Fe("slowTouch").textContent="\u8F7B\u89E6\u9668\u661F\u653E\u6162\u65F6\u95F4",zt||bl.clear(),If(0)}}function Pf(i){i?zt=!zt:(se.waveAge.value=50,se.strike.value.copy(Rf)),fh=qt+C(7,13),se.residue.value=se.war.value=zt?1:0,pt=se.phase.value=se.ripple.value=-1,se.meteorLight.value=se.charge.value=se.radiusM.value=0,Rl=!1,Sr=1e3,kn=0,Vt.remove("cross","calling","formed"),Nf()}function jc(i,e,t=!0){if(pt<.13||pt>Tt)return!1;let n=Ai()?0:i*2/innerWidth-1,s=Ai()?0:1-e*2/innerHeight,r=He(n,s,.1).unproject(Qe).sub(Qe.position).normalize(),a=tn.clone().sub(Qe.position),o=r.dot(a);return o>0&&a.addScaledVector(r,-o).length()<Ye(o*.064,se.radiusM.value*1.24)?(t&&_h(),!0):!1}function If(i){if(pt<0)return;Sr=ut(Be.x-mn.x,Be.z-mn.z);let e=pt;kn>0&&(kn=Ye(1e-5,kn-i),kn<.001||pt>Tt-.16?_h():i*=.236);let t=se.phase.value=pt+=i;if(t>Mf){Pf(!0);return}if(t>=Tt&&e<Tt&&(zt||se.strike.value.copy(mn),Jt.touchdown()),t>=je&&e<je&&(se.wavePolarity.value=se.dir.value,se.waveAge.value=t-je,se.epicenter.value.copy(mn),Jt.breakWave()),t>je-.42&&!zt)for(let x of Zi)ch(x)>t-.15&&ut(Be.x-x[0],Be.z-x[1])<x[2]+.275&&bl.add(x);let n=Ye(0,Tt-t),s=Ye(0,t-Tt),r=se.drop.value=n*10.92*(1+.842*dt(-n*1.741)),a=10.92*1.842,o=1.16*dt(-s*(a-.305*3.78)/1.16)+.305*dt(-s*3.78),c=fl*.335,l=fl*.952-c,u=1-dt(-s*a*.965/l),h=1-dt(-s*5.32);tn.copy(mn).addScaledVector(se.ascent.value,r).addScaledVector(se.drift.value,.0039*r*r),tn.x+=se.ascent.value.x*o,tn.z+=se.ascent.value.z*o,tn.y+=c+l*(1-u)-(c-.383)*de(.094,1.297,s);let f=de(je-.486,je-.112,t),p=1-.231*de(.024,1.083,s)+.086*de(.87,2.401,s),g=.014*dt(-6.93*_t(s-1.051))+.025*dt(-8.23*_t(s-1.946));se.radiusM.value=t<je?at(fl*(p+g)*de(.018,.345,t),.103,f):0;let v=de(Tt+.21,je-.275,t),m=(.283*de(Tt+.13,Tt+.79,t)+.717*v)*(1-de(je-.308,je-.112,t)),d=dt(-_t(t-Tt-.036)*13);se.charge.value=.22*de(.3,Tt,t)*(1-h)+m,se.meteorLight.value=(.31+.36*de(.37,Tt,t))*de(.016,.682,t)*(1-h)+.408*d+.91*m+(t>=je?.71*dt(-3.72*(t-je)):0);let _=t-je,y=de(-.04,ha-.49,_);se.war.value=zt?1-y:y,se.residue.value=zt?1-de(.02,.55,_-br(se.strike.value.x,se.strike.value.z)):de(0,.147,s),se.ripple.value=_>0?-mh*Math.log(Ye(1e-4,1-_/ha)):-1,t>.44&&t<Tt&&(Vt.add("formed"),Fe("distance").textContent=tn.distanceTo(Qe.position).toFixed(1)+" m"),t>=Tt&&(Vt.remove("calling","formed"),Vt.add("cross"))}var na=Gt+`
vec3 flight(float d){float s=d-drop;
 return heart+ascent*s+.0039*(d*d-drop*drop)*drift;}
vec3 axisAt(float d){return normalize(ascent+.0078*d*drift);}
vec3 spaceRight(){return vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);}
vec3 spaceUp(){return vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);}
`;function Z1(){let i=Ge;Ge=33912;let e=[];function t(r,a,o){let c=$i(r,a);return c.renderOrder=o,c.frustumCulled=!1,e.push(c),c}let n={transparent:!0,depthWrite:!1,blending:ii,forceSinglePass:!0};J1(t,n,{transparent:!0,depthWrite:!1,forceSinglePass:!0}),G1(t,n),ji.push(()=>{for(let r of e)r.visible=se.phase.value>0&&se.phase.value<je+2.14}),Ge=i}function J1(i,e,t){let n=new et;for(let a=0;a<28;a++){let o=a*2.399+re()*.25;n.grid(5,112,(c,l)=>n.v(c*2-1,l,a,c,l,[o,s(a),.5+.5*W(.943*a)]))}function s(a){return .5+.5*W(a*13.29+2.14)}i(n.geom(),Dt(na+`
   attribute vec3 tint;varying vec3 k,v;varying float depthLight;
   void main(){
    float u=uv.y,h=position.x;
    float x=tint.y,y=tint.z,i=position.z;
    float r=radiusM*(1.-.342*smoothstep(TOUCH,TOUCH+.363,phase));
    float time=phase;
    float tail=u*u*(58.+54.*x);
    float s=-1.32+tail+u*(3.13+y);
    float follow=1.-smoothstep(TOUCH-.02,TOUCH+.74,phase);
    float z=drop+s*follow;
    vec3 tangent=axisAt(z);
    vec3 left=normalize(cross(tangent,vec3(0.,1.,0.)));
    vec3 up=cross(left,tangent);
    float f=log(1.+tail*.44);
    float j=tint.x+1.22*sin(time*.664)+time*.83-1.07*f+.415*sin(2.51*f-time*2.5+tint.x*.367)+.126*sin(tail*.28-time*1.88);
    float envelope=smoothstep(-1.59,.68,s)*(.81+.586*x)+.046*tail+.214*f;
    float amt=.37+.313*sin(1.72*f-time*1.41+y*6.29);
    float width=(i<7.?.76:i<14.?.237:.021+.065*x)*(.68+.18*f)*(.93+amt);
    j+=width*h*.226;
    vec3 flow=left*cos(j)+up*sin(j);
    flow+=.214*left*sin(f*2.73-time*2.31)+.182*up*cos(f*2.36-time*2.34);
    vec3 normal=normalize(cross(tangent,normalize(cameraPosition-flight(z))));
    vec3 side=normalize(mix(normal,flow*sign(.0001+dot(flow,normal)),.28));
    float taper=smoothstep(-1.28,.34,s);
    vec3 point=flight(z)+r*flow*envelope+side*width*h*r*(.18+.82*taper);
    point+=r*vec3(-.47,.59,.0)*sin(f*2.41-time*2.)*smoothstep(.1,2.6,f);
    v=vec3(h,u,f);
    k=vec3(x,y,i);
    depthLight=(.33+.73*amt)*taper;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
   }`,na+`
   varying vec3 k,v;varying float depthLight;
   void main(){
    float h=v.x,u=v.y,x=k.x,y=k.y,f=v.z,i=k.z;
    vec2 w=vec2(h*2.41+y*57.,f*2.744-3.4*phase+x*7.);
    float fold=fbn(w);
    float strand=fbn(w*vec2(4.29,1.3)+fold*1.36);
    float lines=fbn(w*vec2(8.46,2.7)+fold+strand*.424);
    float a=1.-smoothstep(.36,1.,abs(h));
    float edge=exp(-abs(h-.64+.43*(fold-.51))*32.);
    float fine=exp(-abs(h+.47+strand*.184)*29.);
    float wave=.54*fold+.28*strand+.18*lines;
    float e=a*smoothstep(.18,.76,wave)*(.131+pow(lines,2.)*.41)+edge*(.27+.75*strand)+.29*fine;
    if(i>=7.)e*=1.24;
    if(i>=14.)e=(1.-smoothstep(0.,1.,abs(h)))*(.33+strand)*(.29+1.18*fold);
    vec3 gold=mix(vec3(.14,.491,1.07),vec3(1.652,.641,.186),sat(.5+.701*sin(2.957+f*1.435+y*4.814-phase*1.479)));
    vec3 blue=mix(vec3(.214,.224,1.27),vec3(.147,1.082,1.16),sat(.65+.53*sin(f+4.11*x)));
    vec3 tone=mix(dir<0.?blue:gold,vec3(1.32,1.41,1.69),.11+.39*smoothstep(.56,.89,lines)+.25*edge);
    float fade=depthLight*smoothstep(.06,.49,phase)*(1.-smoothstep(.49,1.,u));
    fade*=1.-smoothstep(TOUCH-.04-u*.27,TOUCH+.354-u*.181,phase);
    gl_FragColor=vec4(tone,e*fade*(.216+.282*x)*(.5+.712*smoothstep(.17,.65,u)));
   }`,e),13);let r=new et;for(let a=0;a<1170;a++){let o=re(),c=re(),l=re();r.grid(1,1,(u,h)=>r.v(2*u-1,2*h-1,re(),u,h,[o,c,l]))}i(r.geom(),Dt(na+`
  attribute vec3 tint;varying vec2 v;varying vec3 c;
  void main(){
   float u=fract(tint.x+phase*(.198+tint.y*.21));
   float d=u*u*35.-1.33;
   float f=log(1.+u*u*13.);
   float a=tint.z*6.283+phase*1.21-f*1.42+.43*sin(f*2.47-2.3*phase);
   float s=drop+d;
   vec3 axis=axisAt(s),left=normalize(cross(axis,vec3(0.,1.,0.))),up=cross(left,axis);
   float r=(.88+tint.y*1.63)*(.83+u*.83);
   vec3 pos=flight(s)+(cos(a)*left+sin(a)*up)*radiusM*r;
   float scale=(.009+.127*pow(tint.y,14.))*(.61+.68*u)*(1.+.059*drop);
   pos+=scale*(position.x*spaceRight()+position.y*spaceUp());
   c=vec3(tint.xy,smoothstep(.09,.51,phase)*sin(3.14*u)*(1.-smoothstep(TOUCH,TOUCH+.55,phase)));
   v=position.xy;
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
  }`,na+`
  varying vec2 v;varying vec3 c;
  void main(){
   float l=length(v);
   float a=exp(-l*l*8.)+.36*exp(-l*l*2.);
   a+=.174*exp(-abs(v.x*v.y)*64.)*(1.-smoothstep(.11,1.,l));
   gl_FragColor=vec4(mix(vec3(.51,.861,1.91),vec3(2.1,1.48,.91),c.x),a*c.z);
  }`,e),16)}var $1=na+`
 varying vec2 st;
 uniform sampler2D image,depth,tx_cloud,tx_sky;
 uniform mat4 rayMatrix,pose;
 uniform vec3 observer;
 mat2 twist(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 float liquid(vec3 p){
   float time=phase*2.8;
   float z=p.z;
   p.xy+=.094*vec2(sin(z*3.1-time),sin(z*2.7-time+.51))*smoothstep(-.64,1.48,z);
   float w=1.04+.142*smoothstep(-.18,1.3,z);
   vec3 q=p*vec3(1.03,1.,1./w);
   vec2 uv=twist(.35*time-1.18*z)*q.xy;
   float a=sin(3.*uv.x+time*.68+1.4*z)*sin(3.65*uv.y-time*.48-z*1.4);
   float b=sin(6.21*uv.x-time+2.81*z)*sin(4.6*uv.y+time*.64-z);
   float f=length(q)-.959+a*.063+b*.024+.026*sin(6.51*z-time*1.36+uv.y*3.);
   return f;
 }
 vec3 normalAt(vec3 q){
   vec2 e=vec2(.005,-.005);
   return normalize(e.xyy*liquid(q+e.xyy)+e.yyx*liquid(q+e.yyx)+e.yxy*liquid(q+e.yxy)+e.xxx*liquid(q+e.xxx));
 }
 float ink(vec2 p){
  const mat2 r=mat2(1.67,1.22,-1.22,1.67);
  return .57*nL(p)+.27*nL(r*p+13.)+.115*nL(r*r*p+5.23)+.045*nL(r*r*r*p-9.2);
 }
 vec3 spectrum(float q){
    vec3 a=mix(vec3(.116,.332,.877),vec3(.132,.768,1.23),dir<0.?.72:0.);
    vec3 b=dir<0.?vec3(.343,1.244,1.37):vec3(1.763,.624,.191);
    return mix(a,b,smoothstep(.03,.85,q));
 }
 vec3 probe(vec3 w){
    vec2 uv=vec2((atan(w.z,w.x)-atan(moon.z,moon.x))*.159155+.611,clamp(.02+.79*abs(w.y),.025,.996));
    vec3 field=textureLod(tx_cloud,uv,1.1).rgb;
    vec3 sky=textureLod(tx_sky,uv,1.).rgb;
    float m=distance(moon,w);
    return field*mix(vec3(.133,.142,.22),vec3(.704,.743,.932),smoothstep(-.31,.53,w.y))+pow(max(sky-vec3(.27),vec3(0.)),vec3(2.))*.91+exp(-m*21.)*vec3(4.7,3.6,2.61);
 }
 vec2 projectRay(vec3 w){
   vec3 v=transpose(mat3(pose))*w;
   return .5+.5*v.xy/max(.01,-v.z)/vec2(rayMatrix[0][0],rayMatrix[1][1]);
 }
 vec3 refracted(vec2 uv,vec3 base,float d){
    float bound=1.-smoothstep(.85,1.,max(abs(uv.x-.5),abs(uv.y-.5))*2.);
    uv=clamp(uv,.001,.999);
    float z=texture2D(depth,uv).r;
    float deep=.055*760./(760.-z*(760.-.055));
    return mix(base,texture2D(image,uv).rgb,bound*smoothstep(d*.63,d*.84,deep));
 }
 void main(){
   vec3 base=texture2D(image,st).rgb;
   vec3 camRay=(rayMatrix*vec4(st*2.-1.,1.,1.)).xyz;
   vec3 ray=normalize(mat3(pose)*camRay);
   vec3 delta=heart-observer;
   float z=dot(delta,ray);
   float dep=texture2D(depth,st).r;
   gl_FragDepth=dep;
   float dst=.055*760.*length(camRay)/(760.-dep*(760.-.055));
   float radius=max(.0001,radiusM);
   vec3 offset=(ray*z-delta)/radius;
   float d=length(offset);
   if(z<.0||d>3.3||dst<z-radius*1.51){gl_FragColor=vec4(base,1.);return;}
   vec3 W=axisAt(drop),A=normalize(cross(W,vec3(0.,1.,0.))),B=cross(W,A);
   mat3 axes=mat3(A,B,W);
   vec3 v=transpose(axes)*ray,q=transpose(axes)*offset;
   float t=phase;
   float vis=smoothstep(z-radius*1.29,z-radius*.47,dst);
   vec3 col=base;
   float wave=.069*sin(4.3*q.x+3.1*q.y-t*2.56)+.024*sin(q.y*6.7+q.z*7.-t*4.);
   float r=max(.01,d+wave*.73);
   vec3 across=cross(ray,offset);
   vec2 warp=projectRay(ray+radius*(across*.136-offset*.478)/max(1.,z)*exp(-max(0.,r-1.)*2.33));
   col=refracted(warp,base,z)*(.98+.02*smoothstep(1.,2.4,d));
   vec3 flare=max(col-.83,vec3(0.));
   col=min(col,vec3(.83))+.76*(1.-exp(-flare*1.32))+.064*flare;
   float line=abs(r-1.036);
   float sparkle=ink(q.xy*3.5+t*.38+q.z);
   float focus=charge*smoothstep(TOUCH,TOUCH+.44,t);
   col+=hotHue()*focus*(.49+sparkle)*(.43*exp(-line*4.)+1.39*exp(-line*31.));
   vec3 glow=spectrum(.68+.49*sin(2.51*q.x+q.y*1.33+t*1.08));
   col+=glow*(.217*exp(-line*3.2)+.19*exp(-line*28.))*(.61+.56*sparkle);
   if(d<1.49){
     float s=-sqrt(max(.031,2.24-d*d));
     float gap=.1,best=1.;
     for(int i=0;i<27;i++){
       gap=liquid(q+v*s);
       best=min(best,gap);
       if(gap<.003||s>1.31)break;
       s+=gap*.726+.0012;
     }
     if(gap<.003&&z+s*radius<dst+.013){
       float dView=max(.055,(z+s*radius)/length(camRay));
       gl_FragDepth=760.*(dView-.055)/(dView*(760.-.055));
       vec3 p=q+v*s;
       vec3 n=normalAt(p);
       vec3 N=axes*n;
       vec3 reflectDir=reflect(ray,N);
       vec3 through=refract(ray,N,.696);
       float incidence=sat(-dot(ray,N));
       float fres=pow(1.-incidence,2.9);
       float path=sat(length(p.xy)*.681+.34*p.z);
       vec2 coord=twist(p.z*2.-t*1.412)*p.xy;
       vec2 stretch=vec2(dot(coord,vec2(.79,.493)),dot(coord,vec2(-.48,.76)));
       float sw=ink(stretch*1.94+vec2(p.z*.94,-t*.51));
       vec2 striation=twist(p.z*.77+sw*1.53+.763*sin(t*1.15-p.y*2.7))*coord;
       float brush=ink(striation*vec2(2.11,5.6)+vec2(-t*.745,p.z*1.2+sw));
       float grain=ink(striation*vec2(4.,19.)+brush+p.z*1.72);
       float k=p.z*4.7+striation.y*6.41+sw*3.52+brush*1.36+grain*.47+t*2.;
       float vein=pow(.5+.5*cos(k*2.24),12.);
       float hair=pow(.5+.5*cos(k*8.39+brush*3.22),6.);
       float light=smoothstep(.15,.944,sw*.21+grain*.52+.47*brush);
       vec3 strip=spectrum(sat(.51+.49*sin(k*.52+sw)));
       vec2 proj=projectRay(normalize(ray+(.63+radius/max(1.,z))*(through-ray)+across*.09));
       vec3 mirror=probe(reflectDir);
       vec3 inside=probe(through)*.263;
       inside+=min(vec3(1.09),refracted(proj,mirror,z))*.58;
       vec3 oil=mix(vec3(.051,.117,.263),vec3(.287,.141,.281),.5+.5*sin(k*1.19));
       vec3 glass=oil*(.23+.42*brush)+inside*(.19+.47*light)*vec3(.773,.86,1.);
       glass+=mirror*(.161+fres*.87+.39*vein);
       glass*=.62+.72*light;
       glass+=strip*(.046+vein*1.36+hair*.287)*light*(.18+.82*brush);
       glass+=strip*pow(1.-incidence,1.42)*(.58+.62*light);
       float ridge=abs(dot(reflectDir,sun)-.46-.132*sin(3.21*reflectDir.y+t));
       glass+=mix(vec3(.54,.888,1.334),vec3(1.51,1.289,.886),step(.4,sw))*(.191*exp(-ridge*7.6)+1.21*exp(-ridge*89.));
       glass+=mix(vec3(1.31,1.44,1.71),glow,.56)*(.095*exp(-line*6.)+1.36*pow(1.-incidence,3.31));
       float horizon=length(horizonOffset(ray,delta,mat3(pose)))/radius;
       float boundary=abs(horizon-.738);
       vec3 rimColor=dir<0.?vec3(.443,.864,1.721):mix(vec3(1.64,.752,.209),vec3(.361,.665,1.53),.46+.46*sin(k*.414));
       float ring=2.61*exp(-boundary*124.)+.56*exp(-boundary*36.);
       float softness=max(.007,1.14*length(camRay)*rayMatrix[1][1]*z/(rv.y*radius));
       float opacity=smoothstep(.738-softness,.738+softness,horizon);
       col=mix(vec3(.002,.001,.008),glass,opacity)+rimColor*ring;
     }else if(best<.21)col+=glow*(.29*exp(-best*11.)+1.36*exp(-best*88.));
   }
   col=mix(base,col,vis*(1.-smoothstep(2.47,3.3,d))*smoothstep(.0,.38,radiusM)*(1.-smoothstep(TOUCH+.022,TOUCH+.547,phase)));
   gl_FragColor=vec4(col,1.);
 }`;function K1(){let e=Ge;Ge=264270;let t=new Float32Array(96**3);for(let[s,r]of[[5,.529],[10,.27],[20,.132],[40,.069]]){let a=Float32Array.from({length:s**3},()=>re()),o=Array.from({length:96},(l,u)=>{let h=u*s/96,f=Ct(h),p=h-f;return[f,(f+1)%s,p*p*(3-2*p)]}),c=0;for(let[l,u,h]of o)for(let[f,p,g]of o){let v=(l*s+f)*s,m=(l*s+p)*s,d=(u*s+f)*s,_=(u*s+p)*s;for(let[y,x,T]of o){let E=at(at(a[v+y],a[v+x],T),at(a[m+y],a[m+x],T),g),A=at(at(a[d+y],a[d+x],T),at(a[_+y],a[_+x],T),g);t[c++]+=r*at(E,A,h)}}}Ge=e;let n=new Ys(Uint8Array.from(t,s=>Math.round(s*255)),96,96,96);return n.format=Zr,n.type=Pn,n.unpackAlignment=1,n.minFilter=n.magFilter=dn,n.wrapS=n.wrapT=n.wrapR=Oi,n.needsUpdate=!0,n}var j1=`
uniform highp sampler3D vapor;
uniform float cheap;
vec3 molten(float h){
 h=sat(h);
 vec3 red=vec3(.744,.012,.018);
 vec3 amber=vec3(1.652,.241,.024);
 vec3 gold=vec3(1.696,.858,.171);
 vec3 white=vec3(1.71,1.53,1.186);
 vec3 lava=mix(mix(red,amber,smoothstep(.015,.42,h)),mix(gold,white,smoothstep(.66,.998,h)),smoothstep(.4,.68,h));
 if(dir<0.)lava=mix(vec3(.063,.18,.81),vec3(.286,.887,1.54),smoothstep(.01,.59,h))+vec3(1.17,.53,.17)*smoothstep(.58,1.,h);
 return lava;
}
mat2 spin2(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float vein(vec2 p){
 return .567*nL(p)+.263*nL(p*2.144+1.976)+.119*nL(p*4.416+3.21)+.051*nL(p*9.345+13.56);
}
// Absorption bands refract the captured world. The red limb gives way
// to a hot gold filament in the last rotation before the pinch.
vec3 accrete(vec3 c,vec3 W,vec3 off,float d,float ends,float range,float vis){
   float now=phase-TOUCH;
   float left=BURST-phase;
   float q=smoothstep(.094,2.597,now);
   float crush=(1.-smoothstep(.112,.486,left)); 
   float gravity=suction();
   float strength=smoothstep(.046,.549,now);
   float gate=1.-smoothstep(7.8,12.,d);
   float fil=1.-smoothstep(.047,.328,left);
   float az=atan(off.y,off.x);
   float beat1=exp(-6.93*abs(now-1.051));
   float beat2=exp(-8.23*abs(now-1.946));
   float tempo=now*.982+sq(now)*.526+crush*.601;
   float radius=.738*radiusM;
   float D=d-radius;
   if(d>12.||vis<.0001){
     float q1=smoothstep(.138,.978,now)*(.33+.611*q);
     return c*mix(vec3(1.),vec3(.45,.42,.577),q1)*(1.-.714*(1.-smoothstep(.074,.208,left)));
   }
   vec2 ang=vec2(cos(az),sin(az));
   float shear=2.226*log(1.+d)-tempo;
   vec2 flow=spin2(shear)*ang;
   float n=vein(4.43*flow+2.71*d+.372*tempo);
   float flame=vein(spin2(.56*n-.871*shear)*ang*(8.12+d*1.21)+.849*d+tempo);
   
   
   float arm=pow(.5+.5*cos(4.*az+4.11*shear+3.7*n+.361*flame),3.);
   
   float pulse=0.;
   for(int i=0;i<3;i++){
     float timing=(now-float(i)*.81)/(.998-.056*float(i));
     float k=sat(timing);
     float arc=abs(d-9.63*(1.-k*k)-.18*(flame-.41));
     pulse+=smoothstep(.03,.62,timing)*(1.-smoothstep(.84,1.,timing))*exp(-arc*3.21);
   }
   float grav=gravity*(1.-.512*crush)+.162*pulse;
   vec2 ortho=ang;
   vec3 u=mat3(worldCamera)*vec3(ortho,0.);
   vec3 t=mat3(worldCamera)*vec3(-ortho.y,ortho.x,0.);
   float falloff=exp(-.045*d*d)*vis;
   float bend=(.794+1.04*q+.118*arm+.014*(n-.5))*grav;
   float curl=(.52+1.21*q+.091*arm)*grav;
   float deflect=falloff*(1.-smoothstep(.65,1.,crush));
   vec3 warped=W+((bend+.43*pulse)*u+curl*t)*deflect/max(1.46,ends);
   vec3 v=transpose(mat3(worldCamera))*warped;
   vec2 uv=.5+.5*v.xy/(max(.019,-v.z)*vec2(invCamera[0][0],invCamera[1][1]));
   vec2 shift=uv-st;
   float safe=1.-smoothstep(.861,1.,max(abs(uv.x-.5),abs(uv.y-.5))*2.);
   uv=mix(st,uv,safe);
   vec3 other=texture2D(image,uv).rgb;
   other.r=texture2D(image,clamp(uv+shift*.017,vec2(.002),vec2(.998))).r;
   other.b=texture2D(image,clamp(uv-shift*.023,vec2(.002),vec2(.998))).b;
   vec3 scene=mix(c,other,gate*vis);
   float shade=smoothstep(.138,.978,now)*(.33+.611*q);
   float blackout=1.-smoothstep(.074,.208,left);
   scene*=mix(vec3(1.),vec3(.45,.42,.577),shade);
   scene*=1.-.714*blackout;
   scene*=1.-.621*grav*falloff;
   float scalar=sat(strength+.35*beat1+.53*beat2);
   float vortex=(.244+.766*arm)*(.466+.821*n)*exp(-max(.0,D)*(.83-.27*q));
   float gas=exp(-abs(D+.067-.33*n-.183*arm-.145*flame)*5.);
   float thin=abs(2.*fract(5.11*D+2.17*flame+.367*cos(9.*az-tempo)) -1.);
   float stripes=(.567+1.14*pow(thin,2.31));
   vec3 envelope=molten(.135+.37*flame+.348*gas+.176*arm);
   vec3 fire=envelope*(.108+.84*gas)*vortex*stripes;
   fire+=molten(.091+.77*flame)*(.151+.638*q)*arm*n*exp(-abs(D*.46));
   fire+=molten(.044+.38*flame)*(.114+.439*arm)*pulse*smoothstep(.19,.714,n);
   fire*=scalar*(1.-crush)*(.772+.335*beat1+.545*beat2);
   // The near half of the slanted accretion disk runs in front of the void.
   float obliquity=mix(.157,.76,pow(abs(W.y),1.79));
   vec2 disk=spin2(.211-.081*q+.047*sin(2.1*now))*off.xy;
   disk.y-=(.113+.022*vein(vec2(disk.x*2.2,now*.612)))*cos(disk.x*1.167+.52*tempo)*radius;
   disk.y/=obliquity;
   float diskR=length(disk);
   vec2 ring=spin2(-tempo*2.+1.356*log(1.+diskR))*disk/max(.006,diskR);
   float soot=vein(ring*3.85+diskR*vec2(1.79,3.16)+tempo);
   float grain=vein(ring*8.+diskR*vec2(3.37,7.168)+soot*1.555+tempo);
   float edge=abs(diskR-1.25*radius-.93*soot-.151*grain);
   float stream=exp(-edge*.814)*( .36+.64*smoothstep(.291,.642,grain));
   float structure=pow(sat(.5+.5*sin(22.7*diskR+soot*11.6+4.74*grain+tempo)),4.);
   float hot=stream*(.213+.48*soot+structure*.61)*(.39+.78*q);
   hot*=smoothstep(.98*radius,1.436*radius+.059,diskR)*smoothstep(.48,1.36,now)*(1.-crush);
   fire+=molten(.24+.31*grain+.441*stream)*hot*(.86+.84*beat2);
   float limb=abs(D);
   float aa=max(.007,1.23*ends*invCamera[1][1]/rv.y);
   float Fresnel=1.-smoothstep(-aa,aa,D);
   fire+=molten(.372+.416*n)*exp(-limb*8.74)*(.538+.718*grain)*(.63+.37*strength);
   vec3 eye=vec3(.003,.002,.011)+molten(.141)*.076*exp(-limb*4.87);
   vec3 sum=mix(scene+fire,eye,Fresnel);
   vec3 glint=mix(dir>0.?vec3(1.253,1.296,1.783):vec3(.473,1.282,1.693),molten(.983),smoothstep(.018,.643,now));
   sum+=glint*exp(-limb*51.)*(2.64+.814*n);
   sum+=molten(.957)*exp(-abs(D-.119-.026*flame)*52.)*(.11+.33*flame)*(1.-crush);
   sum+=molten(.36+.23*stream)*hot*Fresnel*.476*(1.-smoothstep(-.29,.01,disk.y));
   float flare=beat1*.32+beat2*.592+crush*(.556+1.234*fil);
   float streak=abs(off.y+.071*off.x);
   sum+=molten(.771)*flare*exp(-1.18*d)*.392;
   sum+=molten(.741+.187*flame)*flare*exp(-streak*29.92)*exp(-.376*d)*1.49;
   sum+=molten(.94)*crush*(1.28*exp(-abs(off.x-.071*off.y)*73.-d*1.94)+.49*exp(-d*2.76));
   float contact=smoothstep(.014,.123,now)*(1.-smoothstep(.169,.462,now));
   float hs=off.y+.021*off.x+.354*radius;
   float halo=exp(-abs(hs)*4.8)*exp(-abs(D)*.824);
   float plane=exp(-abs(hs)*47.-abs(off.x)*.274);
   sum+=molten(.911)*contact*(.918*halo+1.325*plane)*(1.-.89*Fresnel);
   return mix(scene,sum,gate*vis);
}

// Single-scattering dust carried by a rapidly expanding, open, oblate shell.
// Sample distances are in world units; real walls, grass and ground stop the ray.
vec3 scatterShell(vec3 bg,vec3 axis,vec3 W,vec3 off,float z,float d,float range,float t){
  float r=.16+8.81*(1.-exp(-3.48*t));
  float life=1.-smoothstep(.28,1.52,t);
  float hot=exp(-t*4.965);
  float width=1.32+.66*sin(6.62*t);
  float haze=smoothstep(.0,.051,t)*life;
  float start=max(.13,z-r*1.49);
  float end=min(range,z+r*1.49);
  vec3 c=bg;
  if(d<r*1.57&&z>-r*1.21&&end>start&&haze>.0001){
    float steps=mix(24.,14.,max(cheap,1.-step(.1,quality)));
    float stepLen=(end-start)/steps;
    float s=start+stepLen*fract(52.982*fract(gl_FragCoord.x*.06711056+gl_FragCoord.y*.00583715));
    float trans=1.;
    vec3 sum=vec3(0.);
    for(int i=0;i<24;i++){
      if(float(i)>=steps||trans<.026)break;
      vec3 p=s*W-axis;
      s+=stepLen;
      vec3 v=p/r;
      float up=v.y-.043-.112*t;
      float radi=length(v.xz);
      float norm=length(vec3(v.x,2.067*up,v.z));
      if(norm>1.48||up<-.176)continue;
      vec3 q=v;
      q.xz=spin2(.26*norm-.44*t+.237*up)*q.xz;
      q.y-=.645*t;
      float mass=textureLod(vapor,.586*q+vec3(.19,.802,.34),0.).r;
      vec3 b=q+vec3(.16,-.34,.094)*(mass-.413);
      float grain=textureLod(vapor,1.32*b+vec3(.23,-.311*t,.913),0.).r;
      float folds=textureLod(vapor,b*3.31-.68*t,0.).r;
      float turbulence=.616*mass+.26*grain+.124*folds;
      float surf=norm+.63*(turbulence-.526);
      float arc=abs(surf-.89+.207*t);
      float film=1.-smoothstep(.021,.217,arc);
      float fog=smoothstep(.237,.68,turbulence-.17*t)*smoothstep(.02,.25,up+.142);
      float fold=pow(sat(1.-abs(.51-grain)*6.31),4.);
      float burst=exp(-abs(surf-.535)*3.77)*hot;
      float density=(film*(.321+.767*fog)+burst*.88)*(.344+.956*fog);
      float a=sat(density*(.172+1.213*fog)*.464*stepLen*life*smoothstep(.029,.35,s));
      vec3 light=molten(.216+.296*fog+.541*hot+.155*fold);
      float flux=(.055+.253*hot+.098*fold)*width;
      vec3 medium=mix(vec3(.063,.045,.057),vec3(.18,.059,.027),fog);
      sum+=trans*a*(medium+light*(flux+1.05*burst)*(.62+fold*.354+.571*fog));
      trans*=1.-a;
    }
    c=mix(c,c*trans+sum,haze);
  }
  float mask=smoothstep(-1.14,.068,range-z)*smoothstep(.07,1.34,z);
  // Negative core inside the first bright pulse, followed by the red limb.
  float eclipse=(.096+1.363*(1.-exp(-21.*t)))*(1.-smoothstep(.196,.469,t));
  float curl=atan(off.y,off.x);
  float ridge=abs(d-eclipse*(1.+.069*sin(curl*7.+14.*t)));
  float residual=(1.-smoothstep(.218,.483,t))*mask;
  float inside=1.-smoothstep(eclipse*.62,eclipse+.063,d);
  float iris=exp(-ridge*7.46)+.621*exp(-ridge*21.);
  c=mix(c,c*.048+vec3(.043,.008,.013),inside*residual);
  c+=molten(.917)*iris*residual;
  float bar=abs(off.y+.063*off.x);
  c+=molten(.966)*exp(-bar*9.61-.325*d)*exp(-t*9.)*mask*2.43;
  c+=molten(.704)*(.211+.413*hot)*exp(-d*.29)*exp(-1.64*t)*mask;
  return c;
}`,Q1=Gt+`
varying vec2 st;
uniform sampler2D image,zbuffer;
uniform mat4 invCamera,worldCamera;
uniform vec3 eyePos;
`+j1+`
float rangeAt(float z){return .055*760./(760.-z*(760.-.055));}
void main(){
 vec2 edgePos=st*2.-1.;
 vec3 screenRay=(invCamera*vec4(edgePos,1.,1.)).xyz;
 vec3 W=normalize(mat3(worldCamera)*screenRay);
 float rayScale=length(screenRay);
 float sd=texture2D(zbuffer,st).r;
 float range=rangeAt(sd)*rayScale;
 
 gl_FragDepth=sd;
 vec3 c=texture2D(image,st).rgb;
 if(phase>=TOUCH){
    vec3 launch=phase<BURST?heart:origin+vec3(0.,.383,0.);
    vec3 axis=launch-eyePos;
    float ends=dot(axis,W);
    bool blast=phase>=BURST;
    float past=blast?phase-BURST:phase-TOUCH;
    float rad=past*(blast?18.74:15.1);
    vec3 u=W*ends-axis;
    float shortest=length(u);
    float sep=abs(shortest-rad);
    float thickness=.087+.052*rad;
    float front=exp(-sep/thickness);
    float second=exp(-abs(shortest-rad*.926)/(.043+.012*rad));
    float valid=smoothstep(.0,.71,ends)*smoothstep(-.73,.12,range-ends);
    float hero=exp(-abs(past-.043)*12.5)*(blast?.514:.287);
    float cover=valid*exp(-rad*(blast?.186:.44))*smoothstep(0.,.042,past);
    float flash=cover*(front*.529+second*.247);
    vec3 hit=eyePos+min(190.,range)*W;
    float wave=abs(distance(hit,launch)-rad);
    float local=exp(-wave/(thickness+.068))*exp(-rad*(blast?.182:.36))*smoothstep(0.,.042,past);
    float beam=hero*exp(-abs(shortest)*.692)*valid*mix(.953,2.03,smoothstep(2.,9.,length(axis)));
    float boost=cover*exp(-sep/(thickness*3.3))*.201;
    float scale=clamp(local+flash+boost,0.,1.);
    vec3 screenOff=transpose(mat3(worldCamera))*u;
    vec2 shift=safeN(screenOff).xy*.053*scale;
    vec3 s=texture2D(image,clamp(st-shift,vec2(.001),vec2(.999))).rgb;
    s.b=texture2D(image,clamp(st-shift*1.33,vec2(.001),vec2(.999))).b;
    c=mix(c,s,min(1.,.96*scale));
    c+=mix(hotHue(),vec3(1.),.496)*(boost+beam+flash*(blast?1.19:.4)+local*.414);
    if(!blast){
       float vis=smoothstep(-3.95,-1.88,range-ends)*smoothstep(.19,1.44,ends);
       vec2 circular=horizonOffset(W,axis,mat3(worldCamera));
       c=accrete(c,W,vec3(circular,0.),length(circular),ends,range,vis);
    }
    if(blast){
       float exposure=(1.-smoothstep(.12,1.48,past))*smoothstep(.014,.174,past);
       float heat=exp(-.146*shortest)*max(.0,min(1.,(ends-1.)*.42));
       vec3 tone=dir>0.?vec3(.575,.371,.379):vec3(.322,.412,.68);
       c*=mix(vec3(1.),tone,exposure);
       c+=molten(.42)*exposure*heat*(.14+.18*exp(-past*4.71));
       c=scatterShell(c,axis,W,screenOff,ends,shortest,range,past);
    }
 }
 gl_FragColor=vec4(c,1.);
}`,ll=`varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,ev=Gt+`
varying vec2 st;
uniform sampler2D image,soft1,soft2,soft3,depth;
uniform mat4 rayMatrix,pose;
uniform vec3 observer;
vec3 grade(vec3 c){
 c=max(c,vec3(0.));
 c=mix(vec3(dot(c,vec3(.256,.66,.084))),c,1.09);
 vec3 low=vec3(.026,.038,.062);
 c=low+max(vec3(0.),c-.046)*1.094;
 vec3 knee=max(c-.745,vec3(0.));
 c=min(c,vec3(.745))+.279*(1.-exp(-knee*3.58));
 return c;
}
void main(){
 vec2 v=st;
 vec3 color=texture2D(image,v).rgb;
 vec3 glow=texture2D(soft1,v).rgb*.27+texture2D(soft2,v).rgb*.27+texture2D(soft3,v).rgb*.47;
 color+=glow*(.26+.093*meteorLight);
 if(phase>TOUCH-.15){
    float gather=smoothstep(TOUCH+.218,BURST-.277,phase)*(1.-smoothstep(BURST-.016,BURST+.042,phase));
    float pressure=exp(-abs(phase-TOUCH-.042)*14.)*.022+exp(-abs(phase-BURST-.036)*11.)*.105;
    color*=1.-gather*.074;
    color+=hotHue()*pressure;
    // Keep the crushed aperture visible behind the first bright spray.
    float age=phase-BURST;
    if(age>.0&&age<.596){
       vec3 centre=origin+vec3(0.,.383,0.)-observer;
       vec3 eye=(rayMatrix*vec4(st*2.-1.,1.,1.)).xyz;
       vec3 dirW=normalize(mat3(pose)*eye);
       float proj=dot(centre,dirW);
       float zd=texture2D(depth,st).r;
       float sceneDist=.055*760.*length(eye)/(760.-zd*(760.-.055));
       float valid=smoothstep(-2.9,-.23,sceneDist-proj)*smoothstep(.3,1.28,proj);
       vec3 away=proj*dirW-centre;
       float granular=nL(away.xy*8.+away.z*3.+age*6.);
       float radius=(.096+.839*(1.-exp(-31.*age)))*(1.-smoothstep(.13,.542,age));
       vec3 part=transpose(mat3(pose))*away;
       float arc=atan(part.y,part.x);
       float radial=length(horizonOffset(dirW,centre,mat3(pose)));
       float spikes=pow(.5+.5*sin(arc*9.+4.131*granular+30.*age+radial*7.),3.);
       float radiate=(.078+.383*age)*spikes+.065*sin(arc*4.+radial*4.-19.*age);
       float rad=radial;
       float veil=smoothstep(.015,.077,age)*(1.-smoothstep(.163,.411,age))*valid;
       float aperture=1.-smoothstep(.78*radius,radius+.039,rad);
       vec3 disc=color/(vec3(1.)+color*4.061)*(.165+.476*granular)+vec3(.017,.009,.012);
       disc+=hotHue()*(.33+.67*spikes)*pow(smoothstep(.071,.882,rad),3.);
       disc+=hotHue()*.346*exp(-abs(part.y+part.x*.06)*47.)*exp(-radial*1.91);
       color=mix(color,disc,veil*aperture);
       color+=hotHue()*exp(-abs(rad-radius)*24.)*veil*.79;
    }
 }
 color*=1.-.52*dot(st-.5,st-.5);
 color=grade(color);
 color+=(hsh(gl_FragCoord.xy+fract(clock*16.)*99.)-.5)*mix(.016,.01,smoothstep(1230.,2160.,rv.y));
 gl_FragColor=vec4(color,1.);
}`;function tv(){Ut.autoClear=!0;let i=Ut.extensions.has("EXT_color_buffer_float")||Ut.extensions.has("EXT_color_buffer_half_float"),e=(d=!1)=>new bn(12,12,{type:i?Wi:Pn,depthBuffer:d,stencilBuffer:!1}),t=e(!0),n=e(),s=e(),r=e(),a=new ds(-1,1,1,-1,0,1),o=new bi(2,2),c=new Kt(o);c.frustumCulled=!1;let l=Dt(ll,`
 varying vec2 st;uniform sampler2D source;uniform vec2 pixel;uniform float first;
 void main(){vec3 m=texture2D(source,st).rgb*4.;
 m+=texture2D(source,st+pixel).rgb+texture2D(source,st-pixel).rgb;
 m+=texture2D(source,st+vec2(-pixel.x,pixel.y)).rgb+texture2D(source,st+vec2(pixel.x,-pixel.y)).rgb;
 m*=.125;if(first>.5){float l=max(m.r,max(m.g,m.b));m*=smoothstep(.673,1.063,l);}
 gl_FragColor=vec4(m,1.);}`,{depthWrite:!1,depthTest:!1},{source:Ee(null),pixel:Ee(new gt),first:Ee(0)});t.depthTexture=new ti(12,12,In),al=Dt(ll,ev,{depthWrite:!1,depthTest:!1},{image:Ee(t.texture),depth:Ee(t.depthTexture),rayMatrix:Ee(Qe.projectionMatrixInverse),pose:Ee(Qe.matrixWorld),observer:Ee(Qe.position),soft1:Ee(n.texture),soft2:Ee(s.texture),soft3:Ee(r.texture)});let u=e(!0),h=e(!0);u.depthTexture=new ti(12,12,In);let f=K1(),p=Dt(ll,Q1,{depthWrite:!0,depthTest:!0,depthFunc:ps},{vapor:Ee(f),cheap:Ee(Lt||da?1:0),image:Ee(t.texture),zbuffer:Ee(t.depthTexture),invCamera:Ee(Qe.projectionMatrixInverse),worldCamera:Ee(Qe.matrixWorld),eyePos:Ee(Qe.position)}),g=Dt(ll,$1,{depthWrite:!0,depthTest:!0,depthFunc:ps},al.uniforms);function v(d,_){c.material=d,Ut.setRenderTarget(_),Ut.render(c,a)}function m(d,_,y){l.uniforms.source.value=d.texture,l.uniforms.pixel.value.set(y/d.width,y/d.height),l.uniforms.first.value=_===n?1:0,v(l,_)}ph={resize(d,_){t.samples=Vn===1||Lt||da?0:Math.min(Ut.capabilities.maxSamples,d*_>59e5?2:4),t.setSize(d,_),u.setSize(d,_),h.setSize(d,_),n.setSize(Ye(1,d>>1),Ye(1,_>>1)),s.setSize(Ye(1,d>>3),Ye(1,_>>3)),r.setSize(Ye(1,d>>5),Ye(1,_>>5)),se.rv.value.set(d,_)},render(){let d=se.phase.value>Tt&&se.phase.value<je+1.83,_=se.phase.value>=je&&d;Qe.layers.mask=_?1:3,Ut.setRenderTarget(t),Ut.render(xl,Qe);let y=t;se.radiusM.value>.002&&se.phase.value<Tt+.55&&(g.uniforms.image.value=t.texture,v(g,u),y=u),d&&(p.uniforms.image.value=y.texture,p.uniforms.zbuffer.value=t.depthTexture,v(p,h),_&&(Ut.autoClear=!1,Qe.layers.mask=2,Ut.render(xl,Qe),Qe.layers.mask=3,Ut.autoClear=!0),y=h),al.uniforms.image.value=y.texture,m(y,n,1.2),m(n,s,2.24),m(s,r,2.63),v(al,null)}}}var hh=class{constructor(){Hn(this,"muted",!1);Hn(this,"ready",!1);Hn(this,"ctx",null);Hn(this,"samples",{});Hn(this,"next",0);Hn(this,"foot",-1)}async enable(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=this.muted?0:.69;let t=e.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=3,this.master.connect(t).connect(e.destination),await ASHINA.ambience(),await Promise.all(["steps","wind","fire","thunder"].map(async n=>{let s=atob(MEDIA["_"+n].split(",")[1]),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);this.samples[n]=await e.decodeAudioData(r.buffer)})),this.pressure(),this.wind=this.loop("wind",.81,1.2),this.fire=this.loop("fire",.92,.61),this.flare=this.loop("fire",1.147,.42),this.pull=this.loop("wind",.413,1.34,!0),this.rumble=this.loop("thunder",.458,1.4,!0),this.ready=!0,this.levels(),this.pending&&pt>=0&&pt<1.45&&this.approach()}catch(e){console.warn("Audio unavailable",e)}}loop(e,t,n,s=!1){let r=this.samples[e],a=this.ctx,o=Ct(n*r.sampleRate),c=r.length-o,l=a.createBuffer(r.numberOfChannels,c,r.sampleRate);for(let f=0;f<r.numberOfChannels;f++){let p=r.getChannelData(f),g=l.getChannelData(f);g.set(p.subarray(o));for(let v=0;v<o;v++){let m=Et*.5*v/o;g[c-o+v]=p[c+v]*ie(m)+p[v]*W(m)}}let u=a.createBufferSource(),h=a.createGain();if(h.gain.value=0,u.buffer=l,u.loop=!0,u.playbackRate.value=t,u.connect(h),s){let f=a.createStereoPanner();h.connect(f),f.connect(this.master),h.gain.space=f,h.gain.src=u}else h.connect(this.master);return u.start(),h.gain}play(e,t,n,s,r,a=1,o=0,c=.18,l=.015,u=0,h=!1){if(!this.ready||this.muted)return;let f=this.ctx,p=f.currentTime+t,g=f.createBufferSource(),v=f.createGain(),m=f.createStereoPanner();m.pan.value=o;let d=this.samples[e];if(h){let _=Ct(s*a*d.sampleRate),y=Ct(n*d.sampleRate),x=f.createBuffer(d.numberOfChannels,_,d.sampleRate);for(let T=0;T<d.numberOfChannels;T++)x.getChannelData(T).set(d.getChannelData(T).slice(y,y+_).reverse());g.buffer=x,n=0}else g.buffer=d;if(g.playbackRate.value=a,v.gain.setValueAtTime(0,p),v.gain.linearRampToValueAtTime(r,p+l),v.gain.setValueAtTime(r,p+s-c),v.gain.linearRampToValueAtTime(0,p+s),g.connect(v),u){let _=f.createBiquadFilter();_.type="highpass",_.frequency.value=u,v.connect(_).connect(m)}else v.connect(m);m.connect(this.master),g.start(p,n,s*a)}pressure(){let e=this.ctx,t=e.sampleRate,n=(s,r,a)=>{let o=Math.ceil(t*r),c=e.createBuffer(2,o,t);for(let l=0;l<2;l++){let u=c.getChannelData(l),h=0,f=0,p=0,g=0,v=0,m=0,d=41782+l;for(let _=0;_<o;_++){let y=_/t,x=y/r;d=Math.imul(d,1664525)+1013904223>>>0;let T=d/2147483648-1,E=a?.02+.31*x*x*x:.031+.862*dt(-y*25);if(h+=(T-h)*E,f+=(h-f)*(.016+E*.131),p+=(f-p)*.009,a){let A=dt(-_t(y-.723)*6.1)+dt(-_t(y-1.651)*7.21),I=Ts(x,2.3),M=(.22*x+.843*I+.24*A)*de(0,.275,y)*de(1,.953,x);g+=(48+18*x+54*I+p*19)*ft/t,v+=(117+466*I+823*Ts(x,9)+p*166)*ft/t;let b=(h-f)*.49+1.731*f+2.781*p;m=.234*W(g+1.4*p)+W(v)*(.033+.032*W(47*y)+.088*f),u[_]=M*(.764*b+m)}else{g+=ft*(37+63*dt(-y*8.65)+153*dt(-y*73)+p*31)/t;let A=(W(g)*.519+.238*W(1.833*g+p*10))*dt(-y*3.59),I=.47*(T-h)*dt(-y*27)+.379*(h-f)*dt(-y*5.21),M=(f*2.91+p*2.42)*dt(-y*1.57);u[_]=.916*Math.tanh((A+I+M)*1.16)*de(0,.005,y)*de(1,.77,x)}}}this.samples[s]=c};n("impact",2.773,!1),n("vacuum",je-Tt-.242,!0)}step(e,t,n){this.foot=(this.foot+1)%6;let[s,r]=[[2.32,2.52],[5.125,1.21],[6.34,.72],[3.19,2.46],[5.61,1.6],[6.39,.64]][this.foot];this.play("steps",0,s,t?.267:.327,r*(n?.42:t?1.34:1),C(.85,1.13),this.foot%2?.23:-.23,.11,.018,110),e>.46&&this.play("steps",.036,_f([.7,1.13,7.22]),.33,.855,C(.79,1.1),0,.19,.063,385)}approach(){this.pending=!this.ready,this.ready&&(this.play("thunder",0,8.64,3.49,.93,.839,.23,.42,.73,0,!0),this.play("wind",.48,3.12,3.18,.84,1.32,.32,.45,1.53,0,!0))}touchdown(){this.play("thunder",0,1.358,1.21,1.76,.616,.03,.839,.007),this.play("steps",.019,3.179,.5,1.44,.625,.033,.31,.007),this.play("impact",0,0,1.06,.614,1.168,.01,.31,.004);let e=je-Tt-.242;this.play("vacuum",.062,0,e,.791,1,-.08,.04,.018),this.play("thunder",.325,7.58,e-.258,1.306,1.048,.174,.083,1.481,0,!0),this.play("wind",.242,3.13,e-.182,1.12,1.615,-.23,.075,1.438,112,!0)}breakWave(){if(this.ready){this.play("impact",0,0,2.772,1.107,1,0,.6,.003),this.play("steps",.031,3.194,.443,1.441,.564,.21,.27,.009,236),this.play("fire",.126,1.923,1.844,1.027,1.247,-.089,.728,.184,447),this.play("thunder",0,1.345,7.9,1.85,.793,.06,2.63,.028),this.play("thunder",.167,8.71,5.71,1.34,1.149,-.27,1.7,.066);for(let e=0;e<6;e++)this.play("steps",.22+.227*e,[2.32,3.19,6.39][e%3],.54,.62-.068*e,.54+e*.097,.67*W(4.71*e),.31,.007,180)}}levels(){if(!this.ready)return;let e=.17*se.war.value+.83*rh(Be.x,Be.z),t=se.meteorLight.value,n=this.ctx.currentTime,s=pt<je?de(je-.326,je-.13,pt):0,r=pt<je?0:dt(-_t(pt-je-br(Be.x,Be.z))*1.9),a=((tn.x-Be.x)*ie(Nt)-(tn.z-Be.z)*W(Nt))/Ye(ut(tn.x-Be.x,tn.z-Be.z),.1);for(let c of[this.pull,this.rumble])c.space.pan.setTargetAtTime(.72*Ye(-1,ot(1,a)),n,.073),c.src.playbackRate.setTargetAtTime((c===this.pull?.731:.538)+se.charge.value*.191+.046*W(qt*1.23),n,.158),c.setTargetAtTime((1-.982*s)*t*(c===this.pull?.64:.44)*(.44+.88*se.charge.value+.118*W(qt*2)),n,s>.09?.017:.094);let o=Math.min(...Yi.map(([c,l,u])=>ut(Be.x-c,Be.z-u)));this.wind.setTargetAtTime((.43+.047*W(qt*.749))*(1-.79*e)*(1-.82*t)*(1-.94*s),n,s>.05?.017:.12),this.fire.setTargetAtTime(e*(.69+1.65/(1+o))*(1-.59*t)*(1-.954*s),n,s>.05?.021:.17),this.flare.setTargetAtTime((zt?.09:.97)*r+e*(.45+.24*W(qt*1.06))*(1-.59*t),n,.34)}silence(){this.muted=!this.muted,this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.69,this.ctx.currentTime,.029),Fe("waves").setAttribute("d",this.muted?"m16 10 5 5m-5 0 5-5":"M15.5 8.4a5 5 0 0 1 0 7.2M18.5 5.4a9.1 9.1 0 0 1 0 13.2"),Fe("sound").setAttribute("aria-pressed",String(!this.muted))}},Jt=new hh,Ki=!1,pr=0,ra=0,Tl=0,dl=.63,Al=.63,pl=1,El=1,or=He();function Lf(){if(pt>=0||zt&&ut(mn.x-Be.x,mn.z-Be.z)<22)return mn;let i=Be.x-W(Nt)*11.62,e=Be.z-ie(Nt)*11.62,t=Ye(1,$n(i,e)/.816);return i=i/t,e=(e+17.4)/t-17.4,He(i,nt(i,e),e)}function uh(i=!Ki,e=!1){e&&(pr=0,ra=Tl=Nt,pl=El=1,dl=Al=.63),i&&(pr<.019&&(ra=Tl=Nt-.326,or.copy(Lf())),_r=!1,Fe("duck").textContent="\u8E72",Ai()&&document.exitPointerLock(),Vt.add("walked")),Ki=i;let t=i?"\u5730\u9762":"\u4FEF\u89C6";Fe("viewLabel").textContent=t,Fe("vantage").setAttribute("aria-pressed",String(i)),Fe("vantage").title=(i?"\u56DE\u5230\u5730\u9762":"\u7A7A\u4E2D\u4FEF\u89C6")+" V",Fe("vantage").setAttribute("aria-label",i?"\u56DE\u5230\u5730\u9762":"\u7A7A\u4E2D\u4FEF\u89C6"),Vt.toggle("aerial",i),Vt.remove("menus"),Fe("guide").hidden=Fe("stats").hidden=!0,e||(la(),Jt.enable())}function Df(i){El=Ye(.56,ot(1.78,El*dt(i)))}function Uf(i,e){Tl-=i,Al=Ye(.238,ot(1.272,Al+e))}function nv(i){if(pr=pa(pr+i*(Ki?.706:-.821)),pr===0)return;let e=de(0,1,pr),t=pt,n=de(je+.081,je+4.68,t)*(1-de(je+5.12,Mf,t));Ki&&or.lerp(Lf(),1-dt(-4.3*i)),pl=li(pl,El,6.2,i),dl=li(dl,Al,6.9,i),ra=li(ra,Tl,6.84,i);let s=ra,r=ot(1.401,dl+.275*n),a=(14.5+15.6*n)*pl*ot(1.54,Ye(1,1.11/Qe.aspect)),o=a*ie(r),c=or.x+o*W(s),l=or.z+o*ie(s),u=Ye(or.y+.846+a*W(r),nt(c,l)+4.38),h=-Dn(u-or.y-.846,o);if(t>0&&t<Tt+.09){let d=.684*de(0,.858,t)*(1-de(1.061,Tt+.09,t)),_=Dn(c-tn.x,l-tn.z);s+=d*Dn(W(_-s),ie(_-s));let y=Dn(tn.y-u,ut(tn.x-c,tn.z-l));h+=d*Ye(-.29,ot(.86,y-h))}let f=W(Et*e),p=t-Tt,g=t-je,v=p<0?0:dt(-p*6)*W(p*32);g>0&&(v+=1.47*dt(-g*5.4)*W(g*31)),Qe.position.x=at(Qe.position.x,c,e),Qe.position.z=at(Qe.position.z,l,e),Qe.position.y=at(Qe.position.y,u+.122*v,e)+.889*f;let m=Dn(W(s-Nt),ie(s-Nt));Qe.rotation.set(at(Qe.rotation.x,h-.007*v,e),Nt+m*e,Qe.rotation.z*(1-e),"YXZ")}var Cl=new Set,Vt=document.body.classList,pt=-1,zt=!1,Ms=0,lr=0,Nt=0,ml=0,gl=0,cr=0,hr=0,wr=0,Ci=.02,Ti=null,Qt=null;var _r=!1,Qc=0,eh=0,vl=-1,fh=12;var aa=0,oa=0,Ai=()=>document.pointerLockElement===Ln,li=(i,e,t,n)=>at(i,e,1-dt(-t*n));function Nf(){Fe("state").textContent=zt?"\u52AB\u706B":"\u6708\u767D",Fe("dest").textContent="\u573A\u666F\u5207\u6362"}function th(){pt>=0&&Pf(!1),Be=He(0,0,10.36),wr=0,Ci=.018,Nt=wr,ml=Ci,ca=0,Ms=lr=cr=hr=gl=0,_r=!1,Fe("duck").textContent="\u8E72",la(),uh(!1,!0)}function la(){Cl.clear(),Ti=Qt=null,aa=oa=0,Fe("knob").style.transform="",Fe("joystick").removeAttribute("style")}function ta(i){if(Rl)return;Vt.remove("bare");let e=i==="guide"?"stats":"guide";Fe(e).hidden=!0,Fe(i).hidden=!Fe(i).hidden,Vt.toggle("menus",!Fe(i).hidden),Ai()&&!Fe(i).hidden&&document.exitPointerLock()}async function vf(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?.()}catch{}}function iv(i){Vn=i,document.querySelectorAll(".choices button").forEach((e,t)=>e.setAttribute("aria-pressed",String(t===i))),dh()}function xf(i,e){if(Ki){Uf(i*.00329,e*.00241);return}let t=Qe.fov/_l*.00208;wr-=i*t,Ci=Math.max(-1.34,Math.min(1.28,Ci-e*t))}function sv(){Vt.add("walked"),Vt.remove("menus"),Fe("guide").hidden=Fe("stats").hidden=!0,Jt.enable()}function rv(){th(),Nf(),Lt&&Vt.add("touch"),Fe("switch").onclick=gf,Fe("vantage").onclick=()=>uh(),Fe("help").onclick=()=>ta("guide"),Fe("screen").onclick=vf,Fe("sound").onclick=()=>{Jt.enable(),Jt.silence()},Fe("showStats").onclick=()=>ta("stats"),document.querySelectorAll(".choices button").forEach((t,n)=>t.onclick=()=>iv(n)),Fe("reset").onclick=()=>{th(),ta("guide")},Fe("duck").onclick=()=>{_r=!_r,Fe("duck").textContent=_r?"\u8D77":"\u8E72",Jt.enable()};let i={KeyV:()=>uh(),KeyH:()=>ta("guide"),KeyP:()=>ta("stats"),KeyF:vf,KeyR:th,KeyG:()=>{Vt.toggle("bare")},KeyT:gf,KeyM:()=>{Jt.enable(),Jt.silence()},Escape:()=>{Vt.remove("menus","bare"),Fe("stats").hidden=Fe("guide").hidden=!0}};addEventListener("keydown",t=>{if(t.altKey||t.ctrlKey||t.metaKey)return;let n=t.code;if(!t.repeat&&i[n]){i[n]();return}/^(Key[WASDC]|ShiftLeft|ShiftRight|Arrow(Up|Down|Left|Right))$/.test(n)&&(t.preventDefault(),t.repeat||(Jt.enable(),Vt.add("walked"),Cl.add(n)))}),addEventListener("keyup",t=>Cl.delete(t.code)),addEventListener("blur",la),document.addEventListener("visibilitychange",()=>{Jt.ctx&&(document.hidden?(la(),Jt.ctx.suspend().catch(()=>{})):Jt.ctx.resume().catch(()=>{}))}),document.addEventListener("pointerlockchange",()=>{Vt.toggle("playing",Ai()),Qt=null,la()}),document.addEventListener("mousemove",t=>{Ai()&&_t(t.movementX)<800&&_t(t.movementY)<800&&xf(t.movementX,t.movementY)}),Ln.addEventListener("pointerdown",t=>{if(!yh||t.button!==0)return;if(Vt.contains("menus")){Vt.remove("menus"),Fe("stats").hidden=Fe("guide").hidden=!0;return}if(sv(),Ai()){jc(t.clientX,t.clientY);return}Ln.setPointerCapture?.(t.pointerId);let n=t.clientX,s=t.clientY;if(t.pointerType==="touch"&&(Vt.add("touch"),n<.44*innerWidth&&!Ti&&!jc(n,s,!1))){Ti={id:t.pointerId,x:n,y:s};let r=Fe("joystick");r.style.left=n-r.clientWidth*.5+"px",r.style.top=s-r.clientHeight*.5+"px";return}Qt={id:t.pointerId,x:n,y:s,startX:n,startY:s,touch:t.pointerType==="touch"}}),Ln.addEventListener("pointermove",t=>{if(!Ai()){if(Ti?.id===t.pointerId){let n=t.clientX-Ti.x,s=t.clientY-Ti.y,r=Ye(41,ut(n,s));aa=n/r,oa=s/r,Fe("knob").style.transform="translate("+aa*30+"px,"+oa*30+"px)"}else if(Qt?.id===t.pointerId){let n=Qt.touch?1.97:1.55;xf((t.clientX-Qt.x)*n,(t.clientY-Qt.y)*n),Qt.x=t.clientX,Qt.y=t.clientY}}});let e=t=>{if(t.pointerId===Ti?.id&&(aa=oa=0,Ti=null,Fe("knob").style.transform="",Fe("joystick").removeAttribute("style")),Qt?.id===t.pointerId){let n=t.type==="pointerup"&&ut(Qt.x-Qt.startX,Qt.y-Qt.startY)<6;if(n&&jc(t.clientX,t.clientY)){Qt=null;return}if(n&&!Qt.touch&&!Ai()&&!Ki)try{Ln.requestPointerLock?.()?.catch?.(()=>{})}catch{}Qt=null}};Ln.addEventListener("pointerup",e),Ln.addEventListener("pointercancel",e),Ln.addEventListener("wheel",t=>{if(t.preventDefault(),Ki){Df(t.deltaY*.00124);return}ca=ot(34,Ye(-10,ca-t.deltaY*.032))},{passive:!1}),Ln.addEventListener("contextmenu",t=>t.preventDefault()),Ln.addEventListener("webglcontextlost",t=>{t.preventDefault(),Fe("fault").hidden=!1})}function av(){for(let i=0;i<2;i++){for(let[t,n,s]of ma){let r=Be.x-t,a=Be.z-n,o=ut(r,a);o<s+.18&&o>1e-4&&(Be.x=t+r/o*(s+.18),Be.z=n+a/o*(s+.18))}if(pt<0?zt:zt||Rl)for(let t of Zi){if(pt>=0&&(zt?pt>ch(t)+.14:pt<ch(t)+.14))continue;let[n,s,r]=t,a=Be.x-n,o=Be.z-s,c=ut(a,o);if(bl.has(t))if(c>r+.19)bl.delete(t);else continue;c<r+.18&&c>1e-4&&(Be.x=n+a/c*(r+.18),Be.z=s+o/c*(r+.18))}let e=$n(Be.x,Be.z);e>.935&&(Be.x*=.935/e,Be.z=(Be.z+17.4)*.935/e-17.4)}}function nh(i){qt+=i,se.clock.value=qt,se.windTime.value+=i*(1+.267*se.war.value),se.waveAge.value=ot(60,se.waveAge.value+i),If(i);let e=j=>Number(Cl.has(j)),t=e("KeyD")-e("KeyA")+aa,n=e("KeyS")-e("KeyW")+oa,s=_r||e("KeyC");Ki?(Uf((t+e("ArrowRight")-e("ArrowLeft"))*i*1.027,(e("ArrowUp")-e("ArrowDown"))*i*.75),Df(n*i*.694),t=n=0,s=!1):(wr+=(e("ArrowLeft")-e("ArrowRight"))*i*1.95,Ci=ot(1.28,Ye(-1.34,Ci+(e("ArrowUp")-e("ArrowDown"))*i*1.28)),Nt=li(Nt,wr,23,i),ml=li(ml,Ci,23,i));let r=ut(t,n),a=Ye(1,r),o=e("ShiftLeft")||e("ShiftRight")||Ti&&r>.9,c=(s?.904:o?3.77:1.85)/a,l=(t*ie(Nt)+n*W(Nt))*c,u=(n*ie(Nt)-t*W(Nt))*c;cr=li(cr,l,11,i),hr=li(hr,u,11,i);let h=Be.x,f=Be.z,p=pt-je-br(Be.x,Be.z),g=pt>=0&&p>0?.58*dt(-p*5.37)*ot(1,13/Ye(Sr,.1))/Ye(1,Sr):0;Be.x+=i*(cr+g*(h-mn.x)),Be.z+=i*(hr+g*(f-mn.z)),av();let v=ut(Be.x-h,Be.z-f),m=pa(ut(cr,hr)/1.65);lr=li(lr,m,12,i);let d=Ms;Ms+=ot(v,i*ut(cr,hr))/(s?.55:o?1.05:.785),v<.24&&Ct(Ms+.59)>Ct(d+.59)&&Jt.step(ws(Be.x,Be.z),o,s),gl=li(gl,s?.659:0,9,i);let _=W(Ms*Et)*.028*lr,y=nt(Be.x,Be.z)+s1(Be.x,Be.z)+1.585-gl-ie(ft*Ms)*lr*(o?.037:.022)+W(qt*1.65)*.003,x=pt,T=se.meteorLight.value;zt&&x<0&&qt>=fh&&(vl=qt,fh=qt+C(12.8,23.2),Jt.play("thunder",.13,1.34,5.1,.57,.94,-.21,1.85,.1));let E=qt-vl;se.bolt.value=vl<0?0:.473*dt(-E*10)+.27*dt(-_t(E-.213)*28);let A=x<je?0:dt(-_t(x-je-.052-br(Be.x,Be.z))*7.1),I=x-Tt,M=x-je,b=j=>j<0?0:dt(-j*6.07)*W(j*31.4),R=b(I),D=b(M),N=A*.54+T*(.049+.16*se.charge.value)+.773*_t(R)+1.12*_t(D),O=de(.164,2.64,I)*(1-de(-.012,.041,M)),k=O*O*(.64*W(69*qt)+.36*W(42.3*qt))*(1-de(-.26,-.115,M)),H=Ye(25,_l-ca+T*.91-2.71*A+(I<0?0:2.978*dt(-I*7.52))-O*10.19+(M<0?0:17.16*dt(-M*4.27))),Z=Qe.fov;Qe.fov=li(Qe.fov,H,M>0&&M<.22?21:10,i),_t(Qe.fov-Z)>1e-4&&Qe.updateProjectionMatrix(),Qe.position.set(Be.x+ie(Nt)*_,y+N*.016*W(qt*33),Be.z-W(Nt)*_),Qe.rotation.set(ml+lr*.002*W(ft*Ms)+N*.006*W(qt*32.13)-R*.021+D*.064+k*.005,Nt+.004*N*W(qt*28.8),-_*.158+.005*N*ie(qt*27)+.004*k,"YXZ"),nv(i),se.player.value.copy(Be),Jt.levels(),eh++;let V=performance.now();V-Qc>598&&(Fe("fps").textContent=Math.round(1e3*eh/(V-Qc))+" fps",Fe("res").textContent=Ln.width+" \xD7 "+Ln.height,eh=0,Qc=V)}var da=!1,Ny=Fe("load"),yh=!1;function Ff(i){ASHINA.progress(i)}async function oi(i){Ff(i),await new Promise(e=>setTimeout(e,8))}function dh(){let i=innerWidth,e=innerHeight,t=i*e,n=ot(6144,Ut.capabilities.maxTextureSize),s=Yc(3840*2160/t),r=Vn===0?ot(da?.68:Lt?1.26:1.59,devicePixelRatio,Yc((da?594e3:Lt?134e4:538e4)/t)):[1,.68,1,1.48*devicePixelRatio,s][Vn];Vn===3&&(r=ot(r,Yc(5832e3/t))),r=ot(r,n/Ye(i,e),s);let a=Ye(16,Math.round(i*r)),o=Ye(16,Math.round(e*r));Qe.aspect=i/e,_l=ot(78,Ye(54,68-(Qe.aspect-1)*10.2)),Qe.fov=_l,Qe.updateProjectionMatrix(),Ut.setSize(a,o,!1),ph.resize(a,o),se.quality.value=Vn===1?0:Vn===4?2:1,Fe("res").textContent=a+" \xD7 "+o}function cl(){for(let i of ji)i();for(let i=0;i<Yi.length;i++){let e=qt*6+i*51;se.flames.value[i].w=Yi[i][3]*(.62+.078*W(e)+.055*W(e*1.72))*rh(Yi[i][0],Yi[i][2])}for(let i=0;i<Xi.length;i++)se.lamps.value[i].w=Xi[i][3]*(.094+.008*W(3.4*qt+i))*(1-rh(Xi[i][0],Xi[i][2]));ph.render()}function ov(i){console.error(i),Fe("fault").hidden=!1,Fe("loading").hidden=!0}async function lv(){await oi(3),Ut=new sl({canvas:Ln,powerPreference:"high-performance",antialias:!1,alpha:!1,preserveDrawingBuffer:!1}),Ut.outputColorSpace=xi;let i=Ut.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");da=e&&/SwiftShader|llvmpipe|software|Microsoft Basic/i.test(i.getParameter(e.UNMASKED_RENDERER_WEBGL));let t=0,n=Object.keys(MEDIA).filter(o=>o[0]!=="_");await Promise.all(n.map(async o=>{await t1(o),Ff(4+32*++t/n.length)})),n1(),r1(),await oi(40),se.contact=Ee(null),p1(),await oi(52),M1(),S1(),m1(),g1(),await oi(63),E1(),await oi(73);let s=L1();await oi(79),O1(),k1(),Z1(),H1(),X1(),l1(),await oi(83),tv(),dh(),Qe.rotation.order="YXZ",rv(),await oi(88),nh(0),zt=!0,se.war.value=1,se.radiusM.value=1.4,se.phase.value=Tt-.39,tn.set(1,3,-2),se.ascent.value.set(.64,.52,-1),cl(),se.phase.value=je+.32,se.radiusM.value=0,se.ripple.value=2.79,tn.set(0,0,0),cl(),se.phase.value=-1,se.ripple.value=-1,await oi(95),zt=!1,se.war.value=0,nh(0),cl(),await oi(100),document.body.classList.add("ready"),yh=!0,ASHINA.details((o,c)=>{let l=yr[o];l.dispose(),l.image=c,l.needsUpdate=!0}),addEventListener("resize",dh);let r=performance.now();function a(o){let c=ot((o-r)/1e3,.069);r=o,document.hidden||(nh(Ye(c,0)),cl()),requestAnimationFrame(a)}requestAnimationFrame(a)}lv().catch(ov);})();
