var U$="172";var X$=0,tQ=1,H$=2;var eQ=1,S7=2,C9=3,n6=0,Z9=1,b8=2,t9=0,yJ=1,JK=2,QK=3,KK=4,q$=5,s6=100,N$=101,E$=102,G$=103,D$=104,O$=200,V$=201,R$=202,F$=203,L$=204,_$=205,B$=206,I$=207,M$=208,A$=209,k$=210,C$=211,P$=212,T$=213,z$=214,j7=0,v7=1,f7=2,bJ=3,y7=4,b7=5,h7=6,x7=7,w$=0,S$=1,j$=2,g9=0,v$=1,f$=2,y$=3,g7=4,b$=5,h$=6,x$=7;var i6=301,N6=302,p7=303,m7=304,hJ=306,o6=1000,g$=1001,p$=1002,a6=1003,m$=1004;var xJ=1005;var E6=1006,u7=1007;var r6=1008;var e9=1009,u$=1010,l$=1011,gJ=1012,ZK=1013,t6=1014,J6=1015,pJ=1016,$K=1017,WK=1018,e6=1020,d$=35902,c$=1021,n$=1022,P9=1023,s$=1024,i$=1025,l7=1026,mJ=1027,o$=1028,YK=1029,a$=1030,UK=1031;var XK=1033,d7=33776,c7=33777,n7=33778,s7=33779,HK=35840,qK=35841,NK=35842,EK=35843,GK=36196,DK=37492,OK=37496,VK=37808,RK=37809,FK=37810,LK=37811,_K=37812,BK=37813,IK=37814,MK=37815,AK=37816,kK=37817,CK=37818,PK=37819,TK=37820,zK=37821,i7=36492,wK=36494,SK=36495,r$=36283,jK=36284,vK=36285,fK=36286;var t$=3201;var e$=0,JW=1,G6="",JJ="srgb",uJ="srgb-linear",yK="linear",j8="srgb";var QW=512,KW=513,ZW=514,bK=515,$W=516,WW=517,YW=518,UW=519;var hK="300 es",XW=2000;class Q6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let K=this._listeners;if(K[J]===void 0)K[J]=[];if(K[J].indexOf(Q)===-1)K[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let K=this._listeners;return K[J]!==void 0&&K[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let $=Z.indexOf(Q);if($!==-1)Z.splice($,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let K=this._listeners[J.type];if(K!==void 0){J.target=this;let Z=K.slice(0);for(let $=0,W=Z.length;$<W;$++)Z[$].call(this,J);J.target=null}}}var J9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],SZ=1234567,wJ=Math.PI/180,c6=180/Math.PI;function QJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,K=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(J9[J&255]+J9[J>>8&255]+J9[J>>16&255]+J9[J>>24&255]+"-"+J9[Q&255]+J9[Q>>8&255]+"-"+J9[Q>>16&15|64]+J9[Q>>24&255]+"-"+J9[K&63|128]+J9[K>>8&255]+"-"+J9[K>>16&255]+J9[K>>24&255]+J9[Z&255]+J9[Z>>8&255]+J9[Z>>16&255]+J9[Z>>24&255]).toLowerCase()}function H8(J,Q,K){return Math.max(Q,Math.min(K,J))}function xK(J,Q){return(J%Q+Q)%Q}function IY(J,Q,K,Z,$){return Z+(J-Q)*($-Z)/(K-Q)}function MY(J,Q,K){if(J!==Q)return(K-J)/(Q-J);else return 0}function SJ(J,Q,K){return(1-K)*J+K*Q}function AY(J,Q,K,Z){return SJ(J,Q,1-Math.exp(-K*Z))}function kY(J,Q=1){return Q-Math.abs(xK(J,Q*2)-Q)}function CY(J,Q,K){if(J<=Q)return 0;if(J>=K)return 1;return J=(J-Q)/(K-Q),J*J*(3-2*J)}function PY(J,Q,K){if(J<=Q)return 0;if(J>=K)return 1;return J=(J-Q)/(K-Q),J*J*J*(J*(J*6-15)+10)}function TY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function zY(J,Q){return J+Math.random()*(Q-J)}function wY(J){return J*(0.5-Math.random())}function SY(J){if(J!==void 0)SZ=J;let Q=SZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function jY(J){return J*wJ}function vY(J){return J*c6}function fY(J){return(J&J-1)===0&&J!==0}function yY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function bY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function hY(J,Q,K,Z,$){let{cos:W,sin:U}=Math,Y=W(K/2),q=U(K/2),H=W((Q+Z)/2),N=U((Q+Z)/2),X=W((Q-Z)/2),D=U((Q-Z)/2),O=W((Z-Q)/2),V=U((Z-Q)/2);switch($){case"XYX":J.set(Y*N,q*X,q*D,Y*H);break;case"YZY":J.set(q*D,Y*N,q*X,Y*H);break;case"ZXZ":J.set(q*X,q*D,Y*N,Y*H);break;case"XZX":J.set(Y*N,q*V,q*O,Y*H);break;case"YXY":J.set(q*O,Y*N,q*V,Y*H);break;case"ZYZ":J.set(q*V,q*O,Y*N,Y*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+$)}}function l6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function Y9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var E8={DEG2RAD:wJ,RAD2DEG:c6,generateUUID:QJ,clamp:H8,euclideanModulo:xK,mapLinear:IY,inverseLerp:MY,lerp:SJ,damp:AY,pingpong:kY,smoothstep:CY,smootherstep:PY,randInt:TY,randFloat:zY,randFloatSpread:wY,seededRandom:SY,degToRad:jY,radToDeg:vY,isPowerOfTwo:fY,ceilPowerOfTwo:yY,floorPowerOfTwo:bY,setQuaternionFromProperEuler:hY,normalize:Y9,denormalize:l6};class g0{constructor(J=0,Q=0){g0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,K=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*K+Z[6],this.y=Z[1]*Q+Z[4]*K+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=H8(this.x,J.x,Q.x),this.y=H8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=H8(this.x,J,Q),this.y=H8(this.y,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(H8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(H8(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y;return Q*Q+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let K=Math.cos(Q),Z=Math.sin(Q),$=this.x-J.x,W=this.y-J.y;return this.x=$*K-W*Z+J.x,this.y=$*Z+W*K+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class X8{constructor(J,Q,K,Z,$,W,U,Y,q){if(X8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,K,Z,$,W,U,Y,q)}set(J,Q,K,Z,$,W,U,Y,q){let H=this.elements;return H[0]=J,H[1]=Z,H[2]=U,H[3]=Q,H[4]=$,H[5]=Y,H[6]=K,H[7]=W,H[8]=q,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],this}extractBasis(J,Q,K){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),K.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,Z=Q.elements,$=this.elements,W=K[0],U=K[3],Y=K[6],q=K[1],H=K[4],N=K[7],X=K[2],D=K[5],O=K[8],V=Z[0],F=Z[3],G=Z[6],E=Z[1],_=Z[4],R=Z[7],L=Z[2],A=Z[5],M=Z[8];return $[0]=W*V+U*E+Y*L,$[3]=W*F+U*_+Y*A,$[6]=W*G+U*R+Y*M,$[1]=q*V+H*E+N*L,$[4]=q*F+H*_+N*A,$[7]=q*G+H*R+N*M,$[2]=X*V+D*E+O*L,$[5]=X*F+D*_+O*A,$[8]=X*G+D*R+O*M,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],U=J[5],Y=J[6],q=J[7],H=J[8];return Q*W*H-Q*U*q-K*$*H+K*U*Y+Z*$*q-Z*W*Y}invert(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],U=J[5],Y=J[6],q=J[7],H=J[8],N=H*W-U*q,X=U*Y-H*$,D=q*$-W*Y,O=Q*N+K*X+Z*D;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/O;return J[0]=N*V,J[1]=(Z*q-H*K)*V,J[2]=(U*K-Z*W)*V,J[3]=X*V,J[4]=(H*Q-Z*Y)*V,J[5]=(Z*$-U*Q)*V,J[6]=D*V,J[7]=(K*Y-q*Q)*V,J[8]=(W*Q-K*$)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,K,Z,$,W,U){let Y=Math.cos($),q=Math.sin($);return this.set(K*Y,K*q,-K*(Y*W+q*U)+W+J,-Z*q,Z*Y,-Z*(-q*W+Y*U)+U+Q,0,0,1),this}scale(J,Q){return this.premultiply(kQ.makeScale(J,Q)),this}rotate(J){return this.premultiply(kQ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(kQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,K,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,K=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==K[Z])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<9;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var kQ=new X8;function gK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function fJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function HW(){let J=fJ("canvas");return J.style.display="block",J}var jZ={};function D6(J){if(J in jZ)return;jZ[J]=!0,console.warn(J)}function qW(J,Q,K){return new Promise(function(Z,$){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:$();break;case J.TIMEOUT_EXPIRED:setTimeout(W,K);break;default:Z()}}setTimeout(W,K)})}function NW(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function EW(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var vZ=new X8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),fZ=new X8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function xY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,W,U){if(this.enabled===!1||W===U||!W||!U)return $;if(this.spaces[W].transfer==="srgb")$.r=x9($.r),$.g=x9($.g),$.b=x9($.b);if(this.spaces[W].primaries!==this.spaces[U].primaries)$.applyMatrix3(this.spaces[W].toXYZ),$.applyMatrix3(this.spaces[U].fromXYZ);if(this.spaces[U].transfer==="srgb")$.r=d6($.r),$.g=d6($.g),$.b=d6($.b);return $},fromWorkingColorSpace:function($,W){return this.convert($,this.workingColorSpace,W)},toWorkingColorSpace:function($,W){return this.convert($,W,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,W=this.workingColorSpace){return $.fromArray(this.spaces[W].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,W,U){return $.copy(this.spaces[W].toXYZ).multiply(this.spaces[U].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],K=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:vZ,fromXYZ:fZ,luminanceCoefficients:K,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:vZ,fromXYZ:fZ,luminanceCoefficients:K,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var _8=xY();function x9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function d6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var w6;class pK{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(w6===void 0)w6=fJ("canvas");w6.width=J.width,w6.height=J.height;let K=w6.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);Q=w6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=fJ("canvas");Q.width=J.width,Q.height=J.height;let K=Q.getContext("2d");K.drawImage(J,0,0,J.width,J.height);let Z=K.getImageData(0,0,J.width,J.height),$=Z.data;for(let W=0;W<$.length;W++)$[W]=x9($[W]/255)*255;return K.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let K=0;K<Q.length;K++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[K]=Math.floor(x9(Q[K]/255)*255);else Q[K]=x9(Q[K]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var gY=0;class o7{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gY++}),this.uuid=QJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let K={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let $;if(Array.isArray(Z)){$=[];for(let W=0,U=Z.length;W<U;W++)if(Z[W].isDataTexture)$.push(CQ(Z[W].image));else $.push(CQ(Z[W]))}else $=CQ(Z);K.url=$}if(!Q)J.images[this.uuid]=K;return K}}function CQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return pK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var pY=0;class a8 extends Q6{constructor(J=a8.DEFAULT_IMAGE,Q=a8.DEFAULT_MAPPING,K=1001,Z=1001,$=1006,W=1008,U=1023,Y=1009,q=a8.DEFAULT_ANISOTROPY,H=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:pY++}),this.uuid=QJ(),this.name="",this.source=new o7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=K,this.wrapT=Z,this.magFilter=$,this.minFilter=W,this.anisotropy=q,this.format=U,this.internalFormat=null,this.type=Y,this.offset=new g0(0,0),this.repeat=new g0(1,1),this.center=new g0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=H,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let K={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)K.userData=this.userData;if(!Q)J.textures[this.uuid]=K;return K}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}a8.DEFAULT_IMAGE=null;a8.DEFAULT_MAPPING=300;a8.DEFAULT_ANISOTROPY=1;class P8{constructor(J=0,Q=0,K=0,Z=1){P8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=K,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,K,Z){return this.x=J,this.y=Q,this.z=K,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,K=this.y,Z=this.z,$=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*K+W[8]*Z+W[12]*$,this.y=W[1]*Q+W[5]*K+W[9]*Z+W[13]*$,this.z=W[2]*Q+W[6]*K+W[10]*Z+W[14]*$,this.w=W[3]*Q+W[7]*K+W[11]*Z+W[15]*$,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,K,Z,$,W=0.01,U=0.1,Y=J.elements,q=Y[0],H=Y[4],N=Y[8],X=Y[1],D=Y[5],O=Y[9],V=Y[2],F=Y[6],G=Y[10];if(Math.abs(H-X)<0.01&&Math.abs(N-V)<0.01&&Math.abs(O-F)<0.01){if(Math.abs(H+X)<0.1&&Math.abs(N+V)<0.1&&Math.abs(O+F)<0.1&&Math.abs(q+D+G-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let _=(q+1)/2,R=(D+1)/2,L=(G+1)/2,A=(H+X)/4,M=(N+V)/4,C=(O+F)/4;if(_>R&&_>L)if(_<0.01)K=0,Z=0.707106781,$=0.707106781;else K=Math.sqrt(_),Z=A/K,$=M/K;else if(R>L)if(R<0.01)K=0.707106781,Z=0,$=0.707106781;else Z=Math.sqrt(R),K=A/Z,$=C/Z;else if(L<0.01)K=0.707106781,Z=0.707106781,$=0;else $=Math.sqrt(L),K=M/$,Z=C/$;return this.set(K,Z,$,Q),this}let E=Math.sqrt((F-O)*(F-O)+(N-V)*(N-V)+(X-H)*(X-H));if(Math.abs(E)<0.001)E=1;return this.x=(F-O)/E,this.y=(N-V)/E,this.z=(X-H)/E,this.w=Math.acos((q+D+G-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=H8(this.x,J.x,Q.x),this.y=H8(this.y,J.y,Q.y),this.z=H8(this.z,J.z,Q.z),this.w=H8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=H8(this.x,J,Q),this.y=H8(this.y,J,Q),this.z=H8(this.z,J,Q),this.w=H8(this.w,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(H8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this.w=J.w+(Q.w-J.w)*K,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mK extends Q6{constructor(J=1,Q=1,K={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new P8(0,0,J,Q),this.scissorTest=!1,this.viewport=new P8(0,0,J,Q);let Z={width:J,height:Q,depth:1};K=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},K);let $=new a8(Z,K.mapping,K.wrapS,K.wrapT,K.magFilter,K.minFilter,K.format,K.type,K.anisotropy,K.colorSpace);$.flipY=!1,$.generateMipmaps=K.generateMipmaps,$.internalFormat=K.internalFormat,this.textures=[];let W=K.count;for(let U=0;U<W;U++)this.textures[U]=$.clone(),this.textures[U].isRenderTargetTexture=!0,this.textures[U].renderTarget=this;this.depthBuffer=K.depthBuffer,this.stencilBuffer=K.stencilBuffer,this.resolveDepthBuffer=K.resolveDepthBuffer,this.resolveStencilBuffer=K.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=K.depthTexture,this.samples=K.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,K=1){if(this.width!==J||this.height!==Q||this.depth!==K){this.width=J,this.height=Q,this.depth=K;for(let Z=0,$=this.textures.length;Z<$;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=K;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let K=0,Z=J.textures.length;K<Z;K++)this.textures[K]=J.textures[K].clone(),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new o7(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class p9 extends mK{constructor(J=1,Q=1,K={}){super(J,Q,K);this.isWebGLRenderTarget=!0}}class a7 extends a8{constructor(J=null,Q=1,K=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:K,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class uK extends a8{constructor(J=null,Q=1,K=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:K,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class K6{constructor(J=0,Q=0,K=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=K,this._w=Z}static slerpFlat(J,Q,K,Z,$,W,U){let Y=K[Z+0],q=K[Z+1],H=K[Z+2],N=K[Z+3],X=$[W+0],D=$[W+1],O=$[W+2],V=$[W+3];if(U===0){J[Q+0]=Y,J[Q+1]=q,J[Q+2]=H,J[Q+3]=N;return}if(U===1){J[Q+0]=X,J[Q+1]=D,J[Q+2]=O,J[Q+3]=V;return}if(N!==V||Y!==X||q!==D||H!==O){let F=1-U,G=Y*X+q*D+H*O+N*V,E=G>=0?1:-1,_=1-G*G;if(_>Number.EPSILON){let L=Math.sqrt(_),A=Math.atan2(L,G*E);F=Math.sin(F*A)/L,U=Math.sin(U*A)/L}let R=U*E;if(Y=Y*F+X*R,q=q*F+D*R,H=H*F+O*R,N=N*F+V*R,F===1-U){let L=1/Math.sqrt(Y*Y+q*q+H*H+N*N);Y*=L,q*=L,H*=L,N*=L}}J[Q]=Y,J[Q+1]=q,J[Q+2]=H,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,K,Z,$,W){let U=K[Z],Y=K[Z+1],q=K[Z+2],H=K[Z+3],N=$[W],X=$[W+1],D=$[W+2],O=$[W+3];return J[Q]=U*O+H*N+Y*D-q*X,J[Q+1]=Y*O+H*X+q*N-U*D,J[Q+2]=q*O+H*D+U*X-Y*N,J[Q+3]=H*O-U*N-Y*X-q*D,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,K,Z){return this._x=J,this._y=Q,this._z=K,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:K,_y:Z,_z:$,_order:W}=J,U=Math.cos,Y=Math.sin,q=U(K/2),H=U(Z/2),N=U($/2),X=Y(K/2),D=Y(Z/2),O=Y($/2);switch(W){case"XYZ":this._x=X*H*N+q*D*O,this._y=q*D*N-X*H*O,this._z=q*H*O+X*D*N,this._w=q*H*N-X*D*O;break;case"YXZ":this._x=X*H*N+q*D*O,this._y=q*D*N-X*H*O,this._z=q*H*O-X*D*N,this._w=q*H*N+X*D*O;break;case"ZXY":this._x=X*H*N-q*D*O,this._y=q*D*N+X*H*O,this._z=q*H*O+X*D*N,this._w=q*H*N-X*D*O;break;case"ZYX":this._x=X*H*N-q*D*O,this._y=q*D*N+X*H*O,this._z=q*H*O-X*D*N,this._w=q*H*N+X*D*O;break;case"YZX":this._x=X*H*N+q*D*O,this._y=q*D*N+X*H*O,this._z=q*H*O-X*D*N,this._w=q*H*N-X*D*O;break;case"XZY":this._x=X*H*N-q*D*O,this._y=q*D*N-X*H*O,this._z=q*H*O+X*D*N,this._w=q*H*N+X*D*O;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let K=Q/2,Z=Math.sin(K);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos(K),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,K=Q[0],Z=Q[4],$=Q[8],W=Q[1],U=Q[5],Y=Q[9],q=Q[2],H=Q[6],N=Q[10],X=K+U+N;if(X>0){let D=0.5/Math.sqrt(X+1);this._w=0.25/D,this._x=(H-Y)*D,this._y=($-q)*D,this._z=(W-Z)*D}else if(K>U&&K>N){let D=2*Math.sqrt(1+K-U-N);this._w=(H-Y)/D,this._x=0.25*D,this._y=(Z+W)/D,this._z=($+q)/D}else if(U>N){let D=2*Math.sqrt(1+U-K-N);this._w=($-q)/D,this._x=(Z+W)/D,this._y=0.25*D,this._z=(Y+H)/D}else{let D=2*Math.sqrt(1+N-K-U);this._w=(W-Z)/D,this._x=($+q)/D,this._y=(Y+H)/D,this._z=0.25*D}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let K=J.dot(Q)+1;if(K<Number.EPSILON)if(K=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=K;else this._x=0,this._y=-J.z,this._z=J.y,this._w=K;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=K;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(H8(this.dot(J),-1,1)))}rotateTowards(J,Q){let K=this.angleTo(J);if(K===0)return this;let Z=Math.min(1,Q/K);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:K,_y:Z,_z:$,_w:W}=J,U=Q._x,Y=Q._y,q=Q._z,H=Q._w;return this._x=K*H+W*U+Z*q-$*Y,this._y=Z*H+W*Y+$*U-K*q,this._z=$*H+W*q+K*Y-Z*U,this._w=W*H-K*U-Z*Y-$*q,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let K=this._x,Z=this._y,$=this._z,W=this._w,U=W*J._w+K*J._x+Z*J._y+$*J._z;if(U<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,U=-U;else this.copy(J);if(U>=1)return this._w=W,this._x=K,this._y=Z,this._z=$,this;let Y=1-U*U;if(Y<=Number.EPSILON){let D=1-Q;return this._w=D*W+Q*this._w,this._x=D*K+Q*this._x,this._y=D*Z+Q*this._y,this._z=D*$+Q*this._z,this.normalize(),this}let q=Math.sqrt(Y),H=Math.atan2(q,U),N=Math.sin((1-Q)*H)/q,X=Math.sin(Q*H)/q;return this._w=W*N+this._w*X,this._x=K*N+this._x*X,this._y=Z*N+this._y*X,this._z=$*N+this._z*X,this._onChangeCallback(),this}slerpQuaternions(J,Q,K){return this.copy(J).slerp(Q,K)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),K=Math.random(),Z=Math.sqrt(1-K),$=Math.sqrt(K);return this.set(Z*Math.sin(J),Z*Math.cos(J),$*Math.sin(Q),$*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(J=0,Q=0,K=0){T.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=K}set(J,Q,K){if(K===void 0)K=this.z;return this.x=J,this.y=Q,this.z=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(yZ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(yZ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements;return this.x=$[0]*Q+$[3]*K+$[6]*Z,this.y=$[1]*Q+$[4]*K+$[7]*Z,this.z=$[2]*Q+$[5]*K+$[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements,W=1/($[3]*Q+$[7]*K+$[11]*Z+$[15]);return this.x=($[0]*Q+$[4]*K+$[8]*Z+$[12])*W,this.y=($[1]*Q+$[5]*K+$[9]*Z+$[13])*W,this.z=($[2]*Q+$[6]*K+$[10]*Z+$[14])*W,this}applyQuaternion(J){let Q=this.x,K=this.y,Z=this.z,$=J.x,W=J.y,U=J.z,Y=J.w,q=2*(W*Z-U*K),H=2*(U*Q-$*Z),N=2*($*K-W*Q);return this.x=Q+Y*q+W*N-U*H,this.y=K+Y*H+U*q-$*N,this.z=Z+Y*N+$*H-W*q,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements;return this.x=$[0]*Q+$[4]*K+$[8]*Z,this.y=$[1]*Q+$[5]*K+$[9]*Z,this.z=$[2]*Q+$[6]*K+$[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=H8(this.x,J.x,Q.x),this.y=H8(this.y,J.y,Q.y),this.z=H8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=H8(this.x,J,Q),this.y=H8(this.y,J,Q),this.z=H8(this.z,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(H8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:K,y:Z,z:$}=J,W=Q.x,U=Q.y,Y=Q.z;return this.x=Z*Y-$*U,this.y=$*W-K*Y,this.z=K*U-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let K=J.dot(this)/Q;return this.copy(J).multiplyScalar(K)}projectOnPlane(J){return PQ.copy(this).projectOnVector(J),this.sub(PQ)}reflect(J){return this.sub(PQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(H8(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y,Z=this.z-J.z;return Q*Q+K*K+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,K){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin(K),this.y=Math.cos(Q)*J,this.z=Z*Math.cos(K),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,K){return this.x=J*Math.sin(Q),this.y=K,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),K=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=K,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,K=Math.sqrt(1-Q*Q);return this.x=K*Math.cos(J),this.y=Q,this.z=K*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var PQ=new T,yZ=new K6;class m9{constructor(J=new T(1/0,1/0,1/0),Q=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q+=3)this.expandByPoint(_9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,K=J.count;Q<K;Q++)this.expandByPoint(_9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let K=_9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(K),this.max.copy(J).add(K),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let K=J.geometry;if(K!==void 0){let $=K.getAttribute("position");if(Q===!0&&$!==void 0&&J.isInstancedMesh!==!0)for(let W=0,U=$.count;W<U;W++){if(J.isMesh===!0)J.getVertexPosition(W,_9);else _9.fromBufferAttribute($,W);_9.applyMatrix4(J.matrixWorld),this.expandByPoint(_9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();$7.copy(J.boundingBox)}else{if(K.boundingBox===null)K.computeBoundingBox();$7.copy(K.boundingBox)}$7.applyMatrix4(J.matrixWorld),this.union($7)}}let Z=J.children;for(let $=0,W=Z.length;$<W;$++)this.expandByObject(Z[$],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,_9),_9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,K;if(J.normal.x>0)Q=J.normal.x*this.min.x,K=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,K=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,K+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,K+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,K+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,K+=J.normal.z*this.min.z;return Q<=-J.constant&&K>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(IJ),W7.subVectors(this.max,IJ),S6.subVectors(J.a,IJ),j6.subVectors(J.b,IJ),v6.subVectors(J.c,IJ),n9.subVectors(j6,S6),s9.subVectors(v6,j6),U6.subVectors(S6,v6);let Q=[0,-n9.z,n9.y,0,-s9.z,s9.y,0,-U6.z,U6.y,n9.z,0,-n9.x,s9.z,0,-s9.x,U6.z,0,-U6.x,-n9.y,n9.x,0,-s9.y,s9.x,0,-U6.y,U6.x,0];if(!TQ(Q,S6,j6,v6,W7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!TQ(Q,S6,j6,v6,W7))return!1;return Y7.crossVectors(n9,s9),Q=[Y7.x,Y7.y,Y7.z],TQ(Q,S6,j6,v6,W7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,_9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(_9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return j9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),j9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),j9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),j9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),j9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),j9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),j9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),j9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(j9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var j9=[new T,new T,new T,new T,new T,new T,new T,new T],_9=new T,$7=new m9,S6=new T,j6=new T,v6=new T,n9=new T,s9=new T,U6=new T,IJ=new T,W7=new T,Y7=new T,X6=new T;function TQ(J,Q,K,Z,$){for(let W=0,U=J.length-3;W<=U;W+=3){X6.fromArray(J,W);let Y=$.x*Math.abs(X6.x)+$.y*Math.abs(X6.y)+$.z*Math.abs(X6.z),q=Q.dot(X6),H=K.dot(X6),N=Z.dot(X6);if(Math.max(-Math.max(q,H,N),Math.min(q,H,N))>Y)return!1}return!0}var mY=new m9,MJ=new T,zQ=new T;class u9{constructor(J=new T,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let K=this.center;if(Q!==void 0)K.copy(Q);else mY.setFromPoints(J).getCenter(K);let Z=0;for(let $=0,W=J.length;$<W;$++)Z=Math.max(Z,K.distanceToSquared(J[$]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let K=this.center.distanceToSquared(J);if(Q.copy(J),K>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;MJ.subVectors(J,this.center);let Q=MJ.lengthSq();if(Q>this.radius*this.radius){let K=Math.sqrt(Q),Z=(K-this.radius)*0.5;this.center.addScaledVector(MJ,Z/K),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else zQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(MJ.copy(J.center).add(zQ)),this.expandByPoint(MJ.copy(J.center).sub(zQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var v9=new T,wQ=new T,U7=new T,i9=new T,SQ=new T,X7=new T,jQ=new T;class lJ{constructor(J=new T,Q=new T(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,v9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let K=Q.dot(this.direction);if(K<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,K)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=v9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return v9.copy(this.origin).addScaledVector(this.direction,Q),v9.distanceToSquared(J)}distanceSqToSegment(J,Q,K,Z){wQ.copy(J).add(Q).multiplyScalar(0.5),U7.copy(Q).sub(J).normalize(),i9.copy(this.origin).sub(wQ);let $=J.distanceTo(Q)*0.5,W=-this.direction.dot(U7),U=i9.dot(this.direction),Y=-i9.dot(U7),q=i9.lengthSq(),H=Math.abs(1-W*W),N,X,D,O;if(H>0)if(N=W*Y-U,X=W*U-Y,O=$*H,N>=0)if(X>=-O)if(X<=O){let V=1/H;N*=V,X*=V,D=N*(N+W*X+2*U)+X*(W*N+X+2*Y)+q}else X=$,N=Math.max(0,-(W*X+U)),D=-N*N+X*(X+2*Y)+q;else X=-$,N=Math.max(0,-(W*X+U)),D=-N*N+X*(X+2*Y)+q;else if(X<=-O)N=Math.max(0,-(-W*$+U)),X=N>0?-$:Math.min(Math.max(-$,-Y),$),D=-N*N+X*(X+2*Y)+q;else if(X<=O)N=0,X=Math.min(Math.max(-$,-Y),$),D=X*(X+2*Y)+q;else N=Math.max(0,-(W*$+U)),X=N>0?$:Math.min(Math.max(-$,-Y),$),D=-N*N+X*(X+2*Y)+q;else X=W>0?-$:$,N=Math.max(0,-(W*X+U)),D=-N*N+X*(X+2*Y)+q;if(K)K.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(wQ).addScaledVector(U7,X);return D}intersectSphere(J,Q){v9.subVectors(J.center,this.origin);let K=v9.dot(this.direction),Z=v9.dot(v9)-K*K,$=J.radius*J.radius;if(Z>$)return null;let W=Math.sqrt($-Z),U=K-W,Y=K+W;if(Y<0)return null;if(U<0)return this.at(Y,Q);return this.at(U,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let K=-(this.origin.dot(J.normal)+J.constant)/Q;return K>=0?K:null}intersectPlane(J,Q){let K=this.distanceToPlane(J);if(K===null)return null;return this.at(K,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let K,Z,$,W,U,Y,q=1/this.direction.x,H=1/this.direction.y,N=1/this.direction.z,X=this.origin;if(q>=0)K=(J.min.x-X.x)*q,Z=(J.max.x-X.x)*q;else K=(J.max.x-X.x)*q,Z=(J.min.x-X.x)*q;if(H>=0)$=(J.min.y-X.y)*H,W=(J.max.y-X.y)*H;else $=(J.max.y-X.y)*H,W=(J.min.y-X.y)*H;if(K>W||$>Z)return null;if($>K||isNaN(K))K=$;if(W<Z||isNaN(Z))Z=W;if(N>=0)U=(J.min.z-X.z)*N,Y=(J.max.z-X.z)*N;else U=(J.max.z-X.z)*N,Y=(J.min.z-X.z)*N;if(K>Y||U>Z)return null;if(U>K||K!==K)K=U;if(Y<Z||Z!==Z)Z=Y;if(Z<0)return null;return this.at(K>=0?K:Z,Q)}intersectsBox(J){return this.intersectBox(J,v9)!==null}intersectTriangle(J,Q,K,Z,$){SQ.subVectors(Q,J),X7.subVectors(K,J),jQ.crossVectors(SQ,X7);let W=this.direction.dot(jQ),U;if(W>0){if(Z)return null;U=1}else if(W<0)U=-1,W=-W;else return null;i9.subVectors(this.origin,J);let Y=U*this.direction.dot(X7.crossVectors(i9,X7));if(Y<0)return null;let q=U*this.direction.dot(SQ.cross(i9));if(q<0)return null;if(Y+q>W)return null;let H=-U*i9.dot(jQ);if(H<0)return null;return this.at(H/W,$)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class A8{constructor(J,Q,K,Z,$,W,U,Y,q,H,N,X,D,O,V,F){if(A8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,K,Z,$,W,U,Y,q,H,N,X,D,O,V,F)}set(J,Q,K,Z,$,W,U,Y,q,H,N,X,D,O,V,F){let G=this.elements;return G[0]=J,G[4]=Q,G[8]=K,G[12]=Z,G[1]=$,G[5]=W,G[9]=U,G[13]=Y,G[2]=q,G[6]=H,G[10]=N,G[14]=X,G[3]=D,G[7]=O,G[11]=V,G[15]=F,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new A8().fromArray(this.elements)}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],Q[9]=K[9],Q[10]=K[10],Q[11]=K[11],Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],Q[15]=K[15],this}copyPosition(J){let Q=this.elements,K=J.elements;return Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,K){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),K.setFromMatrixColumn(this,2),this}makeBasis(J,Q,K){return this.set(J.x,Q.x,K.x,0,J.y,Q.y,K.y,0,J.z,Q.z,K.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,K=J.elements,Z=1/f6.setFromMatrixColumn(J,0).length(),$=1/f6.setFromMatrixColumn(J,1).length(),W=1/f6.setFromMatrixColumn(J,2).length();return Q[0]=K[0]*Z,Q[1]=K[1]*Z,Q[2]=K[2]*Z,Q[3]=0,Q[4]=K[4]*$,Q[5]=K[5]*$,Q[6]=K[6]*$,Q[7]=0,Q[8]=K[8]*W,Q[9]=K[9]*W,Q[10]=K[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,K=J.x,Z=J.y,$=J.z,W=Math.cos(K),U=Math.sin(K),Y=Math.cos(Z),q=Math.sin(Z),H=Math.cos($),N=Math.sin($);if(J.order==="XYZ"){let X=W*H,D=W*N,O=U*H,V=U*N;Q[0]=Y*H,Q[4]=-Y*N,Q[8]=q,Q[1]=D+O*q,Q[5]=X-V*q,Q[9]=-U*Y,Q[2]=V-X*q,Q[6]=O+D*q,Q[10]=W*Y}else if(J.order==="YXZ"){let X=Y*H,D=Y*N,O=q*H,V=q*N;Q[0]=X+V*U,Q[4]=O*U-D,Q[8]=W*q,Q[1]=W*N,Q[5]=W*H,Q[9]=-U,Q[2]=D*U-O,Q[6]=V+X*U,Q[10]=W*Y}else if(J.order==="ZXY"){let X=Y*H,D=Y*N,O=q*H,V=q*N;Q[0]=X-V*U,Q[4]=-W*N,Q[8]=O+D*U,Q[1]=D+O*U,Q[5]=W*H,Q[9]=V-X*U,Q[2]=-W*q,Q[6]=U,Q[10]=W*Y}else if(J.order==="ZYX"){let X=W*H,D=W*N,O=U*H,V=U*N;Q[0]=Y*H,Q[4]=O*q-D,Q[8]=X*q+V,Q[1]=Y*N,Q[5]=V*q+X,Q[9]=D*q-O,Q[2]=-q,Q[6]=U*Y,Q[10]=W*Y}else if(J.order==="YZX"){let X=W*Y,D=W*q,O=U*Y,V=U*q;Q[0]=Y*H,Q[4]=V-X*N,Q[8]=O*N+D,Q[1]=N,Q[5]=W*H,Q[9]=-U*H,Q[2]=-q*H,Q[6]=D*N+O,Q[10]=X-V*N}else if(J.order==="XZY"){let X=W*Y,D=W*q,O=U*Y,V=U*q;Q[0]=Y*H,Q[4]=-N,Q[8]=q*H,Q[1]=X*N+V,Q[5]=W*H,Q[9]=D*N-O,Q[2]=O*N-D,Q[6]=U*H,Q[10]=V*N+X}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(uY,J,lY)}lookAt(J,Q,K){let Z=this.elements;if(G9.subVectors(J,Q),G9.lengthSq()===0)G9.z=1;if(G9.normalize(),o9.crossVectors(K,G9),o9.lengthSq()===0){if(Math.abs(K.z)===1)G9.x+=0.0001;else G9.z+=0.0001;G9.normalize(),o9.crossVectors(K,G9)}return o9.normalize(),H7.crossVectors(G9,o9),Z[0]=o9.x,Z[4]=H7.x,Z[8]=G9.x,Z[1]=o9.y,Z[5]=H7.y,Z[9]=G9.y,Z[2]=o9.z,Z[6]=H7.z,Z[10]=G9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,Z=Q.elements,$=this.elements,W=K[0],U=K[4],Y=K[8],q=K[12],H=K[1],N=K[5],X=K[9],D=K[13],O=K[2],V=K[6],F=K[10],G=K[14],E=K[3],_=K[7],R=K[11],L=K[15],A=Z[0],M=Z[4],C=Z[8],f=Z[12],B=Z[1],k=Z[5],j=Z[9],v=Z[13],h=Z[2],u=Z[6],y=Z[10],l=Z[14],n=Z[3],m=Z[7],G0=Z[11],I0=Z[15];return $[0]=W*A+U*B+Y*h+q*n,$[4]=W*M+U*k+Y*u+q*m,$[8]=W*C+U*j+Y*y+q*G0,$[12]=W*f+U*v+Y*l+q*I0,$[1]=H*A+N*B+X*h+D*n,$[5]=H*M+N*k+X*u+D*m,$[9]=H*C+N*j+X*y+D*G0,$[13]=H*f+N*v+X*l+D*I0,$[2]=O*A+V*B+F*h+G*n,$[6]=O*M+V*k+F*u+G*m,$[10]=O*C+V*j+F*y+G*G0,$[14]=O*f+V*v+F*l+G*I0,$[3]=E*A+_*B+R*h+L*n,$[7]=E*M+_*k+R*u+L*m,$[11]=E*C+_*j+R*y+L*G0,$[15]=E*f+_*v+R*l+L*I0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[4],Z=J[8],$=J[12],W=J[1],U=J[5],Y=J[9],q=J[13],H=J[2],N=J[6],X=J[10],D=J[14],O=J[3],V=J[7],F=J[11],G=J[15];return O*(+$*Y*N-Z*q*N-$*U*X+K*q*X+Z*U*D-K*Y*D)+V*(+Q*Y*D-Q*q*X+$*W*X-Z*W*D+Z*q*H-$*Y*H)+F*(+Q*q*N-Q*U*D-$*W*N+K*W*D+$*U*H-K*q*H)+G*(-Z*U*H-Q*Y*N+Q*U*X+Z*W*N-K*W*X+K*Y*H)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,K){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=K;return this}invert(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],U=J[5],Y=J[6],q=J[7],H=J[8],N=J[9],X=J[10],D=J[11],O=J[12],V=J[13],F=J[14],G=J[15],E=N*F*q-V*X*q+V*Y*D-U*F*D-N*Y*G+U*X*G,_=O*X*q-H*F*q-O*Y*D+W*F*D+H*Y*G-W*X*G,R=H*V*q-O*N*q+O*U*D-W*V*D-H*U*G+W*N*G,L=O*N*Y-H*V*Y-O*U*X+W*V*X+H*U*F-W*N*F,A=Q*E+K*_+Z*R+$*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/A;return J[0]=E*M,J[1]=(V*X*$-N*F*$-V*Z*D+K*F*D+N*Z*G-K*X*G)*M,J[2]=(U*F*$-V*Y*$+V*Z*q-K*F*q-U*Z*G+K*Y*G)*M,J[3]=(N*Y*$-U*X*$-N*Z*q+K*X*q+U*Z*D-K*Y*D)*M,J[4]=_*M,J[5]=(H*F*$-O*X*$+O*Z*D-Q*F*D-H*Z*G+Q*X*G)*M,J[6]=(O*Y*$-W*F*$-O*Z*q+Q*F*q+W*Z*G-Q*Y*G)*M,J[7]=(W*X*$-H*Y*$+H*Z*q-Q*X*q-W*Z*D+Q*Y*D)*M,J[8]=R*M,J[9]=(O*N*$-H*V*$-O*K*D+Q*V*D+H*K*G-Q*N*G)*M,J[10]=(W*V*$-O*U*$+O*K*q-Q*V*q-W*K*G+Q*U*G)*M,J[11]=(H*U*$-W*N*$-H*K*q+Q*N*q+W*K*D-Q*U*D)*M,J[12]=L*M,J[13]=(H*V*Z-O*N*Z+O*K*X-Q*V*X-H*K*F+Q*N*F)*M,J[14]=(O*U*Z-W*V*Z-O*K*Y+Q*V*Y+W*K*F-Q*U*F)*M,J[15]=(W*N*Z-H*U*Z+H*K*Y-Q*N*Y-W*K*X+Q*U*X)*M,this}scale(J){let Q=this.elements,K=J.x,Z=J.y,$=J.z;return Q[0]*=K,Q[4]*=Z,Q[8]*=$,Q[1]*=K,Q[5]*=Z,Q[9]*=$,Q[2]*=K,Q[6]*=Z,Q[10]*=$,Q[3]*=K,Q[7]*=Z,Q[11]*=$,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],K=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,K,Z))}makeTranslation(J,Q,K){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,K,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(1,0,0,0,0,Q,-K,0,0,K,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,0,K,0,0,1,0,0,-K,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,0,K,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let K=Math.cos(Q),Z=Math.sin(Q),$=1-K,W=J.x,U=J.y,Y=J.z,q=$*W,H=$*U;return this.set(q*W+K,q*U-Z*Y,q*Y+Z*U,0,q*U+Z*Y,H*U+K,H*Y-Z*W,0,q*Y-Z*U,H*Y+Z*W,$*Y*Y+K,0,0,0,0,1),this}makeScale(J,Q,K){return this.set(J,0,0,0,0,Q,0,0,0,0,K,0,0,0,0,1),this}makeShear(J,Q,K,Z,$,W){return this.set(1,K,$,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,K){let Z=this.elements,$=Q._x,W=Q._y,U=Q._z,Y=Q._w,q=$+$,H=W+W,N=U+U,X=$*q,D=$*H,O=$*N,V=W*H,F=W*N,G=U*N,E=Y*q,_=Y*H,R=Y*N,L=K.x,A=K.y,M=K.z;return Z[0]=(1-(V+G))*L,Z[1]=(D+R)*L,Z[2]=(O-_)*L,Z[3]=0,Z[4]=(D-R)*A,Z[5]=(1-(X+G))*A,Z[6]=(F+E)*A,Z[7]=0,Z[8]=(O+_)*M,Z[9]=(F-E)*M,Z[10]=(1-(X+V))*M,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,K){let Z=this.elements,$=f6.set(Z[0],Z[1],Z[2]).length(),W=f6.set(Z[4],Z[5],Z[6]).length(),U=f6.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)$=-$;J.x=Z[12],J.y=Z[13],J.z=Z[14],B9.copy(this);let q=1/$,H=1/W,N=1/U;return B9.elements[0]*=q,B9.elements[1]*=q,B9.elements[2]*=q,B9.elements[4]*=H,B9.elements[5]*=H,B9.elements[6]*=H,B9.elements[8]*=N,B9.elements[9]*=N,B9.elements[10]*=N,Q.setFromRotationMatrix(B9),K.x=$,K.y=W,K.z=U,this}makePerspective(J,Q,K,Z,$,W,U=2000){let Y=this.elements,q=2*$/(Q-J),H=2*$/(K-Z),N=(Q+J)/(Q-J),X=(K+Z)/(K-Z),D,O;if(U===2000)D=-(W+$)/(W-$),O=-2*W*$/(W-$);else if(U===2001)D=-W/(W-$),O=-W*$/(W-$);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+U);return Y[0]=q,Y[4]=0,Y[8]=N,Y[12]=0,Y[1]=0,Y[5]=H,Y[9]=X,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=D,Y[14]=O,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,K,Z,$,W,U=2000){let Y=this.elements,q=1/(Q-J),H=1/(K-Z),N=1/(W-$),X=(Q+J)*q,D=(K+Z)*H,O,V;if(U===2000)O=(W+$)*N,V=-2*N;else if(U===2001)O=$*N,V=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+U);return Y[0]=2*q,Y[4]=0,Y[8]=0,Y[12]=-X,Y[1]=0,Y[5]=2*H,Y[9]=0,Y[13]=-D,Y[2]=0,Y[6]=0,Y[10]=V,Y[14]=-O,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,K=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==K[Z])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<16;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J[Q+9]=K[9],J[Q+10]=K[10],J[Q+11]=K[11],J[Q+12]=K[12],J[Q+13]=K[13],J[Q+14]=K[14],J[Q+15]=K[15],J}}var f6=new T,B9=new A8,uY=new T(0,0,0),lY=new T(1,1,1),o9=new T,H7=new T,G9=new T,bZ=new A8,hZ=new K6;class M9{constructor(J=0,Q=0,K=0,Z=M9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=K,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,K,Z=this._order){return this._x=J,this._y=Q,this._z=K,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,K=!0){let Z=J.elements,$=Z[0],W=Z[4],U=Z[8],Y=Z[1],q=Z[5],H=Z[9],N=Z[2],X=Z[6],D=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(H8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-H,D),this._z=Math.atan2(-W,$);else this._x=Math.atan2(X,q),this._z=0;break;case"YXZ":if(this._x=Math.asin(-H8(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(U,D),this._z=Math.atan2(Y,q);else this._y=Math.atan2(-N,$),this._z=0;break;case"ZXY":if(this._x=Math.asin(H8(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(-N,D),this._z=Math.atan2(-W,q);else this._y=0,this._z=Math.atan2(Y,$);break;case"ZYX":if(this._y=Math.asin(-H8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(X,D),this._z=Math.atan2(Y,$);else this._x=0,this._z=Math.atan2(-W,q);break;case"YZX":if(this._z=Math.asin(H8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-H,q),this._y=Math.atan2(-N,$);else this._x=0,this._y=Math.atan2(U,D);break;case"XZY":if(this._z=Math.asin(-H8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(X,q),this._y=Math.atan2(U,$);else this._x=Math.atan2(-H,D),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,K===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,K){return bZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(bZ,Q,K)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return hZ.setFromEuler(this),this.setFromQuaternion(hZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}M9.DEFAULT_ORDER="XYZ";class r7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var dY=0,xZ=new T,y6=new K6,f9=new A8,q7=new T,AJ=new T,cY=new T,nY=new K6,gZ=new T(1,0,0),pZ=new T(0,1,0),mZ=new T(0,0,1),uZ={type:"added"},sY={type:"removed"},b6={type:"childadded",child:null},vQ={type:"childremoved",child:null};class y8 extends Q6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:dY++}),this.uuid=QJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=y8.DEFAULT_UP.clone();let J=new T,Q=new M9,K=new K6,Z=new T(1,1,1);function $(){K.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion(K,void 0,!1)}Q._onChange($),K._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:K},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new A8},normalMatrix:{value:new X8}}),this.matrix=new A8,this.matrixWorld=new A8,this.matrixAutoUpdate=y8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=y8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new r7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return y6.setFromAxisAngle(J,Q),this.quaternion.multiply(y6),this}rotateOnWorldAxis(J,Q){return y6.setFromAxisAngle(J,Q),this.quaternion.premultiply(y6),this}rotateX(J){return this.rotateOnAxis(gZ,J)}rotateY(J){return this.rotateOnAxis(pZ,J)}rotateZ(J){return this.rotateOnAxis(mZ,J)}translateOnAxis(J,Q){return xZ.copy(J).applyQuaternion(this.quaternion),this.position.add(xZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(gZ,J)}translateY(J){return this.translateOnAxis(pZ,J)}translateZ(J){return this.translateOnAxis(mZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(f9.copy(this.matrixWorld).invert())}lookAt(J,Q,K){if(J.isVector3)q7.copy(J);else q7.set(J,Q,K);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),AJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)f9.lookAt(AJ,q7,this.up);else f9.lookAt(q7,AJ,this.up);if(this.quaternion.setFromRotationMatrix(f9),Z)f9.extractRotation(Z.matrixWorld),y6.setFromRotationMatrix(f9),this.quaternion.premultiply(y6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(uZ),b6.child=J,this.dispatchEvent(b6),b6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let K=0;K<arguments.length;K++)this.remove(arguments[K]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(sY),vQ.child=J,this.dispatchEvent(vQ),vQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),f9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),f9.multiply(J.parent.matrixWorld);return J.applyMatrix4(f9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(uZ),b6.child=J,this.dispatchEvent(b6),b6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let K=0,Z=this.children.length;K<Z;K++){let W=this.children[K].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,K=[]){if(this[J]===Q)K.push(this);let Z=this.children;for(let $=0,W=Z.length;$<W;$++)Z[$].getObjectsByProperty(J,Q,K);return K}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(AJ,J,cY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(AJ,nY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let $=0,W=Z.length;$<W;$++)Z[$].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",K={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},K.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((U)=>({boxInitialized:U.boxInitialized,boxMin:U.box.min.toArray(),boxMax:U.box.max.toArray(),sphereInitialized:U.sphereInitialized,sphereRadius:U.sphere.radius,sphereCenter:U.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function $(U,Y){if(U[Y.uuid]===void 0)U[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=$(J.geometries,this.geometry);let U=this.geometry.parameters;if(U!==void 0&&U.shapes!==void 0){let Y=U.shapes;if(Array.isArray(Y))for(let q=0,H=Y.length;q<H;q++){let N=Y[q];$(J.shapes,N)}else $(J.shapes,Y)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)$(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let U=[];for(let Y=0,q=this.material.length;Y<q;Y++)U.push($(J.materials,this.material[Y]));Z.material=U}else Z.material=$(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let U=0;U<this.children.length;U++)Z.children.push(this.children[U].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let U=0;U<this.animations.length;U++){let Y=this.animations[U];Z.animations.push($(J.animations,Y))}}if(Q){let U=W(J.geometries),Y=W(J.materials),q=W(J.textures),H=W(J.images),N=W(J.shapes),X=W(J.skeletons),D=W(J.animations),O=W(J.nodes);if(U.length>0)K.geometries=U;if(Y.length>0)K.materials=Y;if(q.length>0)K.textures=q;if(H.length>0)K.images=H;if(N.length>0)K.shapes=N;if(X.length>0)K.skeletons=X;if(D.length>0)K.animations=D;if(O.length>0)K.nodes=O}return K.object=Z,K;function W(U){let Y=[];for(let q in U){let H=U[q];delete H.metadata,Y.push(H)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let K=0;K<J.children.length;K++){let Z=J.children[K];this.add(Z.clone())}return this}}y8.DEFAULT_UP=new T(0,1,0);y8.DEFAULT_MATRIX_AUTO_UPDATE=!0;y8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var I9=new T,y9=new T,fQ=new T,b9=new T,h6=new T,x6=new T,lZ=new T,yQ=new T,bQ=new T,hQ=new T,xQ=new P8,gQ=new P8,pQ=new P8;class V9{constructor(J=new T,Q=new T,K=new T){this.a=J,this.b=Q,this.c=K}static getNormal(J,Q,K,Z){Z.subVectors(K,Q),I9.subVectors(J,Q),Z.cross(I9);let $=Z.lengthSq();if($>0)return Z.multiplyScalar(1/Math.sqrt($));return Z.set(0,0,0)}static getBarycoord(J,Q,K,Z,$){I9.subVectors(Z,Q),y9.subVectors(K,Q),fQ.subVectors(J,Q);let W=I9.dot(I9),U=I9.dot(y9),Y=I9.dot(fQ),q=y9.dot(y9),H=y9.dot(fQ),N=W*q-U*U;if(N===0)return $.set(0,0,0),null;let X=1/N,D=(q*Y-U*H)*X,O=(W*H-U*Y)*X;return $.set(1-D-O,O,D)}static containsPoint(J,Q,K,Z){if(this.getBarycoord(J,Q,K,Z,b9)===null)return!1;return b9.x>=0&&b9.y>=0&&b9.x+b9.y<=1}static getInterpolation(J,Q,K,Z,$,W,U,Y){if(this.getBarycoord(J,Q,K,Z,b9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector($,b9.x),Y.addScaledVector(W,b9.y),Y.addScaledVector(U,b9.z),Y}static getInterpolatedAttribute(J,Q,K,Z,$,W){return xQ.setScalar(0),gQ.setScalar(0),pQ.setScalar(0),xQ.fromBufferAttribute(J,Q),gQ.fromBufferAttribute(J,K),pQ.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(xQ,$.x),W.addScaledVector(gQ,$.y),W.addScaledVector(pQ,$.z),W}static isFrontFacing(J,Q,K,Z){return I9.subVectors(K,Q),y9.subVectors(J,Q),I9.cross(y9).dot(Z)<0?!0:!1}set(J,Q,K){return this.a.copy(J),this.b.copy(Q),this.c.copy(K),this}setFromPointsAndIndices(J,Q,K,Z){return this.a.copy(J[Q]),this.b.copy(J[K]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,K,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,K),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return I9.subVectors(this.c,this.b),y9.subVectors(this.a,this.b),I9.cross(y9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return V9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return V9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,K,Z,$){return V9.getInterpolation(J,this.a,this.b,this.c,Q,K,Z,$)}containsPoint(J){return V9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return V9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let K=this.a,Z=this.b,$=this.c,W,U;h6.subVectors(Z,K),x6.subVectors($,K),yQ.subVectors(J,K);let Y=h6.dot(yQ),q=x6.dot(yQ);if(Y<=0&&q<=0)return Q.copy(K);bQ.subVectors(J,Z);let H=h6.dot(bQ),N=x6.dot(bQ);if(H>=0&&N<=H)return Q.copy(Z);let X=Y*N-H*q;if(X<=0&&Y>=0&&H<=0)return W=Y/(Y-H),Q.copy(K).addScaledVector(h6,W);hQ.subVectors(J,$);let D=h6.dot(hQ),O=x6.dot(hQ);if(O>=0&&D<=O)return Q.copy($);let V=D*q-Y*O;if(V<=0&&q>=0&&O<=0)return U=q/(q-O),Q.copy(K).addScaledVector(x6,U);let F=H*O-D*N;if(F<=0&&N-H>=0&&D-O>=0)return lZ.subVectors($,Z),U=(N-H)/(N-H+(D-O)),Q.copy(Z).addScaledVector(lZ,U);let G=1/(F+V+X);return W=V*G,U=X*G,Q.copy(K).addScaledVector(h6,W).addScaledVector(x6,U)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var GW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},a9={h:0,s:0,l:0},N7={h:0,s:0,l:0};function mQ(J,Q,K){if(K<0)K+=1;if(K>1)K-=1;if(K<0.16666666666666666)return J+(Q-J)*6*K;if(K<0.5)return Q;if(K<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-K);return J}class d0{constructor(J,Q,K){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,K)}set(J,Q,K){if(Q===void 0&&K===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,K);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,_8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,K,Z=_8.workingColorSpace){return this.r=J,this.g=Q,this.b=K,_8.toWorkingColorSpace(this,Z),this}setHSL(J,Q,K,Z=_8.workingColorSpace){if(J=xK(J,1),Q=H8(Q,0,1),K=H8(K,0,1),Q===0)this.r=this.g=this.b=K;else{let $=K<=0.5?K*(1+Q):K+Q-K*Q,W=2*K-$;this.r=mQ(W,$,J+0.3333333333333333),this.g=mQ(W,$,J),this.b=mQ(W,$,J-0.3333333333333333)}return _8.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function K($){if($===void 0)return;if(parseFloat($)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let $,W=Z[1],U=Z[2];switch(W){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return K($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,Q);if($=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return K($[4]),this.setRGB(Math.min(100,parseInt($[1],10))/100,Math.min(100,parseInt($[2],10))/100,Math.min(100,parseInt($[3],10))/100,Q);break;case"hsl":case"hsla":if($=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(U))return K($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let $=Z[1],W=$.length;if(W===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt($,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let K=GW[J.toLowerCase()];if(K!==void 0)this.setHex(K,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=x9(J.r),this.g=x9(J.g),this.b=x9(J.b),this}copyLinearToSRGB(J){return this.r=d6(J.r),this.g=d6(J.g),this.b=d6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return _8.fromWorkingColorSpace(Q9.copy(this),J),Math.round(H8(Q9.r*255,0,255))*65536+Math.round(H8(Q9.g*255,0,255))*256+Math.round(H8(Q9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=_8.workingColorSpace){_8.fromWorkingColorSpace(Q9.copy(this),Q);let{r:K,g:Z,b:$}=Q9,W=Math.max(K,Z,$),U=Math.min(K,Z,$),Y,q,H=(U+W)/2;if(U===W)Y=0,q=0;else{let N=W-U;switch(q=H<=0.5?N/(W+U):N/(2-W-U),W){case K:Y=(Z-$)/N+(Z<$?6:0);break;case Z:Y=($-K)/N+2;break;case $:Y=(K-Z)/N+4;break}Y/=6}return J.h=Y,J.s=q,J.l=H,J}getRGB(J,Q=_8.workingColorSpace){return _8.fromWorkingColorSpace(Q9.copy(this),Q),J.r=Q9.r,J.g=Q9.g,J.b=Q9.b,J}getStyle(J="srgb"){_8.fromWorkingColorSpace(Q9.copy(this),J);let{r:Q,g:K,b:Z}=Q9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${K.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(K*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,K){return this.getHSL(a9),this.setHSL(a9.h+J,a9.s+Q,a9.l+K)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,K){return this.r=J.r+(Q.r-J.r)*K,this.g=J.g+(Q.g-J.g)*K,this.b=J.b+(Q.b-J.b)*K,this}lerpHSL(J,Q){this.getHSL(a9),J.getHSL(N7);let K=SJ(a9.h,N7.h,Q),Z=SJ(a9.s,N7.s,Q),$=SJ(a9.l,N7.l,Q);return this.setHSL(K,Z,$),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,K=this.g,Z=this.b,$=J.elements;return this.r=$[0]*Q+$[3]*K+$[6]*Z,this.g=$[1]*Q+$[4]*K+$[7]*Z,this.b=$[2]*Q+$[5]*K+$[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Q9=new d0;d0.NAMES=GW;var iY=0;class l9 extends Q6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:iY++}),this.uuid=QJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new d0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let K=J[Q];if(K===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(K);else if(Z&&Z.isVector3&&(K&&K.isVector3))Z.copy(K);else this[Q]=K}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let K={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.color&&this.color.isColor)K.color=this.color.getHex();if(this.roughness!==void 0)K.roughness=this.roughness;if(this.metalness!==void 0)K.metalness=this.metalness;if(this.sheen!==void 0)K.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)K.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)K.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)K.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)K.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)K.specular=this.specular.getHex();if(this.specularIntensity!==void 0)K.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)K.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)K.shininess=this.shininess;if(this.clearcoat!==void 0)K.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)K.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)K.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)K.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)K.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,K.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)K.dispersion=this.dispersion;if(this.iridescence!==void 0)K.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)K.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)K.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)K.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)K.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)K.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)K.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)K.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)K.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)K.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)K.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)K.lightMap=this.lightMap.toJSON(J).uuid,K.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)K.aoMap=this.aoMap.toJSON(J).uuid,K.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)K.bumpMap=this.bumpMap.toJSON(J).uuid,K.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)K.normalMap=this.normalMap.toJSON(J).uuid,K.normalMapType=this.normalMapType,K.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)K.displacementMap=this.displacementMap.toJSON(J).uuid,K.displacementScale=this.displacementScale,K.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)K.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)K.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)K.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)K.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)K.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)K.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(K.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)K.combine=this.combine}if(this.envMapRotation!==void 0)K.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)K.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)K.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)K.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)K.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)K.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)K.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)K.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)K.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)K.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)K.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)K.size=this.size;if(this.shadowSide!==null)K.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)K.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)K.blending=this.blending;if(this.side!==0)K.side=this.side;if(this.vertexColors===!0)K.vertexColors=!0;if(this.opacity<1)K.opacity=this.opacity;if(this.transparent===!0)K.transparent=!0;if(this.blendSrc!==204)K.blendSrc=this.blendSrc;if(this.blendDst!==205)K.blendDst=this.blendDst;if(this.blendEquation!==100)K.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)K.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)K.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)K.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)K.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)K.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)K.depthFunc=this.depthFunc;if(this.depthTest===!1)K.depthTest=this.depthTest;if(this.depthWrite===!1)K.depthWrite=this.depthWrite;if(this.colorWrite===!1)K.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)K.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)K.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)K.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)K.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)K.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)K.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)K.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)K.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)K.rotation=this.rotation;if(this.polygonOffset===!0)K.polygonOffset=!0;if(this.polygonOffsetFactor!==0)K.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)K.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)K.linewidth=this.linewidth;if(this.dashSize!==void 0)K.dashSize=this.dashSize;if(this.gapSize!==void 0)K.gapSize=this.gapSize;if(this.scale!==void 0)K.scale=this.scale;if(this.dithering===!0)K.dithering=!0;if(this.alphaTest>0)K.alphaTest=this.alphaTest;if(this.alphaHash===!0)K.alphaHash=!0;if(this.alphaToCoverage===!0)K.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)K.premultipliedAlpha=!0;if(this.forceSinglePass===!0)K.forceSinglePass=!0;if(this.wireframe===!0)K.wireframe=!0;if(this.wireframeLinewidth>1)K.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")K.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")K.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)K.flatShading=!0;if(this.visible===!1)K.visible=!1;if(this.toneMapped===!1)K.toneMapped=!1;if(this.fog===!1)K.fog=!1;if(Object.keys(this.userData).length>0)K.userData=this.userData;function Z($){let W=[];for(let U in $){let Y=$[U];delete Y.metadata,W.push(Y)}return W}if(Q){let $=Z(J.textures),W=Z(J.images);if($.length>0)K.textures=$;if(W.length>0)K.images=W}return K}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,K=null;if(Q!==null){let Z=Q.length;K=new Array(Z);for(let $=0;$!==Z;++$)K[$]=Q[$].clone()}return this.clippingPlanes=K,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class D8 extends l9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new d0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var p8=new T,E7=new g0;class o8{constructor(J,Q,K=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=K,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,K){J*=this.itemSize,K*=Q.itemSize;for(let Z=0,$=this.itemSize;Z<$;Z++)this.array[J+Z]=Q.array[K+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,K=this.count;Q<K;Q++)E7.fromBufferAttribute(this,Q),E7.applyMatrix3(J),this.setXY(Q,E7.x,E7.y);else if(this.itemSize===3)for(let Q=0,K=this.count;Q<K;Q++)p8.fromBufferAttribute(this,Q),p8.applyMatrix3(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}applyMatrix4(J){for(let Q=0,K=this.count;Q<K;Q++)p8.fromBufferAttribute(this,Q),p8.applyMatrix4(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}applyNormalMatrix(J){for(let Q=0,K=this.count;Q<K;Q++)p8.fromBufferAttribute(this,Q),p8.applyNormalMatrix(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}transformDirection(J){for(let Q=0,K=this.count;Q<K;Q++)p8.fromBufferAttribute(this,Q),p8.transformDirection(J),this.setXYZ(Q,p8.x,p8.y,p8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let K=this.array[J*this.itemSize+Q];if(this.normalized)K=l6(K,this.array);return K}setComponent(J,Q,K){if(this.normalized)K=Y9(K,this.array);return this.array[J*this.itemSize+Q]=K,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=l6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=Y9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=l6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=Y9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=l6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=Y9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=l6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=Y9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,K){if(J*=this.itemSize,this.normalized)Q=Y9(Q,this.array),K=Y9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this}setXYZ(J,Q,K,Z){if(J*=this.itemSize,this.normalized)Q=Y9(Q,this.array),K=Y9(K,this.array),Z=Y9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=Z,this}setXYZW(J,Q,K,Z,$){if(J*=this.itemSize,this.normalized)Q=Y9(Q,this.array),K=Y9(K,this.array),Z=Y9(Z,this.array),$=Y9($,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=Z,this.array[J+3]=$,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class t7 extends o8{constructor(J,Q,K){super(new Uint16Array(J),Q,K)}}class e7 extends o8{constructor(J,Q,K){super(new Uint32Array(J),Q,K)}}class B8 extends o8{constructor(J,Q,K){super(new Float32Array(J),Q,K)}}var oY=0,O9=new A8,uQ=new y8,g6=new T,D9=new m9,kJ=new m9,i8=new T;class h8 extends Q6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oY++}),this.uuid=QJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((gK(J))?e7:t7)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,K=0){this.groups.push({start:J,count:Q,materialIndex:K})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let K=this.attributes.normal;if(K!==void 0){let $=new X8().getNormalMatrix(J);K.applyNormalMatrix($),K.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return O9.makeRotationFromQuaternion(J),this.applyMatrix4(O9),this}rotateX(J){return O9.makeRotationX(J),this.applyMatrix4(O9),this}rotateY(J){return O9.makeRotationY(J),this.applyMatrix4(O9),this}rotateZ(J){return O9.makeRotationZ(J),this.applyMatrix4(O9),this}translate(J,Q,K){return O9.makeTranslation(J,Q,K),this.applyMatrix4(O9),this}scale(J,Q,K){return O9.makeScale(J,Q,K),this.applyMatrix4(O9),this}lookAt(J){return uQ.lookAt(J),uQ.updateMatrix(),this.applyMatrix4(uQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(g6).negate(),this.translate(g6.x,g6.y,g6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let K=[];for(let Z=0,$=J.length;Z<$;Z++){let W=J[Z];K.push(W.x,W.y,W.z||0)}this.setAttribute("position",new B8(K,3))}else{let K=Math.min(J.length,Q.count);for(let Z=0;Z<K;Z++){let $=J[Z];Q.setXYZ(Z,$.x,$.y,$.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new m9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let K=0,Z=Q.length;K<Z;K++){let $=Q[K];if(D9.setFromBufferAttribute($),this.morphTargetsRelative)i8.addVectors(this.boundingBox.min,D9.min),this.boundingBox.expandByPoint(i8),i8.addVectors(this.boundingBox.max,D9.max),this.boundingBox.expandByPoint(i8);else this.boundingBox.expandByPoint(D9.min),this.boundingBox.expandByPoint(D9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new u9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(J){let K=this.boundingSphere.center;if(D9.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let U=Q[$];if(kJ.setFromBufferAttribute(U),this.morphTargetsRelative)i8.addVectors(D9.min,kJ.min),D9.expandByPoint(i8),i8.addVectors(D9.max,kJ.max),D9.expandByPoint(i8);else D9.expandByPoint(kJ.min),D9.expandByPoint(kJ.max)}D9.getCenter(K);let Z=0;for(let $=0,W=J.count;$<W;$++)i8.fromBufferAttribute(J,$),Z=Math.max(Z,K.distanceToSquared(i8));if(Q)for(let $=0,W=Q.length;$<W;$++){let U=Q[$],Y=this.morphTargetsRelative;for(let q=0,H=U.count;q<H;q++){if(i8.fromBufferAttribute(U,q),Y)g6.fromBufferAttribute(J,q),i8.add(g6);Z=Math.max(Z,K.distanceToSquared(i8))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:K,normal:Z,uv:$}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new o8(new Float32Array(4*K.count),4));let W=this.getAttribute("tangent"),U=[],Y=[];for(let C=0;C<K.count;C++)U[C]=new T,Y[C]=new T;let q=new T,H=new T,N=new T,X=new g0,D=new g0,O=new g0,V=new T,F=new T;function G(C,f,B){q.fromBufferAttribute(K,C),H.fromBufferAttribute(K,f),N.fromBufferAttribute(K,B),X.fromBufferAttribute($,C),D.fromBufferAttribute($,f),O.fromBufferAttribute($,B),H.sub(q),N.sub(q),D.sub(X),O.sub(X);let k=1/(D.x*O.y-O.x*D.y);if(!isFinite(k))return;V.copy(H).multiplyScalar(O.y).addScaledVector(N,-D.y).multiplyScalar(k),F.copy(N).multiplyScalar(D.x).addScaledVector(H,-O.x).multiplyScalar(k),U[C].add(V),U[f].add(V),U[B].add(V),Y[C].add(F),Y[f].add(F),Y[B].add(F)}let E=this.groups;if(E.length===0)E=[{start:0,count:J.count}];for(let C=0,f=E.length;C<f;++C){let B=E[C],k=B.start,j=B.count;for(let v=k,h=k+j;v<h;v+=3)G(J.getX(v+0),J.getX(v+1),J.getX(v+2))}let _=new T,R=new T,L=new T,A=new T;function M(C){L.fromBufferAttribute(Z,C),A.copy(L);let f=U[C];_.copy(f),_.sub(L.multiplyScalar(L.dot(f))).normalize(),R.crossVectors(A,f);let k=R.dot(Y[C])<0?-1:1;W.setXYZW(C,_.x,_.y,_.z,k)}for(let C=0,f=E.length;C<f;++C){let B=E[C],k=B.start,j=B.count;for(let v=k,h=k+j;v<h;v+=3)M(J.getX(v+0)),M(J.getX(v+1)),M(J.getX(v+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let K=this.getAttribute("normal");if(K===void 0)K=new o8(new Float32Array(Q.count*3),3),this.setAttribute("normal",K);else for(let X=0,D=K.count;X<D;X++)K.setXYZ(X,0,0,0);let Z=new T,$=new T,W=new T,U=new T,Y=new T,q=new T,H=new T,N=new T;if(J)for(let X=0,D=J.count;X<D;X+=3){let O=J.getX(X+0),V=J.getX(X+1),F=J.getX(X+2);Z.fromBufferAttribute(Q,O),$.fromBufferAttribute(Q,V),W.fromBufferAttribute(Q,F),H.subVectors(W,$),N.subVectors(Z,$),H.cross(N),U.fromBufferAttribute(K,O),Y.fromBufferAttribute(K,V),q.fromBufferAttribute(K,F),U.add(H),Y.add(H),q.add(H),K.setXYZ(O,U.x,U.y,U.z),K.setXYZ(V,Y.x,Y.y,Y.z),K.setXYZ(F,q.x,q.y,q.z)}else for(let X=0,D=Q.count;X<D;X+=3)Z.fromBufferAttribute(Q,X+0),$.fromBufferAttribute(Q,X+1),W.fromBufferAttribute(Q,X+2),H.subVectors(W,$),N.subVectors(Z,$),H.cross(N),K.setXYZ(X+0,H.x,H.y,H.z),K.setXYZ(X+1,H.x,H.y,H.z),K.setXYZ(X+2,H.x,H.y,H.z);this.normalizeNormals(),K.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,K=J.count;Q<K;Q++)i8.fromBufferAttribute(J,Q),i8.normalize(),J.setXYZ(Q,i8.x,i8.y,i8.z)}toNonIndexed(){function J(U,Y){let{array:q,itemSize:H,normalized:N}=U,X=new q.constructor(Y.length*H),D=0,O=0;for(let V=0,F=Y.length;V<F;V++){if(U.isInterleavedBufferAttribute)D=Y[V]*U.data.stride+U.offset;else D=Y[V]*H;for(let G=0;G<H;G++)X[O++]=q[D++]}return new o8(X,H,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new h8,K=this.index.array,Z=this.attributes;for(let U in Z){let Y=Z[U],q=J(Y,K);Q.setAttribute(U,q)}let $=this.morphAttributes;for(let U in $){let Y=[],q=$[U];for(let H=0,N=q.length;H<N;H++){let X=q[H],D=J(X,K);Y.push(D)}Q.morphAttributes[U]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let U=0,Y=W.length;U<Y;U++){let q=W[U];Q.addGroup(q.start,q.count,q.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let Y=this.parameters;for(let q in Y)if(Y[q]!==void 0)J[q]=Y[q];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let K=this.attributes;for(let Y in K){let q=K[Y];J.data.attributes[Y]=q.toJSON(J.data)}let Z={},$=!1;for(let Y in this.morphAttributes){let q=this.morphAttributes[Y],H=[];for(let N=0,X=q.length;N<X;N++){let D=q[N];H.push(D.toJSON(J.data))}if(H.length>0)Z[Y]=H,$=!0}if($)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let U=this.boundingSphere;if(U!==null)J.data.boundingSphere={center:U.center.toArray(),radius:U.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let K=J.index;if(K!==null)this.setIndex(K.clone(Q));let Z=J.attributes;for(let q in Z){let H=Z[q];this.setAttribute(q,H.clone(Q))}let $=J.morphAttributes;for(let q in $){let H=[],N=$[q];for(let X=0,D=N.length;X<D;X++)H.push(N[X].clone(Q));this.morphAttributes[q]=H}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let q=0,H=W.length;q<H;q++){let N=W[q];this.addGroup(N.start,N.count,N.materialIndex)}let U=J.boundingBox;if(U!==null)this.boundingBox=U.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var dZ=new A8,H6=new lJ,G7=new u9,cZ=new T,D7=new T,O7=new T,V7=new T,lQ=new T,R7=new T,nZ=new T,F7=new T;class b extends y8{constructor(J=new h8,Q=new D8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let U=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=$}}}}getVertexPosition(J,Q){let K=this.geometry,Z=K.attributes.position,$=K.morphAttributes.position,W=K.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let U=this.morphTargetInfluences;if($&&U){R7.set(0,0,0);for(let Y=0,q=$.length;Y<q;Y++){let H=U[Y],N=$[Y];if(H===0)continue;if(lQ.fromBufferAttribute(N,J),W)R7.addScaledVector(lQ,H);else R7.addScaledVector(lQ.sub(Q),H)}Q.add(R7)}return Q}raycast(J,Q){let K=this.geometry,Z=this.material,$=this.matrixWorld;if(Z===void 0)return;if(K.boundingSphere===null)K.computeBoundingSphere();if(G7.copy(K.boundingSphere),G7.applyMatrix4($),H6.copy(J.ray).recast(J.near),G7.containsPoint(H6.origin)===!1){if(H6.intersectSphere(G7,cZ)===null)return;if(H6.origin.distanceToSquared(cZ)>(J.far-J.near)**2)return}if(dZ.copy($).invert(),H6.copy(J.ray).applyMatrix4(dZ),K.boundingBox!==null){if(H6.intersectsBox(K.boundingBox)===!1)return}this._computeIntersections(J,Q,H6)}_computeIntersections(J,Q,K){let Z,$=this.geometry,W=this.material,U=$.index,Y=$.attributes.position,q=$.attributes.uv,H=$.attributes.uv1,N=$.attributes.normal,X=$.groups,D=$.drawRange;if(U!==null)if(Array.isArray(W))for(let O=0,V=X.length;O<V;O++){let F=X[O],G=W[F.materialIndex],E=Math.max(F.start,D.start),_=Math.min(U.count,Math.min(F.start+F.count,D.start+D.count));for(let R=E,L=_;R<L;R+=3){let A=U.getX(R),M=U.getX(R+1),C=U.getX(R+2);if(Z=L7(this,G,J,K,q,H,N,A,M,C),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=F.materialIndex,Q.push(Z)}}else{let O=Math.max(0,D.start),V=Math.min(U.count,D.start+D.count);for(let F=O,G=V;F<G;F+=3){let E=U.getX(F),_=U.getX(F+1),R=U.getX(F+2);if(Z=L7(this,W,J,K,q,H,N,E,_,R),Z)Z.faceIndex=Math.floor(F/3),Q.push(Z)}}else if(Y!==void 0)if(Array.isArray(W))for(let O=0,V=X.length;O<V;O++){let F=X[O],G=W[F.materialIndex],E=Math.max(F.start,D.start),_=Math.min(Y.count,Math.min(F.start+F.count,D.start+D.count));for(let R=E,L=_;R<L;R+=3){let A=R,M=R+1,C=R+2;if(Z=L7(this,G,J,K,q,H,N,A,M,C),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=F.materialIndex,Q.push(Z)}}else{let O=Math.max(0,D.start),V=Math.min(Y.count,D.start+D.count);for(let F=O,G=V;F<G;F+=3){let E=F,_=F+1,R=F+2;if(Z=L7(this,W,J,K,q,H,N,E,_,R),Z)Z.faceIndex=Math.floor(F/3),Q.push(Z)}}}}function aY(J,Q,K,Z,$,W,U,Y){let q;if(Q.side===1)q=Z.intersectTriangle(U,W,$,!0,Y);else q=Z.intersectTriangle($,W,U,Q.side===0,Y);if(q===null)return null;F7.copy(Y),F7.applyMatrix4(J.matrixWorld);let H=K.ray.origin.distanceTo(F7);if(H<K.near||H>K.far)return null;return{distance:H,point:F7.clone(),object:J}}function L7(J,Q,K,Z,$,W,U,Y,q,H){J.getVertexPosition(Y,D7),J.getVertexPosition(q,O7),J.getVertexPosition(H,V7);let N=aY(J,Q,K,Z,D7,O7,V7,nZ);if(N){let X=new T;if(V9.getBarycoord(nZ,D7,O7,V7,X),$)N.uv=V9.getInterpolatedAttribute($,Y,q,H,X,new g0);if(W)N.uv1=V9.getInterpolatedAttribute(W,Y,q,H,X,new g0);if(U){if(N.normal=V9.getInterpolatedAttribute(U,Y,q,H,X,new T),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let D={a:Y,b:q,c:H,normal:new T,materialIndex:0};V9.getNormal(D7,O7,V7,D.normal),N.face=D,N.barycoord=X}return N}class n0 extends h8{constructor(J=1,Q=1,K=1,Z=1,$=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:K,widthSegments:Z,heightSegments:$,depthSegments:W};let U=this;Z=Math.floor(Z),$=Math.floor($),W=Math.floor(W);let Y=[],q=[],H=[],N=[],X=0,D=0;O("z","y","x",-1,-1,K,Q,J,W,$,0),O("z","y","x",1,-1,K,Q,-J,W,$,1),O("x","z","y",1,1,J,K,Q,Z,W,2),O("x","z","y",1,-1,J,K,-Q,Z,W,3),O("x","y","z",1,-1,J,Q,K,Z,$,4),O("x","y","z",-1,-1,J,Q,-K,Z,$,5),this.setIndex(Y),this.setAttribute("position",new B8(q,3)),this.setAttribute("normal",new B8(H,3)),this.setAttribute("uv",new B8(N,2));function O(V,F,G,E,_,R,L,A,M,C,f){let B=R/M,k=L/C,j=R/2,v=L/2,h=A/2,u=M+1,y=C+1,l=0,n=0,m=new T;for(let G0=0;G0<y;G0++){let I0=G0*k-v;for(let l0=0;l0<u;l0++){let c0=l0*B-j;m[V]=c0*E,m[F]=I0*_,m[G]=h,q.push(m.x,m.y,m.z),m[V]=0,m[F]=0,m[G]=A>0?1:-1,H.push(m.x,m.y,m.z),N.push(l0/M),N.push(1-G0/C),l+=1}}for(let G0=0;G0<C;G0++)for(let I0=0;I0<M;I0++){let l0=X+I0+u*G0,c0=X+I0+u*(G0+1),Q0=X+(I0+1)+u*(G0+1),D0=X+(I0+1)+u*G0;Y.push(l0,c0,D0),Y.push(c0,Q0,D0),n+=6}U.addGroup(D,n,f),D+=n,X+=l}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function O6(J){let Q={};for(let K in J){Q[K]={};for(let Z in J[K]){let $=J[K][Z];if($&&($.isColor||$.isMatrix3||$.isMatrix4||$.isVector2||$.isVector3||$.isVector4||$.isTexture||$.isQuaternion))if($.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[K][Z]=null;else Q[K][Z]=$.clone();else if(Array.isArray($))Q[K][Z]=$.slice();else Q[K][Z]=$}}return Q}function $9(J){let Q={};for(let K=0;K<J.length;K++){let Z=O6(J[K]);for(let $ in Z)Q[$]=Z[$]}return Q}function rY(J){let Q=[];for(let K=0;K<J.length;K++)Q.push(J[K].clone());return Q}function lK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return _8.workingColorSpace}var DW={clone:O6,merge:$9},tY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class R9 extends l9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tY,this.fragmentShader=eY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=O6(J.uniforms),this.uniformsGroups=rY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let K={};for(let Z in this.extensions)if(this.extensions[Z]===!0)K[Z]=!0;if(Object.keys(K).length>0)Q.extensions=K;return Q}}class JQ extends y8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new A8,this.projectionMatrix=new A8,this.projectionMatrixInverse=new A8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var r9=new T,sZ=new g0,iZ=new g0;class K9 extends JQ{constructor(J=50,Q=1,K=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=K,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=c6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(wJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return c6*2*Math.atan(Math.tan(wJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,K){r9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(r9.x,r9.y).multiplyScalar(-J/r9.z),r9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),K.set(r9.x,r9.y).multiplyScalar(-J/r9.z)}getViewSize(J,Q){return this.getViewBounds(J,sZ,iZ),Q.subVectors(iZ,sZ)}setViewOffset(J,Q,K,Z,$,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=Z,this.view.width=$,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(wJ*0.5*this.fov)/this.zoom,K=2*Q,Z=this.aspect*K,$=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:q}=W;$+=W.offsetX*Z/Y,Q-=W.offsetY*K/q,Z*=W.width/Y,K*=W.height/q}let U=this.filmOffset;if(U!==0)$+=J*U/this.getFilmWidth();this.projectionMatrix.makePerspective($,$+Z,Q,Q-K,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var p6=-90,m6=1;class dK extends y8{constructor(J,Q,K){super();this.type="CubeCamera",this.renderTarget=K,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new K9(p6,m6,J,Q);Z.layers=this.layers,this.add(Z);let $=new K9(p6,m6,J,Q);$.layers=this.layers,this.add($);let W=new K9(p6,m6,J,Q);W.layers=this.layers,this.add(W);let U=new K9(p6,m6,J,Q);U.layers=this.layers,this.add(U);let Y=new K9(p6,m6,J,Q);Y.layers=this.layers,this.add(Y);let q=new K9(p6,m6,J,Q);q.layers=this.layers,this.add(q)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[K,Z,$,W,U,Y]=Q;for(let q of Q)this.remove(q);if(J===2000)K.up.set(0,1,0),K.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),U.up.set(0,1,0),U.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)K.up.set(0,-1,0),K.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),U.up.set(0,-1,0),U.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let q of Q)this.add(q),q.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:K,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[$,W,U,Y,q,H]=this.children,N=J.getRenderTarget(),X=J.getActiveCubeFace(),D=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let V=K.texture.generateMipmaps;K.texture.generateMipmaps=!1,J.setRenderTarget(K,0,Z),J.render(Q,$),J.setRenderTarget(K,1,Z),J.render(Q,W),J.setRenderTarget(K,2,Z),J.render(Q,U),J.setRenderTarget(K,3,Z),J.render(Q,Y),J.setRenderTarget(K,4,Z),J.render(Q,q),K.texture.generateMipmaps=V,J.setRenderTarget(K,5,Z),J.render(Q,H),J.setRenderTarget(N,X,D),J.xr.enabled=O,K.texture.needsPMREMUpdate=!0}}class QQ extends a8{constructor(J,Q,K,Z,$,W,U,Y,q,H){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,K,Z,$,W,U,Y,q,H);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class cK extends p9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let K={width:J,height:J,depth:1},Z=[K,K,K,K,K,K];this.texture=new QQ(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let K={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new n0(5,5,5),$=new R9({name:"CubemapFromEquirect",uniforms:O6(K.uniforms),vertexShader:K.vertexShader,fragmentShader:K.fragmentShader,side:1,blending:0});$.uniforms.tEquirect.value=Q;let W=new b(Z,$),U=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new dK(1,10,this).update(J,W),Q.minFilter=U,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q,K,Z){let $=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,K,Z);J.setRenderTarget($)}}class dJ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new d0(J),this.density=Q}clone(){return new dJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class KQ extends y8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new M9,this.environmentIntensity=1,this.environmentRotation=new M9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class nK extends a8{constructor(J=null,Q=1,K=1,Z,$,W,U,Y,q=1003,H=1003,N,X){super(null,W,U,Y,q,H,Z,$,N,X);this.isDataTexture=!0,this.image={data:J,width:Q,height:K},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class T7 extends o8{constructor(J,Q,K,Z=1){super(J,Q,K);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var u6=new A8,oZ=new A8,_7=[],aZ=new m9,JU=new A8,CJ=new b,PJ=new u9;class H9 extends b{constructor(J,Q,K){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new T7(new Float32Array(K*16),16),this.instanceColor=null,this.morphTexture=null,this.count=K,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<K;Z++)this.setMatrixAt(Z,JU)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new m9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let K=0;K<Q;K++)this.getMatrixAt(K,u6),aZ.copy(J.boundingBox).applyMatrix4(u6),this.boundingBox.union(aZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new u9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let K=0;K<Q;K++)this.getMatrixAt(K,u6),PJ.copy(J.boundingSphere).applyMatrix4(u6),this.boundingSphere.union(PJ)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let K=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,$=K.length+1,W=J*$+1;for(let U=0;U<K.length;U++)K[U]=Z[W+U]}raycast(J,Q){let K=this.matrixWorld,Z=this.count;if(CJ.geometry=this.geometry,CJ.material=this.material,CJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(PJ.copy(this.boundingSphere),PJ.applyMatrix4(K),J.ray.intersectsSphere(PJ)===!1)return;for(let $=0;$<Z;$++){this.getMatrixAt($,u6),oZ.multiplyMatrices(K,u6),CJ.matrixWorld=oZ,CJ.raycast(J,_7);for(let W=0,U=_7.length;W<U;W++){let Y=_7[W];Y.instanceId=$,Y.object=this,Q.push(Y)}_7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new T7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let K=Q.morphTargetInfluences,Z=K.length+1;if(this.morphTexture===null)this.morphTexture=new nK(new Float32Array(Z*this.count),Z,this.count,1028,1015);let $=this.morphTexture.source.data.data,W=0;for(let q=0;q<K.length;q++)W+=K[q];let U=this.geometry.morphTargetsRelative?1:1-W,Y=Z*J;$[Y]=U,$.set(K,Y+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}var dQ=new T,QU=new T,KU=new X8;class h9{constructor(J=new T(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,K,Z){return this.normal.set(J,Q,K),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,K){let Z=dQ.subVectors(K,Q).cross(QU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let K=J.delta(dQ),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let $=-(J.start.dot(this.normal)+this.constant)/Z;if($<0||$>1)return null;return Q.copy(J.start).addScaledVector(K,$)}intersectsLine(J){let Q=this.distanceToPoint(J.start),K=this.distanceToPoint(J.end);return Q<0&&K>0||K<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let K=Q||KU.getNormalMatrix(J),Z=this.coplanarPoint(dQ).applyMatrix4(J),$=this.normal.applyMatrix3(K).normalize();return this.constant=-Z.dot($),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var q6=new u9,B7=new T;class cJ{constructor(J=new h9,Q=new h9,K=new h9,Z=new h9,$=new h9,W=new h9){this.planes=[J,Q,K,Z,$,W]}set(J,Q,K,Z,$,W){let U=this.planes;return U[0].copy(J),U[1].copy(Q),U[2].copy(K),U[3].copy(Z),U[4].copy($),U[5].copy(W),this}copy(J){let Q=this.planes;for(let K=0;K<6;K++)Q[K].copy(J.planes[K]);return this}setFromProjectionMatrix(J,Q=2000){let K=this.planes,Z=J.elements,$=Z[0],W=Z[1],U=Z[2],Y=Z[3],q=Z[4],H=Z[5],N=Z[6],X=Z[7],D=Z[8],O=Z[9],V=Z[10],F=Z[11],G=Z[12],E=Z[13],_=Z[14],R=Z[15];if(K[0].setComponents(Y-$,X-q,F-D,R-G).normalize(),K[1].setComponents(Y+$,X+q,F+D,R+G).normalize(),K[2].setComponents(Y+W,X+H,F+O,R+E).normalize(),K[3].setComponents(Y-W,X-H,F-O,R-E).normalize(),K[4].setComponents(Y-U,X-N,F-V,R-_).normalize(),Q===2000)K[5].setComponents(Y+U,X+N,F+V,R+_).normalize();else if(Q===2001)K[5].setComponents(U,N,V,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();q6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();q6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(q6)}intersectsSprite(J){return q6.center.set(0,0,0),q6.radius=0.7071067811865476,q6.applyMatrix4(J.matrixWorld),this.intersectsSphere(q6)}intersectsSphere(J){let Q=this.planes,K=J.center,Z=-J.radius;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(K)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let K=0;K<6;K++){let Z=Q[K];if(B7.x=Z.normal.x>0?J.max.x:J.min.x,B7.y=Z.normal.y>0?J.max.y:J.min.y,B7.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(B7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let K=0;K<6;K++)if(Q[K].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nJ extends l9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new d0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var z7=new T,w7=new T,rZ=new A8,TJ=new lJ,I7=new u9,cQ=new T,tZ=new T;class ZQ extends y8{constructor(J=new h8,Q=new nJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,K=[0];for(let Z=1,$=Q.count;Z<$;Z++)z7.fromBufferAttribute(Q,Z-1),w7.fromBufferAttribute(Q,Z),K[Z]=K[Z-1],K[Z]+=z7.distanceTo(w7);J.setAttribute("lineDistance",new B8(K,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Q){let K=this.geometry,Z=this.matrixWorld,$=J.params.Line.threshold,W=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(I7.copy(K.boundingSphere),I7.applyMatrix4(Z),I7.radius+=$,J.ray.intersectsSphere(I7)===!1)return;rZ.copy(Z).invert(),TJ.copy(J.ray).applyMatrix4(rZ);let U=$/((this.scale.x+this.scale.y+this.scale.z)/3),Y=U*U,q=this.isLineSegments?2:1,H=K.index,X=K.attributes.position;if(H!==null){let D=Math.max(0,W.start),O=Math.min(H.count,W.start+W.count);for(let V=D,F=O-1;V<F;V+=q){let G=H.getX(V),E=H.getX(V+1),_=M7(this,J,TJ,Y,G,E);if(_)Q.push(_)}if(this.isLineLoop){let V=H.getX(O-1),F=H.getX(D),G=M7(this,J,TJ,Y,V,F);if(G)Q.push(G)}}else{let D=Math.max(0,W.start),O=Math.min(X.count,W.start+W.count);for(let V=D,F=O-1;V<F;V+=q){let G=M7(this,J,TJ,Y,V,V+1);if(G)Q.push(G)}if(this.isLineLoop){let V=M7(this,J,TJ,Y,O-1,D);if(V)Q.push(V)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let U=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=$}}}}}function M7(J,Q,K,Z,$,W){let U=J.geometry.attributes.position;if(z7.fromBufferAttribute(U,$),w7.fromBufferAttribute(U,W),K.distanceSqToSegment(z7,w7,cQ,tZ)>Z)return;cQ.applyMatrix4(J.matrixWorld);let q=Q.ray.origin.distanceTo(cQ);if(q<Q.near||q>Q.far)return;return{distance:q,point:tZ.clone().applyMatrix4(J.matrixWorld),index:$,face:null,faceIndex:null,barycoord:null,object:J}}class V6 extends l9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new d0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var eZ=new A8,rQ=new lJ,A7=new u9,k7=new T;class KJ extends y8{constructor(J=new h8,Q=new V6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let K=this.geometry,Z=this.matrixWorld,$=J.params.Points.threshold,W=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(A7.copy(K.boundingSphere),A7.applyMatrix4(Z),A7.radius+=$,J.ray.intersectsSphere(A7)===!1)return;eZ.copy(Z).invert(),rQ.copy(J.ray).applyMatrix4(eZ);let U=$/((this.scale.x+this.scale.y+this.scale.z)/3),Y=U*U,q=K.index,N=K.attributes.position;if(q!==null){let X=Math.max(0,W.start),D=Math.min(q.count,W.start+W.count);for(let O=X,V=D;O<V;O++){let F=q.getX(O);k7.fromBufferAttribute(N,F),J$(k7,F,Y,Z,J,Q,this)}}else{let X=Math.max(0,W.start),D=Math.min(N.count,W.start+W.count);for(let O=X,V=D;O<V;O++)k7.fromBufferAttribute(N,O),J$(k7,O,Y,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let U=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[U]=$}}}}}function J$(J,Q,K,Z,$,W,U){let Y=rQ.distanceSqToPoint(J);if(Y<K){let q=new T;rQ.closestPointToPoint(J,q),q.applyMatrix4(Z);let H=$.ray.origin.distanceTo(q);if(H<$.near||H>$.far)return;W.push({distance:H,distanceToRay:Math.sqrt(Y),point:q,index:Q,face:null,faceIndex:null,barycoord:null,object:U})}}class Y0 extends y8{constructor(){super();this.isGroup=!0,this.type="Group"}}class R6 extends a8{constructor(J,Q,K,Z,$,W,U,Y,q){super(J,Q,K,Z,$,W,U,Y,q);this.isCanvasTexture=!0,this.needsUpdate=!0}}class $Q extends a8{constructor(J,Q,K,Z,$,W,U,Y,q,H=1026){if(H!==1026&&H!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(K===void 0&&H===1026)K=1014;if(K===void 0&&H===1027)K=1020;super(null,Z,$,W,U,Y,H,K,q);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=U!==void 0?U:1003,this.minFilter=Y!==void 0?Y:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class F9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let K=this.getUtoTmapping(J);return this.getPoint(K,Q)}getPoints(J=5){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPoint(K/J));return Q}getSpacedPoints(J=5){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPointAt(K/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],K,Z=this.getPoint(0),$=0;Q.push(0);for(let W=1;W<=J;W++)K=this.getPoint(W/J),$+=K.distanceTo(Z),Q.push($),Z=K;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let K=this.getLengths(),Z=0,$=K.length,W;if(Q)W=Q;else W=J*K[$-1];let U=0,Y=$-1,q;while(U<=Y)if(Z=Math.floor(U+(Y-U)/2),q=K[Z]-W,q<0)U=Z+1;else if(q>0)Y=Z-1;else{Y=Z;break}if(Z=Y,K[Z]===W)return Z/($-1);let H=K[Z],X=K[Z+1]-H,D=(W-H)/X;return(Z+D)/($-1)}getTangent(J,Q){let Z=J-0.0001,$=J+0.0001;if(Z<0)Z=0;if($>1)$=1;let W=this.getPoint(Z),U=this.getPoint($),Y=Q||(W.isVector2?new g0:new T);return Y.copy(U).sub(W).normalize(),Y}getTangentAt(J,Q){let K=this.getUtoTmapping(J);return this.getTangent(K,Q)}computeFrenetFrames(J,Q){let K=new T,Z=[],$=[],W=[],U=new T,Y=new A8;for(let D=0;D<=J;D++){let O=D/J;Z[D]=this.getTangentAt(O,new T)}$[0]=new T,W[0]=new T;let q=Number.MAX_VALUE,H=Math.abs(Z[0].x),N=Math.abs(Z[0].y),X=Math.abs(Z[0].z);if(H<=q)q=H,K.set(1,0,0);if(N<=q)q=N,K.set(0,1,0);if(X<=q)K.set(0,0,1);U.crossVectors(Z[0],K).normalize(),$[0].crossVectors(Z[0],U),W[0].crossVectors(Z[0],$[0]);for(let D=1;D<=J;D++){if($[D]=$[D-1].clone(),W[D]=W[D-1].clone(),U.crossVectors(Z[D-1],Z[D]),U.length()>Number.EPSILON){U.normalize();let O=Math.acos(H8(Z[D-1].dot(Z[D]),-1,1));$[D].applyMatrix4(Y.makeRotationAxis(U,O))}W[D].crossVectors(Z[D],$[D])}if(Q===!0){let D=Math.acos(H8($[0].dot($[J]),-1,1));if(D/=J,Z[0].dot(U.crossVectors($[0],$[J]))>0)D=-D;for(let O=1;O<=J;O++)$[O].applyMatrix4(Y.makeRotationAxis(Z[O],D*O)),W[O].crossVectors(Z[O],$[O])}return{tangents:Z,normals:$,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class sJ extends F9{constructor(J=0,Q=0,K=1,Z=1,$=0,W=Math.PI*2,U=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=K,this.yRadius=Z,this.aStartAngle=$,this.aEndAngle=W,this.aClockwise=U,this.aRotation=Y}getPoint(J,Q=new g0){let K=Q,Z=Math.PI*2,$=this.aEndAngle-this.aStartAngle,W=Math.abs($)<Number.EPSILON;while($<0)$+=Z;while($>Z)$-=Z;if($<Number.EPSILON)if(W)$=0;else $=Z;if(this.aClockwise===!0&&!W)if($===Z)$=-Z;else $=$-Z;let U=this.aStartAngle+J*$,Y=this.aX+this.xRadius*Math.cos(U),q=this.aY+this.yRadius*Math.sin(U);if(this.aRotation!==0){let H=Math.cos(this.aRotation),N=Math.sin(this.aRotation),X=Y-this.aX,D=q-this.aY;Y=X*H-D*N+this.aX,q=X*N+D*H+this.aY}return K.set(Y,q)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class sK extends sJ{constructor(J,Q,K,Z,$,W){super(J,Q,K,K,Z,$,W);this.isArcCurve=!0,this.type="ArcCurve"}}function iK(){let J=0,Q=0,K=0,Z=0;function $(W,U,Y,q){J=W,Q=Y,K=-3*W+3*U-2*Y-q,Z=2*W-2*U+Y+q}return{initCatmullRom:function(W,U,Y,q,H){$(U,Y,H*(Y-W),H*(q-U))},initNonuniformCatmullRom:function(W,U,Y,q,H,N,X){let D=(U-W)/H-(Y-W)/(H+N)+(Y-U)/N,O=(Y-U)/N-(q-U)/(N+X)+(q-Y)/X;D*=N,O*=N,$(U,Y,D,O)},calc:function(W){let U=W*W,Y=U*W;return J+Q*W+K*U+Z*Y}}}var C7=new T,nQ=new iK,sQ=new iK,iQ=new iK;class oK extends F9{constructor(J=[],Q=!1,K="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=K,this.tension=Z}getPoint(J,Q=new T){let K=Q,Z=this.points,$=Z.length,W=($-(this.closed?0:1))*J,U=Math.floor(W),Y=W-U;if(this.closed)U+=U>0?0:(Math.floor(Math.abs(U)/$)+1)*$;else if(Y===0&&U===$-1)U=$-2,Y=1;let q,H;if(this.closed||U>0)q=Z[(U-1)%$];else C7.subVectors(Z[0],Z[1]).add(Z[0]),q=C7;let N=Z[U%$],X=Z[(U+1)%$];if(this.closed||U+2<$)H=Z[(U+2)%$];else C7.subVectors(Z[$-1],Z[$-2]).add(Z[$-1]),H=C7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let D=this.curveType==="chordal"?0.5:0.25,O=Math.pow(q.distanceToSquared(N),D),V=Math.pow(N.distanceToSquared(X),D),F=Math.pow(X.distanceToSquared(H),D);if(V<0.0001)V=1;if(O<0.0001)O=V;if(F<0.0001)F=V;nQ.initNonuniformCatmullRom(q.x,N.x,X.x,H.x,O,V,F),sQ.initNonuniformCatmullRom(q.y,N.y,X.y,H.y,O,V,F),iQ.initNonuniformCatmullRom(q.z,N.z,X.z,H.z,O,V,F)}else if(this.curveType==="catmullrom")nQ.initCatmullRom(q.x,N.x,X.x,H.x,this.tension),sQ.initCatmullRom(q.y,N.y,X.y,H.y,this.tension),iQ.initCatmullRom(q.z,N.z,X.z,H.z,this.tension);return K.set(nQ.calc(Y),sQ.calc(Y),iQ.calc(Y)),K}copy(J){super.copy(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,K=this.points.length;Q<K;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(new T().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function Q$(J,Q,K,Z,$){let W=(Z-Q)*0.5,U=($-K)*0.5,Y=J*J,q=J*Y;return(2*K-2*Z+W+U)*q+(-3*K+3*Z-2*W-U)*Y+W*J+K}function ZU(J,Q){let K=1-J;return K*K*Q}function $U(J,Q){return 2*(1-J)*J*Q}function WU(J,Q){return J*J*Q}function jJ(J,Q,K,Z){return ZU(J,Q)+$U(J,K)+WU(J,Z)}function YU(J,Q){let K=1-J;return K*K*K*Q}function UU(J,Q){let K=1-J;return 3*K*K*J*Q}function XU(J,Q){return 3*(1-J)*J*J*Q}function HU(J,Q){return J*J*J*Q}function vJ(J,Q,K,Z,$){return YU(J,Q)+UU(J,K)+XU(J,Z)+HU(J,$)}class WQ extends F9{constructor(J=new g0,Q=new g0,K=new g0,Z=new g0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=K,this.v3=Z}getPoint(J,Q=new g0){let K=Q,Z=this.v0,$=this.v1,W=this.v2,U=this.v3;return K.set(vJ(J,Z.x,$.x,W.x,U.x),vJ(J,Z.y,$.y,W.y,U.y)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class aK extends F9{constructor(J=new T,Q=new T,K=new T,Z=new T){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=K,this.v3=Z}getPoint(J,Q=new T){let K=Q,Z=this.v0,$=this.v1,W=this.v2,U=this.v3;return K.set(vJ(J,Z.x,$.x,W.x,U.x),vJ(J,Z.y,$.y,W.y,U.y),vJ(J,Z.z,$.z,W.z,U.z)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class YQ extends F9{constructor(J=new g0,Q=new g0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new g0){let K=Q;if(J===1)K.copy(this.v2);else K.copy(this.v2).sub(this.v1),K.multiplyScalar(J).add(this.v1);return K}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new g0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class rK extends F9{constructor(J=new T,Q=new T){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new T){let K=Q;if(J===1)K.copy(this.v2);else K.copy(this.v2).sub(this.v1),K.multiplyScalar(J).add(this.v1);return K}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new T){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class UQ extends F9{constructor(J=new g0,Q=new g0,K=new g0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=K}getPoint(J,Q=new g0){let K=Q,Z=this.v0,$=this.v1,W=this.v2;return K.set(jJ(J,Z.x,$.x,W.x),jJ(J,Z.y,$.y,W.y)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class tK extends F9{constructor(J=new T,Q=new T,K=new T){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=K}getPoint(J,Q=new T){let K=Q,Z=this.v0,$=this.v1,W=this.v2;return K.set(jJ(J,Z.x,$.x,W.x),jJ(J,Z.y,$.y,W.y),jJ(J,Z.z,$.z,W.z)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class XQ extends F9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new g0){let K=Q,Z=this.points,$=(Z.length-1)*J,W=Math.floor($),U=$-W,Y=Z[W===0?W:W-1],q=Z[W],H=Z[W>Z.length-2?Z.length-1:W+1],N=Z[W>Z.length-3?Z.length-1:W+2];return K.set(Q$(U,Y.x,q.x,H.x,N.x),Q$(U,Y.y,q.y,H.y,N.y)),K}copy(J){super.copy(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,K=this.points.length;Q<K;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(new g0().fromArray(Z))}return this}}var K$=Object.freeze({__proto__:null,ArcCurve:sK,CatmullRomCurve3:oK,CubicBezierCurve:WQ,CubicBezierCurve3:aK,EllipseCurve:sJ,LineCurve:YQ,LineCurve3:rK,QuadraticBezierCurve:UQ,QuadraticBezierCurve3:tK,SplineCurve:XQ});class eK extends F9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let K=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new K$[K](Q,J))}return this}getPoint(J,Q){let K=J*this.getLength(),Z=this.getCurveLengths(),$=0;while($<Z.length){if(Z[$]>=K){let W=Z[$]-K,U=this.curves[$],Y=U.getLength(),q=Y===0?0:1-W/Y;return U.getPointAt(q,Q)}$++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let K=0,Z=this.curves.length;K<Z;K++)Q+=this.curves[K].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPoint(K/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],K;for(let Z=0,$=this.curves;Z<$.length;Z++){let W=$[Z],U=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,Y=W.getPoints(U);for(let q=0;q<Y.length;q++){let H=Y[q];if(K&&K.equals(H))continue;Q.push(H),K=H}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,K=J.curves.length;Q<K;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,K=this.curves.length;Q<K;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,K=J.curves.length;Q<K;Q++){let Z=J.curves[Q];this.curves.push(new K$[Z.type]().fromJSON(Z))}return this}}class JZ extends eK{constructor(J){super();if(this.type="Path",this.currentPoint=new g0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,K=J.length;Q<K;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let K=new YQ(this.currentPoint.clone(),new g0(J,Q));return this.curves.push(K),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,K,Z){let $=new UQ(this.currentPoint.clone(),new g0(J,Q),new g0(K,Z));return this.curves.push($),this.currentPoint.set(K,Z),this}bezierCurveTo(J,Q,K,Z,$,W){let U=new WQ(this.currentPoint.clone(),new g0(J,Q),new g0(K,Z),new g0($,W));return this.curves.push(U),this.currentPoint.set($,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),K=new XQ(Q);return this.curves.push(K),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,K,Z,$,W){let U=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+U,Q+Y,K,Z,$,W),this}absarc(J,Q,K,Z,$,W){return this.absellipse(J,Q,K,K,Z,$,W),this}ellipse(J,Q,K,Z,$,W,U,Y){let q=this.currentPoint.x,H=this.currentPoint.y;return this.absellipse(J+q,Q+H,K,Z,$,W,U,Y),this}absellipse(J,Q,K,Z,$,W,U,Y){let q=new sJ(J,Q,K,Z,$,W,U,Y);if(this.curves.length>0){let N=q.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(q);let H=q.getPoint(1);return this.currentPoint.copy(H),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class HQ extends h8{constructor(J=[new g0(0,-0.5),new g0(0.5,0),new g0(0,0.5)],Q=12,K=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:K,phiLength:Z},Q=Math.floor(Q),Z=H8(Z,0,Math.PI*2);let $=[],W=[],U=[],Y=[],q=[],H=1/Q,N=new T,X=new g0,D=new T,O=new T,V=new T,F=0,G=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:F=J[E+1].x-J[E].x,G=J[E+1].y-J[E].y,D.x=G*1,D.y=-F,D.z=G*0,V.copy(D),D.normalize(),Y.push(D.x,D.y,D.z);break;case J.length-1:Y.push(V.x,V.y,V.z);break;default:F=J[E+1].x-J[E].x,G=J[E+1].y-J[E].y,D.x=G*1,D.y=-F,D.z=G*0,O.copy(D),D.x+=V.x,D.y+=V.y,D.z+=V.z,D.normalize(),Y.push(D.x,D.y,D.z),V.copy(O)}for(let E=0;E<=Q;E++){let _=K+E*H*Z,R=Math.sin(_),L=Math.cos(_);for(let A=0;A<=J.length-1;A++){N.x=J[A].x*R,N.y=J[A].y,N.z=J[A].x*L,W.push(N.x,N.y,N.z),X.x=E/Q,X.y=A/(J.length-1),U.push(X.x,X.y);let M=Y[3*A+0]*R,C=Y[3*A+1],f=Y[3*A+0]*L;q.push(M,C,f)}}for(let E=0;E<Q;E++)for(let _=0;_<J.length-1;_++){let R=_+E*J.length,L=R,A=R+J.length,M=R+J.length+1,C=R+1;$.push(L,A,C),$.push(M,C,A)}this.setIndex($),this.setAttribute("position",new B8(W,3)),this.setAttribute("uv",new B8(U,2)),this.setAttribute("normal",new B8(q,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new HQ(J.points,J.segments,J.phiStart,J.phiLength)}}class m8 extends HQ{constructor(J=1,Q=1,K=4,Z=8){let $=new JZ;$.absarc(0,-Q/2,J,Math.PI*1.5,0),$.absarc(0,Q/2,J,0,Math.PI*0.5);super($.getPoints(K),Z);this.type="CapsuleGeometry",this.parameters={radius:J,length:Q,capSegments:K,radialSegments:Z}}static fromJSON(J){return new m8(J.radius,J.length,J.capSegments,J.radialSegments)}}class T9 extends h8{constructor(J=1,Q=32,K=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:K,thetaLength:Z},Q=Math.max(3,Q);let $=[],W=[],U=[],Y=[],q=new T,H=new g0;W.push(0,0,0),U.push(0,0,1),Y.push(0.5,0.5);for(let N=0,X=3;N<=Q;N++,X+=3){let D=K+N/Q*Z;q.x=J*Math.cos(D),q.y=J*Math.sin(D),W.push(q.x,q.y,q.z),U.push(0,0,1),H.x=(W[X]/J+1)/2,H.y=(W[X+1]/J+1)/2,Y.push(H.x,H.y)}for(let N=1;N<=Q;N++)$.push(N,N+1,0);this.setIndex($),this.setAttribute("position",new B8(W,3)),this.setAttribute("normal",new B8(U,3)),this.setAttribute("uv",new B8(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class a0 extends h8{constructor(J=1,Q=1,K=1,Z=32,$=1,W=!1,U=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:K,radialSegments:Z,heightSegments:$,openEnded:W,thetaStart:U,thetaLength:Y};let q=this;Z=Math.floor(Z),$=Math.floor($);let H=[],N=[],X=[],D=[],O=0,V=[],F=K/2,G=0;if(E(),W===!1){if(J>0)_(!0);if(Q>0)_(!1)}this.setIndex(H),this.setAttribute("position",new B8(N,3)),this.setAttribute("normal",new B8(X,3)),this.setAttribute("uv",new B8(D,2));function E(){let R=new T,L=new T,A=0,M=(Q-J)/K;for(let C=0;C<=$;C++){let f=[],B=C/$,k=B*(Q-J)+J;for(let j=0;j<=Z;j++){let v=j/Z,h=v*Y+U,u=Math.sin(h),y=Math.cos(h);L.x=k*u,L.y=-B*K+F,L.z=k*y,N.push(L.x,L.y,L.z),R.set(u,M,y).normalize(),X.push(R.x,R.y,R.z),D.push(v,1-B),f.push(O++)}V.push(f)}for(let C=0;C<Z;C++)for(let f=0;f<$;f++){let B=V[f][C],k=V[f+1][C],j=V[f+1][C+1],v=V[f][C+1];if(J>0||f!==0)H.push(B,k,v),A+=3;if(Q>0||f!==$-1)H.push(k,j,v),A+=3}q.addGroup(G,A,0),G+=A}function _(R){let L=O,A=new g0,M=new T,C=0,f=R===!0?J:Q,B=R===!0?1:-1;for(let j=1;j<=Z;j++)N.push(0,F*B,0),X.push(0,B,0),D.push(0.5,0.5),O++;let k=O;for(let j=0;j<=Z;j++){let h=j/Z*Y+U,u=Math.cos(h),y=Math.sin(h);M.x=f*y,M.y=F*B,M.z=f*u,N.push(M.x,M.y,M.z),X.push(0,B,0),A.x=u*0.5+0.5,A.y=y*0.5*B+0.5,D.push(A.x,A.y),O++}for(let j=0;j<Z;j++){let v=L+j,h=k+j;if(R===!0)H.push(h,h+1,v);else H.push(h+1,h,v);C+=3}q.addGroup(G,C,R===!0?1:2),G+=C}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class q8 extends a0{constructor(J=1,Q=1,K=32,Z=1,$=!1,W=0,U=Math.PI*2){super(0,J,Q,K,Z,$,W,U);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:K,heightSegments:Z,openEnded:$,thetaStart:W,thetaLength:U}}static fromJSON(J){return new q8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class iJ extends h8{constructor(J=[],Q=[],K=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:K,detail:Z};let $=[],W=[];if(U(Z),q(K),H(),this.setAttribute("position",new B8($,3)),this.setAttribute("normal",new B8($.slice(),3)),this.setAttribute("uv",new B8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function U(E){let _=new T,R=new T,L=new T;for(let A=0;A<Q.length;A+=3)D(Q[A+0],_),D(Q[A+1],R),D(Q[A+2],L),Y(_,R,L,E)}function Y(E,_,R,L){let A=L+1,M=[];for(let C=0;C<=A;C++){M[C]=[];let f=E.clone().lerp(R,C/A),B=_.clone().lerp(R,C/A),k=A-C;for(let j=0;j<=k;j++)if(j===0&&C===A)M[C][j]=f;else M[C][j]=f.clone().lerp(B,j/k)}for(let C=0;C<A;C++)for(let f=0;f<2*(A-C)-1;f++){let B=Math.floor(f/2);if(f%2===0)X(M[C][B+1]),X(M[C+1][B]),X(M[C][B]);else X(M[C][B+1]),X(M[C+1][B+1]),X(M[C+1][B])}}function q(E){let _=new T;for(let R=0;R<$.length;R+=3)_.x=$[R+0],_.y=$[R+1],_.z=$[R+2],_.normalize().multiplyScalar(E),$[R+0]=_.x,$[R+1]=_.y,$[R+2]=_.z}function H(){let E=new T;for(let _=0;_<$.length;_+=3){E.x=$[_+0],E.y=$[_+1],E.z=$[_+2];let R=F(E)/2/Math.PI+0.5,L=G(E)/Math.PI+0.5;W.push(R,1-L)}O(),N()}function N(){for(let E=0;E<W.length;E+=6){let _=W[E+0],R=W[E+2],L=W[E+4],A=Math.max(_,R,L),M=Math.min(_,R,L);if(A>0.9&&M<0.1){if(_<0.2)W[E+0]+=1;if(R<0.2)W[E+2]+=1;if(L<0.2)W[E+4]+=1}}}function X(E){$.push(E.x,E.y,E.z)}function D(E,_){let R=E*3;_.x=J[R+0],_.y=J[R+1],_.z=J[R+2]}function O(){let E=new T,_=new T,R=new T,L=new T,A=new g0,M=new g0,C=new g0;for(let f=0,B=0;f<$.length;f+=9,B+=6){E.set($[f+0],$[f+1],$[f+2]),_.set($[f+3],$[f+4],$[f+5]),R.set($[f+6],$[f+7],$[f+8]),A.set(W[B+0],W[B+1]),M.set(W[B+2],W[B+3]),C.set(W[B+4],W[B+5]),L.copy(E).add(_).add(R).divideScalar(3);let k=F(L);V(A,B+0,E,k),V(M,B+2,_,k),V(C,B+4,R,k)}}function V(E,_,R,L){if(L<0&&E.x===1)W[_]=E.x-1;if(R.x===0&&R.z===0)W[_]=L/2/Math.PI+0.5}function F(E){return Math.atan2(E.z,-E.x)}function G(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new iJ(J.vertices,J.indices,J.radius,J.details)}}class F6 extends iJ{constructor(J=1,Q=0){let K=(1+Math.sqrt(5))/2,Z=1/K,$=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Z,-K,0,-Z,K,0,Z,-K,0,Z,K,-Z,-K,0,-Z,K,0,Z,-K,0,Z,K,0,-K,0,-Z,K,0,-Z,-K,0,Z,K,0,Z],W=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super($,W,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new F6(J.radius,J.detail)}}class W9 extends iJ{constructor(J=1,Q=0){let K=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(K,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new W9(J.radius,J.detail)}}class z9 extends h8{constructor(J=1,Q=1,K=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:K,heightSegments:Z};let $=J/2,W=Q/2,U=Math.floor(K),Y=Math.floor(Z),q=U+1,H=Y+1,N=J/U,X=Q/Y,D=[],O=[],V=[],F=[];for(let G=0;G<H;G++){let E=G*X-W;for(let _=0;_<q;_++){let R=_*N-$;O.push(R,-E,0),V.push(0,0,1),F.push(_/U),F.push(1-G/Y)}}for(let G=0;G<Y;G++)for(let E=0;E<U;E++){let _=E+q*G,R=E+q*(G+1),L=E+1+q*(G+1),A=E+1+q*G;D.push(_,R,A),D.push(R,L,A)}this.setIndex(D),this.setAttribute("position",new B8(O,3)),this.setAttribute("normal",new B8(V,3)),this.setAttribute("uv",new B8(F,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new z9(J.width,J.height,J.widthSegments,J.heightSegments)}}class oJ extends h8{constructor(J=0.5,Q=1,K=32,Z=1,$=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:K,phiSegments:Z,thetaStart:$,thetaLength:W},K=Math.max(3,K),Z=Math.max(1,Z);let U=[],Y=[],q=[],H=[],N=J,X=(Q-J)/Z,D=new T,O=new g0;for(let V=0;V<=Z;V++){for(let F=0;F<=K;F++){let G=$+F/K*W;D.x=N*Math.cos(G),D.y=N*Math.sin(G),Y.push(D.x,D.y,D.z),q.push(0,0,1),O.x=(D.x/Q+1)/2,O.y=(D.y/Q+1)/2,H.push(O.x,O.y)}N+=X}for(let V=0;V<Z;V++){let F=V*(K+1);for(let G=0;G<K;G++){let E=G+F,_=E,R=E+K+1,L=E+K+2,A=E+1;U.push(_,R,A),U.push(R,L,A)}}this.setIndex(U),this.setAttribute("position",new B8(Y,3)),this.setAttribute("normal",new B8(q,3)),this.setAttribute("uv",new B8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new oJ(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class t0 extends h8{constructor(J=1,Q=32,K=16,Z=0,$=Math.PI*2,W=0,U=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:K,phiStart:Z,phiLength:$,thetaStart:W,thetaLength:U},Q=Math.max(3,Math.floor(Q)),K=Math.max(2,Math.floor(K));let Y=Math.min(W+U,Math.PI),q=0,H=[],N=new T,X=new T,D=[],O=[],V=[],F=[];for(let G=0;G<=K;G++){let E=[],_=G/K,R=0;if(G===0&&W===0)R=0.5/Q;else if(G===K&&Y===Math.PI)R=-0.5/Q;for(let L=0;L<=Q;L++){let A=L/Q;N.x=-J*Math.cos(Z+A*$)*Math.sin(W+_*U),N.y=J*Math.cos(W+_*U),N.z=J*Math.sin(Z+A*$)*Math.sin(W+_*U),O.push(N.x,N.y,N.z),X.copy(N).normalize(),V.push(X.x,X.y,X.z),F.push(A+R,1-_),E.push(q++)}H.push(E)}for(let G=0;G<K;G++)for(let E=0;E<Q;E++){let _=H[G][E+1],R=H[G][E],L=H[G+1][E],A=H[G+1][E+1];if(G!==0||W>0)D.push(_,R,A);if(G!==K-1||Y<Math.PI)D.push(R,L,A)}this.setIndex(D),this.setAttribute("position",new B8(O,3)),this.setAttribute("normal",new B8(V,3)),this.setAttribute("uv",new B8(F,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new t0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class u8 extends h8{constructor(J=1,Q=0.4,K=12,Z=48,$=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:K,tubularSegments:Z,arc:$},K=Math.floor(K),Z=Math.floor(Z);let W=[],U=[],Y=[],q=[],H=new T,N=new T,X=new T;for(let D=0;D<=K;D++)for(let O=0;O<=Z;O++){let V=O/Z*$,F=D/K*Math.PI*2;N.x=(J+Q*Math.cos(F))*Math.cos(V),N.y=(J+Q*Math.cos(F))*Math.sin(V),N.z=Q*Math.sin(F),U.push(N.x,N.y,N.z),H.x=J*Math.cos(V),H.y=J*Math.sin(V),X.subVectors(N,H).normalize(),Y.push(X.x,X.y,X.z),q.push(O/Z),q.push(D/K)}for(let D=1;D<=K;D++)for(let O=1;O<=Z;O++){let V=(Z+1)*D+O-1,F=(Z+1)*(D-1)+O-1,G=(Z+1)*(D-1)+O,E=(Z+1)*D+O;W.push(V,F,E),W.push(F,G,E)}this.setIndex(W),this.setAttribute("position",new B8(U,3)),this.setAttribute("normal",new B8(Y,3)),this.setAttribute("uv",new B8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class Z0 extends l9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new d0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new d0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new g0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class r8 extends Z0{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new g0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return H8(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new d0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new d0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new d0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class QZ extends l9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class KZ extends l9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function P7(J,Q,K){if(!J||!K&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function qU(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class ZJ{constructor(J,Q,K,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor(K),this.sampleValues=Q,this.valueSize=K,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,K=this._cachedIndex,Z=Q[K],$=Q[K-1];K:{J:{let W;Q:{Z:if(!(J<Z)){for(let U=K+2;;){if(Z===void 0){if(J<$)break Z;return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}if(K===U)break;if($=Z,Z=Q[++K],J<Z)break J}W=Q.length;break Q}if(!(J>=$)){let U=Q[1];if(J<U)K=2,$=U;for(let Y=K-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===Y)break;if(Z=$,$=Q[--K-1],J>=$)break J}W=K,K=0;break Q}break K}while(K<W){let U=K+W>>>1;if(J<Q[U])W=U;else K=U+1}if(Z=Q[K],$=Q[K-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}this._cachedIndex=K,this.intervalChanged_(K,$,Z)}return this.interpolate_(K,$,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,K=this.sampleValues,Z=this.valueSize,$=J*Z;for(let W=0;W!==Z;++W)Q[W]=K[$+W];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ZZ extends ZJ{constructor(J,Q,K,Z){super(J,Q,K,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,K){let Z=this.parameterPositions,$=J-2,W=J+1,U=Z[$],Y=Z[W];if(U===void 0)switch(this.getSettings_().endingStart){case 2401:$=J,U=2*Q-K;break;case 2402:$=Z.length-2,U=Q+Z[$]-Z[$+1];break;default:$=J,U=K}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,Y=2*K-Q;break;case 2402:W=1,Y=K+Z[1]-Z[0];break;default:W=J-1,Y=Q}let q=(K-Q)*0.5,H=this.valueSize;this._weightPrev=q/(Q-U),this._weightNext=q/(Y-K),this._offsetPrev=$*H,this._offsetNext=W*H}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,U=this.valueSize,Y=J*U,q=Y-U,H=this._offsetPrev,N=this._offsetNext,X=this._weightPrev,D=this._weightNext,O=(K-Q)/(Z-Q),V=O*O,F=V*O,G=-X*F+2*X*V-X*O,E=(1+X)*F+(-1.5-2*X)*V+(-0.5+X)*O+1,_=(-1-D)*F+(1.5+D)*V+0.5*O,R=D*F-D*V;for(let L=0;L!==U;++L)$[L]=G*W[H+L]+E*W[q+L]+_*W[Y+L]+R*W[N+L];return $}}class $Z extends ZJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,U=this.valueSize,Y=J*U,q=Y-U,H=(K-Q)/(Z-Q),N=1-H;for(let X=0;X!==U;++X)$[X]=W[q+X]*N+W[Y+X]*H;return $}}class WZ extends ZJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class A9{constructor(J,Q,K,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=P7(Q,this.TimeBufferType),this.values=P7(K,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,K;if(Q.toJSON!==this.toJSON)K=Q.toJSON(J);else{K={name:J.name,times:P7(J.times,Array),values:P7(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)K.interpolation=Z}return K.type=J.ValueTypeName,K}InterpolantFactoryMethodDiscrete(J){return new WZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new $Z(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new ZZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let K="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(K);return console.warn("THREE.KeyframeTrack:",K),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let K=0,Z=Q.length;K!==Z;++K)Q[K]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let K=0,Z=Q.length;K!==Z;++K)Q[K]*=J}return this}trim(J,Q){let K=this.times,Z=K.length,$=0,W=Z-1;while($!==Z&&K[$]<J)++$;while(W!==-1&&K[W]>Q)--W;if(++W,$!==0||W!==Z){if($>=W)W=Math.max(W,1),$=W-1;let U=this.getValueSize();this.times=K.slice($,W),this.values=this.values.slice($*U,W*U)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let K=this.times,Z=this.values,$=K.length;if($===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let U=0;U!==$;U++){let Y=K[U];if(typeof Y==="number"&&isNaN(Y)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,U,Y),J=!1;break}if(W!==null&&W>Y){console.error("THREE.KeyframeTrack: Out of order keys.",this,U,Y,W),J=!1;break}W=Y}if(Z!==void 0){if(qU(Z))for(let U=0,Y=Z.length;U!==Y;++U){let q=Z[U];if(isNaN(q)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,U,q),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),K=this.getValueSize(),Z=this.getInterpolation()===2302,$=J.length-1,W=1;for(let U=1;U<$;++U){let Y=!1,q=J[U],H=J[U+1];if(q!==H&&(U!==1||q!==J[0]))if(!Z){let N=U*K,X=N-K,D=N+K;for(let O=0;O!==K;++O){let V=Q[N+O];if(V!==Q[X+O]||V!==Q[D+O]){Y=!0;break}}}else Y=!0;if(Y){if(U!==W){J[W]=J[U];let N=U*K,X=W*K;for(let D=0;D!==K;++D)Q[X+D]=Q[N+D]}++W}}if($>0){J[W]=J[$];for(let U=$*K,Y=W*K,q=0;q!==K;++q)Q[Y+q]=Q[U+q];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*K);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}A9.prototype.TimeBufferType=Float32Array;A9.prototype.ValueBufferType=Float32Array;A9.prototype.DefaultInterpolation=2301;class L6 extends A9{constructor(J,Q,K){super(J,Q,K)}}L6.prototype.ValueTypeName="bool";L6.prototype.ValueBufferType=Array;L6.prototype.DefaultInterpolation=2300;L6.prototype.InterpolantFactoryMethodLinear=void 0;L6.prototype.InterpolantFactoryMethodSmooth=void 0;class YZ extends A9{}YZ.prototype.ValueTypeName="color";class UZ extends A9{}UZ.prototype.ValueTypeName="number";class XZ extends ZJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,U=this.valueSize,Y=(K-Q)/(Z-Q),q=J*U;for(let H=q+U;q!==H;q+=4)K6.slerpFlat($,0,W,q-U,W,q,Y);return $}}class qQ extends A9{InterpolantFactoryMethodLinear(J){return new XZ(this.times,this.values,this.getValueSize(),J)}}qQ.prototype.ValueTypeName="quaternion";qQ.prototype.InterpolantFactoryMethodSmooth=void 0;class _6 extends A9{constructor(J,Q,K){super(J,Q,K)}}_6.prototype.ValueTypeName="string";_6.prototype.ValueBufferType=Array;_6.prototype.DefaultInterpolation=2300;_6.prototype.InterpolantFactoryMethodLinear=void 0;_6.prototype.InterpolantFactoryMethodSmooth=void 0;class HZ extends A9{}HZ.prototype.ValueTypeName="vector";class qZ{constructor(J,Q,K){let Z=this,$=!1,W=0,U=0,Y=void 0,q=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=K,this.itemStart=function(H){if(U++,$===!1){if(Z.onStart!==void 0)Z.onStart(H,W,U)}$=!0},this.itemEnd=function(H){if(W++,Z.onProgress!==void 0)Z.onProgress(H,W,U);if(W===U){if($=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(H){if(Z.onError!==void 0)Z.onError(H)},this.resolveURL=function(H){if(Y)return Y(H);return H},this.setURLModifier=function(H){return Y=H,this},this.addHandler=function(H,N){return q.push(H,N),this},this.removeHandler=function(H){let N=q.indexOf(H);if(N!==-1)q.splice(N,2);return this},this.getHandler=function(H){for(let N=0,X=q.length;N<X;N+=2){let D=q[N],O=q[N+1];if(D.global)D.lastIndex=0;if(D.test(H))return O}return null}}}var OW=new qZ;class NZ{constructor(J){this.manager=J!==void 0?J:OW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let K=this;return new Promise(function(Z,$){K.load(J,Z,Q,$)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}NZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class $J extends y8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new d0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class NQ extends $J{constructor(J,Q,K){super(J,K);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(y8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new d0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var oQ=new A8,Z$=new T,$$=new T;class EZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new g0(512,512),this.map=null,this.mapPass=null,this.matrix=new A8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cJ,this._frameExtents=new g0(1,1),this._viewportCount=1,this._viewports=[new P8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,K=this.matrix;Z$.setFromMatrixPosition(J.matrixWorld),Q.position.copy(Z$),$$.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt($$),Q.updateMatrixWorld(),oQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oQ),K.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),K.multiply(oQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var W$=new A8,zJ=new T,aQ=new T;class VW extends EZ{constructor(){super(new K9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new g0(4,2),this._viewportCount=6,this._viewports=[new P8(2,1,1,1),new P8(0,1,1,1),new P8(3,1,1,1),new P8(1,1,1,1),new P8(3,0,1,1),new P8(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(J,Q=0){let K=this.camera,Z=this.matrix,$=J.distance||K.far;if($!==K.far)K.far=$,K.updateProjectionMatrix();zJ.setFromMatrixPosition(J.matrixWorld),K.position.copy(zJ),aQ.copy(K.position),aQ.add(this._cubeDirections[Q]),K.up.copy(this._cubeUps[Q]),K.lookAt(aQ),K.updateMatrixWorld(),Z.makeTranslation(-zJ.x,-zJ.y,-zJ.z),W$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),this._frustum.setFromProjectionMatrix(W$)}}class EQ extends $J{constructor(J,Q,K=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=K,this.decay=Z,this.shadow=new VW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class GQ extends JQ{constructor(J=-1,Q=1,K=1,Z=-1,$=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=K,this.bottom=Z,this.near=$,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,K,Z,$,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=Z,this.view.width=$,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),K=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,$=K-J,W=K+J,U=Z+Q,Y=Z-Q;if(this.view!==null&&this.view.enabled){let q=(this.right-this.left)/this.view.fullWidth/this.zoom,H=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=q*this.view.offsetX,W=$+q*this.view.width,U-=H*this.view.offsetY,Y=U-H*this.view.height}this.projectionMatrix.makeOrthographic($,W,U,Y,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class RW extends EZ{constructor(){super(new GQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class DQ extends $J{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(y8.DEFAULT_UP),this.updateMatrix(),this.target=new y8,this.shadow=new RW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class OQ extends $J{constructor(J,Q){super(J,Q);this.isAmbientLight=!0,this.type="AmbientLight"}}class GZ extends K9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class VQ{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Y$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=Y$();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}function Y$(){return performance.now()}var DZ="\\[\\]\\.:\\/",NU=new RegExp("["+DZ+"]","g"),OZ="[^"+DZ+"]",EU="[^"+DZ.replace("\\.","")+"]",GU=/((?:WC+[\/:])*)/.source.replace("WC",OZ),DU=/(WCOD+)?/.source.replace("WCOD",EU),OU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",OZ),VU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",OZ),RU=new RegExp("^"+GU+DU+OU+VU+"$"),FU=["material","materials","bones","map"];class FW{constructor(J,Q,K){let Z=K||C8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let K=this._targetGroup.nCachedObjects_,Z=this._bindings[K];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let K=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,$=K.length;Z!==$;++Z)K[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].unbind()}}class C8{constructor(J,Q,K){this.path=Q,this.parsedPath=K||C8.parseTrackName(Q),this.node=C8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,K){if(!(J&&J.isAnimationObjectGroup))return new C8(J,Q,K);else return new C8.Composite(J,Q,K)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(NU,"")}static parseTrackName(J){let Q=RU.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let K={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=K.nodeName&&K.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let $=K.nodeName.substring(Z+1);if(FU.indexOf($)!==-1)K.nodeName=K.nodeName.substring(0,Z),K.objectName=$}if(K.propertyName===null||K.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return K}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let K=J.skeleton.getBoneByName(Q);if(K!==void 0)return K}if(J.children){let K=function($){for(let W=0;W<$.length;W++){let U=$[W];if(U.name===Q||U.uuid===Q)return U;let Y=K(U.children);if(Y)return Y}return null},Z=K(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)J[Q++]=K[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,K=Q.objectName,Z=Q.propertyName,$=Q.propertyIndex;if(!J)J=C8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(K){let q=Q.objectIndex;switch(K){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let H=0;H<J.length;H++)if(J[H].name===q){q=H;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[K]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[K]}if(q!==void 0){if(J[q]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[q]}}let W=J[Z];if(W===void 0){let q=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+q+"."+Z+" but it wasn't found.",J);return}let U=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)U=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)U=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if($!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[$]!==void 0)$=J.morphTargetDictionary[$]}Y=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=$}else if(W.fromArray!==void 0&&W.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))Y=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][U]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}C8.Composite=FW;C8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};C8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};C8.prototype.GetterByBindingType=[C8.prototype._getValue_direct,C8.prototype._getValue_array,C8.prototype._getValue_arrayElement,C8.prototype._getValue_toArray];C8.prototype.SetterByBindingTypeAndVersioning=[[C8.prototype._setValue_direct,C8.prototype._setValue_direct_setNeedsUpdate,C8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[C8.prototype._setValue_array,C8.prototype._setValue_array_setNeedsUpdate,C8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[C8.prototype._setValue_arrayElement,C8.prototype._setValue_arrayElement_setNeedsUpdate,C8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[C8.prototype._setValue_fromArray,C8.prototype._setValue_fromArray_setNeedsUpdate,C8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eq=new Float32Array(1);function VZ(J,Q,K,Z){let $=LU(Z);switch(K){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/$.components*$.byteLength;case 1029:return J*Q/$.components*$.byteLength;case 1030:return J*Q*2/$.components*$.byteLength;case 1031:return J*Q*2/$.components*$.byteLength;case 1022:return J*Q*3/$.components*$.byteLength;case 1023:return J*Q*4/$.components*$.byteLength;case 1033:return J*Q*4/$.components*$.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${K} format.`)}function LU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function uW(){let J=null,Q=!1,K=null,Z=null;function $(W,U){K(W,U),Z=J.requestAnimationFrame($)}return{start:function(){if(Q===!0)return;if(K===null)return;Z=J.requestAnimationFrame($),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(W){K=W},setContext:function(W){J=W}}}function _U(J){let Q=new WeakMap;function K(Y,q){let{array:H,usage:N}=Y,X=H.byteLength,D=J.createBuffer();J.bindBuffer(q,D),J.bufferData(q,H,N),Y.onUploadCallback();let O;if(H instanceof Float32Array)O=J.FLOAT;else if(H instanceof Uint16Array)if(Y.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(H instanceof Int16Array)O=J.SHORT;else if(H instanceof Uint32Array)O=J.UNSIGNED_INT;else if(H instanceof Int32Array)O=J.INT;else if(H instanceof Int8Array)O=J.BYTE;else if(H instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:D,type:O,bytesPerElement:H.BYTES_PER_ELEMENT,version:Y.version,size:X}}function Z(Y,q,H){let{array:N,updateRanges:X}=q;if(J.bindBuffer(H,Y),X.length===0)J.bufferSubData(H,0,N);else{X.sort((O,V)=>O.start-V.start);let D=0;for(let O=1;O<X.length;O++){let V=X[D],F=X[O];if(F.start<=V.start+V.count+1)V.count=Math.max(V.count,F.start+F.count-V.start);else++D,X[D]=F}X.length=D+1;for(let O=0,V=X.length;O<V;O++){let F=X[O];J.bufferSubData(H,F.start*N.BYTES_PER_ELEMENT,N,F.start,F.count)}q.clearUpdateRanges()}q.onUploadCallback()}function $(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let q=Q.get(Y);if(q)J.deleteBuffer(q.buffer),Q.delete(Y)}function U(Y,q){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let H=Q.get(Y);if(H===void 0)Q.set(Y,K(Y,q));else if(H.version<Y.version){if(H.size!==Y.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(H.buffer,Y,q),H.version=Y.version}}return{get:$,remove:W,update:U}}var BU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IU=`#ifdef USE_ALPHAHASH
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
#endif`,MU=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AU=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kU=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CU=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,PU=`#ifdef USE_AOMAP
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
#endif`,TU=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zU=`#ifdef USE_BATCHING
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
#endif`,wU=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SU=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jU=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vU=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fU=`#ifdef USE_IRIDESCENCE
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
#endif`,yU=`#ifdef USE_BUMPMAP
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
#endif`,bU=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gU=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pU=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mU=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uU=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lU=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dU=`#define PI 3.141592653589793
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
} // validated`,cU=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nU=`vec3 transformedNormal = objectNormal;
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
#endif`,sU=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oU=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rU="gl_FragColor = linearToOutputTexel( gl_FragColor );",tU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eU=`#ifdef USE_ENVMAP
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
#endif`,JX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,QX=`#ifdef USE_ENVMAP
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
#endif`,KX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZX=`#ifdef USE_ENVMAP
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
#endif`,$X=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XX=`#ifdef USE_GRADIENTMAP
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
}`,HX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,EX=`uniform bool receiveShadow;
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
#endif`,GX=`#ifdef USE_ENVMAP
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
#endif`,DX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FX=`PhysicalMaterial material;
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
#endif`,LX=`struct PhysicalMaterial {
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
}`,_X=`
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
#endif`,BX=`#if defined( RE_IndirectDiffuse )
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
#endif`,IX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MX=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AX=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kX=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CX=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,PX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wX=`#if defined( USE_POINTS_UV )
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
#endif`,SX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fX=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bX=`#ifdef USE_MORPHTARGETS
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
#endif`,hX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lX=`#ifdef USE_NORMALMAP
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
#endif`,dX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,X1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,d1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,s1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,N8={alphahash_fragment:BU,alphahash_pars_fragment:IU,alphamap_fragment:MU,alphamap_pars_fragment:AU,alphatest_fragment:kU,alphatest_pars_fragment:CU,aomap_fragment:PU,aomap_pars_fragment:TU,batching_pars_vertex:zU,batching_vertex:wU,begin_vertex:SU,beginnormal_vertex:jU,bsdfs:vU,iridescence_fragment:fU,bumpmap_pars_fragment:yU,clipping_planes_fragment:bU,clipping_planes_pars_fragment:hU,clipping_planes_pars_vertex:xU,clipping_planes_vertex:gU,color_fragment:pU,color_pars_fragment:mU,color_pars_vertex:uU,color_vertex:lU,common:dU,cube_uv_reflection_fragment:cU,defaultnormal_vertex:nU,displacementmap_pars_vertex:sU,displacementmap_vertex:iU,emissivemap_fragment:oU,emissivemap_pars_fragment:aU,colorspace_fragment:rU,colorspace_pars_fragment:tU,envmap_fragment:eU,envmap_common_pars_fragment:JX,envmap_pars_fragment:QX,envmap_pars_vertex:KX,envmap_physical_pars_fragment:GX,envmap_vertex:ZX,fog_vertex:$X,fog_pars_vertex:WX,fog_fragment:YX,fog_pars_fragment:UX,gradientmap_pars_fragment:XX,lightmap_pars_fragment:HX,lights_lambert_fragment:qX,lights_lambert_pars_fragment:NX,lights_pars_begin:EX,lights_toon_fragment:DX,lights_toon_pars_fragment:OX,lights_phong_fragment:VX,lights_phong_pars_fragment:RX,lights_physical_fragment:FX,lights_physical_pars_fragment:LX,lights_fragment_begin:_X,lights_fragment_maps:BX,lights_fragment_end:IX,logdepthbuf_fragment:MX,logdepthbuf_pars_fragment:AX,logdepthbuf_pars_vertex:kX,logdepthbuf_vertex:CX,map_fragment:PX,map_pars_fragment:TX,map_particle_fragment:zX,map_particle_pars_fragment:wX,metalnessmap_fragment:SX,metalnessmap_pars_fragment:jX,morphinstance_vertex:vX,morphcolor_vertex:fX,morphnormal_vertex:yX,morphtarget_pars_vertex:bX,morphtarget_vertex:hX,normal_fragment_begin:xX,normal_fragment_maps:gX,normal_pars_fragment:pX,normal_pars_vertex:mX,normal_vertex:uX,normalmap_pars_fragment:lX,clearcoat_normal_fragment_begin:dX,clearcoat_normal_fragment_maps:cX,clearcoat_pars_fragment:nX,iridescence_pars_fragment:sX,opaque_fragment:iX,packing:oX,premultiplied_alpha_fragment:aX,project_vertex:rX,dithering_fragment:tX,dithering_pars_fragment:eX,roughnessmap_fragment:J1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:Z1,shadowmap_vertex:$1,shadowmask_pars_fragment:W1,skinbase_vertex:Y1,skinning_pars_vertex:U1,skinning_vertex:X1,skinnormal_vertex:H1,specularmap_fragment:q1,specularmap_pars_fragment:N1,tonemapping_fragment:E1,tonemapping_pars_fragment:G1,transmission_fragment:D1,transmission_pars_fragment:O1,uv_pars_fragment:V1,uv_pars_vertex:R1,uv_vertex:F1,worldpos_vertex:L1,background_vert:_1,background_frag:B1,backgroundCube_vert:I1,backgroundCube_frag:M1,cube_vert:A1,cube_frag:k1,depth_vert:C1,depth_frag:P1,distanceRGBA_vert:T1,distanceRGBA_frag:z1,equirect_vert:w1,equirect_frag:S1,linedashed_vert:j1,linedashed_frag:v1,meshbasic_vert:f1,meshbasic_frag:y1,meshlambert_vert:b1,meshlambert_frag:h1,meshmatcap_vert:x1,meshmatcap_frag:g1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:u1,meshphong_frag:l1,meshphysical_vert:d1,meshphysical_frag:c1,meshtoon_vert:n1,meshtoon_frag:s1,points_vert:i1,points_frag:o1,shadow_vert:a1,shadow_frag:r1,sprite_vert:t1,sprite_frag:e1},S0={common:{diffuse:{value:new d0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X8},alphaMap:{value:null},alphaMapTransform:{value:new X8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X8}},envmap:{envMap:{value:null},envMapRotation:{value:new X8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X8},normalScale:{value:new g0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new d0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new d0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X8},alphaTest:{value:0},uvTransform:{value:new X8}},sprite:{diffuse:{value:new d0(16777215)},opacity:{value:1},center:{value:new g0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X8},alphaMap:{value:null},alphaMapTransform:{value:new X8},alphaTest:{value:0}}},w9={basic:{uniforms:$9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.fog]),vertexShader:N8.meshbasic_vert,fragmentShader:N8.meshbasic_frag},lambert:{uniforms:$9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new d0(0)}}]),vertexShader:N8.meshlambert_vert,fragmentShader:N8.meshlambert_frag},phong:{uniforms:$9([S0.common,S0.specularmap,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,S0.lights,{emissive:{value:new d0(0)},specular:{value:new d0(1118481)},shininess:{value:30}}]),vertexShader:N8.meshphong_vert,fragmentShader:N8.meshphong_frag},standard:{uniforms:$9([S0.common,S0.envmap,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.roughnessmap,S0.metalnessmap,S0.fog,S0.lights,{emissive:{value:new d0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:N8.meshphysical_vert,fragmentShader:N8.meshphysical_frag},toon:{uniforms:$9([S0.common,S0.aomap,S0.lightmap,S0.emissivemap,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.gradientmap,S0.fog,S0.lights,{emissive:{value:new d0(0)}}]),vertexShader:N8.meshtoon_vert,fragmentShader:N8.meshtoon_frag},matcap:{uniforms:$9([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,S0.fog,{matcap:{value:null}}]),vertexShader:N8.meshmatcap_vert,fragmentShader:N8.meshmatcap_frag},points:{uniforms:$9([S0.points,S0.fog]),vertexShader:N8.points_vert,fragmentShader:N8.points_frag},dashed:{uniforms:$9([S0.common,S0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:N8.linedashed_vert,fragmentShader:N8.linedashed_frag},depth:{uniforms:$9([S0.common,S0.displacementmap]),vertexShader:N8.depth_vert,fragmentShader:N8.depth_frag},normal:{uniforms:$9([S0.common,S0.bumpmap,S0.normalmap,S0.displacementmap,{opacity:{value:1}}]),vertexShader:N8.meshnormal_vert,fragmentShader:N8.meshnormal_frag},sprite:{uniforms:$9([S0.sprite,S0.fog]),vertexShader:N8.sprite_vert,fragmentShader:N8.sprite_frag},background:{uniforms:{uvTransform:{value:new X8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:N8.background_vert,fragmentShader:N8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X8}},vertexShader:N8.backgroundCube_vert,fragmentShader:N8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:N8.cube_vert,fragmentShader:N8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:N8.equirect_vert,fragmentShader:N8.equirect_frag},distanceRGBA:{uniforms:$9([S0.common,S0.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:N8.distanceRGBA_vert,fragmentShader:N8.distanceRGBA_frag},shadow:{uniforms:$9([S0.lights,S0.fog,{color:{value:new d0(0)},opacity:{value:1}}]),vertexShader:N8.shadow_vert,fragmentShader:N8.shadow_frag}};w9.physical={uniforms:$9([w9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X8},clearcoatNormalScale:{value:new g0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X8},sheen:{value:0},sheenColor:{value:new d0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X8},transmissionSamplerSize:{value:new g0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X8},attenuationDistance:{value:0},attenuationColor:{value:new d0(0)},specularColor:{value:new d0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X8},anisotropyVector:{value:new g0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X8}}]),vertexShader:N8.meshphysical_vert,fragmentShader:N8.meshphysical_frag};var RQ={r:0,b:0,g:0},B6=new M9,JH=new A8;function QH(J,Q,K,Z,$,W,U){let Y=new d0(0),q=W===!0?0:1,H,N,X=null,D=0,O=null;function V(R){let L=R.isScene===!0?R.background:null;if(L&&L.isTexture)L=(R.backgroundBlurriness>0?K:Q).get(L);return L}function F(R){let L=!1,A=V(R);if(A===null)E(Y,q);else if(A&&A.isColor)E(A,1),L=!0;let M=J.xr.getEnvironmentBlendMode();if(M==="additive")Z.buffers.color.setClear(0,0,0,1,U);else if(M==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||L)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function G(R,L){let A=V(L);if(A&&(A.isCubeTexture||A.mapping===hJ)){if(N===void 0)N=new b(new n0(1,1,1),new R9({name:"BackgroundCubeMaterial",uniforms:O6(w9.backgroundCube.uniforms),vertexShader:w9.backgroundCube.vertexShader,fragmentShader:w9.backgroundCube.fragmentShader,side:Z9,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(M,C,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(N);if(B6.copy(L.backgroundRotation),B6.x*=-1,B6.y*=-1,B6.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1)B6.y*=-1,B6.z*=-1;if(N.material.uniforms.envMap.value=A,N.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(JH.makeRotationFromEuler(B6)),N.material.toneMapped=_8.getTransfer(A.colorSpace)!==j8,X!==A||D!==A.version||O!==J.toneMapping)N.material.needsUpdate=!0,X=A,D=A.version,O=J.toneMapping;N.layers.enableAll(),R.unshift(N,N.geometry,N.material,0,0,null)}else if(A&&A.isTexture){if(H===void 0)H=new b(new z9(2,2),new R9({name:"BackgroundMaterial",uniforms:O6(w9.background.uniforms),vertexShader:w9.background.vertexShader,fragmentShader:w9.background.fragmentShader,side:n6,depthTest:!1,depthWrite:!1,fog:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(H);if(H.material.uniforms.t2D.value=A,H.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,H.material.toneMapped=_8.getTransfer(A.colorSpace)!==j8,A.matrixAutoUpdate===!0)A.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(A.matrix),X!==A||D!==A.version||O!==J.toneMapping)H.material.needsUpdate=!0,X=A,D=A.version,O=J.toneMapping;H.layers.enableAll(),R.unshift(H,H.geometry,H.material,0,0,null)}}function E(R,L){R.getRGB(RQ,lK(J)),Z.buffers.color.setClear(RQ.r,RQ.g,RQ.b,L,U)}function _(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(H!==void 0)H.geometry.dispose(),H.material.dispose()}return{getClearColor:function(){return Y},setClearColor:function(R,L=1){Y.set(R),q=L,E(Y,q)},getClearAlpha:function(){return q},setClearAlpha:function(R){q=R,E(Y,q)},render:F,addToRenderList:G,dispose:_}}function KH(J,Q){let K=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},$=D(null),W=$,U=!1;function Y(k,j,v,h,u){let y=!1,l=X(h,v,j);if(W!==l)W=l,H(W.object);if(y=O(k,h,v,u),y)V(k,h,v,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(y||U){if(U=!1,L(k,j,v,h),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function q(){return J.createVertexArray()}function H(k){return J.bindVertexArray(k)}function N(k){return J.deleteVertexArray(k)}function X(k,j,v){let h=v.wireframe===!0,u=Z[k.id];if(u===void 0)u={},Z[k.id]=u;let y=u[j.id];if(y===void 0)y={},u[j.id]=y;let l=y[h];if(l===void 0)l=D(q()),y[h]=l;return l}function D(k){let j=[],v=[],h=[];for(let u=0;u<K;u++)j[u]=0,v[u]=0,h[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:v,attributeDivisors:h,object:k,attributes:{},index:null}}function O(k,j,v,h){let u=W.attributes,y=j.attributes,l=0,n=v.getAttributes();for(let m in n)if(n[m].location>=0){let I0=u[m],l0=y[m];if(l0===void 0){if(m==="instanceMatrix"&&k.instanceMatrix)l0=k.instanceMatrix;if(m==="instanceColor"&&k.instanceColor)l0=k.instanceColor}if(I0===void 0)return!0;if(I0.attribute!==l0)return!0;if(l0&&I0.data!==l0.data)return!0;l++}if(W.attributesNum!==l)return!0;if(W.index!==h)return!0;return!1}function V(k,j,v,h){let u={},y=j.attributes,l=0,n=v.getAttributes();for(let m in n)if(n[m].location>=0){let I0=y[m];if(I0===void 0){if(m==="instanceMatrix"&&k.instanceMatrix)I0=k.instanceMatrix;if(m==="instanceColor"&&k.instanceColor)I0=k.instanceColor}let l0={};if(l0.attribute=I0,I0&&I0.data)l0.data=I0.data;u[m]=l0,l++}W.attributes=u,W.attributesNum=l,W.index=h}function F(){let k=W.newAttributes;for(let j=0,v=k.length;j<v;j++)k[j]=0}function G(k){E(k,0)}function E(k,j){let{newAttributes:v,enabledAttributes:h,attributeDivisors:u}=W;if(v[k]=1,h[k]===0)J.enableVertexAttribArray(k),h[k]=1;if(u[k]!==j)J.vertexAttribDivisor(k,j),u[k]=j}function _(){let{newAttributes:k,enabledAttributes:j}=W;for(let v=0,h=j.length;v<h;v++)if(j[v]!==k[v])J.disableVertexAttribArray(v),j[v]=0}function R(k,j,v,h,u,y,l){if(l===!0)J.vertexAttribIPointer(k,j,v,u,y);else J.vertexAttribPointer(k,j,v,h,u,y)}function L(k,j,v,h){F();let u=h.attributes,y=v.getAttributes(),l=j.defaultAttributeValues;for(let n in y){let m=y[n];if(m.location>=0){let G0=u[n];if(G0===void 0){if(n==="instanceMatrix"&&k.instanceMatrix)G0=k.instanceMatrix;if(n==="instanceColor"&&k.instanceColor)G0=k.instanceColor}if(G0!==void 0){let{normalized:I0,itemSize:l0}=G0,c0=Q.get(G0);if(c0===void 0)continue;let{buffer:Q0,type:D0,bytesPerElement:P0}=c0,T0=D0===J.INT||D0===J.UNSIGNED_INT||G0.gpuType===ZK;if(G0.isInterleavedBufferAttribute){let M0=G0.data,b0=M0.stride,K8=G0.offset;if(M0.isInstancedInterleavedBuffer){for(let Q8=0;Q8<m.locationSize;Q8++)E(m.location+Q8,M0.meshPerAttribute);if(k.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=M0.meshPerAttribute*M0.count}else for(let Q8=0;Q8<m.locationSize;Q8++)G(m.location+Q8);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let Q8=0;Q8<m.locationSize;Q8++)R(m.location+Q8,l0/m.locationSize,D0,I0,b0*P0,(K8+l0/m.locationSize*Q8)*P0,T0)}else{if(G0.isInstancedBufferAttribute){for(let M0=0;M0<m.locationSize;M0++)E(m.location+M0,G0.meshPerAttribute);if(k.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=G0.meshPerAttribute*G0.count}else for(let M0=0;M0<m.locationSize;M0++)G(m.location+M0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let M0=0;M0<m.locationSize;M0++)R(m.location+M0,l0/m.locationSize,D0,I0,l0*P0,l0/m.locationSize*M0*P0,T0)}}else if(l!==void 0){let I0=l[n];if(I0!==void 0)switch(I0.length){case 2:J.vertexAttrib2fv(m.location,I0);break;case 3:J.vertexAttrib3fv(m.location,I0);break;case 4:J.vertexAttrib4fv(m.location,I0);break;default:J.vertexAttrib1fv(m.location,I0)}}}}_()}function A(){f();for(let k in Z){let j=Z[k];for(let v in j){let h=j[v];for(let u in h)N(h[u].object),delete h[u];delete j[v]}delete Z[k]}}function M(k){if(Z[k.id]===void 0)return;let j=Z[k.id];for(let v in j){let h=j[v];for(let u in h)N(h[u].object),delete h[u];delete j[v]}delete Z[k.id]}function C(k){for(let j in Z){let v=Z[j];if(v[k.id]===void 0)continue;let h=v[k.id];for(let u in h)N(h[u].object),delete h[u];delete v[k.id]}}function f(){if(B(),U=!0,W===$)return;W=$,H(W.object)}function B(){$.geometry=null,$.program=null,$.wireframe=!1}return{setup:Y,reset:f,resetDefaultState:B,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:F,enableAttribute:G,disableUnusedAttributes:_}}function ZH(J,Q,K){let Z;function $(H){Z=H}function W(H,N){J.drawArrays(Z,H,N),K.update(N,Z,1)}function U(H,N,X){if(X===0)return;J.drawArraysInstanced(Z,H,N,X),K.update(N,Z,X)}function Y(H,N,X){if(X===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,H,0,N,0,X);let O=0;for(let V=0;V<X;V++)O+=N[V];K.update(O,Z,1)}function q(H,N,X,D){if(X===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let V=0;V<H.length;V++)U(H[V],N[V],D[V]);else{O.multiDrawArraysInstancedWEBGL(Z,H,0,N,0,D,0,X);let V=0;for(let F=0;F<X;F++)V+=N[F]*D[F];K.update(V,Z,1)}}this.setMode=$,this.render=W,this.renderInstances=U,this.renderMultiDraw=Y,this.renderMultiDrawInstances=q}function $H(J,Q,K,Z){let $;function W(){if($!==void 0)return $;if(Q.has("EXT_texture_filter_anisotropic")===!0){let C=Q.get("EXT_texture_filter_anisotropic");$=J.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else $=0;return $}function U(C){if(C!==P9&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(C){let f=C===pJ&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(C!==e9&&Z.convert(C)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==J6&&!f)return!1;return!0}function q(C){if(C==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";C="mediump"}if(C==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let H=K.precision!==void 0?K.precision:"highp",N=q(H);if(N!==H)console.warn("THREE.WebGLRenderer:",H,"not supported, using",N,"instead."),H=N;let X=K.logarithmicDepthBuffer===!0,D=K.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_TEXTURE_SIZE),G=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),_=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),R=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=V>0,M=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:q,textureFormatReadable:U,textureTypeReadable:Y,precision:H,logarithmicDepthBuffer:X,reverseDepthBuffer:D,maxTextures:O,maxVertexTextures:V,maxTextureSize:F,maxCubemapSize:G,maxAttributes:E,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:L,vertexTextures:A,maxSamples:M}}function WH(J){let Q=this,K=null,Z=0,$=!1,W=!1,U=new h9,Y=new X8,q={value:null,needsUpdate:!1};this.uniform=q,this.numPlanes=0,this.numIntersection=0,this.init=function(X,D){let O=X.length!==0||D||Z!==0||$;return $=D,Z=X.length,O},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(X,D){K=N(X,D,0)},this.setState=function(X,D,O){let{clippingPlanes:V,clipIntersection:F,clipShadows:G}=X,E=J.get(X);if(!$||V===null||V.length===0||W&&!G)if(W)N(null);else H();else{let _=W?0:Z,R=_*4,L=E.clippingState||null;q.value=L,L=N(V,D,R,O);for(let A=0;A!==R;++A)L[A]=K[A];E.clippingState=L,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=_}};function H(){if(q.value!==K)q.value=K,q.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(X,D,O,V){let F=X!==null?X.length:0,G=null;if(F!==0){if(G=q.value,V!==!0||G===null){let E=O+F*4,_=D.matrixWorldInverse;if(Y.getNormalMatrix(_),G===null||G.length<E)G=new Float32Array(E);for(let R=0,L=O;R!==F;++R,L+=4)U.copy(X[R]).applyMatrix4(_,Y),U.normal.toArray(G,L),G[L+3]=U.constant}q.value=G,q.needsUpdate=!0}return Q.numPlanes=F,Q.numIntersection=0,G}}function YH(J){let Q=new WeakMap;function K(U,Y){if(Y===p7)U.mapping=i6;else if(Y===m7)U.mapping=N6;return U}function Z(U){if(U&&U.isTexture){let Y=U.mapping;if(Y===p7||Y===m7)if(Q.has(U)){let q=Q.get(U).texture;return K(q,U.mapping)}else{let q=U.image;if(q&&q.height>0){let H=new cK(q.height);return H.fromEquirectangularTexture(J,U),Q.set(U,H),U.addEventListener("dispose",$),K(H.texture,U.mapping)}else return null}}return U}function $(U){let Y=U.target;Y.removeEventListener("dispose",$);let q=Q.get(Y);if(q!==void 0)Q.delete(Y),q.dispose()}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var YJ=4,LW=[0.125,0.215,0.35,0.446,0.526,0.582],A6=20,RZ=new GQ,_W=new d0,FZ=null,LZ=0,_Z=0,BZ=!1,M6=(1+Math.sqrt(5))/2,WJ=1/M6,BW=[new T(-M6,WJ,0),new T(M6,WJ,0),new T(-WJ,0,M6),new T(WJ,0,M6),new T(0,M6,-WJ),new T(0,M6,WJ),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class MZ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,K=0.1,Z=100){FZ=this._renderer.getRenderTarget(),LZ=this._renderer.getActiveCubeFace(),_Z=this._renderer.getActiveMipmapLevel(),BZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let $=this._allocateTargets();if($.depthBuffer=!0,this._sceneToCubeUV(J,K,Z,$),Q>0)this._blur($,0,0,Q);return this._applyPMREM($),this._cleanup($),$}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=AW(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=MW(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(FZ,LZ,_Z),this._renderer.xr.enabled=BZ,J.scissorTest=!1,FQ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===i6||J.mapping===N6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);FZ=this._renderer.getRenderTarget(),LZ=this._renderer.getActiveCubeFace(),_Z=this._renderer.getActiveMipmapLevel(),BZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let K=Q||this._allocateTargets();return this._textureToCubeUV(J,K),this._applyPMREM(K),this._cleanup(K),K}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,K={magFilter:E6,minFilter:E6,generateMipmaps:!1,type:pJ,format:P9,colorSpace:uJ,depthBuffer:!1},Z=IW(J,Q,K);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=IW(J,Q,K);let{_lodMax:$}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UH($)),this._blurMaterial=XH($,J,Q)}return Z}_compileMaterial(J){let Q=new b(this._lodPlanes[0],J);this._renderer.compile(Q,RZ)}_sceneToCubeUV(J,Q,K,Z){let U=new K9(90,1,Q,K),Y=[1,-1,1,1,1,1],q=[1,1,1,-1,-1,-1],H=this._renderer,N=H.autoClear,X=H.toneMapping;H.getClearColor(_W),H.toneMapping=g9,H.autoClear=!1;let D=new D8({name:"PMREM.Background",side:Z9,depthWrite:!1,depthTest:!1}),O=new b(new n0,D),V=!1,F=J.background;if(F){if(F.isColor)D.color.copy(F),J.background=null,V=!0}else D.color.copy(_W),V=!0;for(let G=0;G<6;G++){let E=G%3;if(E===0)U.up.set(0,Y[G],0),U.lookAt(q[G],0,0);else if(E===1)U.up.set(0,0,Y[G]),U.lookAt(0,q[G],0);else U.up.set(0,Y[G],0),U.lookAt(0,0,q[G]);let _=this._cubeSize;if(FQ(Z,E*_,G>2?_:0,_,_),H.setRenderTarget(Z),V)H.render(O,U);H.render(J,U)}O.geometry.dispose(),O.material.dispose(),H.toneMapping=X,H.autoClear=N,J.background=F}_textureToCubeUV(J,Q){let K=this._renderer,Z=J.mapping===i6||J.mapping===N6;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=AW();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=MW();let $=Z?this._cubemapMaterial:this._equirectMaterial,W=new b(this._lodPlanes[0],$),U=$.uniforms;U.envMap.value=J;let Y=this._cubeSize;FQ(Q,0,0,3*Y,2*Y),K.setRenderTarget(Q),K.render(W,RZ)}_applyPMREM(J){let Q=this._renderer,K=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let $=1;$<Z;$++){let W=Math.sqrt(this._sigmas[$]*this._sigmas[$]-this._sigmas[$-1]*this._sigmas[$-1]),U=BW[(Z-$-1)%BW.length];this._blur(J,$-1,$,W,U)}Q.autoClear=K}_blur(J,Q,K,Z,$){let W=this._pingPongRenderTarget;this._halfBlur(J,W,Q,K,Z,"latitudinal",$),this._halfBlur(W,J,K,K,Z,"longitudinal",$)}_halfBlur(J,Q,K,Z,$,W,U){let Y=this._renderer,q=this._blurMaterial;if(W!=="latitudinal"&&W!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let H=3,N=new b(this._lodPlanes[Z],q),X=q.uniforms,D=this._sizeLods[K]-1,O=isFinite($)?Math.PI/(2*D):2*Math.PI/(2*A6-1),V=$/O,F=isFinite($)?1+Math.floor(H*V):A6;if(F>A6)console.warn(`sigmaRadians, ${$}, is too large and will clip, as it requested ${F} samples when the maximum is set to ${A6}`);let G=[],E=0;for(let M=0;M<A6;++M){let C=M/V,f=Math.exp(-C*C/2);if(G.push(f),M===0)E+=f;else if(M<F)E+=2*f}for(let M=0;M<G.length;M++)G[M]=G[M]/E;if(X.envMap.value=J.texture,X.samples.value=F,X.weights.value=G,X.latitudinal.value=W==="latitudinal",U)X.poleAxis.value=U;let{_lodMax:_}=this;X.dTheta.value=O,X.mipInt.value=_-K;let R=this._sizeLods[Z],L=3*R*(Z>_-YJ?Z-_+YJ:0),A=4*(this._cubeSize-R);FQ(Q,L,A,3*R,2*R),Y.setRenderTarget(Q),Y.render(N,RZ)}}function UH(J){let Q=[],K=[],Z=[],$=J,W=J-YJ+1+LW.length;for(let U=0;U<W;U++){let Y=Math.pow(2,$);K.push(Y);let q=1/Y;if(U>J-YJ)q=LW[U-J+YJ-1];else if(U===0)q=0;Z.push(q);let H=1/(Y-2),N=-H,X=1+H,D=[N,N,X,N,X,X,N,N,X,X,N,X],O=6,V=6,F=3,G=2,E=1,_=new Float32Array(F*V*O),R=new Float32Array(G*V*O),L=new Float32Array(E*V*O);for(let M=0;M<O;M++){let C=M%3*2/3-1,f=M>2?0:-1,B=[C,f,0,C+0.6666666666666666,f,0,C+0.6666666666666666,f+1,0,C,f,0,C+0.6666666666666666,f+1,0,C,f+1,0];_.set(B,F*V*M),R.set(D,G*V*M);let k=[M,M,M,M,M,M];L.set(k,E*V*M)}let A=new h8;if(A.setAttribute("position",new o8(_,F)),A.setAttribute("uv",new o8(R,G)),A.setAttribute("faceIndex",new o8(L,E)),Q.push(A),$>YJ)$--}return{lodPlanes:Q,sizeLods:K,sigmas:Z}}function IW(J,Q,K){let Z=new p9(J,Q,K);return Z.texture.mapping=hJ,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function FQ(J,Q,K,Z,$){J.viewport.set(Q,K,Z,$),J.scissor.set(Q,K,Z,$)}function XH(J,Q,K){let Z=new Float32Array(A6),$=new T(0,1,0);return new R9({name:"SphericalGaussianBlur",defines:{n:A6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/K,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:$}},vertexShader:kZ(),fragmentShader:`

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
		`,blending:t9,depthTest:!1,depthWrite:!1})}function MW(){return new R9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kZ(),fragmentShader:`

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
		`,blending:t9,depthTest:!1,depthWrite:!1})}function AW(){return new R9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:t9,depthTest:!1,depthWrite:!1})}function kZ(){return`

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
	`}function HH(J){let Q=new WeakMap,K=null;function Z(Y){if(Y&&Y.isTexture){let q=Y.mapping,H=q===p7||q===m7,N=q===i6||q===N6;if(H||N){let X=Q.get(Y),D=X!==void 0?X.texture.pmremVersion:0;if(Y.isRenderTargetTexture&&Y.pmremVersion!==D){if(K===null)K=new MZ(J);return X=H?K.fromEquirectangular(Y,X):K.fromCubemap(Y,X),X.texture.pmremVersion=Y.pmremVersion,Q.set(Y,X),X.texture}else if(X!==void 0)return X.texture;else{let O=Y.image;if(H&&O&&O.height>0||N&&O&&$(O)){if(K===null)K=new MZ(J);return X=H?K.fromEquirectangular(Y):K.fromCubemap(Y),X.texture.pmremVersion=Y.pmremVersion,Q.set(Y,X),Y.addEventListener("dispose",W),X.texture}else return null}}}return Y}function $(Y){let q=0,H=6;for(let N=0;N<H;N++)if(Y[N]!==void 0)q++;return q===H}function W(Y){let q=Y.target;q.removeEventListener("dispose",W);let H=Q.get(q);if(H!==void 0)Q.delete(q),H.dispose()}function U(){if(Q=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:U}}function qH(J){let Q={};function K(Z){if(Q[Z]!==void 0)return Q[Z];let $;switch(Z){case"WEBGL_depth_texture":$=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":$=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":$=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":$=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:$=J.getExtension(Z)}return Q[Z]=$,$}return{has:function(Z){return K(Z)!==null},init:function(){K("EXT_color_buffer_float"),K("WEBGL_clip_cull_distance"),K("OES_texture_float_linear"),K("EXT_color_buffer_half_float"),K("WEBGL_multisampled_render_to_texture"),K("WEBGL_render_shared_exponent")},get:function(Z){let $=K(Z);if($===null)D6("THREE.WebGLRenderer: "+Z+" extension not supported.");return $}}}function NH(J,Q,K,Z){let $={},W=new WeakMap;function U(X){let D=X.target;if(D.index!==null)Q.remove(D.index);for(let V in D.attributes)Q.remove(D.attributes[V]);D.removeEventListener("dispose",U),delete $[D.id];let O=W.get(D);if(O)Q.remove(O),W.delete(D);if(Z.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0)delete D._maxInstanceCount;K.memory.geometries--}function Y(X,D){if($[D.id]===!0)return D;return D.addEventListener("dispose",U),$[D.id]=!0,K.memory.geometries++,D}function q(X){let D=X.attributes;for(let O in D)Q.update(D[O],J.ARRAY_BUFFER)}function H(X){let D=[],O=X.index,V=X.attributes.position,F=0;if(O!==null){let _=O.array;F=O.version;for(let R=0,L=_.length;R<L;R+=3){let A=_[R+0],M=_[R+1],C=_[R+2];D.push(A,M,M,C,C,A)}}else if(V!==void 0){let _=V.array;F=V.version;for(let R=0,L=_.length/3-1;R<L;R+=3){let A=R+0,M=R+1,C=R+2;D.push(A,M,M,C,C,A)}}else return;let G=new((gK(D))?e7:t7)(D,1);G.version=F;let E=W.get(X);if(E)Q.remove(E);W.set(X,G)}function N(X){let D=W.get(X);if(D){let O=X.index;if(O!==null){if(D.version<O.version)H(X)}}else H(X);return W.get(X)}return{get:Y,update:q,getWireframeAttribute:N}}function EH(J,Q,K){let Z;function $(D){Z=D}let W,U;function Y(D){W=D.type,U=D.bytesPerElement}function q(D,O){J.drawElements(Z,O,W,D*U),K.update(O,Z,1)}function H(D,O,V){if(V===0)return;J.drawElementsInstanced(Z,O,W,D*U,V),K.update(O,Z,V)}function N(D,O,V){if(V===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,O,0,W,D,0,V);let G=0;for(let E=0;E<V;E++)G+=O[E];K.update(G,Z,1)}function X(D,O,V,F){if(V===0)return;let G=Q.get("WEBGL_multi_draw");if(G===null)for(let E=0;E<D.length;E++)H(D[E]/U,O[E],F[E]);else{G.multiDrawElementsInstancedWEBGL(Z,O,0,W,D,0,F,0,V);let E=0;for(let _=0;_<V;_++)E+=O[_]*F[_];K.update(E,Z,1)}}this.setMode=$,this.setIndex=Y,this.render=q,this.renderInstances=H,this.renderMultiDraw=N,this.renderMultiDrawInstances=X}function GH(J){let Q={geometries:0,textures:0},K={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,U,Y){switch(K.calls++,U){case J.TRIANGLES:K.triangles+=Y*(W/3);break;case J.LINES:K.lines+=Y*(W/2);break;case J.LINE_STRIP:K.lines+=Y*(W-1);break;case J.LINE_LOOP:K.lines+=Y*W;break;case J.POINTS:K.points+=Y*W;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",U);break}}function $(){K.calls=0,K.triangles=0,K.points=0,K.lines=0}return{memory:Q,render:K,programs:null,autoReset:!0,reset:$,update:Z}}function DH(J,Q,K){let Z=new WeakMap,$=new P8;function W(U,Y,q){let H=U.morphTargetInfluences,N=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,X=N!==void 0?N.length:0,D=Z.get(Y);if(D===void 0||D.count!==X){let B=function(){C.dispose(),Z.delete(Y),Y.removeEventListener("dispose",B)};if(D!==void 0)D.texture.dispose();let O=Y.morphAttributes.position!==void 0,V=Y.morphAttributes.normal!==void 0,F=Y.morphAttributes.color!==void 0,G=Y.morphAttributes.position||[],E=Y.morphAttributes.normal||[],_=Y.morphAttributes.color||[],R=0;if(O===!0)R=1;if(V===!0)R=2;if(F===!0)R=3;let L=Y.attributes.position.count*R,A=1;if(L>Q.maxTextureSize)A=Math.ceil(L/Q.maxTextureSize),L=Q.maxTextureSize;let M=new Float32Array(L*A*4*X),C=new a7(M,L,A,X);C.type=J6,C.needsUpdate=!0;let f=R*4;for(let k=0;k<X;k++){let j=G[k],v=E[k],h=_[k],u=L*A*4*k;for(let y=0;y<j.count;y++){let l=y*f;if(O===!0)$.fromBufferAttribute(j,y),M[u+l+0]=$.x,M[u+l+1]=$.y,M[u+l+2]=$.z,M[u+l+3]=0;if(V===!0)$.fromBufferAttribute(v,y),M[u+l+4]=$.x,M[u+l+5]=$.y,M[u+l+6]=$.z,M[u+l+7]=0;if(F===!0)$.fromBufferAttribute(h,y),M[u+l+8]=$.x,M[u+l+9]=$.y,M[u+l+10]=$.z,M[u+l+11]=h.itemSize===4?$.w:1}}D={count:X,texture:C,size:new g0(L,A)},Z.set(Y,D),Y.addEventListener("dispose",B)}if(U.isInstancedMesh===!0&&U.morphTexture!==null)q.getUniforms().setValue(J,"morphTexture",U.morphTexture,K);else{let O=0;for(let F=0;F<H.length;F++)O+=H[F];let V=Y.morphTargetsRelative?1:1-O;q.getUniforms().setValue(J,"morphTargetBaseInfluence",V),q.getUniforms().setValue(J,"morphTargetInfluences",H)}q.getUniforms().setValue(J,"morphTargetsTexture",D.texture,K),q.getUniforms().setValue(J,"morphTargetsTextureSize",D.size)}return{update:W}}function OH(J,Q,K,Z){let $=new WeakMap;function W(q){let H=Z.render.frame,N=q.geometry,X=Q.get(q,N);if($.get(X)!==H)Q.update(X),$.set(X,H);if(q.isInstancedMesh){if(q.hasEventListener("dispose",Y)===!1)q.addEventListener("dispose",Y);if($.get(q)!==H){if(K.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)K.update(q.instanceColor,J.ARRAY_BUFFER);$.set(q,H)}}if(q.isSkinnedMesh){let D=q.skeleton;if($.get(D)!==H)D.update(),$.set(D,H)}return X}function U(){$=new WeakMap}function Y(q){let H=q.target;if(H.removeEventListener("dispose",Y),K.remove(H.instanceMatrix),H.instanceColor!==null)K.remove(H.instanceColor)}return{update:W,dispose:U}}var lW=new a8,kW=new $Q(1,1),dW=new a7,cW=new uK,nW=new QQ,CW=[],PW=[],TW=new Float32Array(16),zW=new Float32Array(9),wW=new Float32Array(4);function UJ(J,Q,K){let Z=J[0];if(Z<=0||Z>0)return J;let $=Q*K,W=CW[$];if(W===void 0)W=new Float32Array($),CW[$]=W;if(Q!==0){Z.toArray(W,0);for(let U=1,Y=0;U!==Q;++U)Y+=K,J[U].toArray(W,Y)}return W}function c8(J,Q){if(J.length!==Q.length)return!1;for(let K=0,Z=J.length;K<Z;K++)if(J[K]!==Q[K])return!1;return!0}function n8(J,Q){for(let K=0,Z=Q.length;K<Z;K++)J[K]=Q[K]}function BQ(J,Q){let K=PW[Q];if(K===void 0)K=new Int32Array(Q),PW[Q]=K;for(let Z=0;Z!==Q;++Z)K[Z]=J.allocateTextureUnit();return K}function VH(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1f(this.addr,Q),K[0]=Q}function RH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(c8(K,Q))return;J.uniform2fv(this.addr,Q),n8(K,Q)}}function FH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else if(Q.r!==void 0){if(K[0]!==Q.r||K[1]!==Q.g||K[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),K[0]=Q.r,K[1]=Q.g,K[2]=Q.b}else{if(c8(K,Q))return;J.uniform3fv(this.addr,Q),n8(K,Q)}}function LH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(c8(K,Q))return;J.uniform4fv(this.addr,Q),n8(K,Q)}}function _H(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(c8(K,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),n8(K,Q)}else{if(c8(K,Z))return;wW.set(Z),J.uniformMatrix2fv(this.addr,!1,wW),n8(K,Z)}}function BH(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(c8(K,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),n8(K,Q)}else{if(c8(K,Z))return;zW.set(Z),J.uniformMatrix3fv(this.addr,!1,zW),n8(K,Z)}}function IH(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(c8(K,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),n8(K,Q)}else{if(c8(K,Z))return;TW.set(Z),J.uniformMatrix4fv(this.addr,!1,TW),n8(K,Z)}}function MH(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1i(this.addr,Q),K[0]=Q}function AH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(c8(K,Q))return;J.uniform2iv(this.addr,Q),n8(K,Q)}}function kH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(c8(K,Q))return;J.uniform3iv(this.addr,Q),n8(K,Q)}}function CH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(c8(K,Q))return;J.uniform4iv(this.addr,Q),n8(K,Q)}}function PH(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1ui(this.addr,Q),K[0]=Q}function TH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(c8(K,Q))return;J.uniform2uiv(this.addr,Q),n8(K,Q)}}function zH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(c8(K,Q))return;J.uniform3uiv(this.addr,Q),n8(K,Q)}}function wH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(c8(K,Q))return;J.uniform4uiv(this.addr,Q),n8(K,Q)}}function SH(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;let W;if(this.type===J.SAMPLER_2D_SHADOW)kW.compareFunction=bK,W=kW;else W=lW;K.setTexture2D(Q||W,$)}function jH(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTexture3D(Q||cW,$)}function vH(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTextureCube(Q||nW,$)}function fH(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTexture2DArray(Q||dW,$)}function yH(J){switch(J){case 5126:return VH;case 35664:return RH;case 35665:return FH;case 35666:return LH;case 35674:return _H;case 35675:return BH;case 35676:return IH;case 5124:case 35670:return MH;case 35667:case 35671:return AH;case 35668:case 35672:return kH;case 35669:case 35673:return CH;case 5125:return PH;case 36294:return TH;case 36295:return zH;case 36296:return wH;case 35678:case 36198:case 36298:case 36306:case 35682:return SH;case 35679:case 36299:case 36307:return jH;case 35680:case 36300:case 36308:case 36293:return vH;case 36289:case 36303:case 36311:case 36292:return fH}}function bH(J,Q){J.uniform1fv(this.addr,Q)}function hH(J,Q){let K=UJ(Q,this.size,2);J.uniform2fv(this.addr,K)}function xH(J,Q){let K=UJ(Q,this.size,3);J.uniform3fv(this.addr,K)}function gH(J,Q){let K=UJ(Q,this.size,4);J.uniform4fv(this.addr,K)}function pH(J,Q){let K=UJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,K)}function mH(J,Q){let K=UJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,K)}function uH(J,Q){let K=UJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,K)}function lH(J,Q){J.uniform1iv(this.addr,Q)}function dH(J,Q){J.uniform2iv(this.addr,Q)}function cH(J,Q){J.uniform3iv(this.addr,Q)}function nH(J,Q){J.uniform4iv(this.addr,Q)}function sH(J,Q){J.uniform1uiv(this.addr,Q)}function iH(J,Q){J.uniform2uiv(this.addr,Q)}function oH(J,Q){J.uniform3uiv(this.addr,Q)}function aH(J,Q){J.uniform4uiv(this.addr,Q)}function rH(J,Q,K){let Z=this.cache,$=Q.length,W=BQ(K,$);if(!c8(Z,W))J.uniform1iv(this.addr,W),n8(Z,W);for(let U=0;U!==$;++U)K.setTexture2D(Q[U]||lW,W[U])}function tH(J,Q,K){let Z=this.cache,$=Q.length,W=BQ(K,$);if(!c8(Z,W))J.uniform1iv(this.addr,W),n8(Z,W);for(let U=0;U!==$;++U)K.setTexture3D(Q[U]||cW,W[U])}function eH(J,Q,K){let Z=this.cache,$=Q.length,W=BQ(K,$);if(!c8(Z,W))J.uniform1iv(this.addr,W),n8(Z,W);for(let U=0;U!==$;++U)K.setTextureCube(Q[U]||nW,W[U])}function J5(J,Q,K){let Z=this.cache,$=Q.length,W=BQ(K,$);if(!c8(Z,W))J.uniform1iv(this.addr,W),n8(Z,W);for(let U=0;U!==$;++U)K.setTexture2DArray(Q[U]||dW,W[U])}function Q5(J){switch(J){case 5126:return bH;case 35664:return hH;case 35665:return xH;case 35666:return gH;case 35674:return pH;case 35675:return mH;case 35676:return uH;case 5124:case 35670:return lH;case 35667:case 35671:return dH;case 35668:case 35672:return cH;case 35669:case 35673:return nH;case 5125:return sH;case 36294:return iH;case 36295:return oH;case 36296:return aH;case 35678:case 36198:case 36298:case 36306:case 35682:return rH;case 35679:case 36299:case 36307:return tH;case 35680:case 36300:case 36308:case 36293:return eH;case 36289:case 36303:case 36311:case 36292:return J5}}class sW{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.setValue=yH(Q.type)}}class iW{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=Q5(Q.type)}}class oW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,K){let Z=this.seq;for(let $=0,W=Z.length;$!==W;++$){let U=Z[$];U.setValue(J,Q[U.id],K)}}}var IZ=/(\w+)(\])?(\[|\.)?/g;function SW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function K5(J,Q,K){let Z=J.name,$=Z.length;IZ.lastIndex=0;while(!0){let W=IZ.exec(Z),U=IZ.lastIndex,Y=W[1],q=W[2]==="]",H=W[3];if(q)Y=Y|0;if(H===void 0||H==="["&&U+2===$){SW(K,H===void 0?new sW(Y,J,Q):new iW(Y,J,Q));break}else{let X=K.map[Y];if(X===void 0)X=new oW(Y),SW(K,X);K=X}}}class rJ{constructor(J,Q){this.seq=[],this.map={};let K=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<K;++Z){let $=J.getActiveUniform(Q,Z),W=J.getUniformLocation(Q,$.name);K5($,W,this)}}setValue(J,Q,K,Z){let $=this.map[Q];if($!==void 0)$.setValue(J,K,Z)}setOptional(J,Q,K){let Z=Q[K];if(Z!==void 0)this.setValue(J,K,Z)}static upload(J,Q,K,Z){for(let $=0,W=Q.length;$!==W;++$){let U=Q[$],Y=K[U.id];if(Y.needsUpdate!==!1)U.setValue(J,Y.value,Z)}}static seqWithValue(J,Q){let K=[];for(let Z=0,$=J.length;Z!==$;++Z){let W=J[Z];if(W.id in Q)K.push(W)}return K}}function jW(J,Q,K){let Z=J.createShader(Q);return J.shaderSource(Z,K),J.compileShader(Z),Z}var Z5=37297,$5=0;function W5(J,Q){let K=J.split(`
`),Z=[],$=Math.max(Q-6,0),W=Math.min(Q+6,K.length);for(let U=$;U<W;U++){let Y=U+1;Z.push(`${Y===Q?">":" "} ${Y}: ${K[U]}`)}return Z.join(`
`)}var vW=new X8;function Y5(J){_8._getMatrix(vW,_8.workingColorSpace,J);let Q=`mat3( ${vW.elements.map((K)=>K.toFixed(4))} )`;switch(_8.getTransfer(J)){case yK:return[Q,"LinearTransferOETF"];case j8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function fW(J,Q,K){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),$=J.getShaderInfoLog(Q).trim();if(Z&&$==="")return"";let W=/ERROR: 0:(\d+)/.exec($);if(W){let U=parseInt(W[1]);return K.toUpperCase()+`

`+$+`

`+W5(J.getShaderSource(Q),U)}else return $}function U5(J,Q){let K=Y5(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${K[1]}( vec4( value.rgb * ${K[0]}, value.a ) );`,"}"].join(`
`)}function X5(J,Q){let K;switch(Q){case v$:K="Linear";break;case f$:K="Reinhard";break;case y$:K="Cineon";break;case g7:K="ACESFilmic";break;case h$:K="AgX";break;case x$:K="Neutral";break;case b$:K="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),K="Linear"}return"vec3 "+J+"( vec3 color ) { return "+K+"ToneMapping( color ); }"}var LQ=new T;function H5(){_8.getLuminanceCoefficients(LQ);let J=LQ.x.toFixed(4),Q=LQ.y.toFixed(4),K=LQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${K} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function q5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aJ).join(`
`)}function N5(J){let Q=[];for(let K in J){let Z=J[K];if(Z===!1)continue;Q.push("#define "+K+" "+Z)}return Q.join(`
`)}function E5(J,Q){let K={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let $=0;$<Z;$++){let W=J.getActiveAttrib(Q,$),U=W.name,Y=1;if(W.type===J.FLOAT_MAT2)Y=2;if(W.type===J.FLOAT_MAT3)Y=3;if(W.type===J.FLOAT_MAT4)Y=4;K[U]={type:W.type,location:J.getAttribLocation(Q,U),locationSize:Y}}return K}function aJ(J){return J!==""}function yW(J,Q){let K=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,K).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function bW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var G5=/^[ \t]*#include +<([\w\d./]+)>/gm;function AZ(J){return J.replace(G5,O5)}var D5=new Map;function O5(J,Q){let K=N8[Q];if(K===void 0){let Z=D5.get(Q);if(Z!==void 0)K=N8[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return AZ(K)}var V5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hW(J){return J.replace(V5,R5)}function R5(J,Q,K,Z){let $="";for(let W=parseInt(Q);W<parseInt(K);W++)$+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return $}function xW(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}function F5(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===eQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===S7)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===C9)Q="SHADOWMAP_TYPE_VSM";return Q}function L5(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case i6:case N6:Q="ENVMAP_TYPE_CUBE";break;case hJ:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function _5(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case N6:Q="ENVMAP_MODE_REFRACTION";break}return Q}function B5(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case w$:Q="ENVMAP_BLENDING_MULTIPLY";break;case S$:Q="ENVMAP_BLENDING_MIX";break;case j$:Q="ENVMAP_BLENDING_ADD";break}return Q}function I5(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let K=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:Z,maxMip:K}}function M5(J,Q,K,Z){let $=J.getContext(),W=K.defines,U=K.vertexShader,Y=K.fragmentShader,q=F5(K),H=L5(K),N=_5(K),X=B5(K),D=I5(K),O=q5(K),V=N5(W),F=$.createProgram(),G,E,_=K.glslVersion?"#version "+K.glslVersion+`
`:"";if(K.isRawShaderMaterial){if(G=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,V].filter(aJ).join(`
`),G.length>0)G+=`
`;if(E=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,V].filter(aJ).join(`
`),E.length>0)E+=`
`}else G=[xW(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,V,K.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",K.batching?"#define USE_BATCHING":"",K.batchingColor?"#define USE_BATCHING_COLOR":"",K.instancing?"#define USE_INSTANCING":"",K.instancingColor?"#define USE_INSTANCING_COLOR":"",K.instancingMorph?"#define USE_INSTANCING_MORPH":"",K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.map?"#define USE_MAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+N:"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.displacementMap?"#define USE_DISPLACEMENTMAP":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.mapUv?"#define MAP_UV "+K.mapUv:"",K.alphaMapUv?"#define ALPHAMAP_UV "+K.alphaMapUv:"",K.lightMapUv?"#define LIGHTMAP_UV "+K.lightMapUv:"",K.aoMapUv?"#define AOMAP_UV "+K.aoMapUv:"",K.emissiveMapUv?"#define EMISSIVEMAP_UV "+K.emissiveMapUv:"",K.bumpMapUv?"#define BUMPMAP_UV "+K.bumpMapUv:"",K.normalMapUv?"#define NORMALMAP_UV "+K.normalMapUv:"",K.displacementMapUv?"#define DISPLACEMENTMAP_UV "+K.displacementMapUv:"",K.metalnessMapUv?"#define METALNESSMAP_UV "+K.metalnessMapUv:"",K.roughnessMapUv?"#define ROUGHNESSMAP_UV "+K.roughnessMapUv:"",K.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+K.anisotropyMapUv:"",K.clearcoatMapUv?"#define CLEARCOATMAP_UV "+K.clearcoatMapUv:"",K.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+K.clearcoatNormalMapUv:"",K.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+K.clearcoatRoughnessMapUv:"",K.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+K.iridescenceMapUv:"",K.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+K.iridescenceThicknessMapUv:"",K.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+K.sheenColorMapUv:"",K.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+K.sheenRoughnessMapUv:"",K.specularMapUv?"#define SPECULARMAP_UV "+K.specularMapUv:"",K.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+K.specularColorMapUv:"",K.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+K.specularIntensityMapUv:"",K.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+K.transmissionMapUv:"",K.thicknessMapUv?"#define THICKNESSMAP_UV "+K.thicknessMapUv:"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexColors?"#define USE_COLOR":"",K.vertexAlphas?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.flatShading?"#define FLAT_SHADED":"",K.skinning?"#define USE_SKINNING":"",K.morphTargets?"#define USE_MORPHTARGETS":"",K.morphNormals&&K.flatShading===!1?"#define USE_MORPHNORMALS":"",K.morphColors?"#define USE_MORPHCOLORS":"",K.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+K.morphTextureStride:"",K.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+K.morphTargetsCount:"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+q:"",K.sizeAttenuation?"#define USE_SIZEATTENUATION":"",K.numLightProbes>0?"#define USE_LIGHT_PROBES":"",K.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",K.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(aJ).join(`
`),E=[xW(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,V,K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",K.map?"#define USE_MAP":"",K.matcap?"#define USE_MATCAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+H:"",K.envMap?"#define "+N:"",K.envMap?"#define "+X:"",D?"#define CUBEUV_TEXEL_WIDTH "+D.texelWidth:"",D?"#define CUBEUV_TEXEL_HEIGHT "+D.texelHeight:"",D?"#define CUBEUV_MAX_MIP "+D.maxMip+".0":"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoat?"#define USE_CLEARCOAT":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.dispersion?"#define USE_DISPERSION":"",K.iridescence?"#define USE_IRIDESCENCE":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaTest?"#define USE_ALPHATEST":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.sheen?"#define USE_SHEEN":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexColors||K.instancingColor||K.batchingColor?"#define USE_COLOR":"",K.vertexAlphas?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.gradientMap?"#define USE_GRADIENTMAP":"",K.flatShading?"#define FLAT_SHADED":"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+q:"",K.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",K.numLightProbes>0?"#define USE_LIGHT_PROBES":"",K.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",K.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",K.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",K.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",K.toneMapping!==g9?"#define TONE_MAPPING":"",K.toneMapping!==g9?N8.tonemapping_pars_fragment:"",K.toneMapping!==g9?X5("toneMapping",K.toneMapping):"",K.dithering?"#define DITHERING":"",K.opaque?"#define OPAQUE":"",N8.colorspace_pars_fragment,U5("linearToOutputTexel",K.outputColorSpace),H5(),K.useDepthPacking?"#define DEPTH_PACKING "+K.depthPacking:"",`
`].filter(aJ).join(`
`);if(U=AZ(U),U=yW(U,K),U=bW(U,K),Y=AZ(Y),Y=yW(Y,K),Y=bW(Y,K),U=hW(U),Y=hW(Y),K.isRawShaderMaterial!==!0)_=`#version 300 es
`,G=[O,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+G,E=["#define varying in",K.glslVersion===hK?"":"layout(location = 0) out highp vec4 pc_fragColor;",K.glslVersion===hK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let R=_+G+U,L=_+E+Y,A=jW($,$.VERTEX_SHADER,R),M=jW($,$.FRAGMENT_SHADER,L);if($.attachShader(F,A),$.attachShader(F,M),K.index0AttributeName!==void 0)$.bindAttribLocation(F,0,K.index0AttributeName);else if(K.morphTargets===!0)$.bindAttribLocation(F,0,"position");$.linkProgram(F);function C(j){if(J.debug.checkShaderErrors){let v=$.getProgramInfoLog(F).trim(),h=$.getShaderInfoLog(A).trim(),u=$.getShaderInfoLog(M).trim(),y=!0,l=!0;if($.getProgramParameter(F,$.LINK_STATUS)===!1)if(y=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError($,F,A,M);else{let n=fW($,A,"vertex"),m=fW($,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+$.getError()+" - VALIDATE_STATUS "+$.getProgramParameter(F,$.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+v+`
`+n+`
`+m)}else if(v!=="")console.warn("THREE.WebGLProgram: Program Info Log:",v);else if(h===""||u==="")l=!1;if(l)j.diagnostics={runnable:y,programLog:v,vertexShader:{log:h,prefix:G},fragmentShader:{log:u,prefix:E}}}$.deleteShader(A),$.deleteShader(M),f=new rJ($,F),B=E5($,F)}let f;this.getUniforms=function(){if(f===void 0)C(this);return f};let B;this.getAttributes=function(){if(B===void 0)C(this);return B};let k=K.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=$.getProgramParameter(F,Z5);return k},this.destroy=function(){Z.releaseStatesOfProgram(this),$.deleteProgram(F),this.program=void 0},this.type=K.shaderType,this.name=K.shaderName,this.id=$5++,this.cacheKey=Q,this.usedTimes=1,this.program=F,this.vertexShader=A,this.fragmentShader=M,this}var A5=0;class aW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:K}=J,Z=this._getShaderStage(Q),$=this._getShaderStage(K),W=this._getShaderCacheForMaterial(J);if(W.has(Z)===!1)W.add(Z),Z.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let K of Q)if(K.usedTimes--,K.usedTimes===0)this.shaderCache.delete(K.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,K=Q.get(J);if(K===void 0)K=new Set,Q.set(J,K);return K}_getShaderStage(J){let Q=this.shaderCache,K=Q.get(J);if(K===void 0)K=new rW(J),Q.set(J,K);return K}}class rW{constructor(J){this.id=A5++,this.code=J,this.usedTimes=0}}function k5(J,Q,K,Z,$,W,U){let Y=new r7,q=new aW,H=new Set,N=[],X=$.logarithmicDepthBuffer,D=$.vertexTextures,O=$.precision,V={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(B){if(H.add(B),B===0)return"uv";return`uv${B}`}function G(B,k,j,v,h){let u=v.fog,y=h.geometry,l=B.isMeshStandardMaterial?v.environment:null,n=(B.isMeshStandardMaterial?K:Q).get(B.envMap||l),m=!!n&&n.mapping===hJ?n.image.height:null,G0=V[B.type];if(B.precision!==null){if(O=$.getMaxPrecision(B.precision),O!==B.precision)console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",O,"instead.")}let I0=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,l0=I0!==void 0?I0.length:0,c0=0;if(y.morphAttributes.position!==void 0)c0=1;if(y.morphAttributes.normal!==void 0)c0=2;if(y.morphAttributes.color!==void 0)c0=3;let Q0,D0,P0,T0;if(G0){let F8=w9[G0];Q0=F8.vertexShader,D0=F8.fragmentShader}else Q0=B.vertexShader,D0=B.fragmentShader,q.update(B),P0=q.getVertexShaderID(B),T0=q.getFragmentShaderID(B);let M0=J.getRenderTarget(),b0=J.state.buffers.depth.getReversed(),K8=h.isInstancedMesh===!0,Q8=h.isBatchedMesh===!0,J0=!!B.map,N0=!!B.matcap,S=!!n,m0=!!B.aoMap,i0=!!B.lightMap,H0=!!B.bumpMap,$0=!!B.normalMap,y0=!!B.displacementMap,E0=!!B.emissiveMap,s=!!B.metalnessMap,w=!!B.roughnessMap,I=B.anisotropy>0,x=B.clearcoat>0,e=B.dispersion>0,K0=B.iridescence>0,t=B.sheen>0,k0=B.transmission>0,B0=I&&!!B.anisotropyMap,z0=x&&!!B.clearcoatMap,e0=x&&!!B.clearcoatNormalMap,L0=x&&!!B.clearcoatRoughnessMap,o=K0&&!!B.iridescenceMap,C0=K0&&!!B.iridescenceThicknessMap,O0=t&&!!B.sheenColorMap,j0=t&&!!B.sheenRoughnessMap,J8=!!B.specularMap,Y8=!!B.specularColorMap,k8=!!B.specularIntensityMap,g=k0&&!!B.transmissionMap,_0=k0&&!!B.thicknessMap,U0=!!B.gradientMap,q0=!!B.alphaMap,v0=B.alphaTest>0,f0=!!B.alphaHash,Z8=!!B.extensions,S8=g9;if(B.toneMapped){if(M0===null||M0.isXRRenderTarget===!0)S8=J.toneMapping}let x8={shaderID:G0,shaderType:B.type,shaderName:B.name,vertexShader:Q0,fragmentShader:D0,defines:B.defines,customVertexShaderID:P0,customFragmentShaderID:T0,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:O,batching:Q8,batchingColor:Q8&&h._colorsTexture!==null,instancing:K8,instancingColor:K8&&h.instanceColor!==null,instancingMorph:K8&&h.morphTexture!==null,supportsVertexTextures:D,outputColorSpace:M0===null?J.outputColorSpace:M0.isXRRenderTarget===!0?M0.texture.colorSpace:uJ,alphaToCoverage:!!B.alphaToCoverage,map:J0,matcap:N0,envMap:S,envMapMode:S&&n.mapping,envMapCubeUVHeight:m,aoMap:m0,lightMap:i0,bumpMap:H0,normalMap:$0,displacementMap:D&&y0,emissiveMap:E0,normalMapObjectSpace:$0&&B.normalMapType===JW,normalMapTangentSpace:$0&&B.normalMapType===e$,metalnessMap:s,roughnessMap:w,anisotropy:I,anisotropyMap:B0,clearcoat:x,clearcoatMap:z0,clearcoatNormalMap:e0,clearcoatRoughnessMap:L0,dispersion:e,iridescence:K0,iridescenceMap:o,iridescenceThicknessMap:C0,sheen:t,sheenColorMap:O0,sheenRoughnessMap:j0,specularMap:J8,specularColorMap:Y8,specularIntensityMap:k8,transmission:k0,transmissionMap:g,thicknessMap:_0,gradientMap:U0,opaque:B.transparent===!1&&B.blending===yJ&&B.alphaToCoverage===!1,alphaMap:q0,alphaTest:v0,alphaHash:f0,combine:B.combine,mapUv:J0&&F(B.map.channel),aoMapUv:m0&&F(B.aoMap.channel),lightMapUv:i0&&F(B.lightMap.channel),bumpMapUv:H0&&F(B.bumpMap.channel),normalMapUv:$0&&F(B.normalMap.channel),displacementMapUv:y0&&F(B.displacementMap.channel),emissiveMapUv:E0&&F(B.emissiveMap.channel),metalnessMapUv:s&&F(B.metalnessMap.channel),roughnessMapUv:w&&F(B.roughnessMap.channel),anisotropyMapUv:B0&&F(B.anisotropyMap.channel),clearcoatMapUv:z0&&F(B.clearcoatMap.channel),clearcoatNormalMapUv:e0&&F(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L0&&F(B.clearcoatRoughnessMap.channel),iridescenceMapUv:o&&F(B.iridescenceMap.channel),iridescenceThicknessMapUv:C0&&F(B.iridescenceThicknessMap.channel),sheenColorMapUv:O0&&F(B.sheenColorMap.channel),sheenRoughnessMapUv:j0&&F(B.sheenRoughnessMap.channel),specularMapUv:J8&&F(B.specularMap.channel),specularColorMapUv:Y8&&F(B.specularColorMap.channel),specularIntensityMapUv:k8&&F(B.specularIntensityMap.channel),transmissionMapUv:g&&F(B.transmissionMap.channel),thicknessMapUv:_0&&F(B.thicknessMap.channel),alphaMapUv:q0&&F(B.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&($0||I),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(J0||q0),fog:!!u,useFog:B.fog===!0,fogExp2:!!u&&u.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:X,reverseDepthBuffer:b0,skinning:h.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:l0,morphTextureStride:c0,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbes:k.numLightProbes,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:B.dithering,shadowMapEnabled:J.shadowMap.enabled&&j.length>0,shadowMapType:J.shadowMap.type,toneMapping:S8,decodeVideoTexture:J0&&B.map.isVideoTexture===!0&&_8.getTransfer(B.map.colorSpace)===j8,decodeVideoTextureEmissive:E0&&B.emissiveMap.isVideoTexture===!0&&_8.getTransfer(B.emissiveMap.colorSpace)===j8,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===b8,flipSided:B.side===Z9,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:Z8&&B.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z8&&B.extensions.multiDraw===!0||Q8)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return x8.vertexUv1s=H.has(1),x8.vertexUv2s=H.has(2),x8.vertexUv3s=H.has(3),H.clear(),x8}function E(B){let k=[];if(B.shaderID)k.push(B.shaderID);else k.push(B.customVertexShaderID),k.push(B.customFragmentShaderID);if(B.defines!==void 0)for(let j in B.defines)k.push(j),k.push(B.defines[j]);if(B.isRawShaderMaterial===!1)_(k,B),R(k,B),k.push(J.outputColorSpace);return k.push(B.customProgramCacheKey),k.join()}function _(B,k){B.push(k.precision),B.push(k.outputColorSpace),B.push(k.envMapMode),B.push(k.envMapCubeUVHeight),B.push(k.mapUv),B.push(k.alphaMapUv),B.push(k.lightMapUv),B.push(k.aoMapUv),B.push(k.bumpMapUv),B.push(k.normalMapUv),B.push(k.displacementMapUv),B.push(k.emissiveMapUv),B.push(k.metalnessMapUv),B.push(k.roughnessMapUv),B.push(k.anisotropyMapUv),B.push(k.clearcoatMapUv),B.push(k.clearcoatNormalMapUv),B.push(k.clearcoatRoughnessMapUv),B.push(k.iridescenceMapUv),B.push(k.iridescenceThicknessMapUv),B.push(k.sheenColorMapUv),B.push(k.sheenRoughnessMapUv),B.push(k.specularMapUv),B.push(k.specularColorMapUv),B.push(k.specularIntensityMapUv),B.push(k.transmissionMapUv),B.push(k.thicknessMapUv),B.push(k.combine),B.push(k.fogExp2),B.push(k.sizeAttenuation),B.push(k.morphTargetsCount),B.push(k.morphAttributeCount),B.push(k.numDirLights),B.push(k.numPointLights),B.push(k.numSpotLights),B.push(k.numSpotLightMaps),B.push(k.numHemiLights),B.push(k.numRectAreaLights),B.push(k.numDirLightShadows),B.push(k.numPointLightShadows),B.push(k.numSpotLightShadows),B.push(k.numSpotLightShadowsWithMaps),B.push(k.numLightProbes),B.push(k.shadowMapType),B.push(k.toneMapping),B.push(k.numClippingPlanes),B.push(k.numClipIntersection),B.push(k.depthPacking)}function R(B,k){if(Y.disableAll(),k.supportsVertexTextures)Y.enable(0);if(k.instancing)Y.enable(1);if(k.instancingColor)Y.enable(2);if(k.instancingMorph)Y.enable(3);if(k.matcap)Y.enable(4);if(k.envMap)Y.enable(5);if(k.normalMapObjectSpace)Y.enable(6);if(k.normalMapTangentSpace)Y.enable(7);if(k.clearcoat)Y.enable(8);if(k.iridescence)Y.enable(9);if(k.alphaTest)Y.enable(10);if(k.vertexColors)Y.enable(11);if(k.vertexAlphas)Y.enable(12);if(k.vertexUv1s)Y.enable(13);if(k.vertexUv2s)Y.enable(14);if(k.vertexUv3s)Y.enable(15);if(k.vertexTangents)Y.enable(16);if(k.anisotropy)Y.enable(17);if(k.alphaHash)Y.enable(18);if(k.batching)Y.enable(19);if(k.dispersion)Y.enable(20);if(k.batchingColor)Y.enable(21);if(B.push(Y.mask),Y.disableAll(),k.fog)Y.enable(0);if(k.useFog)Y.enable(1);if(k.flatShading)Y.enable(2);if(k.logarithmicDepthBuffer)Y.enable(3);if(k.reverseDepthBuffer)Y.enable(4);if(k.skinning)Y.enable(5);if(k.morphTargets)Y.enable(6);if(k.morphNormals)Y.enable(7);if(k.morphColors)Y.enable(8);if(k.premultipliedAlpha)Y.enable(9);if(k.shadowMapEnabled)Y.enable(10);if(k.doubleSided)Y.enable(11);if(k.flipSided)Y.enable(12);if(k.useDepthPacking)Y.enable(13);if(k.dithering)Y.enable(14);if(k.transmission)Y.enable(15);if(k.sheen)Y.enable(16);if(k.opaque)Y.enable(17);if(k.pointsUvs)Y.enable(18);if(k.decodeVideoTexture)Y.enable(19);if(k.decodeVideoTextureEmissive)Y.enable(20);if(k.alphaToCoverage)Y.enable(21);B.push(Y.mask)}function L(B){let k=V[B.type],j;if(k){let v=w9[k];j=DW.clone(v.uniforms)}else j=B.uniforms;return j}function A(B,k){let j;for(let v=0,h=N.length;v<h;v++){let u=N[v];if(u.cacheKey===k){j=u,++j.usedTimes;break}}if(j===void 0)j=new M5(J,k,B,W),N.push(j);return j}function M(B){if(--B.usedTimes===0){let k=N.indexOf(B);N[k]=N[N.length-1],N.pop(),B.destroy()}}function C(B){q.remove(B)}function f(){q.dispose()}return{getParameters:G,getProgramCacheKey:E,getUniforms:L,acquireProgram:A,releaseProgram:M,releaseShaderCache:C,programs:N,dispose:f}}function C5(){let J=new WeakMap;function Q(U){return J.has(U)}function K(U){let Y=J.get(U);if(Y===void 0)Y={},J.set(U,Y);return Y}function Z(U){J.delete(U)}function $(U,Y,q){J.get(U)[Y]=q}function W(){J=new WeakMap}return{has:Q,get:K,remove:Z,update:$,dispose:W}}function P5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function gW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function pW(){let J=[],Q=0,K=[],Z=[],$=[];function W(){Q=0,K.length=0,Z.length=0,$.length=0}function U(X,D,O,V,F,G){let E=J[Q];if(E===void 0)E={id:X.id,object:X,geometry:D,material:O,groupOrder:V,renderOrder:X.renderOrder,z:F,group:G},J[Q]=E;else E.id=X.id,E.object=X,E.geometry=D,E.material=O,E.groupOrder=V,E.renderOrder=X.renderOrder,E.z=F,E.group=G;return Q++,E}function Y(X,D,O,V,F,G){let E=U(X,D,O,V,F,G);if(O.transmission>0)Z.push(E);else if(O.transparent===!0)$.push(E);else K.push(E)}function q(X,D,O,V,F,G){let E=U(X,D,O,V,F,G);if(O.transmission>0)Z.unshift(E);else if(O.transparent===!0)$.unshift(E);else K.unshift(E)}function H(X,D){if(K.length>1)K.sort(X||P5);if(Z.length>1)Z.sort(D||gW);if($.length>1)$.sort(D||gW)}function N(){for(let X=Q,D=J.length;X<D;X++){let O=J[X];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:K,transmissive:Z,transparent:$,init:W,push:Y,unshift:q,finish:N,sort:H}}function T5(){let J=new WeakMap;function Q(Z,$){let W=J.get(Z),U;if(W===void 0)U=new pW,J.set(Z,[U]);else if($>=W.length)U=new pW,W.push(U);else U=W[$];return U}function K(){J=new WeakMap}return{get:Q,dispose:K}}function z5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"DirectionalLight":K={direction:new T,color:new d0};break;case"SpotLight":K={position:new T,direction:new T,color:new d0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":K={position:new T,color:new d0,distance:0,decay:0};break;case"HemisphereLight":K={direction:new T,skyColor:new d0,groundColor:new d0};break;case"RectAreaLight":K={color:new d0,position:new T,halfWidth:new T,halfHeight:new T};break}return J[Q.id]=K,K}}}function w5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"DirectionalLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"SpotLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0};break;case"PointLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=K,K}}}var S5=0;function j5(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function v5(J){let Q=new z5,K=w5(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)Z.probe.push(new T);let $=new T,W=new A8,U=new A8;function Y(H){let N=0,X=0,D=0;for(let B=0;B<9;B++)Z.probe[B].set(0,0,0);let O=0,V=0,F=0,G=0,E=0,_=0,R=0,L=0,A=0,M=0,C=0;H.sort(j5);for(let B=0,k=H.length;B<k;B++){let j=H[B],v=j.color,h=j.intensity,u=j.distance,y=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)N+=v.r*h,X+=v.g*h,D+=v.b*h;else if(j.isLightProbe){for(let l=0;l<9;l++)Z.probe[l].addScaledVector(j.sh.coefficients[l],h);C++}else if(j.isDirectionalLight){let l=Q.get(j);if(l.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let n=j.shadow,m=K.get(j);m.shadowIntensity=n.intensity,m.shadowBias=n.bias,m.shadowNormalBias=n.normalBias,m.shadowRadius=n.radius,m.shadowMapSize=n.mapSize,Z.directionalShadow[O]=m,Z.directionalShadowMap[O]=y,Z.directionalShadowMatrix[O]=j.shadow.matrix,_++}Z.directional[O]=l,O++}else if(j.isSpotLight){let l=Q.get(j);l.position.setFromMatrixPosition(j.matrixWorld),l.color.copy(v).multiplyScalar(h),l.distance=u,l.coneCos=Math.cos(j.angle),l.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),l.decay=j.decay,Z.spot[F]=l;let n=j.shadow;if(j.map){if(Z.spotLightMap[A]=j.map,A++,n.updateMatrices(j),j.castShadow)M++}if(Z.spotLightMatrix[F]=n.matrix,j.castShadow){let m=K.get(j);m.shadowIntensity=n.intensity,m.shadowBias=n.bias,m.shadowNormalBias=n.normalBias,m.shadowRadius=n.radius,m.shadowMapSize=n.mapSize,Z.spotShadow[F]=m,Z.spotShadowMap[F]=y,L++}F++}else if(j.isRectAreaLight){let l=Q.get(j);l.color.copy(v).multiplyScalar(h),l.halfWidth.set(j.width*0.5,0,0),l.halfHeight.set(0,j.height*0.5,0),Z.rectArea[G]=l,G++}else if(j.isPointLight){let l=Q.get(j);if(l.color.copy(j.color).multiplyScalar(j.intensity),l.distance=j.distance,l.decay=j.decay,j.castShadow){let n=j.shadow,m=K.get(j);m.shadowIntensity=n.intensity,m.shadowBias=n.bias,m.shadowNormalBias=n.normalBias,m.shadowRadius=n.radius,m.shadowMapSize=n.mapSize,m.shadowCameraNear=n.camera.near,m.shadowCameraFar=n.camera.far,Z.pointShadow[V]=m,Z.pointShadowMap[V]=y,Z.pointShadowMatrix[V]=j.shadow.matrix,R++}Z.point[V]=l,V++}else if(j.isHemisphereLight){let l=Q.get(j);l.skyColor.copy(j.color).multiplyScalar(h),l.groundColor.copy(j.groundColor).multiplyScalar(h),Z.hemi[E]=l,E++}}if(G>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=S0.LTC_FLOAT_1,Z.rectAreaLTC2=S0.LTC_FLOAT_2;else Z.rectAreaLTC1=S0.LTC_HALF_1,Z.rectAreaLTC2=S0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=X,Z.ambient[2]=D;let f=Z.hash;if(f.directionalLength!==O||f.pointLength!==V||f.spotLength!==F||f.rectAreaLength!==G||f.hemiLength!==E||f.numDirectionalShadows!==_||f.numPointShadows!==R||f.numSpotShadows!==L||f.numSpotMaps!==A||f.numLightProbes!==C)Z.directional.length=O,Z.spot.length=F,Z.rectArea.length=G,Z.point.length=V,Z.hemi.length=E,Z.directionalShadow.length=_,Z.directionalShadowMap.length=_,Z.pointShadow.length=R,Z.pointShadowMap.length=R,Z.spotShadow.length=L,Z.spotShadowMap.length=L,Z.directionalShadowMatrix.length=_,Z.pointShadowMatrix.length=R,Z.spotLightMatrix.length=L+A-M,Z.spotLightMap.length=A,Z.numSpotLightShadowsWithMaps=M,Z.numLightProbes=C,f.directionalLength=O,f.pointLength=V,f.spotLength=F,f.rectAreaLength=G,f.hemiLength=E,f.numDirectionalShadows=_,f.numPointShadows=R,f.numSpotShadows=L,f.numSpotMaps=A,f.numLightProbes=C,Z.version=S5++}function q(H,N){let X=0,D=0,O=0,V=0,F=0,G=N.matrixWorldInverse;for(let E=0,_=H.length;E<_;E++){let R=H[E];if(R.isDirectionalLight){let L=Z.directional[X];L.direction.setFromMatrixPosition(R.matrixWorld),$.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub($),L.direction.transformDirection(G),X++}else if(R.isSpotLight){let L=Z.spot[O];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(G),L.direction.setFromMatrixPosition(R.matrixWorld),$.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub($),L.direction.transformDirection(G),O++}else if(R.isRectAreaLight){let L=Z.rectArea[V];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(G),U.identity(),W.copy(R.matrixWorld),W.premultiply(G),U.extractRotation(W),L.halfWidth.set(R.width*0.5,0,0),L.halfHeight.set(0,R.height*0.5,0),L.halfWidth.applyMatrix4(U),L.halfHeight.applyMatrix4(U),V++}else if(R.isPointLight){let L=Z.point[D];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(G),D++}else if(R.isHemisphereLight){let L=Z.hemi[F];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(G),F++}}}return{setup:Y,setupView:q,state:Z}}function mW(J){let Q=new v5(J),K=[],Z=[];function $(N){H.camera=N,K.length=0,Z.length=0}function W(N){K.push(N)}function U(N){Z.push(N)}function Y(){Q.setup(K)}function q(N){Q.setupView(K,N)}let H={lightsArray:K,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:$,state:H,setupLights:Y,setupLightsView:q,pushLight:W,pushShadow:U}}function f5(J){let Q=new WeakMap;function K($,W=0){let U=Q.get($),Y;if(U===void 0)Y=new mW(J),Q.set($,[Y]);else if(W>=U.length)Y=new mW(J),U.push(Y);else Y=U[W];return Y}function Z(){Q=new WeakMap}return{get:K,dispose:Z}}var y5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b5=`uniform sampler2D shadow_pass;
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
}`;function h5(J,Q,K){let Z=new cJ,$=new g0,W=new g0,U=new P8,Y=new QZ({depthPacking:t$}),q=new KZ,H={},N=K.maxTextureSize,X={[n6]:Z9,[Z9]:n6,[b8]:b8},D=new R9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new g0},radius:{value:4}},vertexShader:y5,fragmentShader:b5}),O=D.clone();O.defines.HORIZONTAL_PASS=1;let V=new h8;V.setAttribute("position",new o8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let F=new b(V,D),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eQ;let E=this.type;this.render=function(M,C,f){if(G.enabled===!1)return;if(G.autoUpdate===!1&&G.needsUpdate===!1)return;if(M.length===0)return;let B=J.getRenderTarget(),k=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),v=J.state;v.setBlending(t9),v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let h=E!==C9&&this.type===C9,u=E===C9&&this.type!==C9;for(let y=0,l=M.length;y<l;y++){let n=M[y],m=n.shadow;if(m===void 0){console.warn("THREE.WebGLShadowMap:",n,"has no shadow.");continue}if(m.autoUpdate===!1&&m.needsUpdate===!1)continue;$.copy(m.mapSize);let G0=m.getFrameExtents();if($.multiply(G0),W.copy(m.mapSize),$.x>N||$.y>N){if($.x>N)W.x=Math.floor(N/G0.x),$.x=W.x*G0.x,m.mapSize.x=W.x;if($.y>N)W.y=Math.floor(N/G0.y),$.y=W.y*G0.y,m.mapSize.y=W.y}if(m.map===null||h===!0||u===!0){let l0=this.type!==C9?{minFilter:a6,magFilter:a6}:{};if(m.map!==null)m.map.dispose();m.map=new p9($.x,$.y,l0),m.map.texture.name=n.name+".shadowMap",m.camera.updateProjectionMatrix()}J.setRenderTarget(m.map),J.clear();let I0=m.getViewportCount();for(let l0=0;l0<I0;l0++){let c0=m.getViewport(l0);U.set(W.x*c0.x,W.y*c0.y,W.x*c0.z,W.y*c0.w),v.viewport(U),m.updateMatrices(n,l0),Z=m.getFrustum(),L(C,f,m.camera,n,this.type)}if(m.isPointLightShadow!==!0&&this.type===C9)_(m,f);m.needsUpdate=!1}E=this.type,G.needsUpdate=!1,J.setRenderTarget(B,k,j)};function _(M,C){let f=Q.update(F);if(D.defines.VSM_SAMPLES!==M.blurSamples)D.defines.VSM_SAMPLES=M.blurSamples,O.defines.VSM_SAMPLES=M.blurSamples,D.needsUpdate=!0,O.needsUpdate=!0;if(M.mapPass===null)M.mapPass=new p9($.x,$.y);D.uniforms.shadow_pass.value=M.map.texture,D.uniforms.resolution.value=M.mapSize,D.uniforms.radius.value=M.radius,J.setRenderTarget(M.mapPass),J.clear(),J.renderBufferDirect(C,null,f,D,F,null),O.uniforms.shadow_pass.value=M.mapPass.texture,O.uniforms.resolution.value=M.mapSize,O.uniforms.radius.value=M.radius,J.setRenderTarget(M.map),J.clear(),J.renderBufferDirect(C,null,f,O,F,null)}function R(M,C,f,B){let k=null,j=f.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(j!==void 0)k=j;else if(k=f.isPointLight===!0?q:Y,J.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let v=k.uuid,h=C.uuid,u=H[v];if(u===void 0)u={},H[v]=u;let y=u[h];if(y===void 0)y=k.clone(),u[h]=y,C.addEventListener("dispose",A);k=y}if(k.visible=C.visible,k.wireframe=C.wireframe,B===C9)k.side=C.shadowSide!==null?C.shadowSide:C.side;else k.side=C.shadowSide!==null?C.shadowSide:X[C.side];if(k.alphaMap=C.alphaMap,k.alphaTest=C.alphaTest,k.map=C.map,k.clipShadows=C.clipShadows,k.clippingPlanes=C.clippingPlanes,k.clipIntersection=C.clipIntersection,k.displacementMap=C.displacementMap,k.displacementScale=C.displacementScale,k.displacementBias=C.displacementBias,k.wireframeLinewidth=C.wireframeLinewidth,k.linewidth=C.linewidth,f.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let v=J.properties.get(k);v.light=f}return k}function L(M,C,f,B,k){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)){if((M.castShadow||M.receiveShadow&&k===C9)&&(!M.frustumCulled||Z.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(f.matrixWorldInverse,M.matrixWorld);let h=Q.update(M),u=M.material;if(Array.isArray(u)){let y=h.groups;for(let l=0,n=y.length;l<n;l++){let m=y[l],G0=u[m.materialIndex];if(G0&&G0.visible){let I0=R(M,G0,B,k);M.onBeforeShadow(J,M,C,f,h,I0,m),J.renderBufferDirect(f,null,h,I0,M,m),M.onAfterShadow(J,M,C,f,h,I0,m)}}}else if(u.visible){let y=R(M,u,B,k);M.onBeforeShadow(J,M,C,f,h,y,null),J.renderBufferDirect(f,null,h,y,M,null),M.onAfterShadow(J,M,C,f,h,y,null)}}}let v=M.children;for(let h=0,u=v.length;h<u;h++)L(v[h],C,f,B,k)}function A(M){M.target.removeEventListener("dispose",A);for(let f in H){let B=H[f],k=M.target.uuid;if(k in B)B[k].dispose(),delete B[k]}}}var x5={[j7]:v7,[f7]:h7,[y7]:x7,[bJ]:b7,[v7]:j7,[h7]:f7,[x7]:y7,[b7]:bJ};function g5(J,Q){function K(){let g=!1,_0=new P8,U0=null,q0=new P8(0,0,0,0);return{setMask:function(v0){if(U0!==v0&&!g)J.colorMask(v0,v0,v0,v0),U0=v0},setLocked:function(v0){g=v0},setClear:function(v0,f0,Z8,S8,x8){if(x8===!0)v0*=S8,f0*=S8,Z8*=S8;if(_0.set(v0,f0,Z8,S8),q0.equals(_0)===!1)J.clearColor(v0,f0,Z8,S8),q0.copy(_0)},reset:function(){g=!1,U0=null,q0.set(-1,0,0,0)}}}function Z(){let g=!1,_0=!1,U0=null,q0=null,v0=null;return{setReversed:function(f0){if(_0!==f0){let Z8=Q.get("EXT_clip_control");if(_0)Z8.clipControlEXT(Z8.LOWER_LEFT_EXT,Z8.ZERO_TO_ONE_EXT);else Z8.clipControlEXT(Z8.LOWER_LEFT_EXT,Z8.NEGATIVE_ONE_TO_ONE_EXT);let S8=v0;v0=null,this.setClear(S8)}_0=f0},getReversed:function(){return _0},setTest:function(f0){if(f0)M0(J.DEPTH_TEST);else b0(J.DEPTH_TEST)},setMask:function(f0){if(U0!==f0&&!g)J.depthMask(f0),U0=f0},setFunc:function(f0){if(_0)f0=x5[f0];if(q0!==f0){switch(f0){case j7:J.depthFunc(J.NEVER);break;case v7:J.depthFunc(J.ALWAYS);break;case f7:J.depthFunc(J.LESS);break;case bJ:J.depthFunc(J.LEQUAL);break;case y7:J.depthFunc(J.EQUAL);break;case b7:J.depthFunc(J.GEQUAL);break;case h7:J.depthFunc(J.GREATER);break;case x7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}q0=f0}},setLocked:function(f0){g=f0},setClear:function(f0){if(v0!==f0){if(_0)f0=1-f0;J.clearDepth(f0),v0=f0}},reset:function(){g=!1,U0=null,q0=null,v0=null,_0=!1}}}function $(){let g=!1,_0=null,U0=null,q0=null,v0=null,f0=null,Z8=null,S8=null,x8=null;return{setTest:function(F8){if(!g)if(F8)M0(J.STENCIL_TEST);else b0(J.STENCIL_TEST)},setMask:function(F8){if(_0!==F8&&!g)J.stencilMask(F8),_0=F8},setFunc:function(F8,e8,U9){if(U0!==F8||q0!==e8||v0!==U9)J.stencilFunc(F8,e8,U9),U0=F8,q0=e8,v0=U9},setOp:function(F8,e8,U9){if(f0!==F8||Z8!==e8||S8!==U9)J.stencilOp(F8,e8,U9),f0=F8,Z8=e8,S8=U9},setLocked:function(F8){g=F8},setClear:function(F8){if(x8!==F8)J.clearStencil(F8),x8=F8},reset:function(){g=!1,_0=null,U0=null,q0=null,v0=null,f0=null,Z8=null,S8=null,x8=null}}}let W=new K,U=new Z,Y=new $,q=new WeakMap,H=new WeakMap,N={},X={},D=new WeakMap,O=[],V=null,F=!1,G=null,E=null,_=null,R=null,L=null,A=null,M=null,C=new d0(0,0,0),f=0,B=!1,k=null,j=null,v=null,h=null,u=null,y=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),l=!1,n=0,m=J.getParameter(J.VERSION);if(m.indexOf("WebGL")!==-1)n=parseFloat(/^WebGL (\d)/.exec(m)[1]),l=n>=1;else if(m.indexOf("OpenGL ES")!==-1)n=parseFloat(/^OpenGL ES (\d)/.exec(m)[1]),l=n>=2;let G0=null,I0={},l0=J.getParameter(J.SCISSOR_BOX),c0=J.getParameter(J.VIEWPORT),Q0=new P8().fromArray(l0),D0=new P8().fromArray(c0);function P0(g,_0,U0,q0){let v0=new Uint8Array(4),f0=J.createTexture();J.bindTexture(g,f0),J.texParameteri(g,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(g,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Z8=0;Z8<U0;Z8++)if(g===J.TEXTURE_3D||g===J.TEXTURE_2D_ARRAY)J.texImage3D(_0,0,J.RGBA,1,1,q0,0,J.RGBA,J.UNSIGNED_BYTE,v0);else J.texImage2D(_0+Z8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,v0);return f0}let T0={};T0[J.TEXTURE_2D]=P0(J.TEXTURE_2D,J.TEXTURE_2D,1),T0[J.TEXTURE_CUBE_MAP]=P0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),T0[J.TEXTURE_2D_ARRAY]=P0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),T0[J.TEXTURE_3D]=P0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),U.setClear(1),Y.setClear(0),M0(J.DEPTH_TEST),U.setFunc(bJ),H0(!1),$0(tQ),M0(J.CULL_FACE),m0(t9);function M0(g){if(N[g]!==!0)J.enable(g),N[g]=!0}function b0(g){if(N[g]!==!1)J.disable(g),N[g]=!1}function K8(g,_0){if(X[g]!==_0){if(J.bindFramebuffer(g,_0),X[g]=_0,g===J.DRAW_FRAMEBUFFER)X[J.FRAMEBUFFER]=_0;if(g===J.FRAMEBUFFER)X[J.DRAW_FRAMEBUFFER]=_0;return!0}return!1}function Q8(g,_0){let U0=O,q0=!1;if(g){if(U0=D.get(_0),U0===void 0)U0=[],D.set(_0,U0);let v0=g.textures;if(U0.length!==v0.length||U0[0]!==J.COLOR_ATTACHMENT0){for(let f0=0,Z8=v0.length;f0<Z8;f0++)U0[f0]=J.COLOR_ATTACHMENT0+f0;U0.length=v0.length,q0=!0}}else if(U0[0]!==J.BACK)U0[0]=J.BACK,q0=!0;if(q0)J.drawBuffers(U0)}function J0(g){if(V!==g)return J.useProgram(g),V=g,!0;return!1}let N0={[s6]:J.FUNC_ADD,[N$]:J.FUNC_SUBTRACT,[E$]:J.FUNC_REVERSE_SUBTRACT};N0[G$]=J.MIN,N0[D$]=J.MAX;let S={[O$]:J.ZERO,[V$]:J.ONE,[R$]:J.SRC_COLOR,[L$]:J.SRC_ALPHA,[k$]:J.SRC_ALPHA_SATURATE,[M$]:J.DST_COLOR,[B$]:J.DST_ALPHA,[F$]:J.ONE_MINUS_SRC_COLOR,[_$]:J.ONE_MINUS_SRC_ALPHA,[A$]:J.ONE_MINUS_DST_COLOR,[I$]:J.ONE_MINUS_DST_ALPHA,[C$]:J.CONSTANT_COLOR,[P$]:J.ONE_MINUS_CONSTANT_COLOR,[T$]:J.CONSTANT_ALPHA,[z$]:J.ONE_MINUS_CONSTANT_ALPHA};function m0(g,_0,U0,q0,v0,f0,Z8,S8,x8,F8){if(g===t9){if(F===!0)b0(J.BLEND),F=!1;return}if(F===!1)M0(J.BLEND),F=!0;if(g!==q$){if(g!==G||F8!==B){if(E!==s6||L!==s6)J.blendEquation(J.FUNC_ADD),E=s6,L=s6;if(F8)switch(g){case yJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case JK:J.blendFunc(J.ONE,J.ONE);break;case QK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case KK:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}else switch(g){case yJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case JK:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case QK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case KK:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}_=null,R=null,A=null,M=null,C.set(0,0,0),f=0,G=g,B=F8}return}if(v0=v0||_0,f0=f0||U0,Z8=Z8||q0,_0!==E||v0!==L)J.blendEquationSeparate(N0[_0],N0[v0]),E=_0,L=v0;if(U0!==_||q0!==R||f0!==A||Z8!==M)J.blendFuncSeparate(S[U0],S[q0],S[f0],S[Z8]),_=U0,R=q0,A=f0,M=Z8;if(S8.equals(C)===!1||x8!==f)J.blendColor(S8.r,S8.g,S8.b,x8),C.copy(S8),f=x8;G=g,B=!1}function i0(g,_0){g.side===b8?b0(J.CULL_FACE):M0(J.CULL_FACE);let U0=g.side===Z9;if(_0)U0=!U0;H0(U0),g.blending===yJ&&g.transparent===!1?m0(t9):m0(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),U.setFunc(g.depthFunc),U.setTest(g.depthTest),U.setMask(g.depthWrite),W.setMask(g.colorWrite);let q0=g.stencilWrite;if(Y.setTest(q0),q0)Y.setMask(g.stencilWriteMask),Y.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),Y.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass);E0(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?M0(J.SAMPLE_ALPHA_TO_COVERAGE):b0(J.SAMPLE_ALPHA_TO_COVERAGE)}function H0(g){if(k!==g){if(g)J.frontFace(J.CW);else J.frontFace(J.CCW);k=g}}function $0(g){if(g!==X$){if(M0(J.CULL_FACE),g!==j)if(g===tQ)J.cullFace(J.BACK);else if(g===H$)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else b0(J.CULL_FACE);j=g}function y0(g){if(g!==v){if(l)J.lineWidth(g);v=g}}function E0(g,_0,U0){if(g){if(M0(J.POLYGON_OFFSET_FILL),h!==_0||u!==U0)J.polygonOffset(_0,U0),h=_0,u=U0}else b0(J.POLYGON_OFFSET_FILL)}function s(g){if(g)M0(J.SCISSOR_TEST);else b0(J.SCISSOR_TEST)}function w(g){if(g===void 0)g=J.TEXTURE0+y-1;if(G0!==g)J.activeTexture(g),G0=g}function I(g,_0,U0){if(U0===void 0)if(G0===null)U0=J.TEXTURE0+y-1;else U0=G0;let q0=I0[U0];if(q0===void 0)q0={type:void 0,texture:void 0},I0[U0]=q0;if(q0.type!==g||q0.texture!==_0){if(G0!==U0)J.activeTexture(U0),G0=U0;J.bindTexture(g,_0||T0[g]),q0.type=g,q0.texture=_0}}function x(){let g=I0[G0];if(g!==void 0&&g.type!==void 0)J.bindTexture(g.type,null),g.type=void 0,g.texture=void 0}function e(){try{J.compressedTexImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function K0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function t(){try{J.texSubImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function k0(){try{J.texSubImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function B0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function z0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function e0(){try{J.texStorage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function L0(){try{J.texStorage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function o(){try{J.texImage2D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function C0(){try{J.texImage3D.apply(J,arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function O0(g){if(Q0.equals(g)===!1)J.scissor(g.x,g.y,g.z,g.w),Q0.copy(g)}function j0(g){if(D0.equals(g)===!1)J.viewport(g.x,g.y,g.z,g.w),D0.copy(g)}function J8(g,_0){let U0=H.get(_0);if(U0===void 0)U0=new WeakMap,H.set(_0,U0);let q0=U0.get(g);if(q0===void 0)q0=J.getUniformBlockIndex(_0,g.name),U0.set(g,q0)}function Y8(g,_0){let q0=H.get(_0).get(g);if(q.get(_0)!==q0)J.uniformBlockBinding(_0,q0,g.__bindingPointIndex),q.set(_0,q0)}function k8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),U.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},G0=null,I0={},X={},D=new WeakMap,O=[],V=null,F=!1,G=null,E=null,_=null,R=null,L=null,A=null,M=null,C=new d0(0,0,0),f=0,B=!1,k=null,j=null,v=null,h=null,u=null,Q0.set(0,0,J.canvas.width,J.canvas.height),D0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),U.reset(),Y.reset()}return{buffers:{color:W,depth:U,stencil:Y},enable:M0,disable:b0,bindFramebuffer:K8,drawBuffers:Q8,useProgram:J0,setBlending:m0,setMaterial:i0,setFlipSided:H0,setCullFace:$0,setLineWidth:y0,setPolygonOffset:E0,setScissorTest:s,activeTexture:w,bindTexture:I,unbindTexture:x,compressedTexImage2D:e,compressedTexImage3D:K0,texImage2D:o,texImage3D:C0,updateUBOMapping:J8,uniformBlockBinding:Y8,texStorage2D:e0,texStorage3D:L0,texSubImage2D:t,texSubImage3D:k0,compressedTexSubImage2D:B0,compressedTexSubImage3D:z0,scissor:O0,viewport:j0,reset:k8}}function p5(J,Q,K,Z,$,W,U){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,q=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new g0,N=new WeakMap,X,D=new WeakMap,O=!1;try{O=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function V(w,I){return O?new OffscreenCanvas(w,I):fJ("canvas")}function F(w,I,x){let e=1,K0=s(w);if(K0.width>x||K0.height>x)e=x/Math.max(K0.width,K0.height);if(e<1)if(typeof HTMLImageElement!=="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&w instanceof VideoFrame){let t=Math.floor(e*K0.width),k0=Math.floor(e*K0.height);if(X===void 0)X=V(t,k0);let B0=I?V(t,k0):X;return B0.width=t,B0.height=k0,B0.getContext("2d").drawImage(w,0,0,t,k0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+t+"x"+k0+")."),B0}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return w}return w}function G(w){return w.generateMipmaps}function E(w){J.generateMipmap(w)}function _(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function R(w,I,x,e,K0=!1){if(w!==null){if(J[w]!==void 0)return J[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let t=I;if(I===J.RED){if(x===J.FLOAT)t=J.R32F;if(x===J.HALF_FLOAT)t=J.R16F;if(x===J.UNSIGNED_BYTE)t=J.R8}if(I===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)t=J.R8UI;if(x===J.UNSIGNED_SHORT)t=J.R16UI;if(x===J.UNSIGNED_INT)t=J.R32UI;if(x===J.BYTE)t=J.R8I;if(x===J.SHORT)t=J.R16I;if(x===J.INT)t=J.R32I}if(I===J.RG){if(x===J.FLOAT)t=J.RG32F;if(x===J.HALF_FLOAT)t=J.RG16F;if(x===J.UNSIGNED_BYTE)t=J.RG8}if(I===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)t=J.RG8UI;if(x===J.UNSIGNED_SHORT)t=J.RG16UI;if(x===J.UNSIGNED_INT)t=J.RG32UI;if(x===J.BYTE)t=J.RG8I;if(x===J.SHORT)t=J.RG16I;if(x===J.INT)t=J.RG32I}if(I===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)t=J.RGB8UI;if(x===J.UNSIGNED_SHORT)t=J.RGB16UI;if(x===J.UNSIGNED_INT)t=J.RGB32UI;if(x===J.BYTE)t=J.RGB8I;if(x===J.SHORT)t=J.RGB16I;if(x===J.INT)t=J.RGB32I}if(I===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)t=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)t=J.RGBA16UI;if(x===J.UNSIGNED_INT)t=J.RGBA32UI;if(x===J.BYTE)t=J.RGBA8I;if(x===J.SHORT)t=J.RGBA16I;if(x===J.INT)t=J.RGBA32I}if(I===J.RGB){if(x===J.UNSIGNED_INT_5_9_9_9_REV)t=J.RGB9_E5}if(I===J.RGBA){let k0=K0?yK:_8.getTransfer(e);if(x===J.FLOAT)t=J.RGBA32F;if(x===J.HALF_FLOAT)t=J.RGBA16F;if(x===J.UNSIGNED_BYTE)t=k0===j8?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT_4_4_4_4)t=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)t=J.RGB5_A1}if(t===J.R16F||t===J.R32F||t===J.RG16F||t===J.RG32F||t===J.RGBA16F||t===J.RGBA32F)Q.get("EXT_color_buffer_float");return t}function L(w,I){let x;if(w){if(I===null||I===t6||I===e6)x=J.DEPTH24_STENCIL8;else if(I===J6)x=J.DEPTH32F_STENCIL8;else if(I===gJ)x=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===t6||I===e6)x=J.DEPTH_COMPONENT24;else if(I===J6)x=J.DEPTH_COMPONENT32F;else if(I===gJ)x=J.DEPTH_COMPONENT16;return x}function A(w,I){if(G(w)===!0||w.isFramebufferTexture&&w.minFilter!==a6&&w.minFilter!==E6)return Math.log2(Math.max(I.width,I.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return I.mipmaps.length;else return 1}function M(w){let I=w.target;if(I.removeEventListener("dispose",M),f(I),I.isVideoTexture)N.delete(I)}function C(w){let I=w.target;I.removeEventListener("dispose",C),k(I)}function f(w){let I=Z.get(w);if(I.__webglInit===void 0)return;let x=w.source,e=D.get(x);if(e){let K0=e[I.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)B(w);if(Object.keys(e).length===0)D.delete(x)}Z.remove(w)}function B(w){let I=Z.get(w);J.deleteTexture(I.__webglTexture);let x=w.source,e=D.get(x);delete e[I.__cacheKey],U.memory.textures--}function k(w){let I=Z.get(w);if(w.depthTexture)w.depthTexture.dispose(),Z.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(I.__webglFramebuffer[e]))for(let K0=0;K0<I.__webglFramebuffer[e].length;K0++)J.deleteFramebuffer(I.__webglFramebuffer[e][K0]);else J.deleteFramebuffer(I.__webglFramebuffer[e]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[e])}else{if(Array.isArray(I.__webglFramebuffer))for(let e=0;e<I.__webglFramebuffer.length;e++)J.deleteFramebuffer(I.__webglFramebuffer[e]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let e=0;e<I.__webglColorRenderbuffer.length;e++)if(I.__webglColorRenderbuffer[e])J.deleteRenderbuffer(I.__webglColorRenderbuffer[e])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let x=w.textures;for(let e=0,K0=x.length;e<K0;e++){let t=Z.get(x[e]);if(t.__webglTexture)J.deleteTexture(t.__webglTexture),U.memory.textures--;Z.remove(x[e])}Z.remove(w)}let j=0;function v(){j=0}function h(){let w=j;if(w>=$.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+$.maxTextures);return j+=1,w}function u(w){let I=[];return I.push(w.wrapS),I.push(w.wrapT),I.push(w.wrapR||0),I.push(w.magFilter),I.push(w.minFilter),I.push(w.anisotropy),I.push(w.internalFormat),I.push(w.format),I.push(w.type),I.push(w.generateMipmaps),I.push(w.premultiplyAlpha),I.push(w.flipY),I.push(w.unpackAlignment),I.push(w.colorSpace),I.join()}function y(w,I){let x=Z.get(w);if(w.isVideoTexture)y0(w);if(w.isRenderTargetTexture===!1&&w.version>0&&x.__version!==w.version){let e=w.image;if(e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D0(x,w,I);return}}K.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+I)}function l(w,I){let x=Z.get(w);if(w.version>0&&x.__version!==w.version){D0(x,w,I);return}K.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+I)}function n(w,I){let x=Z.get(w);if(w.version>0&&x.__version!==w.version){D0(x,w,I);return}K.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+I)}function m(w,I){let x=Z.get(w);if(w.version>0&&x.__version!==w.version){P0(x,w,I);return}K.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+I)}let G0={[o6]:J.REPEAT,[g$]:J.CLAMP_TO_EDGE,[p$]:J.MIRRORED_REPEAT},I0={[a6]:J.NEAREST,[m$]:J.NEAREST_MIPMAP_NEAREST,[xJ]:J.NEAREST_MIPMAP_LINEAR,[E6]:J.LINEAR,[u7]:J.LINEAR_MIPMAP_NEAREST,[r6]:J.LINEAR_MIPMAP_LINEAR},l0={[QW]:J.NEVER,[UW]:J.ALWAYS,[KW]:J.LESS,[bK]:J.LEQUAL,[ZW]:J.EQUAL,[YW]:J.GEQUAL,[$W]:J.GREATER,[WW]:J.NOTEQUAL};function c0(w,I){if(I.type===J6&&Q.has("OES_texture_float_linear")===!1&&(I.magFilter===E6||I.magFilter===u7||I.magFilter===xJ||I.magFilter===r6||I.minFilter===E6||I.minFilter===u7||I.minFilter===xJ||I.minFilter===r6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(w,J.TEXTURE_WRAP_S,G0[I.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,G0[I.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,G0[I.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,I0[I.magFilter]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,I0[I.minFilter]),I.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,l0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===a6)return;if(I.minFilter!==xJ&&I.minFilter!==r6)return;if(I.type===J6&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||Z.get(I).__currentAnisotropy){let x=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(w,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,$.getMaxAnisotropy())),Z.get(I).__currentAnisotropy=I.anisotropy}}}function Q0(w,I){let x=!1;if(w.__webglInit===void 0)w.__webglInit=!0,I.addEventListener("dispose",M);let e=I.source,K0=D.get(e);if(K0===void 0)K0={},D.set(e,K0);let t=u(I);if(t!==w.__cacheKey){if(K0[t]===void 0)K0[t]={texture:J.createTexture(),usedTimes:0},U.memory.textures++,x=!0;K0[t].usedTimes++;let k0=K0[w.__cacheKey];if(k0!==void 0){if(K0[w.__cacheKey].usedTimes--,k0.usedTimes===0)B(I)}w.__cacheKey=t,w.__webglTexture=K0[t].texture}return x}function D0(w,I,x){let e=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)e=J.TEXTURE_3D;let K0=Q0(w,I),t=I.source;K.bindTexture(e,w.__webglTexture,J.TEXTURE0+x);let k0=Z.get(t);if(t.version!==k0.__version||K0===!0){K.activeTexture(J.TEXTURE0+x);let B0=_8.getPrimaries(_8.workingColorSpace),z0=I.colorSpace===G6?null:_8.getPrimaries(I.colorSpace),e0=I.colorSpace===G6||B0===z0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e0);let L0=F(I.image,!1,$.maxTextureSize);L0=E0(I,L0);let o=W.convert(I.format,I.colorSpace),C0=W.convert(I.type),O0=R(I.internalFormat,o,C0,I.colorSpace,I.isVideoTexture);c0(e,I);let j0,J8=I.mipmaps,Y8=I.isVideoTexture!==!0,k8=k0.__version===void 0||K0===!0,g=t.dataReady,_0=A(I,L0);if(I.isDepthTexture){if(O0=L(I.format===mJ,I.type),k8)if(Y8)K.texStorage2D(J.TEXTURE_2D,1,O0,L0.width,L0.height);else K.texImage2D(J.TEXTURE_2D,0,O0,L0.width,L0.height,0,o,C0,null)}else if(I.isDataTexture)if(J8.length>0){if(Y8&&k8)K.texStorage2D(J.TEXTURE_2D,_0,O0,J8[0].width,J8[0].height);for(let U0=0,q0=J8.length;U0<q0;U0++)if(j0=J8[U0],Y8){if(g)K.texSubImage2D(J.TEXTURE_2D,U0,0,0,j0.width,j0.height,o,C0,j0.data)}else K.texImage2D(J.TEXTURE_2D,U0,O0,j0.width,j0.height,0,o,C0,j0.data);I.generateMipmaps=!1}else if(Y8){if(k8)K.texStorage2D(J.TEXTURE_2D,_0,O0,L0.width,L0.height);if(g)K.texSubImage2D(J.TEXTURE_2D,0,0,0,L0.width,L0.height,o,C0,L0.data)}else K.texImage2D(J.TEXTURE_2D,0,O0,L0.width,L0.height,0,o,C0,L0.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(Y8&&k8)K.texStorage3D(J.TEXTURE_2D_ARRAY,_0,O0,J8[0].width,J8[0].height,L0.depth);for(let U0=0,q0=J8.length;U0<q0;U0++)if(j0=J8[U0],I.format!==P9)if(o!==null)if(Y8){if(g)if(I.layerUpdates.size>0){let v0=VZ(j0.width,j0.height,I.format,I.type);for(let f0 of I.layerUpdates){let Z8=j0.data.subarray(f0*v0/j0.data.BYTES_PER_ELEMENT,(f0+1)*v0/j0.data.BYTES_PER_ELEMENT);K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,U0,0,0,f0,j0.width,j0.height,1,o,Z8)}I.clearLayerUpdates()}else K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,U0,0,0,0,j0.width,j0.height,L0.depth,o,j0.data)}else K.compressedTexImage3D(J.TEXTURE_2D_ARRAY,U0,O0,j0.width,j0.height,L0.depth,0,j0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y8){if(g)K.texSubImage3D(J.TEXTURE_2D_ARRAY,U0,0,0,0,j0.width,j0.height,L0.depth,o,C0,j0.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,U0,O0,j0.width,j0.height,L0.depth,0,o,C0,j0.data)}else{if(Y8&&k8)K.texStorage2D(J.TEXTURE_2D,_0,O0,J8[0].width,J8[0].height);for(let U0=0,q0=J8.length;U0<q0;U0++)if(j0=J8[U0],I.format!==P9)if(o!==null)if(Y8){if(g)K.compressedTexSubImage2D(J.TEXTURE_2D,U0,0,0,j0.width,j0.height,o,j0.data)}else K.compressedTexImage2D(J.TEXTURE_2D,U0,O0,j0.width,j0.height,0,j0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y8){if(g)K.texSubImage2D(J.TEXTURE_2D,U0,0,0,j0.width,j0.height,o,C0,j0.data)}else K.texImage2D(J.TEXTURE_2D,U0,O0,j0.width,j0.height,0,o,C0,j0.data)}else if(I.isDataArrayTexture)if(Y8){if(k8)K.texStorage3D(J.TEXTURE_2D_ARRAY,_0,O0,L0.width,L0.height,L0.depth);if(g)if(I.layerUpdates.size>0){let U0=VZ(L0.width,L0.height,I.format,I.type);for(let q0 of I.layerUpdates){let v0=L0.data.subarray(q0*U0/L0.data.BYTES_PER_ELEMENT,(q0+1)*U0/L0.data.BYTES_PER_ELEMENT);K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,q0,L0.width,L0.height,1,o,C0,v0)}I.clearLayerUpdates()}else K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,L0.width,L0.height,L0.depth,o,C0,L0.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,0,O0,L0.width,L0.height,L0.depth,0,o,C0,L0.data);else if(I.isData3DTexture)if(Y8){if(k8)K.texStorage3D(J.TEXTURE_3D,_0,O0,L0.width,L0.height,L0.depth);if(g)K.texSubImage3D(J.TEXTURE_3D,0,0,0,0,L0.width,L0.height,L0.depth,o,C0,L0.data)}else K.texImage3D(J.TEXTURE_3D,0,O0,L0.width,L0.height,L0.depth,0,o,C0,L0.data);else if(I.isFramebufferTexture){if(k8)if(Y8)K.texStorage2D(J.TEXTURE_2D,_0,O0,L0.width,L0.height);else{let{width:U0,height:q0}=L0;for(let v0=0;v0<_0;v0++)K.texImage2D(J.TEXTURE_2D,v0,O0,U0,q0,0,o,C0,null),U0>>=1,q0>>=1}}else if(J8.length>0){if(Y8&&k8){let U0=s(J8[0]);K.texStorage2D(J.TEXTURE_2D,_0,O0,U0.width,U0.height)}for(let U0=0,q0=J8.length;U0<q0;U0++)if(j0=J8[U0],Y8){if(g)K.texSubImage2D(J.TEXTURE_2D,U0,0,0,o,C0,j0)}else K.texImage2D(J.TEXTURE_2D,U0,O0,o,C0,j0);I.generateMipmaps=!1}else if(Y8){if(k8){let U0=s(L0);K.texStorage2D(J.TEXTURE_2D,_0,O0,U0.width,U0.height)}if(g)K.texSubImage2D(J.TEXTURE_2D,0,0,0,o,C0,L0)}else K.texImage2D(J.TEXTURE_2D,0,O0,o,C0,L0);if(G(I))E(e);if(k0.__version=t.version,I.onUpdate)I.onUpdate(I)}w.__version=I.version}function P0(w,I,x){if(I.image.length!==6)return;let e=Q0(w,I),K0=I.source;K.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+x);let t=Z.get(K0);if(K0.version!==t.__version||e===!0){K.activeTexture(J.TEXTURE0+x);let k0=_8.getPrimaries(_8.workingColorSpace),B0=I.colorSpace===G6?null:_8.getPrimaries(I.colorSpace),z0=I.colorSpace===G6||k0===B0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,z0);let e0=I.isCompressedTexture||I.image[0].isCompressedTexture,L0=I.image[0]&&I.image[0].isDataTexture,o=[];for(let q0=0;q0<6;q0++){if(!e0&&!L0)o[q0]=F(I.image[q0],!0,$.maxCubemapSize);else o[q0]=L0?I.image[q0].image:I.image[q0];o[q0]=E0(I,o[q0])}let C0=o[0],O0=W.convert(I.format,I.colorSpace),j0=W.convert(I.type),J8=R(I.internalFormat,O0,j0,I.colorSpace),Y8=I.isVideoTexture!==!0,k8=t.__version===void 0||e===!0,g=K0.dataReady,_0=A(I,C0);c0(J.TEXTURE_CUBE_MAP,I);let U0;if(e0){if(Y8&&k8)K.texStorage2D(J.TEXTURE_CUBE_MAP,_0,J8,C0.width,C0.height);for(let q0=0;q0<6;q0++){U0=o[q0].mipmaps;for(let v0=0;v0<U0.length;v0++){let f0=U0[v0];if(I.format!==P9)if(O0!==null)if(Y8){if(g)K.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0,0,0,f0.width,f0.height,O0,f0.data)}else K.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0,J8,f0.width,f0.height,0,f0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Y8){if(g)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0,0,0,f0.width,f0.height,O0,j0,f0.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0,J8,f0.width,f0.height,0,O0,j0,f0.data)}}}else{if(U0=I.mipmaps,Y8&&k8){if(U0.length>0)_0++;let q0=s(o[0]);K.texStorage2D(J.TEXTURE_CUBE_MAP,_0,J8,q0.width,q0.height)}for(let q0=0;q0<6;q0++)if(L0){if(Y8){if(g)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,o[q0].width,o[q0].height,O0,j0,o[q0].data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,J8,o[q0].width,o[q0].height,0,O0,j0,o[q0].data);for(let v0=0;v0<U0.length;v0++){let Z8=U0[v0].image[q0].image;if(Y8){if(g)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0+1,0,0,Z8.width,Z8.height,O0,j0,Z8.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0+1,J8,Z8.width,Z8.height,0,O0,j0,Z8.data)}}else{if(Y8){if(g)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,O0,j0,o[q0])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,J8,O0,j0,o[q0]);for(let v0=0;v0<U0.length;v0++){let f0=U0[v0];if(Y8){if(g)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0+1,0,0,O0,j0,f0.image[q0])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,v0+1,J8,O0,j0,f0.image[q0])}}}if(G(I))E(J.TEXTURE_CUBE_MAP);if(t.__version=K0.version,I.onUpdate)I.onUpdate(I)}w.__version=I.version}function T0(w,I,x,e,K0,t){let k0=W.convert(x.format,x.colorSpace),B0=W.convert(x.type),z0=R(x.internalFormat,k0,B0,x.colorSpace),e0=Z.get(I),L0=Z.get(x);if(L0.__renderTarget=I,!e0.__hasExternalTextures){let o=Math.max(1,I.width>>t),C0=Math.max(1,I.height>>t);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)K.texImage3D(K0,t,z0,o,C0,I.depth,0,k0,B0,null);else K.texImage2D(K0,t,z0,o,C0,0,k0,B0,null)}if(K.bindFramebuffer(J.FRAMEBUFFER,w),$0(I))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,K0,L0.__webglTexture,0,H0(I));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,K0,L0.__webglTexture,t);K.bindFramebuffer(J.FRAMEBUFFER,null)}function M0(w,I,x){if(J.bindRenderbuffer(J.RENDERBUFFER,w),I.depthBuffer){let e=I.depthTexture,K0=e&&e.isDepthTexture?e.type:null,t=L(I.stencilBuffer,K0),k0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,B0=H0(I);if($0(I))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,B0,t,I.width,I.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,B0,t,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,t,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,k0,J.RENDERBUFFER,w)}else{let e=I.textures;for(let K0=0;K0<e.length;K0++){let t=e[K0],k0=W.convert(t.format,t.colorSpace),B0=W.convert(t.type),z0=R(t.internalFormat,k0,B0,t.colorSpace),e0=H0(I);if(x&&$0(I)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,e0,z0,I.width,I.height);else if($0(I))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,e0,z0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,z0,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function b0(w,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(K.bindFramebuffer(J.FRAMEBUFFER,w),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let e=Z.get(I.depthTexture);if(e.__renderTarget=I,!e.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0;y(I.depthTexture,0);let K0=e.__webglTexture,t=H0(I);if(I.depthTexture.format===l7)if($0(I))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,K0,0,t);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,K0,0);else if(I.depthTexture.format===mJ)if($0(I))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,K0,0,t);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,K0,0);else throw new Error("Unknown depthTexture format")}function K8(w){let I=Z.get(w),x=w.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==w.depthTexture){let e=w.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if(e){let K0=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,e.removeEventListener("dispose",K0)};e.addEventListener("dispose",K0),I.__depthDisposeCallback=K0}I.__boundDepthTexture=e}if(w.depthTexture&&!I.__autoAllocateDepthBuffer){if(x)throw new Error("target.depthTexture not supported in Cube render targets");b0(I.__webglFramebuffer,w)}else if(x){I.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(K.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[e]),I.__webglDepthbuffer[e]===void 0)I.__webglDepthbuffer[e]=J.createRenderbuffer(),M0(I.__webglDepthbuffer[e],w,!1);else{let K0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,t=I.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,t),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,t)}}else if(K.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),M0(I.__webglDepthbuffer,w,!1);else{let e=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,K0)}K.bindFramebuffer(J.FRAMEBUFFER,null)}function Q8(w,I,x){let e=Z.get(w);if(I!==void 0)T0(e.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)K8(w)}function J0(w){let I=w.texture,x=Z.get(w),e=Z.get(I);w.addEventListener("dispose",C);let K0=w.textures,t=w.isWebGLCubeRenderTarget===!0,k0=K0.length>1;if(!k0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=I.version,U.memory.textures++}if(t){x.__webglFramebuffer=[];for(let B0=0;B0<6;B0++)if(I.mipmaps&&I.mipmaps.length>0){x.__webglFramebuffer[B0]=[];for(let z0=0;z0<I.mipmaps.length;z0++)x.__webglFramebuffer[B0][z0]=J.createFramebuffer()}else x.__webglFramebuffer[B0]=J.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){x.__webglFramebuffer=[];for(let B0=0;B0<I.mipmaps.length;B0++)x.__webglFramebuffer[B0]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(k0)for(let B0=0,z0=K0.length;B0<z0;B0++){let e0=Z.get(K0[B0]);if(e0.__webglTexture===void 0)e0.__webglTexture=J.createTexture(),U.memory.textures++}if(w.samples>0&&$0(w)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],K.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let B0=0;B0<K0.length;B0++){let z0=K0[B0];x.__webglColorRenderbuffer[B0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[B0]);let e0=W.convert(z0.format,z0.colorSpace),L0=W.convert(z0.type),o=R(z0.internalFormat,e0,L0,z0.colorSpace,w.isXRRenderTarget===!0),C0=H0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,C0,o,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+B0,J.RENDERBUFFER,x.__webglColorRenderbuffer[B0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),M0(x.__webglDepthRenderbuffer,w,!0);K.bindFramebuffer(J.FRAMEBUFFER,null)}}if(t){K.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),c0(J.TEXTURE_CUBE_MAP,I);for(let B0=0;B0<6;B0++)if(I.mipmaps&&I.mipmaps.length>0)for(let z0=0;z0<I.mipmaps.length;z0++)T0(x.__webglFramebuffer[B0][z0],w,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,z0);else T0(x.__webglFramebuffer[B0],w,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+B0,0);if(G(I))E(J.TEXTURE_CUBE_MAP);K.unbindTexture()}else if(k0){for(let B0=0,z0=K0.length;B0<z0;B0++){let e0=K0[B0],L0=Z.get(e0);if(K.bindTexture(J.TEXTURE_2D,L0.__webglTexture),c0(J.TEXTURE_2D,e0),T0(x.__webglFramebuffer,w,e0,J.COLOR_ATTACHMENT0+B0,J.TEXTURE_2D,0),G(e0))E(J.TEXTURE_2D)}K.unbindTexture()}else{let B0=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)B0=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(K.bindTexture(B0,e.__webglTexture),c0(B0,I),I.mipmaps&&I.mipmaps.length>0)for(let z0=0;z0<I.mipmaps.length;z0++)T0(x.__webglFramebuffer[z0],w,I,J.COLOR_ATTACHMENT0,B0,z0);else T0(x.__webglFramebuffer,w,I,J.COLOR_ATTACHMENT0,B0,0);if(G(I))E(B0);K.unbindTexture()}if(w.depthBuffer)K8(w)}function N0(w){let I=w.textures;for(let x=0,e=I.length;x<e;x++){let K0=I[x];if(G(K0)){let t=_(w),k0=Z.get(K0).__webglTexture;K.bindTexture(t,k0),E(t),K.unbindTexture()}}}let S=[],m0=[];function i0(w){if(w.samples>0){if($0(w)===!1){let{textures:I,width:x,height:e}=w,K0=J.COLOR_BUFFER_BIT,t=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,k0=Z.get(w),B0=I.length>1;if(B0)for(let z0=0;z0<I.length;z0++)K.bindFramebuffer(J.FRAMEBUFFER,k0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.RENDERBUFFER,null),K.bindFramebuffer(J.FRAMEBUFFER,k0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.TEXTURE_2D,null,0);K.bindFramebuffer(J.READ_FRAMEBUFFER,k0.__webglMultisampledFramebuffer),K.bindFramebuffer(J.DRAW_FRAMEBUFFER,k0.__webglFramebuffer);for(let z0=0;z0<I.length;z0++){if(w.resolveDepthBuffer){if(w.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(B0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,k0.__webglColorRenderbuffer[z0]);let e0=Z.get(I[z0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,e0,0)}if(J.blitFramebuffer(0,0,x,e,0,0,x,e,K0,J.NEAREST),q===!0){if(S.length=0,m0.length=0,S.push(J.COLOR_ATTACHMENT0+z0),w.depthBuffer&&w.resolveDepthBuffer===!1)S.push(t),m0.push(t),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,m0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,S)}}if(K.bindFramebuffer(J.READ_FRAMEBUFFER,null),K.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),B0)for(let z0=0;z0<I.length;z0++){K.bindFramebuffer(J.FRAMEBUFFER,k0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.RENDERBUFFER,k0.__webglColorRenderbuffer[z0]);let e0=Z.get(I[z0]).__webglTexture;K.bindFramebuffer(J.FRAMEBUFFER,k0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+z0,J.TEXTURE_2D,e0,0)}K.bindFramebuffer(J.DRAW_FRAMEBUFFER,k0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&q){let I=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function H0(w){return Math.min($.maxSamples,w.samples)}function $0(w){let I=Z.get(w);return w.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function y0(w){let I=U.render.frame;if(N.get(w)!==I)N.set(w,I),w.update()}function E0(w,I){let{colorSpace:x,format:e,type:K0}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return I;if(x!==uJ&&x!==G6)if(_8.getTransfer(x)===j8){if(e!==P9||K0!==e9)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",x);return I}function s(w){if(typeof HTMLImageElement!=="undefined"&&w instanceof HTMLImageElement)H.width=w.naturalWidth||w.width,H.height=w.naturalHeight||w.height;else if(typeof VideoFrame!=="undefined"&&w instanceof VideoFrame)H.width=w.displayWidth,H.height=w.displayHeight;else H.width=w.width,H.height=w.height;return H}this.allocateTextureUnit=h,this.resetTextureUnits=v,this.setTexture2D=y,this.setTexture2DArray=l,this.setTexture3D=n,this.setTextureCube=m,this.rebindTextures=Q8,this.setupRenderTarget=J0,this.updateRenderTargetMipmap=N0,this.updateMultisampleRenderTarget=i0,this.setupDepthRenderbuffer=K8,this.setupFrameBufferTexture=T0,this.useMultisampledRTT=$0}function m5(J,Q){function K(Z,$=G6){let W,U=_8.getTransfer($);if(Z===e9)return J.UNSIGNED_BYTE;if(Z===$K)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===WK)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===d$)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===u$)return J.BYTE;if(Z===l$)return J.SHORT;if(Z===gJ)return J.UNSIGNED_SHORT;if(Z===ZK)return J.INT;if(Z===t6)return J.UNSIGNED_INT;if(Z===J6)return J.FLOAT;if(Z===pJ)return J.HALF_FLOAT;if(Z===c$)return J.ALPHA;if(Z===n$)return J.RGB;if(Z===P9)return J.RGBA;if(Z===s$)return J.LUMINANCE;if(Z===i$)return J.LUMINANCE_ALPHA;if(Z===l7)return J.DEPTH_COMPONENT;if(Z===mJ)return J.DEPTH_STENCIL;if(Z===o$)return J.RED;if(Z===YK)return J.RED_INTEGER;if(Z===a$)return J.RG;if(Z===UK)return J.RG_INTEGER;if(Z===XK)return J.RGBA_INTEGER;if(Z===d7||Z===c7||Z===n7||Z===s7)if(U===j8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===d7)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===c7)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===n7)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===s7)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===d7)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===c7)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===n7)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===s7)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===HK||Z===qK||Z===NK||Z===EK)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===HK)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===qK)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===NK)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===EK)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===GK||Z===DK||Z===OK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===GK||Z===DK)return U===j8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===OK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===VK||Z===RK||Z===FK||Z===LK||Z===_K||Z===BK||Z===IK||Z===MK||Z===AK||Z===kK||Z===CK||Z===PK||Z===TK||Z===zK)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===VK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===RK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===FK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===LK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===_K)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===BK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===IK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===MK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===AK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===kK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===CK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===PK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===TK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===zK)return U===j8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===i7||Z===wK||Z===SK)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===i7)return U===j8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===wK)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===SK)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===r$||Z===jK||Z===vK||Z===fK)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===i7)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===jK)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===vK)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===fK)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===e6)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:K}}var u5={type:"move"};class _Q{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Y0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Y0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Y0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let K of J.hand.values())this._getHandJoint(Q,K)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,K){let Z=null,$=null,W=null,U=this._targetRay,Y=this._grip,q=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(q&&J.hand){W=!0;for(let V of J.hand.values()){let F=Q.getJointPose(V,K),G=this._getHandJoint(q,V);if(F!==null)G.matrix.fromArray(F.transform.matrix),G.matrix.decompose(G.position,G.rotation,G.scale),G.matrixWorldNeedsUpdate=!0,G.jointRadius=F.radius;G.visible=F!==null}let H=q.joints["index-finger-tip"],N=q.joints["thumb-tip"],X=H.position.distanceTo(N.position),D=0.02,O=0.005;if(q.inputState.pinching&&X>D+O)q.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!q.inputState.pinching&&X<=D-O)q.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if($=Q.getPose(J.gripSpace,K),$!==null){if(Y.matrix.fromArray($.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,$.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy($.linearVelocity);else Y.hasLinearVelocity=!1;if($.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy($.angularVelocity);else Y.hasAngularVelocity=!1}}if(U!==null){if(Z=Q.getPose(J.targetRaySpace,K),Z===null&&$!==null)Z=$;if(Z!==null){if(U.matrix.fromArray(Z.transform.matrix),U.matrix.decompose(U.position,U.rotation,U.scale),U.matrixWorldNeedsUpdate=!0,Z.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(Z.linearVelocity);else U.hasLinearVelocity=!1;if(Z.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(Z.angularVelocity);else U.hasAngularVelocity=!1;this.dispatchEvent(u5)}}}if(U!==null)U.visible=Z!==null;if(Y!==null)Y.visible=$!==null;if(q!==null)q.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let K=new Y0;K.matrixAutoUpdate=!1,K.visible=!1,J.joints[Q.jointName]=K,J.add(K)}return J.joints[Q.jointName]}}var l5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d5=`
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

}`;class tW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,K){if(this.texture===null){let Z=new a8,$=J.properties.get(Z);if($.__webglTexture=Q.texture,Q.depthNear!==K.depthNear||Q.depthFar!==K.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,K=new R9({vertexShader:l5,fragmentShader:d5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new b(new z9(20,20),K)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eW extends Q6{constructor(J,Q){super();let K=this,Z=null,$=1,W=null,U="local-floor",Y=1,q=null,H=null,N=null,X=null,D=null,O=null,V=new tW,F=Q.getContextAttributes(),G=null,E=null,_=[],R=[],L=new g0,A=null,M=new K9;M.viewport=new P8;let C=new K9;C.viewport=new P8;let f=[M,C],B=new GZ,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q0){let D0=_[Q0];if(D0===void 0)D0=new _Q,_[Q0]=D0;return D0.getTargetRaySpace()},this.getControllerGrip=function(Q0){let D0=_[Q0];if(D0===void 0)D0=new _Q,_[Q0]=D0;return D0.getGripSpace()},this.getHand=function(Q0){let D0=_[Q0];if(D0===void 0)D0=new _Q,_[Q0]=D0;return D0.getHandSpace()};function v(Q0){let D0=R.indexOf(Q0.inputSource);if(D0===-1)return;let P0=_[D0];if(P0!==void 0)P0.update(Q0.inputSource,Q0.frame,q||W),P0.dispatchEvent({type:Q0.type,data:Q0.inputSource})}function h(){Z.removeEventListener("select",v),Z.removeEventListener("selectstart",v),Z.removeEventListener("selectend",v),Z.removeEventListener("squeeze",v),Z.removeEventListener("squeezestart",v),Z.removeEventListener("squeezeend",v),Z.removeEventListener("end",h),Z.removeEventListener("inputsourceschange",u);for(let Q0=0;Q0<_.length;Q0++){let D0=R[Q0];if(D0===null)continue;R[Q0]=null,_[Q0].disconnect(D0)}k=null,j=null,V.reset(),J.setRenderTarget(G),D=null,X=null,N=null,Z=null,E=null,c0.stop(),K.isPresenting=!1,J.setPixelRatio(A),J.setSize(L.width,L.height,!1),K.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q0){if($=Q0,K.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q0){if(U=Q0,K.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return q||W},this.setReferenceSpace=function(Q0){q=Q0},this.getBaseLayer=function(){return X!==null?X:D},this.getBinding=function(){return N},this.getFrame=function(){return O},this.getSession=function(){return Z},this.setSession=async function(Q0){if(Z=Q0,Z!==null){if(G=J.getRenderTarget(),Z.addEventListener("select",v),Z.addEventListener("selectstart",v),Z.addEventListener("selectend",v),Z.addEventListener("squeeze",v),Z.addEventListener("squeezestart",v),Z.addEventListener("squeezeend",v),Z.addEventListener("end",h),Z.addEventListener("inputsourceschange",u),F.xrCompatible!==!0)await Q.makeXRCompatible();if(A=J.getPixelRatio(),J.getSize(L),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let P0={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:$};D=new XRWebGLLayer(Z,Q,P0),Z.updateRenderState({baseLayer:D}),J.setPixelRatio(1),J.setSize(D.framebufferWidth,D.framebufferHeight,!1),E=new p9(D.framebufferWidth,D.framebufferHeight,{format:P9,type:e9,colorSpace:J.outputColorSpace,stencilBuffer:F.stencil})}else{let P0=null,T0=null,M0=null;if(F.depth)M0=F.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,P0=F.stencil?mJ:l7,T0=F.stencil?e6:t6;let b0={colorFormat:Q.RGBA8,depthFormat:M0,scaleFactor:$};N=new XRWebGLBinding(Z,Q),X=N.createProjectionLayer(b0),Z.updateRenderState({layers:[X]}),J.setPixelRatio(1),J.setSize(X.textureWidth,X.textureHeight,!1),E=new p9(X.textureWidth,X.textureHeight,{format:P9,type:e9,depthTexture:new $Q(X.textureWidth,X.textureHeight,T0,void 0,void 0,void 0,void 0,void 0,void 0,P0),stencilBuffer:F.stencil,colorSpace:J.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:X.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(Y),q=null,W=await Z.requestReferenceSpace(U),c0.setContext(Z),c0.start(),K.isPresenting=!0,K.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return V.getDepthTexture()};function u(Q0){for(let D0=0;D0<Q0.removed.length;D0++){let P0=Q0.removed[D0],T0=R.indexOf(P0);if(T0>=0)R[T0]=null,_[T0].disconnect(P0)}for(let D0=0;D0<Q0.added.length;D0++){let P0=Q0.added[D0],T0=R.indexOf(P0);if(T0===-1){for(let b0=0;b0<_.length;b0++)if(b0>=R.length){R.push(P0),T0=b0;break}else if(R[b0]===null){R[b0]=P0,T0=b0;break}if(T0===-1)break}let M0=_[T0];if(M0)M0.connect(P0)}}let y=new T,l=new T;function n(Q0,D0,P0){y.setFromMatrixPosition(D0.matrixWorld),l.setFromMatrixPosition(P0.matrixWorld);let T0=y.distanceTo(l),M0=D0.projectionMatrix.elements,b0=P0.projectionMatrix.elements,K8=M0[14]/(M0[10]-1),Q8=M0[14]/(M0[10]+1),J0=(M0[9]+1)/M0[5],N0=(M0[9]-1)/M0[5],S=(M0[8]-1)/M0[0],m0=(b0[8]+1)/b0[0],i0=K8*S,H0=K8*m0,$0=T0/(-S+m0),y0=$0*-S;if(D0.matrixWorld.decompose(Q0.position,Q0.quaternion,Q0.scale),Q0.translateX(y0),Q0.translateZ($0),Q0.matrixWorld.compose(Q0.position,Q0.quaternion,Q0.scale),Q0.matrixWorldInverse.copy(Q0.matrixWorld).invert(),M0[10]===-1)Q0.projectionMatrix.copy(D0.projectionMatrix),Q0.projectionMatrixInverse.copy(D0.projectionMatrixInverse);else{let E0=K8+$0,s=Q8+$0,w=i0-y0,I=H0+(T0-y0),x=J0*Q8/s*E0,e=N0*Q8/s*E0;Q0.projectionMatrix.makePerspective(w,I,x,e,E0,s),Q0.projectionMatrixInverse.copy(Q0.projectionMatrix).invert()}}function m(Q0,D0){if(D0===null)Q0.matrixWorld.copy(Q0.matrix);else Q0.matrixWorld.multiplyMatrices(D0.matrixWorld,Q0.matrix);Q0.matrixWorldInverse.copy(Q0.matrixWorld).invert()}this.updateCamera=function(Q0){if(Z===null)return;let{near:D0,far:P0}=Q0;if(V.texture!==null){if(V.depthNear>0)D0=V.depthNear;if(V.depthFar>0)P0=V.depthFar}if(B.near=C.near=M.near=D0,B.far=C.far=M.far=P0,k!==B.near||j!==B.far)Z.updateRenderState({depthNear:B.near,depthFar:B.far}),k=B.near,j=B.far;M.layers.mask=Q0.layers.mask|2,C.layers.mask=Q0.layers.mask|4,B.layers.mask=M.layers.mask|C.layers.mask;let T0=Q0.parent,M0=B.cameras;m(B,T0);for(let b0=0;b0<M0.length;b0++)m(M0[b0],T0);if(M0.length===2)n(B,M,C);else B.projectionMatrix.copy(M.projectionMatrix);G0(Q0,B,T0)};function G0(Q0,D0,P0){if(P0===null)Q0.matrix.copy(D0.matrixWorld);else Q0.matrix.copy(P0.matrixWorld),Q0.matrix.invert(),Q0.matrix.multiply(D0.matrixWorld);if(Q0.matrix.decompose(Q0.position,Q0.quaternion,Q0.scale),Q0.updateMatrixWorld(!0),Q0.projectionMatrix.copy(D0.projectionMatrix),Q0.projectionMatrixInverse.copy(D0.projectionMatrixInverse),Q0.isPerspectiveCamera)Q0.fov=c6*2*Math.atan(1/Q0.projectionMatrix.elements[5]),Q0.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(X===null&&D===null)return;return Y},this.setFoveation=function(Q0){if(Y=Q0,X!==null)X.fixedFoveation=Q0;if(D!==null&&D.fixedFoveation!==void 0)D.fixedFoveation=Q0},this.hasDepthSensing=function(){return V.texture!==null},this.getDepthSensingMesh=function(){return V.getMesh(B)};let I0=null;function l0(Q0,D0){if(H=D0.getViewerPose(q||W),O=D0,H!==null){let P0=H.views;if(D!==null)J.setRenderTargetFramebuffer(E,D.framebuffer),J.setRenderTarget(E);let T0=!1;if(P0.length!==B.cameras.length)B.cameras.length=0,T0=!0;for(let b0=0;b0<P0.length;b0++){let K8=P0[b0],Q8=null;if(D!==null)Q8=D.getViewport(K8);else{let N0=N.getViewSubImage(X,K8);if(Q8=N0.viewport,b0===0)J.setRenderTargetTextures(E,N0.colorTexture,X.ignoreDepthValues?void 0:N0.depthStencilTexture),J.setRenderTarget(E)}let J0=f[b0];if(J0===void 0)J0=new K9,J0.layers.enable(b0),J0.viewport=new P8,f[b0]=J0;if(J0.matrix.fromArray(K8.transform.matrix),J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.projectionMatrix.fromArray(K8.projectionMatrix),J0.projectionMatrixInverse.copy(J0.projectionMatrix).invert(),J0.viewport.set(Q8.x,Q8.y,Q8.width,Q8.height),b0===0)B.matrix.copy(J0.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(T0===!0)B.cameras.push(J0)}let M0=Z.enabledFeatures;if(M0&&M0.includes("depth-sensing")){let b0=N.getDepthInformation(P0[0]);if(b0&&b0.isValid&&b0.texture)V.init(J,b0,Z.renderState)}}for(let P0=0;P0<_.length;P0++){let T0=R[P0],M0=_[P0];if(T0!==null&&M0!==void 0)M0.update(T0,D0,q||W)}if(I0)I0(Q0,D0);if(D0.detectedPlanes)K.dispatchEvent({type:"planesdetected",data:D0});O=null}let c0=new uW;c0.setAnimationLoop(l0),this.setAnimationLoop=function(Q0){I0=Q0},this.dispose=function(){}}}var I6=new M9,c5=new A8;function n5(J,Q){function K(G,E){if(G.matrixAutoUpdate===!0)G.updateMatrix();E.value.copy(G.matrix)}function Z(G,E){if(E.color.getRGB(G.fogColor.value,lK(J)),E.isFog)G.fogNear.value=E.near,G.fogFar.value=E.far;else if(E.isFogExp2)G.fogDensity.value=E.density}function $(G,E,_,R,L){if(E.isMeshBasicMaterial)W(G,E);else if(E.isMeshLambertMaterial)W(G,E);else if(E.isMeshToonMaterial)W(G,E),X(G,E);else if(E.isMeshPhongMaterial)W(G,E),N(G,E);else if(E.isMeshStandardMaterial){if(W(G,E),D(G,E),E.isMeshPhysicalMaterial)O(G,E,L)}else if(E.isMeshMatcapMaterial)W(G,E),V(G,E);else if(E.isMeshDepthMaterial)W(G,E);else if(E.isMeshDistanceMaterial)W(G,E),F(G,E);else if(E.isMeshNormalMaterial)W(G,E);else if(E.isLineBasicMaterial){if(U(G,E),E.isLineDashedMaterial)Y(G,E)}else if(E.isPointsMaterial)q(G,E,_,R);else if(E.isSpriteMaterial)H(G,E);else if(E.isShadowMaterial)G.color.value.copy(E.color),G.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function W(G,E){if(G.opacity.value=E.opacity,E.color)G.diffuse.value.copy(E.color);if(E.emissive)G.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)G.map.value=E.map,K(E.map,G.mapTransform);if(E.alphaMap)G.alphaMap.value=E.alphaMap,K(E.alphaMap,G.alphaMapTransform);if(E.bumpMap){if(G.bumpMap.value=E.bumpMap,K(E.bumpMap,G.bumpMapTransform),G.bumpScale.value=E.bumpScale,E.side===Z9)G.bumpScale.value*=-1}if(E.normalMap){if(G.normalMap.value=E.normalMap,K(E.normalMap,G.normalMapTransform),G.normalScale.value.copy(E.normalScale),E.side===Z9)G.normalScale.value.negate()}if(E.displacementMap)G.displacementMap.value=E.displacementMap,K(E.displacementMap,G.displacementMapTransform),G.displacementScale.value=E.displacementScale,G.displacementBias.value=E.displacementBias;if(E.emissiveMap)G.emissiveMap.value=E.emissiveMap,K(E.emissiveMap,G.emissiveMapTransform);if(E.specularMap)G.specularMap.value=E.specularMap,K(E.specularMap,G.specularMapTransform);if(E.alphaTest>0)G.alphaTest.value=E.alphaTest;let _=Q.get(E),R=_.envMap,L=_.envMapRotation;if(R){if(G.envMap.value=R,I6.copy(L),I6.x*=-1,I6.y*=-1,I6.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)I6.y*=-1,I6.z*=-1;G.envMapRotation.value.setFromMatrix4(c5.makeRotationFromEuler(I6)),G.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,G.reflectivity.value=E.reflectivity,G.ior.value=E.ior,G.refractionRatio.value=E.refractionRatio}if(E.lightMap)G.lightMap.value=E.lightMap,G.lightMapIntensity.value=E.lightMapIntensity,K(E.lightMap,G.lightMapTransform);if(E.aoMap)G.aoMap.value=E.aoMap,G.aoMapIntensity.value=E.aoMapIntensity,K(E.aoMap,G.aoMapTransform)}function U(G,E){if(G.diffuse.value.copy(E.color),G.opacity.value=E.opacity,E.map)G.map.value=E.map,K(E.map,G.mapTransform)}function Y(G,E){G.dashSize.value=E.dashSize,G.totalSize.value=E.dashSize+E.gapSize,G.scale.value=E.scale}function q(G,E,_,R){if(G.diffuse.value.copy(E.color),G.opacity.value=E.opacity,G.size.value=E.size*_,G.scale.value=R*0.5,E.map)G.map.value=E.map,K(E.map,G.uvTransform);if(E.alphaMap)G.alphaMap.value=E.alphaMap,K(E.alphaMap,G.alphaMapTransform);if(E.alphaTest>0)G.alphaTest.value=E.alphaTest}function H(G,E){if(G.diffuse.value.copy(E.color),G.opacity.value=E.opacity,G.rotation.value=E.rotation,E.map)G.map.value=E.map,K(E.map,G.mapTransform);if(E.alphaMap)G.alphaMap.value=E.alphaMap,K(E.alphaMap,G.alphaMapTransform);if(E.alphaTest>0)G.alphaTest.value=E.alphaTest}function N(G,E){G.specular.value.copy(E.specular),G.shininess.value=Math.max(E.shininess,0.0001)}function X(G,E){if(E.gradientMap)G.gradientMap.value=E.gradientMap}function D(G,E){if(G.metalness.value=E.metalness,E.metalnessMap)G.metalnessMap.value=E.metalnessMap,K(E.metalnessMap,G.metalnessMapTransform);if(G.roughness.value=E.roughness,E.roughnessMap)G.roughnessMap.value=E.roughnessMap,K(E.roughnessMap,G.roughnessMapTransform);if(E.envMap)G.envMapIntensity.value=E.envMapIntensity}function O(G,E,_){if(G.ior.value=E.ior,E.sheen>0){if(G.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),G.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)G.sheenColorMap.value=E.sheenColorMap,K(E.sheenColorMap,G.sheenColorMapTransform);if(E.sheenRoughnessMap)G.sheenRoughnessMap.value=E.sheenRoughnessMap,K(E.sheenRoughnessMap,G.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(G.clearcoat.value=E.clearcoat,G.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)G.clearcoatMap.value=E.clearcoatMap,K(E.clearcoatMap,G.clearcoatMapTransform);if(E.clearcoatRoughnessMap)G.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,K(E.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(G.clearcoatNormalMap.value=E.clearcoatNormalMap,K(E.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===Z9)G.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)G.dispersion.value=E.dispersion;if(E.iridescence>0){if(G.iridescence.value=E.iridescence,G.iridescenceIOR.value=E.iridescenceIOR,G.iridescenceThicknessMinimum.value=E.iridescenceThicknessRange[0],G.iridescenceThicknessMaximum.value=E.iridescenceThicknessRange[1],E.iridescenceMap)G.iridescenceMap.value=E.iridescenceMap,K(E.iridescenceMap,G.iridescenceMapTransform);if(E.iridescenceThicknessMap)G.iridescenceThicknessMap.value=E.iridescenceThicknessMap,K(E.iridescenceThicknessMap,G.iridescenceThicknessMapTransform)}if(E.transmission>0){if(G.transmission.value=E.transmission,G.transmissionSamplerMap.value=_.texture,G.transmissionSamplerSize.value.set(_.width,_.height),E.transmissionMap)G.transmissionMap.value=E.transmissionMap,K(E.transmissionMap,G.transmissionMapTransform);if(G.thickness.value=E.thickness,E.thicknessMap)G.thicknessMap.value=E.thicknessMap,K(E.thicknessMap,G.thicknessMapTransform);G.attenuationDistance.value=E.attenuationDistance,G.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(G.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)G.anisotropyMap.value=E.anisotropyMap,K(E.anisotropyMap,G.anisotropyMapTransform)}if(G.specularIntensity.value=E.specularIntensity,G.specularColor.value.copy(E.specularColor),E.specularColorMap)G.specularColorMap.value=E.specularColorMap,K(E.specularColorMap,G.specularColorMapTransform);if(E.specularIntensityMap)G.specularIntensityMap.value=E.specularIntensityMap,K(E.specularIntensityMap,G.specularIntensityMapTransform)}function V(G,E){if(E.matcap)G.matcap.value=E.matcap}function F(G,E){let _=Q.get(E).light;G.referencePosition.value.setFromMatrixPosition(_.matrixWorld),G.nearDistance.value=_.shadow.camera.near,G.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:$}}function s5(J,Q,K,Z){let $={},W={},U=[],Y=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function q(_,R){let L=R.program;Z.uniformBlockBinding(_,L)}function H(_,R){let L=$[_.id];if(L===void 0)V(_),L=N(_),$[_.id]=L,_.addEventListener("dispose",G);let A=R.program;Z.updateUBOMapping(_,A);let M=Q.render.frame;if(W[_.id]!==M)D(_),W[_.id]=M}function N(_){let R=X();_.__bindingPointIndex=R;let L=J.createBuffer(),A=_.__size,M=_.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,A,M),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,R,L),L}function X(){for(let _=0;_<Y;_++)if(U.indexOf(_)===-1)return U.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function D(_){let R=$[_.id],L=_.uniforms,A=_.__cache;J.bindBuffer(J.UNIFORM_BUFFER,R);for(let M=0,C=L.length;M<C;M++){let f=Array.isArray(L[M])?L[M]:[L[M]];for(let B=0,k=f.length;B<k;B++){let j=f[B];if(O(j,M,B,A)===!0){let v=j.__offset,h=Array.isArray(j.value)?j.value:[j.value],u=0;for(let y=0;y<h.length;y++){let l=h[y],n=F(l);if(typeof l==="number"||typeof l==="boolean")j.__data[0]=l,J.bufferSubData(J.UNIFORM_BUFFER,v+u,j.__data);else if(l.isMatrix3)j.__data[0]=l.elements[0],j.__data[1]=l.elements[1],j.__data[2]=l.elements[2],j.__data[3]=0,j.__data[4]=l.elements[3],j.__data[5]=l.elements[4],j.__data[6]=l.elements[5],j.__data[7]=0,j.__data[8]=l.elements[6],j.__data[9]=l.elements[7],j.__data[10]=l.elements[8],j.__data[11]=0;else l.toArray(j.__data,u),u+=n.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,v,j.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function O(_,R,L,A){let M=_.value,C=R+"_"+L;if(A[C]===void 0){if(typeof M==="number"||typeof M==="boolean")A[C]=M;else A[C]=M.clone();return!0}else{let f=A[C];if(typeof M==="number"||typeof M==="boolean"){if(f!==M)return A[C]=M,!0}else if(f.equals(M)===!1)return f.copy(M),!0}return!1}function V(_){let R=_.uniforms,L=0,A=16;for(let C=0,f=R.length;C<f;C++){let B=Array.isArray(R[C])?R[C]:[R[C]];for(let k=0,j=B.length;k<j;k++){let v=B[k],h=Array.isArray(v.value)?v.value:[v.value];for(let u=0,y=h.length;u<y;u++){let l=h[u],n=F(l),m=L%A,G0=m%n.boundary,I0=m+G0;if(L+=G0,I0!==0&&A-I0<n.storage)L+=A-I0;v.__data=new Float32Array(n.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=L,L+=n.storage}}}let M=L%A;if(M>0)L+=A-M;return _.__size=L,_.__cache={},this}function F(_){let R={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")R.boundary=4,R.storage=4;else if(_.isVector2)R.boundary=8,R.storage=8;else if(_.isVector3||_.isColor)R.boundary=16,R.storage=12;else if(_.isVector4)R.boundary=16,R.storage=16;else if(_.isMatrix3)R.boundary=48,R.storage=48;else if(_.isMatrix4)R.boundary=64,R.storage=64;else if(_.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_);return R}function G(_){let R=_.target;R.removeEventListener("dispose",G);let L=U.indexOf(R.__bindingPointIndex);U.splice(L,1),J.deleteBuffer($[R.id]),delete $[R.id],delete W[R.id]}function E(){for(let _ in $)J.deleteBuffer($[_]);U=[],$={},W={}}return{bind:q,update:H,dispose:E}}class CZ{constructor(J={}){let{canvas:Q=HW(),context:K=null,depth:Z=!0,stencil:$=!1,alpha:W=!1,antialias:U=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:q=!1,powerPreference:H="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:X=!1}=J;this.isWebGLRenderer=!0;let D;if(K!==null){if(typeof WebGLRenderingContext!=="undefined"&&K instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=K.getContextAttributes().alpha}else D=W;let O=new Uint32Array(4),V=new Int32Array(4),F=null,G=null,E=[],_=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=JJ,this.toneMapping=g9,this.toneMappingExposure=1;let R=this,L=!1,A=0,M=0,C=null,f=-1,B=null,k=new P8,j=new P8,v=null,h=new d0(0),u=0,y=Q.width,l=Q.height,n=1,m=null,G0=null,I0=new P8(0,0,y,l),l0=new P8(0,0,y,l),c0=!1,Q0=new cJ,D0=!1,P0=!1;this.transmissionResolutionScale=1;let T0=new A8,M0=new A8,b0=new T,K8=new P8,Q8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J0=!1;function N0(){return C===null?n:1}let S=K;function m0(P,d){return Q.getContext(P,d)}try{let P={alpha:!0,depth:Z,stencil:$,antialias:U,premultipliedAlpha:Y,preserveDrawingBuffer:q,powerPreference:H,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${U$}`);if(Q.addEventListener("webglcontextlost",U0,!1),Q.addEventListener("webglcontextrestored",q0,!1),Q.addEventListener("webglcontextcreationerror",v0,!1),S===null){if(S=m0("webgl2",P),S===null)if(m0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let i0,H0,$0,y0,E0,s,w,I,x,e,K0,t,k0,B0,z0,e0,L0,o,C0,O0,j0,J8,Y8,k8;function g(){if(i0=new qH(S),i0.init(),J8=new m5(S,i0),H0=new $H(S,i0,J,J8),$0=new g5(S,i0),H0.reverseDepthBuffer&&X)$0.buffers.depth.setReversed(!0);y0=new GH(S),E0=new C5,s=new p5(S,i0,$0,E0,H0,J8,y0),w=new YH(R),I=new HH(R),x=new _U(S),Y8=new KH(S,x),e=new NH(S,x,y0,Y8),K0=new OH(S,e,x,y0),C0=new DH(S,H0,s),e0=new WH(E0),t=new k5(R,w,I,i0,H0,Y8,e0),k0=new n5(R,E0),B0=new T5,z0=new f5(i0),o=new QH(R,w,I,$0,K0,D,Y),L0=new h5(R,K0,H0),k8=new s5(S,y0,H0,$0),O0=new ZH(S,i0,y0),j0=new EH(S,i0,y0),y0.programs=t.programs,R.capabilities=H0,R.extensions=i0,R.properties=E0,R.renderLists=B0,R.shadowMap=L0,R.state=$0,R.info=y0}g();let _0=new eW(R,S);this.xr=_0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let P=i0.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=i0.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return n},this.setPixelRatio=function(P){if(P===void 0)return;n=P,this.setSize(y,l,!1)},this.getSize=function(P){return P.set(y,l)},this.setSize=function(P,d,i=!0){if(_0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(y=P,l=d,Q.width=Math.floor(P*n),Q.height=Math.floor(d*n),i===!0)Q.style.width=P+"px",Q.style.height=d+"px";this.setViewport(0,0,P,d)},this.getDrawingBufferSize=function(P){return P.set(y*n,l*n).floor()},this.setDrawingBufferSize=function(P,d,i){y=P,l=d,n=i,Q.width=Math.floor(P*i),Q.height=Math.floor(d*i),this.setViewport(0,0,P,d)},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(I0)},this.setViewport=function(P,d,i,r){if(P.isVector4)I0.set(P.x,P.y,P.z,P.w);else I0.set(P,d,i,r);$0.viewport(k.copy(I0).multiplyScalar(n).round())},this.getScissor=function(P){return P.copy(l0)},this.setScissor=function(P,d,i,r){if(P.isVector4)l0.set(P.x,P.y,P.z,P.w);else l0.set(P,d,i,r);$0.scissor(j.copy(l0).multiplyScalar(n).round())},this.getScissorTest=function(){return c0},this.setScissorTest=function(P){$0.setScissorTest(c0=P)},this.setOpaqueSort=function(P){m=P},this.setTransparentSort=function(P){G0=P},this.getClearColor=function(P){return P.copy(o.getClearColor())},this.setClearColor=function(){o.setClearColor.apply(o,arguments)},this.getClearAlpha=function(){return o.getClearAlpha()},this.setClearAlpha=function(){o.setClearAlpha.apply(o,arguments)},this.clear=function(P=!0,d=!0,i=!0){let r=0;if(P){let c=!1;if(C!==null){let R0=C.texture.format;c=R0===XK||R0===UK||R0===YK}if(c){let R0=C.texture.type,w0=R0===e9||R0===t6||R0===gJ||R0===e6||R0===$K||R0===WK,x0=o.getClearColor(),p0=o.getClearAlpha(),$8=x0.r,W8=x0.g,s0=x0.b;if(w0)O[0]=$8,O[1]=W8,O[2]=s0,O[3]=p0,S.clearBufferuiv(S.COLOR,0,O);else V[0]=$8,V[1]=W8,V[2]=s0,V[3]=p0,S.clearBufferiv(S.COLOR,0,V)}else r|=S.COLOR_BUFFER_BIT}if(d)r|=S.DEPTH_BUFFER_BIT;if(i)r|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);S.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",U0,!1),Q.removeEventListener("webglcontextrestored",q0,!1),Q.removeEventListener("webglcontextcreationerror",v0,!1),o.dispose(),B0.dispose(),z0.dispose(),E0.dispose(),w.dispose(),I.dispose(),K0.dispose(),Y8.dispose(),k8.dispose(),t.dispose(),_0.dispose(),_0.removeEventListener("sessionstart",U9),_0.removeEventListener("sessionend",T6),L9.stop()};function U0(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function q0(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let P=y0.autoReset,d=L0.enabled,i=L0.autoUpdate,r=L0.needsUpdate,c=L0.type;g(),y0.autoReset=P,L0.enabled=d,L0.autoUpdate=i,L0.needsUpdate=r,L0.type=c}function v0(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function f0(P){let d=P.target;d.removeEventListener("dispose",f0),Z8(d)}function Z8(P){S8(P),E0.remove(P)}function S8(P){let d=E0.get(P).programs;if(d!==void 0){if(d.forEach(function(i){t.releaseProgram(i)}),P.isShaderMaterial)t.releaseShaderCache(P)}}this.renderBufferDirect=function(P,d,i,r,c,R0){if(d===null)d=Q8;let w0=c.isMesh&&c.matrixWorld.determinant()<0,x0=LJ(P,d,i,r,c);$0.setMaterial(r,w0);let p0=i.index,$8=1;if(r.wireframe===!0){if(p0=e.getWireframeAttribute(i),p0===void 0)return;$8=2}let W8=i.drawRange,s0=i.attributes.position,G8=W8.start*$8,V8=(W8.start+W8.count)*$8;if(R0!==null)G8=Math.max(G8,R0.start*$8),V8=Math.min(V8,(R0.start+R0.count)*$8);if(p0!==null)G8=Math.max(G8,0),V8=Math.min(V8,p0.count);else if(s0!==void 0&&s0!==null)G8=Math.max(G8,0),V8=Math.min(V8,s0.count);let f8=V8-G8;if(f8<0||f8===1/0)return;Y8.setup(c,r,x0,i,p0);let w8,L8=O0;if(p0!==null)w8=x.get(p0),L8=j0,L8.setIndex(w8);if(c.isMesh)if(r.wireframe===!0)$0.setLineWidth(r.wireframeLinewidth*N0()),L8.setMode(S.LINES);else L8.setMode(S.TRIANGLES);else if(c.isLine){let o0=r.linewidth;if(o0===void 0)o0=1;if($0.setLineWidth(o0*N0()),c.isLineSegments)L8.setMode(S.LINES);else if(c.isLineLoop)L8.setMode(S.LINE_LOOP);else L8.setMode(S.LINE_STRIP)}else if(c.isPoints)L8.setMode(S.POINTS);else if(c.isSprite)L8.setMode(S.TRIANGLES);if(c.isBatchedMesh)if(c._multiDrawInstances!==null)L8.renderMultiDrawInstances(c._multiDrawStarts,c._multiDrawCounts,c._multiDrawCount,c._multiDrawInstances);else if(!i0.get("WEBGL_multi_draw")){let{_multiDrawStarts:o0,_multiDrawCounts:z,_multiDrawCount:p}=c,a=p0?x.get(p0).bytesPerElement:1,W0=E0.get(r).currentProgram.getUniforms();for(let V0=0;V0<p;V0++)W0.setValue(S,"_gl_DrawID",V0),L8.render(o0[V0]/a,z[V0])}else L8.renderMultiDraw(c._multiDrawStarts,c._multiDrawCounts,c._multiDrawCount);else if(c.isInstancedMesh)L8.renderInstances(G8,f8,c.count);else if(i.isInstancedBufferGeometry){let o0=i._maxInstanceCount!==void 0?i._maxInstanceCount:1/0,z=Math.min(i.instanceCount,o0);L8.renderInstances(G8,f8,z)}else L8.render(G8,f8)};function x8(P,d,i){if(P.transparent===!0&&P.side===b8&&P.forceSinglePass===!1)P.side=Z9,P.needsUpdate=!0,W6(P,d,i),P.side=n6,P.needsUpdate=!0,W6(P,d,i),P.side=b8;else W6(P,d,i)}this.compile=function(P,d,i=null){if(i===null)i=P;if(G=z0.get(i),G.init(d),_.push(G),i.traverseVisible(function(c){if(c.isLight&&c.layers.test(d.layers)){if(G.pushLight(c),c.castShadow)G.pushShadow(c)}}),P!==i)P.traverseVisible(function(c){if(c.isLight&&c.layers.test(d.layers)){if(G.pushLight(c),c.castShadow)G.pushShadow(c)}});G.setupLights();let r=new Set;return P.traverse(function(c){if(!(c.isMesh||c.isPoints||c.isLine||c.isSprite))return;let R0=c.material;if(R0)if(Array.isArray(R0))for(let w0=0;w0<R0.length;w0++){let x0=R0[w0];x8(x0,i,c),r.add(x0)}else x8(R0,i,c),r.add(R0)}),_.pop(),G=null,r},this.compileAsync=function(P,d,i=null){let r=this.compile(P,d,i);return new Promise((c)=>{function R0(){if(r.forEach(function(w0){if(E0.get(w0).currentProgram.isReady())r.delete(w0)}),r.size===0){c(P);return}setTimeout(R0,10)}if(i0.get("KHR_parallel_shader_compile")!==null)R0();else setTimeout(R0,10)})};let F8=null;function e8(P){if(F8)F8(P)}function U9(){L9.stop()}function T6(){L9.start()}let L9=new uW;if(L9.setAnimationLoop(e8),typeof self!=="undefined")L9.setContext(self);this.setAnimationLoop=function(P){F8=P,_0.setAnimationLoop(P),P===null?L9.stop():L9.start()},_0.addEventListener("sessionstart",U9),_0.addEventListener("sessionend",T6),this.render=function(P,d){if(d!==void 0&&d.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(d.parent===null&&d.matrixWorldAutoUpdate===!0)d.updateMatrixWorld();if(_0.enabled===!0&&_0.isPresenting===!0){if(_0.cameraAutoUpdate===!0)_0.updateCamera(d);d=_0.getCamera()}if(P.isScene===!0)P.onBeforeRender(R,P,d,C);if(G=z0.get(P,_.length),G.init(d),_.push(G),M0.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),Q0.setFromProjectionMatrix(M0),P0=this.localClippingEnabled,D0=e0.init(this.clippingPlanes,P0),F=B0.get(P,E.length),F.init(),E.push(F),_0.enabled===!0&&_0.isPresenting===!0){let R0=R.xr.getDepthSensingMesh();if(R0!==null)DJ(R0,d,-1/0,R.sortObjects)}if(DJ(P,d,0,R.sortObjects),F.finish(),R.sortObjects===!0)F.sort(m,G0);if(J0=_0.enabled===!1||_0.isPresenting===!1||_0.hasDepthSensing()===!1,J0)o.addToRenderList(F,P);if(this.info.render.frame++,D0===!0)e0.beginShadows();let i=G.state.shadowsArray;if(L0.render(i,P,d),D0===!0)e0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:r,transmissive:c}=F;if(G.setupLights(),d.isArrayCamera){let R0=d.cameras;if(c.length>0)for(let w0=0,x0=R0.length;w0<x0;w0++){let p0=R0[w0];VJ(r,c,P,p0)}if(J0)o.render(P);for(let w0=0,x0=R0.length;w0<x0;w0++){let p0=R0[w0];OJ(F,P,p0,p0.viewport)}}else{if(c.length>0)VJ(r,c,P,d);if(J0)o.render(P);OJ(F,P,d)}if(C!==null&&M===0)s.updateMultisampleRenderTarget(C),s.updateRenderTargetMipmap(C);if(P.isScene===!0)P.onAfterRender(R,P,d);if(Y8.resetDefaultState(),f=-1,B=null,_.pop(),_.length>0){if(G=_[_.length-1],D0===!0)e0.setGlobalState(R.clippingPlanes,G.state.camera)}else G=null;if(E.pop(),E.length>0)F=E[E.length-1];else F=null};function DJ(P,d,i,r){if(P.visible===!1)return;if(P.layers.test(d.layers)){if(P.isGroup)i=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(d)}else if(P.isLight){if(G.pushLight(P),P.castShadow)G.pushShadow(P)}else if(P.isSprite){if(!P.frustumCulled||Q0.intersectsSprite(P)){if(r)K8.setFromMatrixPosition(P.matrixWorld).applyMatrix4(M0);let w0=K0.update(P),x0=P.material;if(x0.visible)F.push(P,w0,x0,i,K8.z,null)}}else if(P.isMesh||P.isLine||P.isPoints){if(!P.frustumCulled||Q0.intersectsObject(P)){let w0=K0.update(P),x0=P.material;if(r){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();K8.copy(P.boundingSphere.center)}else{if(w0.boundingSphere===null)w0.computeBoundingSphere();K8.copy(w0.boundingSphere.center)}K8.applyMatrix4(P.matrixWorld).applyMatrix4(M0)}if(Array.isArray(x0)){let p0=w0.groups;for(let $8=0,W8=p0.length;$8<W8;$8++){let s0=p0[$8],G8=x0[s0.materialIndex];if(G8&&G8.visible)F.push(P,w0,G8,i,K8.z,s0)}}else if(x0.visible)F.push(P,w0,x0,i,K8.z,null)}}}let R0=P.children;for(let w0=0,x0=R0.length;w0<x0;w0++)DJ(R0[w0],d,i,r)}function OJ(P,d,i,r){let{opaque:c,transmissive:R0,transparent:w0}=P;if(G.setupLightsView(i),D0===!0)e0.setGlobalState(R.clippingPlanes,i);if(r)$0.viewport(k.copy(r));if(c.length>0)z6(c,d,i);if(R0.length>0)z6(R0,d,i);if(w0.length>0)z6(w0,d,i);$0.buffers.depth.setTest(!0),$0.buffers.depth.setMask(!0),$0.buffers.color.setMask(!0),$0.setPolygonOffset(!1)}function VJ(P,d,i,r){if((i.isScene===!0?i.overrideMaterial:null)!==null)return;if(G.state.transmissionRenderTarget[r.id]===void 0)G.state.transmissionRenderTarget[r.id]=new p9(1,1,{generateMipmaps:!0,type:i0.has("EXT_color_buffer_half_float")||i0.has("EXT_color_buffer_float")?pJ:e9,minFilter:r6,samples:4,stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_8.workingColorSpace});let R0=G.state.transmissionRenderTarget[r.id],w0=r.viewport||k;R0.setSize(w0.z*R.transmissionResolutionScale,w0.w*R.transmissionResolutionScale);let x0=R.getRenderTarget();if(R.setRenderTarget(R0),R.getClearColor(h),u=R.getClearAlpha(),u<1)R.setClearColor(16777215,0.5);if(R.clear(),J0)o.render(i);let p0=R.toneMapping;R.toneMapping=g9;let $8=r.viewport;if(r.viewport!==void 0)r.viewport=void 0;if(G.setupLightsView(r),D0===!0)e0.setGlobalState(R.clippingPlanes,r);if(z6(P,i,r),s.updateMultisampleRenderTarget(R0),s.updateRenderTargetMipmap(R0),i0.has("WEBGL_multisampled_render_to_texture")===!1){let W8=!1;for(let s0=0,G8=d.length;s0<G8;s0++){let V8=d[s0],f8=V8.object,w8=V8.geometry,L8=V8.material,o0=V8.group;if(L8.side===b8&&f8.layers.test(r.layers)){let z=L8.side;L8.side=Z9,L8.needsUpdate=!0,RJ(f8,i,r,w8,L8,o0),L8.side=z,L8.needsUpdate=!0,W8=!0}}if(W8===!0)s.updateMultisampleRenderTarget(R0),s.updateRenderTargetMipmap(R0)}if(R.setRenderTarget(x0),R.setClearColor(h,u),$8!==void 0)r.viewport=$8;R.toneMapping=p0}function z6(P,d,i){let r=d.isScene===!0?d.overrideMaterial:null;for(let c=0,R0=P.length;c<R0;c++){let w0=P[c],x0=w0.object,p0=w0.geometry,$8=r===null?w0.material:r,W8=w0.group;if(x0.layers.test(i.layers))RJ(x0,d,i,p0,$8,W8)}}function RJ(P,d,i,r,c,R0){if(P.onBeforeRender(R,d,i,r,c,R0),P.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),c.onBeforeRender(R,d,i,r,P,R0),c.transparent===!0&&c.side===b8&&c.forceSinglePass===!1)c.side=Z9,c.needsUpdate=!0,R.renderBufferDirect(i,d,r,c,P,R0),c.side=n6,c.needsUpdate=!0,R.renderBufferDirect(i,d,r,c,P,R0),c.side=b8;else R.renderBufferDirect(i,d,r,c,P,R0);P.onAfterRender(R,d,i,r,c,R0)}function W6(P,d,i){if(d.isScene!==!0)d=Q8;let r=E0.get(P),c=G.state.lights,R0=G.state.shadowsArray,w0=c.state.version,x0=t.getParameters(P,c.state,R0,d,i),p0=t.getProgramCacheKey(x0),$8=r.programs;if(r.environment=P.isMeshStandardMaterial?d.environment:null,r.fog=d.fog,r.envMap=(P.isMeshStandardMaterial?I:w).get(P.envMap||r.environment),r.envMapRotation=r.environment!==null&&P.envMap===null?d.environmentRotation:P.envMapRotation,$8===void 0)P.addEventListener("dispose",f0),$8=new Map,r.programs=$8;let W8=$8.get(p0);if(W8!==void 0){if(r.currentProgram===W8&&r.lightsStateVersion===w0)return FJ(P,x0),W8}else x0.uniforms=t.getUniforms(P),P.onBeforeCompile(x0,R),W8=t.acquireProgram(x0,p0),$8.set(p0,W8),r.uniforms=x0.uniforms;let s0=r.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)s0.clippingPlanes=e0.uniform;if(FJ(P,x0),r.needsLights=K7(P),r.lightsStateVersion=w0,r.needsLights)s0.ambientLightColor.value=c.state.ambient,s0.lightProbe.value=c.state.probe,s0.directionalLights.value=c.state.directional,s0.directionalLightShadows.value=c.state.directionalShadow,s0.spotLights.value=c.state.spot,s0.spotLightShadows.value=c.state.spotShadow,s0.rectAreaLights.value=c.state.rectArea,s0.ltc_1.value=c.state.rectAreaLTC1,s0.ltc_2.value=c.state.rectAreaLTC2,s0.pointLights.value=c.state.point,s0.pointLightShadows.value=c.state.pointShadow,s0.hemisphereLights.value=c.state.hemi,s0.directionalShadowMap.value=c.state.directionalShadowMap,s0.directionalShadowMatrix.value=c.state.directionalShadowMatrix,s0.spotShadowMap.value=c.state.spotShadowMap,s0.spotLightMatrix.value=c.state.spotLightMatrix,s0.spotLightMap.value=c.state.spotLightMap,s0.pointShadowMap.value=c.state.pointShadowMap,s0.pointShadowMatrix.value=c.state.pointShadowMatrix;return r.currentProgram=W8,r.uniformsList=null,W8}function S9(P){if(P.uniformsList===null){let d=P.currentProgram.getUniforms();P.uniformsList=rJ.seqWithValue(d.seq,P.uniforms)}return P.uniformsList}function FJ(P,d){let i=E0.get(P);i.outputColorSpace=d.outputColorSpace,i.batching=d.batching,i.batchingColor=d.batchingColor,i.instancing=d.instancing,i.instancingColor=d.instancingColor,i.instancingMorph=d.instancingMorph,i.skinning=d.skinning,i.morphTargets=d.morphTargets,i.morphNormals=d.morphNormals,i.morphColors=d.morphColors,i.morphTargetsCount=d.morphTargetsCount,i.numClippingPlanes=d.numClippingPlanes,i.numIntersection=d.numClipIntersection,i.vertexAlphas=d.vertexAlphas,i.vertexTangents=d.vertexTangents,i.toneMapping=d.toneMapping}function LJ(P,d,i,r,c){if(d.isScene!==!0)d=Q8;s.resetTextureUnits();let R0=d.fog,w0=r.isMeshStandardMaterial?d.environment:null,x0=C===null?R.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:uJ,p0=(r.isMeshStandardMaterial?I:w).get(r.envMap||w0),$8=r.vertexColors===!0&&!!i.attributes.color&&i.attributes.color.itemSize===4,W8=!!i.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),s0=!!i.morphAttributes.position,G8=!!i.morphAttributes.normal,V8=!!i.morphAttributes.color,f8=g9;if(r.toneMapped){if(C===null||C.isXRRenderTarget===!0)f8=R.toneMapping}let w8=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,L8=w8!==void 0?w8.length:0,o0=E0.get(r),z=G.state.lights;if(D0===!0){if(P0===!0||P!==B){let O8=P===B&&r.id===f;e0.setState(r,P,O8)}}let p=!1;if(r.version===o0.__version){if(o0.needsLights&&o0.lightsStateVersion!==z.state.version)p=!0;else if(o0.outputColorSpace!==x0)p=!0;else if(c.isBatchedMesh&&o0.batching===!1)p=!0;else if(!c.isBatchedMesh&&o0.batching===!0)p=!0;else if(c.isBatchedMesh&&o0.batchingColor===!0&&c.colorTexture===null)p=!0;else if(c.isBatchedMesh&&o0.batchingColor===!1&&c.colorTexture!==null)p=!0;else if(c.isInstancedMesh&&o0.instancing===!1)p=!0;else if(!c.isInstancedMesh&&o0.instancing===!0)p=!0;else if(c.isSkinnedMesh&&o0.skinning===!1)p=!0;else if(!c.isSkinnedMesh&&o0.skinning===!0)p=!0;else if(c.isInstancedMesh&&o0.instancingColor===!0&&c.instanceColor===null)p=!0;else if(c.isInstancedMesh&&o0.instancingColor===!1&&c.instanceColor!==null)p=!0;else if(c.isInstancedMesh&&o0.instancingMorph===!0&&c.morphTexture===null)p=!0;else if(c.isInstancedMesh&&o0.instancingMorph===!1&&c.morphTexture!==null)p=!0;else if(o0.envMap!==p0)p=!0;else if(r.fog===!0&&o0.fog!==R0)p=!0;else if(o0.numClippingPlanes!==void 0&&(o0.numClippingPlanes!==e0.numPlanes||o0.numIntersection!==e0.numIntersection))p=!0;else if(o0.vertexAlphas!==$8)p=!0;else if(o0.vertexTangents!==W8)p=!0;else if(o0.morphTargets!==s0)p=!0;else if(o0.morphNormals!==G8)p=!0;else if(o0.morphColors!==V8)p=!0;else if(o0.toneMapping!==f8)p=!0;else if(o0.morphTargetsCount!==L8)p=!0}else p=!0,o0.__version=r.version;let a=o0.currentProgram;if(p===!0)a=W6(r,d,c);let W0=!1,V0=!1,A0=!1,h0=a.getUniforms(),u0=o0.uniforms;if($0.useProgram(a.program))W0=!0,V0=!0,A0=!0;if(r.id!==f)f=r.id,V0=!0;if(W0||B!==P){if($0.buffers.depth.getReversed())T0.copy(P.projectionMatrix),NW(T0),EW(T0),h0.setValue(S,"projectionMatrix",T0);else h0.setValue(S,"projectionMatrix",P.projectionMatrix);h0.setValue(S,"viewMatrix",P.matrixWorldInverse);let M8=h0.map.cameraPosition;if(M8!==void 0)M8.setValue(S,b0.setFromMatrixPosition(P.matrixWorld));if(H0.logarithmicDepthBuffer)h0.setValue(S,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)h0.setValue(S,"isOrthographic",P.isOrthographicCamera===!0);if(B!==P)B=P,V0=!0,A0=!0}if(c.isSkinnedMesh){h0.setOptional(S,c,"bindMatrix"),h0.setOptional(S,c,"bindMatrixInverse");let O8=c.skeleton;if(O8){if(O8.boneTexture===null)O8.computeBoneTexture();h0.setValue(S,"boneTexture",O8.boneTexture,s)}}if(c.isBatchedMesh){if(h0.setOptional(S,c,"batchingTexture"),h0.setValue(S,"batchingTexture",c._matricesTexture,s),h0.setOptional(S,c,"batchingIdTexture"),h0.setValue(S,"batchingIdTexture",c._indirectTexture,s),h0.setOptional(S,c,"batchingColorTexture"),c._colorsTexture!==null)h0.setValue(S,"batchingColorTexture",c._colorsTexture,s)}let r0=i.morphAttributes;if(r0.position!==void 0||r0.normal!==void 0||r0.color!==void 0)C0.update(c,i,a);if(V0||o0.receiveShadow!==c.receiveShadow)o0.receiveShadow=c.receiveShadow,h0.setValue(S,"receiveShadow",c.receiveShadow);if(r.isMeshGouraudMaterial&&r.envMap!==null)u0.envMap.value=p0,u0.flipEnvMap.value=p0.isCubeTexture&&p0.isRenderTargetTexture===!1?-1:1;if(r.isMeshStandardMaterial&&r.envMap===null&&d.environment!==null)u0.envMapIntensity.value=d.environmentIntensity;if(V0){if(h0.setValue(S,"toneMappingExposure",R.toneMappingExposure),o0.needsLights)Q7(u0,A0);if(R0&&r.fog===!0)k0.refreshFogUniforms(u0,R0);k0.refreshMaterialUniforms(u0,r,n,l,G.state.transmissionRenderTarget[P.id]),rJ.upload(S,S9(o0),u0,s)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0)rJ.upload(S,S9(o0),u0,s),r.uniformsNeedUpdate=!1;if(r.isSpriteMaterial)h0.setValue(S,"center",c.center);if(h0.setValue(S,"modelViewMatrix",c.modelViewMatrix),h0.setValue(S,"normalMatrix",c.normalMatrix),h0.setValue(S,"modelMatrix",c.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let O8=r.uniformsGroups;for(let M8=0,X9=O8.length;M8<X9;M8++){let d8=O8[M8];k8.update(d8,a),k8.bind(d8,a)}}return a}function Q7(P,d){P.ambientLightColor.needsUpdate=d,P.lightProbe.needsUpdate=d,P.directionalLights.needsUpdate=d,P.directionalLightShadows.needsUpdate=d,P.pointLights.needsUpdate=d,P.pointLightShadows.needsUpdate=d,P.spotLights.needsUpdate=d,P.spotLightShadows.needsUpdate=d,P.rectAreaLights.needsUpdate=d,P.hemisphereLights.needsUpdate=d}function K7(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,d,i){E0.get(P.texture).__webglTexture=d,E0.get(P.depthTexture).__webglTexture=i;let r=E0.get(P);if(r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=i===void 0,!r.__autoAllocateDepthBuffer){if(i0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),r.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(P,d){let i=E0.get(P);i.__webglFramebuffer=d,i.__useDefaultFramebuffer=d===void 0};let _J=S.createFramebuffer();this.setRenderTarget=function(P,d=0,i=0){C=P,A=d,M=i;let r=!0,c=null,R0=!1,w0=!1;if(P){let p0=E0.get(P);if(p0.__useDefaultFramebuffer!==void 0)$0.bindFramebuffer(S.FRAMEBUFFER,null),r=!1;else if(p0.__webglFramebuffer===void 0)s.setupRenderTarget(P);else if(p0.__hasExternalTextures)s.rebindTextures(P,E0.get(P.texture).__webglTexture,E0.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let s0=P.depthTexture;if(p0.__boundDepthTexture!==s0){if(s0!==null&&E0.has(s0)&&(P.width!==s0.image.width||P.height!==s0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");s.setupDepthRenderbuffer(P)}}let $8=P.texture;if($8.isData3DTexture||$8.isDataArrayTexture||$8.isCompressedArrayTexture)w0=!0;let W8=E0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(W8[d]))c=W8[d][i];else c=W8[d];R0=!0}else if(P.samples>0&&s.useMultisampledRTT(P)===!1)c=E0.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(W8))c=W8[i];else c=W8;k.copy(P.viewport),j.copy(P.scissor),v=P.scissorTest}else k.copy(I0).multiplyScalar(n).floor(),j.copy(l0).multiplyScalar(n).floor(),v=c0;if(i!==0)c=_J;if($0.bindFramebuffer(S.FRAMEBUFFER,c)&&r)$0.drawBuffers(P,c);if($0.viewport(k),$0.scissor(j),$0.setScissorTest(v),R0){let p0=E0.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+d,p0.__webglTexture,i)}else if(w0){let p0=E0.get(P.texture),$8=d;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,p0.__webglTexture,i,$8)}else if(P!==null&&i!==0){let p0=E0.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,p0.__webglTexture,i)}f=-1},this.readRenderTargetPixels=function(P,d,i,r,c,R0,w0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let x0=E0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&w0!==void 0)x0=x0[w0];if(x0){$0.bindFramebuffer(S.FRAMEBUFFER,x0);try{let p0=P.texture,$8=p0.format,W8=p0.type;if(!H0.textureFormatReadable($8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H0.textureTypeReadable(W8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(d>=0&&d<=P.width-r&&(i>=0&&i<=P.height-c))S.readPixels(d,i,r,c,J8.convert($8),J8.convert(W8),R0)}finally{let p0=C!==null?E0.get(C).__webglFramebuffer:null;$0.bindFramebuffer(S.FRAMEBUFFER,p0)}}},this.readRenderTargetPixelsAsync=async function(P,d,i,r,c,R0,w0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let x0=E0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&w0!==void 0)x0=x0[w0];if(x0){let p0=P.texture,$8=p0.format,W8=p0.type;if(!H0.textureFormatReadable($8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H0.textureTypeReadable(W8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(d>=0&&d<=P.width-r&&(i>=0&&i<=P.height-c)){$0.bindFramebuffer(S.FRAMEBUFFER,x0);let s0=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,s0),S.bufferData(S.PIXEL_PACK_BUFFER,R0.byteLength,S.STREAM_READ),S.readPixels(d,i,r,c,J8.convert($8),J8.convert(W8),0);let G8=C!==null?E0.get(C).__webglFramebuffer:null;$0.bindFramebuffer(S.FRAMEBUFFER,G8);let V8=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await qW(S,V8,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,s0),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,R0),S.deleteBuffer(s0),S.deleteSync(V8),R0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,d=null,i=0){if(P.isTexture!==!0)D6("WebGLRenderer: copyFramebufferToTexture function signature has changed."),d=arguments[0]||null,P=arguments[1];let r=Math.pow(2,-i),c=Math.floor(P.image.width*r),R0=Math.floor(P.image.height*r),w0=d!==null?d.x:0,x0=d!==null?d.y:0;s.setTexture2D(P,0),S.copyTexSubImage2D(S.TEXTURE_2D,i,0,0,w0,x0,c,R0),$0.unbindTexture()};let AQ=S.createFramebuffer(),Z7=S.createFramebuffer();if(this.copyTextureToTexture=function(P,d,i=null,r=null,c=0,R0=null){if(P.isTexture!==!0)D6("WebGLRenderer: copyTextureToTexture function signature has changed."),r=arguments[0]||null,P=arguments[1],d=arguments[2],R0=arguments[3]||0,i=null;if(R0===null)if(c!==0)D6("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),R0=c,c=0;else R0=0;let w0,x0,p0,$8,W8,s0,G8,V8,f8,w8=P.isCompressedTexture?P.mipmaps[R0]:P.image;if(i!==null)w0=i.max.x-i.min.x,x0=i.max.y-i.min.y,p0=i.isBox3?i.max.z-i.min.z:1,$8=i.min.x,W8=i.min.y,s0=i.isBox3?i.min.z:0;else{let r0=Math.pow(2,-c);if(w0=Math.floor(w8.width*r0),x0=Math.floor(w8.height*r0),P.isDataArrayTexture)p0=w8.depth;else if(P.isData3DTexture)p0=Math.floor(w8.depth*r0);else p0=1;$8=0,W8=0,s0=0}if(r!==null)G8=r.x,V8=r.y,f8=r.z;else G8=0,V8=0,f8=0;let L8=J8.convert(d.format),o0=J8.convert(d.type),z;if(d.isData3DTexture)s.setTexture3D(d,0),z=S.TEXTURE_3D;else if(d.isDataArrayTexture||d.isCompressedArrayTexture)s.setTexture2DArray(d,0),z=S.TEXTURE_2D_ARRAY;else s.setTexture2D(d,0),z=S.TEXTURE_2D;S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,d.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,d.unpackAlignment);let p=S.getParameter(S.UNPACK_ROW_LENGTH),a=S.getParameter(S.UNPACK_IMAGE_HEIGHT),W0=S.getParameter(S.UNPACK_SKIP_PIXELS),V0=S.getParameter(S.UNPACK_SKIP_ROWS),A0=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,w8.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,w8.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,$8),S.pixelStorei(S.UNPACK_SKIP_ROWS,W8),S.pixelStorei(S.UNPACK_SKIP_IMAGES,s0);let h0=P.isDataArrayTexture||P.isData3DTexture,u0=d.isDataArrayTexture||d.isData3DTexture;if(P.isDepthTexture){let r0=E0.get(P),O8=E0.get(d),M8=E0.get(r0.__renderTarget),X9=E0.get(O8.__renderTarget);$0.bindFramebuffer(S.READ_FRAMEBUFFER,M8.__webglFramebuffer),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,X9.__webglFramebuffer);for(let d8=0;d8<p0;d8++){if(h0)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,E0.get(P).__webglTexture,c,s0+d8),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,E0.get(d).__webglTexture,R0,f8+d8);S.blitFramebuffer($8,W8,w0,x0,G8,V8,w0,x0,S.DEPTH_BUFFER_BIT,S.NEAREST)}$0.bindFramebuffer(S.READ_FRAMEBUFFER,null),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(c!==0||P.isRenderTargetTexture||E0.has(P)){let r0=E0.get(P),O8=E0.get(d);$0.bindFramebuffer(S.READ_FRAMEBUFFER,AQ),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,Z7);for(let M8=0;M8<p0;M8++){if(h0)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,r0.__webglTexture,c,s0+M8);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,r0.__webglTexture,c);if(u0)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,O8.__webglTexture,R0,f8+M8);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,O8.__webglTexture,R0);if(c!==0)S.blitFramebuffer($8,W8,w0,x0,G8,V8,w0,x0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(u0)S.copyTexSubImage3D(z,R0,G8,V8,f8+M8,$8,W8,w0,x0);else S.copyTexSubImage2D(z,R0,G8,V8,$8,W8,w0,x0)}$0.bindFramebuffer(S.READ_FRAMEBUFFER,null),$0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(u0)if(P.isDataTexture||P.isData3DTexture)S.texSubImage3D(z,R0,G8,V8,f8,w0,x0,p0,L8,o0,w8.data);else if(d.isCompressedArrayTexture)S.compressedTexSubImage3D(z,R0,G8,V8,f8,w0,x0,p0,L8,w8.data);else S.texSubImage3D(z,R0,G8,V8,f8,w0,x0,p0,L8,o0,w8);else if(P.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,R0,G8,V8,w0,x0,L8,o0,w8.data);else if(P.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,R0,G8,V8,w8.width,w8.height,L8,w8.data);else S.texSubImage2D(S.TEXTURE_2D,R0,G8,V8,w0,x0,L8,o0,w8);if(S.pixelStorei(S.UNPACK_ROW_LENGTH,p),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,a),S.pixelStorei(S.UNPACK_SKIP_PIXELS,W0),S.pixelStorei(S.UNPACK_SKIP_ROWS,V0),S.pixelStorei(S.UNPACK_SKIP_IMAGES,A0),R0===0&&d.generateMipmaps)S.generateMipmap(z);$0.unbindTexture()},this.copyTextureToTexture3D=function(P,d,i=null,r=null,c=0){if(P.isTexture!==!0)D6("WebGLRenderer: copyTextureToTexture3D function signature has changed."),i=arguments[0]||null,r=arguments[1]||null,P=arguments[2],d=arguments[3],c=arguments[4]||0;return D6('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,d,i,r,c)},this.initRenderTarget=function(P){if(E0.get(P).__webglFramebuffer===void 0)s.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)s.setTextureCube(P,0);else if(P.isData3DTexture)s.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)s.setTexture2DArray(P,0);else s.setTexture2D(P,0);$0.unbindTexture()},this.resetState=function(){A=0,M=0,C=null,$0.reset(),Y8.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return XW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=_8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=_8._getUnpackColorSpace()}}var d9=new Map;function JY(J){let Q=J%2147483647;if(Q<=0)Q+=2147483646;return()=>{return Q=Q*16807%2147483647,(Q-1)/2147483646}}function IQ(J,Q){let K=document.createElement("canvas");return K.width=J,K.height=Q,K}function QY({id:J,baseColor:Q,undercoatColor:K,highlightColor:Z,pattern:$="solid",patternColor:W="#222222",seed:U=42,size:Y=256}){let q=`fur_${J}`;if(d9.has(q))return d9.get(q);let H=JY(U),N=IQ(Y,Y),X=N.getContext("2d"),D=IQ(Y,Y),O=D.getContext("2d");X.fillStyle=Q,X.fillRect(0,0,Y,Y),O.fillStyle="#808080",O.fillRect(0,0,Y,Y);for(let R=0;R<180;R++){let L=H()*Y,A=H()*Y,M=8+H()*28,C=X.createRadialGradient(L,A,0,L,A,M);C.addColorStop(0,R%2===0?K:Z),C.addColorStop(1,"rgba(0,0,0,0)"),X.globalAlpha=0.14,X.fillStyle=C,X.beginPath(),X.arc(L,A,M,0,Math.PI*2),X.fill()}if(X.globalAlpha=1,$==="tabby"){X.strokeStyle=W,X.lineCap="round";for(let R=0;R<9;R++){let L=R/9*Y;X.globalAlpha=0.55,X.lineWidth=6+H()*7,X.beginPath();for(let A=0;A<=Y;A+=16){let M=L+Math.sin(A*0.05+R)*8;if(A===0)X.moveTo(A,M);else X.lineTo(A,M)}X.stroke()}X.globalAlpha=1}else if($==="spotted"){for(let R=0;R<95;R++){let L=H()*Y,A=H()*Y,M=3+H()*9,C=2.5+H()*7,f=H()*Math.PI;X.save(),X.translate(L,A),X.rotate(f),X.globalAlpha=0.35+H()*0.3,X.fillStyle=R%3===0?Z:W,X.beginPath(),X.ellipse(0,0,M,C,0,0,Math.PI*2),X.fill(),X.restore()}X.globalAlpha=1}else if($==="ringed"){let L=Y/7;for(let A=0;A<7;A++)X.fillStyle=A%2===0?W:Q,X.globalAlpha=0.72,X.fillRect(0,A*L,Y,L*0.55);X.globalAlpha=1}else if($==="feathers"||$==="owl"){let R=$==="owl"?14:16,L=$==="owl"?10:12,A=Y/R,M=Y/L;for(let C=0;C<R+1;C++)for(let f=-1;f<L+1;f++){let B=(f+C%2*0.5)*M,k=C*A;if(X.fillStyle=(C+f)%3===0?K:Q,X.beginPath(),X.ellipse(B,k,M*0.58,A*0.75,0,0,Math.PI*2),X.fill(),X.strokeStyle=W,X.globalAlpha=$==="owl"?0.35:0.48,X.lineWidth=1.4,X.stroke(),X.beginPath(),X.moveTo(B,k-A*0.55),X.lineTo(B,k+A*0.55),X.stroke(),$==="owl"&&H()>0.45)X.fillStyle=Z,X.globalAlpha=0.6,X.beginPath(),X.arc(B,k+A*0.25,1.8,0,Math.PI*2),X.fill();X.globalAlpha=1,O.fillStyle="#a8a8a8",O.beginPath(),O.ellipse(B,k,M*0.52,A*0.65,0,0,Math.PI*2),O.fill(),O.strokeStyle="#404040",O.lineWidth=1.5,O.stroke()}}else if($==="scales"){let A=Y/16,M=Y/14;for(let C=-1;C<18;C++)for(let f=-1;f<16;f++){let B=(f+C%2*0.5)*M,k=C*A,j=(C%5===0||C%5===1)&&f%3===0;X.fillStyle=j?W:(C+f)%2===0?Q:K,X.beginPath(),X.moveTo(B,k-A*0.65),X.lineTo(B+M*0.55,k),X.lineTo(B,k+A*0.65),X.lineTo(B-M*0.55,k),X.closePath(),X.fill(),X.strokeStyle="rgba(15,30,12,0.55)",X.lineWidth=1.2,X.stroke(),O.fillStyle="#c2c2c2",O.beginPath(),O.moveTo(B,k-A*0.55),O.lineTo(B+M*0.48,k),O.lineTo(B,k+A*0.55),O.lineTo(B-M*0.48,k),O.closePath(),O.fill(),O.strokeStyle="#363636",O.lineWidth=1.5,O.stroke()}}let V=$==="sleek"?2400:3800,F=$==="sleek"?8:11;for(let R=0;R<V;R++){let L=H()*Y,A=H()*Y,M=(H()-0.5)*2.2,C=F*(0.6+H()*0.6),f=H();X.strokeStyle=f<0.38?K:f<0.72?Z:Q,X.globalAlpha=$==="sleek"?0.26:0.42,X.lineWidth=$==="sleek"?0.9:1.15,X.beginPath(),X.moveTo(L,A),X.lineTo(L+M,A+C),X.stroke(),O.strokeStyle=f<0.5?"#c8c8c8":"#585858",O.globalAlpha=0.35,O.lineWidth=1,O.beginPath(),O.moveTo(L,A),O.lineTo(L+M,A+C),O.stroke()}X.globalAlpha=1,O.globalAlpha=1;let G=new R6(N);G.colorSpace=JJ,G.wrapS=G.wrapT=o6;let E=new R6(D);E.wrapS=E.wrapT=o6;let _={map:G,bumpMap:E};return d9.set(q,_),_}function KY(J="#c8832a",Q=!1){let K=`eye_${J}_${Q}`;if(d9.has(K))return d9.get(K);let Z=128,$=IQ(Z,Z),W=$.getContext("2d"),U=Z/2,Y=Z/2;W.fillStyle="#151210",W.fillRect(0,0,Z,Z);let q=W.createRadialGradient(U,Y,8,U,Y,52);q.addColorStop(0,J),q.addColorStop(0.75,J),q.addColorStop(1,"#11100e"),W.fillStyle=q,W.beginPath(),W.arc(U,Y,52,0,Math.PI*2),W.fill(),W.strokeStyle="rgba(255,245,215,0.22)",W.lineWidth=1.5;for(let N=0;N<40;N++){let X=N/40*Math.PI*2;W.beginPath(),W.moveTo(U+Math.cos(X)*18,Y+Math.sin(X)*18),W.lineTo(U+Math.cos(X)*48,Y+Math.sin(X)*48),W.stroke()}if(W.fillStyle="#060606",W.beginPath(),Q)W.ellipse(U,Y,11,34,0,0,Math.PI*2);else W.arc(U,Y,26,0,Math.PI*2);W.fill(),W.fillStyle="rgba(255,255,255,0.92)",W.beginPath(),W.ellipse(U-14,Y-16,10,7,-0.4,0,Math.PI*2),W.fill(),W.fillStyle="rgba(255,255,255,0.55)",W.beginPath(),W.arc(U+15,Y+14,4.5,0,Math.PI*2),W.fill();let H=new R6($);return H.colorSpace=JJ,d9.set(K,H),H}function q9(J){let Q=`env_${J}`;if(d9.has(Q))return d9.get(Q);let K=256,Z=IQ(K,K),$=Z.getContext("2d"),W=JY(J.split("").reduce((Y,q)=>Y+q.charCodeAt(0)*31,7));if(J==="wood"){$.fillStyle="#9c6e44",$.fillRect(0,0,K,K);for(let Y=0;Y<K;Y+=3)$.fillStyle=W()>0.5?"rgba(65,40,18,0.16)":"rgba(215,175,130,0.12)",$.fillRect(0,Y,K,2+W()*2);$.strokeStyle="rgba(45,25,10,0.35)",$.lineWidth=2;for(let Y=0;Y<K;Y+=64)$.beginPath(),$.moveTo(Y,0),$.lineTo(Y,K),$.stroke()}else if(J==="bark"){$.fillStyle="#533b28",$.fillRect(0,0,K,K);for(let Y=0;Y<420;Y++){let q=W()*K,H=W()*K;$.fillStyle=W()>0.45?"#3b281a":"#6c503a",$.fillRect(q,H,2+W()*5,14+W()*34)}}else if(J==="asphalt"){$.fillStyle="#3c4048",$.fillRect(0,0,K,K);for(let Y=0;Y<3500;Y++){let q=42+Math.floor(W()*48);$.fillStyle=`rgb(${q},${q+2},${q+5})`,$.fillRect(W()*K,W()*K,2,2)}}else if(J==="floor"){$.fillStyle="#c89b6e",$.fillRect(0,0,K,K);let Y=32;for(let q=0;q<K/Y;q++){let H=Math.floor((W()-0.5)*18);$.fillStyle=`rgb(${198+H},${150+H},${104+H})`,$.fillRect(0,q*Y,K,Y-1),$.fillStyle="rgba(70,42,20,0.22)",$.fillRect(0,q*Y+Y-1,K,1.5)}}else if(J==="soil"){$.fillStyle="#4e3522",$.fillRect(0,0,K,K);for(let Y=0;Y<2400;Y++){let q=W()*K,H=W()*K,N=1+W()*3.5;$.fillStyle=W()<0.4?"#382315":W()<0.78?"#65462e":"#80644a",$.beginPath(),$.arc(q,H,N,0,Math.PI*2),$.fill()}}else if(J==="water"){$.fillStyle="#1b85a8",$.fillRect(0,0,K,K);for(let Y=0;Y<140;Y++){let q=W()*K,H=W()*K,N=10+W()*24,X=4+W()*10;$.strokeStyle="rgba(195,245,255,0.22)",$.lineWidth=1.5,$.beginPath(),$.ellipse(q,H,N,X,W()*0.5,0,Math.PI*2),$.stroke()}}else if(J==="brick"){$.fillStyle="#b45a44",$.fillRect(0,0,K,K);let Y=24,q=48;for(let H=0;H<K/Y;H++){let N=H%2*(q/2);for(let X=-1;X<K/q+1;X++){let D=Math.floor((W()-0.5)*24);$.fillStyle=`rgb(${176+D},${88+D},${66+D})`,$.fillRect(X*q+N+2,H*Y+2,q-4,Y-4)}}}else $.fillStyle="#888888",$.fillRect(0,0,K,K);let U=new R6(Z);return U.colorSpace=JJ,U.wrapS=U.wrapT=o6,d9.set(Q,U),U}var HJ=[{id:"otter",name:"River Otter",tag:"Aquatic & Land",icon:"\uD83E\uDDA6",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:12.2,jumpForce:9.2,scale:1.05,attackName:"Splash Tail Whip",attackDesc:"Spins and whips its muscular tail to knock back & stun owners and zookeepers.",attackCooldown:1.4,specialName:"Deep Dive",specialDesc:"Aquatic swimmer! Dive deep underwater to explore coral reefs, fish & sunken pearls.",specialCooldown:0.8,summary:"Sleek amphibious escape artist — dives underwater and burrows on land.",accent:"#2ea8c9"},{id:"seal",name:"Harbor Seal",tag:"Aquatic Swimmer",icon:"\uD83E\uDDAD",canFly:!1,canDiveUnderwater:!0,canBurrow:!1,speed:10.6,jumpForce:7.4,scale:1.15,attackName:"Flipper Slam",attackDesc:"Heavy rolling belly-flop & flipper smash that creates a stun shockwave.",attackCooldown:1.8,specialName:"Belly Hydro-Slide",specialDesc:"Aquatic diver + rockets forward on a super-slick belly slide that bowls over pursuers!",specialCooldown:5.5,summary:"Spotted coastal marine swimmer — dives deep underwater and hydro-slides across land & snow.",accent:"#7aa5b8"},{id:"snake",name:"Emerald Water Snake",tag:"Aquatic & Burrower",icon:"\uD83D\uDC0D",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:13,jumpForce:8.2,scale:1.05,attackName:"Venom Fang Strike",attackDesc:"Coils and lunges forward with a lightning bite that stuns pursuers longer!",attackCooldown:1.3,specialName:"Coiled Viper Dash",specialDesc:"Slithers at blinding speed across land & underwater! Can both dive underwater and burrow underground.",specialCooldown:5,summary:"Iridescent emerald serpent — glides silently through water, tunnels underground, and strikes fast.",accent:"#34a853"},{id:"red_panda",name:"Red Panda",tag:"Land Climber",icon:"\uD83E\uDD9D",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:12,jumpForce:11.2,scale:1,attackName:"Standing Claw Swipe",attackDesc:"Rears up onto hind legs in threat stance and unleashes a fierce double swipe!",attackCooldown:1.5,specialName:"Canopy Vault",specialDesc:"Acrobatic spring-vault high over fences, zoo enclosures, cars, and chasing guards.",specialCooldown:4.5,summary:"Lush rust-red coat & ringed tail with fearless standing swipes and springy high leaps.",accent:"#d95b2b"},{id:"cat",name:"Tabby Cat",tag:"Land Stealth",icon:"\uD83D\uDC08",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.4,jumpForce:11.8,scale:0.96,attackName:"Feral Pounce",attackDesc:"Lightning forward lunge & multi-claw strike that stuns the nearest pursuer.",attackCooldown:1.3,specialName:"Shadow Prowl",specialDesc:"Enters near-silent feline stealth for 6s: owners & zookeepers barely notice you!",specialCooldown:8.5,summary:"Striped ginger ninja — ultra-agile, quiet on streets and rooftops, with stealth vision.",accent:"#e39a3b"},{id:"dog",name:"Golden Retriever",tag:"Land Sprinter",icon:"\uD83D\uDC15",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.8,jumpForce:9.8,scale:1.15,attackName:"Thunder Bark",attackDesc:"Unleashes a booming 360° sonic bark wave that pushes back & disorients nearby guards!",attackCooldown:1.9,specialName:"Scent Sprint",specialDesc:"Blazing adrenaline sprint for 5s while illuminating golden trails toward Escape Tokens!",specialCooldown:7.5,summary:"Loyal, athletic golden hound with a booming bark wave and super-speed scent tracking.",accent:"#d89b42"},{id:"hamster",name:"Syrian Hamster",tag:"COSMIC ALL-POWER",icon:"\uD83D\uDC39",canFly:!0,canDiveUnderwater:!0,canBurrow:!0,isCosmicHamster:!0,speed:13.8,jumpForce:10.2,scale:0.82,attackName:"Seed Spit Barrage",attackDesc:"Fires rapid-fire sunflower seeds + unlocks Stop Time, Fire Breath, Water Breath & Ice Freeze!",attackCooldown:1,specialName:"Turbo Fur-Ball",specialDesc:"Can FLY, breathe underwater, burrow, STOP TIME, breathe FIRE & WATER, and FREEZE enemies in ice!",specialCooldown:5,summary:"Unstoppable cosmic hamster — flies for some reason, breathes underwater, stops time, breathes fire & water, and freezes stuff!",accent:"#f5b841"},{id:"falcon",name:"Peregrine Falcon",tag:"Flying Bird",icon:"\uD83E\uDD85",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15,jumpForce:10.5,scale:1,attackName:"Talon Dive-Strike",attackDesc:"Razor-sharp swooping talon strike that deals heavy stun impact!",attackCooldown:1.4,specialName:"Skyward Jet-Gust",specialDesc:"Hold Space to FLY high over the house, zoo, forest, snow & desert! Special launches a jet-boost!",specialCooldown:5,summary:"True flying raptor — soar high above spotlights and fences across every biome.",accent:"#4d7ea8"},{id:"owl",name:"Barn Owl",tag:"Night Flying Bird",icon:"\uD83E\uDD89",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:13.6,jumpForce:10.2,scale:1.04,attackName:"Phantom Screech",attackDesc:"Haunting 360° sonic ring that freezes all nearby owners & zookeepers!",attackCooldown:1.9,specialName:"Silent Night Glide",specialDesc:"Hold Space to FLY silently! Press Special for 6s of ghostly flight that slows pursuers.",specialCooldown:8,summary:"Heart-faced snowy barn owl — silent master of the night sky with a freezing screech.",accent:"#c9b38c"},{id:"fox",name:"Red Fox",tag:"Land Trickster",icon:"\uD83E\uDD8A",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:14,jumpForce:10.6,scale:1.05,attackName:"Snap & Sidestep",attackDesc:"Swift lunging snap followed by an agile evasive hop!",attackCooldown:1.4,specialName:"Phantom Decoy",specialDesc:"Drops a shimmering fox decoy that lures owners & zookeepers away while you dash free!",specialCooldown:8,summary:"Fiery forest trickster with a snowy brush tail and clever decoy illusions.",accent:"#de6024"},{id:"rabbit",name:"Arctic Rabbit",tag:"Land Hopper",icon:"\uD83D\uDC07",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.2,jumpForce:13.4,scale:0.92,attackName:"Thump Quake",attackDesc:"Slams muscular hind feet down, sending an earth-shaking ring that trips pursuers!",attackCooldown:1.6,specialName:"Super Zig-Zag Hop",specialDesc:"Launches an explosive triple-power spring leap with rapid speed burst!",specialCooldown:4.5,summary:"Velvety snow hare with booming earth-thumps and massive springy bounds.",accent:"#e2e6ef"},{id:"dragon",name:"Crimson Dragon",tag:"Main Flying Legend",icon:"\uD83D\uDC09",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15.8,jumpForce:11.5,scale:1.28,attackName:"Dragonfire Breath",attackDesc:"Blasts blazing 3D fireballs that stun owners & zookeepers at long range!",attackCooldown:1.5,specialName:"Inferno Sky Roar",specialDesc:"Hold Space to FLY! Launches skyward in a fiery shockwave with supersonic wing boost!",specialCooldown:5.5,summary:"Armored winged crimson dragon with glowing golden horns, blazing fireballs, and true flight.",accent:"#e03c28"},{id:"bat",name:"Midnight Bat",tag:"Main Night Flyer",icon:"\uD83E\uDD87",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:14.4,jumpForce:10.6,scale:0.96,attackName:"Sonar Screech",attackDesc:"Emits a 360° ultrasonic echolocation ring that disorients & freezes nearby guards!",attackCooldown:1.6,specialName:"Midnight Swoop",specialDesc:"Hold Space to FLY! Activates silent night-cloak stealth & rapid gliding dash!",specialCooldown:6.5,summary:"Velvety dark night-flyer with wide veined wings, sonar screech, and shadow stealth.",accent:"#7a52c7"},{id:"hummingbird",name:"Ruby Hummingbird",tag:"Flying Bird",icon:"\uD83D\uDC26",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15.6,jumpForce:11,scale:0.72,attackName:"Needle Beak Dart",attackDesc:"Ultra-fast humming dart-strike that zips forward and stuns pursuers!",attackCooldown:1,specialName:"Hyper-Hover Zip",specialDesc:"Hold Space to FLY & HOVER! Triggers an instant blur-speed aerial zip burst!",specialCooldown:4,summary:"Iridescent emerald & ruby-throated bird with blur-fast humming wings and pinpoint agility.",accent:"#1ec48b"},{id:"crow",name:"Raven Crow",tag:"Flying Bird",icon:"\uD83D\uDC26‍⬛",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:14.6,jumpForce:10.6,scale:0.95,attackName:"Murder Caw & Swoop",attackDesc:"Piercing caw shockwave + talon slash that startles owners and zookeepers!",attackCooldown:1.4,specialName:"Shadow Flock Dive",specialDesc:"Hold Space to FLY! Rockets forward in a dark wing-burst that confuses guards!",specialCooldown:5,summary:"Glossy midnight-black corvid with keen intelligence, swift wings, and startling caws.",accent:"#4a5568"},{id:"cougar",name:"Mountain Cougar",tag:"Land Apex Cat",icon:"\uD83D\uDC06",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:15.2,jumpForce:13,scale:1.22,attackName:"Apex Pounce",attackDesc:"Explosive forward claw lunge that slams and stuns owners & zookeepers!",attackCooldown:1.35,specialName:"Mountain Ambush Leap",specialDesc:"Powerhouse feline super-leap that clears fences, cars, and Zoo walls in one bound!",specialCooldown:4.8,summary:"Muscular tawny mountain lion built for blazing sprints and colossal leaps.",accent:"#c9935b"},{id:"lion",name:"African Lion",tag:"Land King",icon:"\uD83E\uDD81",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:14.2,jumpForce:11.4,scale:1.32,attackName:"King's Mighty Roar",attackDesc:"Colossal 360° golden roar shockwave that stuns every nearby owner & zookeeper!",attackCooldown:1.9,specialName:"Savanna Charge",specialDesc:"Unstoppable royal sprint burst that knocks guards back & shreds through danger!",specialCooldown:6,summary:"Majestic golden-maned king of the wild with an earth-shaking roar and fearless charge.",accent:"#d99a2b"},{id:"python",name:"Giant Python",tag:"Aquatic & Burrower",icon:"\uD83D\uDC0D",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:12.8,jumpForce:8,scale:1.24,attackName:"Constrictor Coil Slam",attackDesc:"Heavy whipping constrictor slam that stuns pursuers for extra-long duration!",attackCooldown:1.5,specialName:"Silent Slither Surge",specialDesc:"Aquatic & burrower! Blazing ambush slither speed on land AND deep underwater!",specialCooldown:5,summary:"Massive reticulated golden-brown constrictor that swims underwater and tunnels underground.",accent:"#b8893a"},{id:"hedgehog",name:"Spiky Hedgehog",tag:"⭐ MOD ANIMAL",icon:"\uD83E\uDD94",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,isModAnimal:!0,speed:13.5,jumpForce:10.4,scale:0.9,attackName:"Quill Spine Burst",attackDesc:"Launches a 360° ring of razor-sharp 3D quills that stun every nearby owner, zookeeper & hunter!",attackCooldown:1.35,specialName:"Supersonic Spin-Dash",specialDesc:"Curls into a blazing spiny 3D hedgehog ball that rockets across the map bowling over pursuers!",specialCooldown:4.5,summary:"Special Mod Character — adorable spiky woodland hedgehog with 3D layered quills and supersonic spin-dash!",accent:"#8c694a"}];function k6(J){return HJ.find((Q)=>Q.id===J)||HJ[0]}function T8(J,Q=0.86,K=0){let{map:Z,bumpMap:$}=QY(J);if(K>0)return new r8({map:Z,bumpMap:$,bumpScale:0.035,roughness:Q,metalness:0.04,clearcoat:K,clearcoatRoughness:0.22});return new Z0({map:Z,bumpMap:$,bumpScale:0.04,roughness:Q,metalness:0.02})}function g8(J,Q=0.78,K=0.04){return new Z0({color:J,roughness:Q,metalness:K})}function ZY(J=1446676){return new r8({color:J,roughness:0.14,metalness:0.06,clearcoat:0.85,clearcoatRoughness:0.1})}function t8(J,{x:Q=0.14,y:K=0.06,z:Z=0.24,radius:$=0.055,iris:W="#9c6220",slit:U=!1}){let Y=KY(W,U),q=new r8({map:Y,roughness:0.06,metalness:0.05,clearcoat:1,clearcoatRoughness:0.04}),H=g8(1774866,0.75),N=new t0($,18,16),X=new t0($*1.12,14,12),D=[];for(let O of[-1,1]){let V=new Y0;V.position.set(O*Q,K,Z);let F=new b(X,H);F.scale.set(1,0.94,0.72),F.position.z=-$*0.18,V.add(F);let G=new b(N,q);G.rotation.y=-Math.PI/2,V.add(G),J.add(V),D.push(V)}return D}function XJ(J,{x:Q=0.12,y:K=-0.02,z:Z=0.28,len:$=0.26,count:W=3,color:U=15657180}){let Y=new D8({color:U}),q=new a0(0.004,0.0015,$,5);q.rotateZ(Math.PI/2);for(let H of[-1,1])for(let N=0;N<W;N++){let X=new b(q,Y);X.position.set(H*(Q+$*0.35),K+(N-1)*0.025,Z-N*0.012),X.rotation.y=H*(-0.25+N*0.1),X.rotation.z=H*(-0.12+N*0.09),J.add(X)}}function l8(J,Q,K){let Z=new b(new m8(J,Q,10,18),K);return Z.castShadow=!0,Z.receiveShadow=!0,Z}function F0(J,Q,K=1,Z=1,$=1){let W=new b(new t0(J,22,18),Q);return W.scale.set(K,Z,$),W.castShadow=!0,W.receiveShadow=!0,W}function N9(J,Q,K,Z,$,W,U=[1.1,0.65,1.4]){let Y=new Y0,q=l8(K,J,$);q.position.y=-J*0.5,Y.add(q);let H=new Y0;H.position.y=-J,Y.add(H);let N=l8(Z,Q,W||$);N.position.y=-Q*0.5,H.add(N);let X=F0(Z*1.15,W||$,U[0],U[1],U[2]);return X.position.set(0,-Q-Z*0.3,Z*0.45),H.add(X),{hip:Y,knee:H,paw:X}}function c9(J,Q,K,Z,$){let W=new Y0,U=[],Y=W;for(let q=0;q<J;q++){let H=q/Math.max(1,J-1),N=E8.lerp(Q,K,H),X=new Y0;if(q>0)X.position.z=-Z*0.88;let D=l8(N,Z,$);D.rotation.x=Math.PI/2,D.position.z=-Z*0.45,X.add(D),Y.add(X),U.push(X),Y=X}return{root:W,segments:U}}function C6(J){let Q=new Y0,K=new Y0;Q.add(K);let Z={root:Q,bodyPivot:K,torso:null,head:null,ears:[],legs:[],flippers:[],wings:[],tail:null,cheeks:[],style:"quadruped",baseHeight:0.65},$=ZY(1577748),W=ZY(14256790);if(J==="otter"){Z.style="otter",Z.baseHeight=0.42;let Y=T8({id:"otter",baseColor:"#563c28",undercoatColor:"#372417",highlightColor:"#7a593f",pattern:"sleek",seed:11},0.52,0.32),q=T8({id:"otter_belly",baseColor:"#c7b093",undercoatColor:"#9e8468",highlightColor:"#dfd0ba",pattern:"sleek",seed:12},0.62,0.18),H=g8(2956820,0.55),N=new Y0;K.add(N),Z.torso=N;let X=l8(0.28,0.92,Y);X.rotation.x=Math.PI/2,X.scale.set(1.02,1,0.88),N.add(X);let D=F0(0.25,q,0.88,0.72,1.45);D.position.set(0,-0.09,0.14),N.add(D);let O=F0(0.27,Y,1.02,0.92,1.15);O.position.set(0,0,-0.44),N.add(O);let V=new Y0;V.position.set(0,0.13,0.64),N.add(V),Z.head=V;let F=l8(0.2,0.24,Y);F.rotation.x=Math.PI/2.6,F.position.set(0,-0.06,-0.14),V.add(F);let G=F0(0.22,Y,1.08,0.84,1.12);V.add(G);let E=F0(0.145,q,1.12,0.78,1.05);E.position.set(0,-0.04,0.18),V.add(E);let _=F0(0.055,$,1.25,0.85,0.8);_.position.set(0,0.005,0.31),V.add(_),t8(V,{x:0.125,y:0.06,z:0.16,radius:0.044,iris:"#3d2514"}),XJ(V,{x:0.11,y:-0.03,z:0.23,len:0.26,count:4});for(let A of[-1,1]){let M=F0(0.055,Y,0.7,0.9,0.55);M.position.set(A*0.19,0.08,-0.04),V.add(M),Z.ears.push(M)}let R=[[-0.22,-0.12,0.36],[0.22,-0.12,0.36],[-0.23,-0.12,-0.38],[0.23,-0.12,-0.38]];for(let[A,M,C]of R){let f=N9(0.16,0.14,0.085,0.068,Y,H,[1.55,0.45,1.8]);f.hip.position.set(A,M,C),N.add(f.hip),Z.legs.push(f)}let L=c9(5,0.15,0.045,0.23,Y);L.root.position.set(0,-0.02,-0.58),N.add(L.root),Z.tail=L}else if(J==="seal"){Z.style="seal",Z.baseHeight=0.36;let Y=T8({id:"seal",baseColor:"#8d969c",undercoatColor:"#5c666d",highlightColor:"#c3ccd1",pattern:"spotted",patternColor:"#3a4147",seed:21},0.42,0.45),q=T8({id:"seal_belly",baseColor:"#bfc6ca",undercoatColor:"#98a1a8",highlightColor:"#dde3e6",pattern:"sleek",seed:22},0.48,0.35),H=g8(4936537,0.45),N=new Y0;K.add(N),Z.torso=N;let X=F0(0.42,Y,1,0.85,2.05);N.add(X);let D=F0(0.36,q,0.92,0.65,1.85);D.position.set(0,-0.14,0.05),N.add(D);let O=new Y0;O.position.set(0,0.18,0.82),N.add(O),Z.head=O;let V=F0(0.28,Y,0.95,0.88,1.25);V.position.set(0,-0.07,-0.18),O.add(V);let F=F0(0.24,Y,1,0.92,1.15);O.add(F);let G=F0(0.14,q,1.08,0.78,1.12);G.position.set(0,-0.05,0.21),O.add(G);let E=F0(0.055,$,1.15,0.75,0.75);E.position.set(0,0,0.34),O.add(E),t8(O,{x:0.13,y:0.06,z:0.17,radius:0.062,iris:"#1f1610"}),XJ(O,{x:0.1,y:-0.04,z:0.25,len:0.28,count:4,color:15132907});for(let R of[-1,1]){let L=new Y0;L.position.set(R*0.35,-0.16,0.34);let A=F0(0.18,H,1.85,0.26,0.95);A.position.set(R*0.22,-0.03,-0.06),A.rotation.y=R*-0.45,L.add(A),N.add(L),Z.flippers.push(L)}let _=new Y0;_.position.set(0,-0.06,-0.82),N.add(_);for(let R of[-1,1]){let L=F0(0.17,H,0.9,0.24,1.9);L.position.set(R*0.16,-0.02,-0.22),L.rotation.y=R*0.28,_.add(L)}Z.tail={root:_,segments:[_]}}else if(J==="red_panda"){Z.style="quadruped",Z.baseHeight=0.56;let Y=T8({id:"rp_red",baseColor:"#c44b1d",undercoatColor:"#8d2d0d",highlightColor:"#e6743c",seed:31},0.92),q=T8({id:"rp_dark",baseColor:"#251914",undercoatColor:"#140c09",highlightColor:"#402c24",seed:32},0.9),H=T8({id:"rp_cream",baseColor:"#f2e8dc",undercoatColor:"#d8c8b6",highlightColor:"#ffffff",seed:33},0.92),N=T8({id:"rp_tail",baseColor:"#cb5020",undercoatColor:"#8e2d0d",highlightColor:"#e97e46",pattern:"ringed",patternColor:"#291710",seed:34},0.94),X=new Y0;K.add(X),Z.torso=X;let D=l8(0.28,0.62,Y);D.rotation.x=Math.PI/2,X.add(D);let O=F0(0.26,q,0.94,0.72,1.48);O.position.set(0,-0.1,0),X.add(O);let V=new Y0;V.position.set(0,0.16,0.52),X.add(V),Z.head=V,V.add(F0(0.24,Y,1.12,0.94,1));let F=F0(0.12,H,1.15,0.85,1.05);F.position.set(0,-0.05,0.2),V.add(F);for(let R of[-1,1]){let L=F0(0.095,H,1,0.75,0.7);L.position.set(R*0.15,-0.05,0.12),V.add(L);let A=F0(0.042,H,1.1,0.7,0.6);A.position.set(R*0.1,0.12,0.19),V.add(A);let M=F0(0.036,Y,0.7,1.35,0.5);M.position.set(R*0.085,-0.01,0.21),V.add(M);let C=new Y0;C.position.set(R*0.17,0.21,0);let f=F0(0.09,H,0.85,1.15,0.45),B=F0(0.06,q,0.75,1.05,0.45);B.position.z=0.015,C.add(f,B),C.rotation.z=R*-0.25,V.add(C),Z.ears.push(C)}let G=F0(0.042,$,1.15,0.85,0.8);G.position.set(0,-0.02,0.31),V.add(G),t8(V,{x:0.11,y:0.045,z:0.195,radius:0.045,iris:"#301d12"});let E=[[-0.19,-0.1,0.28],[0.19,-0.1,0.28],[-0.2,-0.1,-0.28],[0.2,-0.1,-0.28]];for(let[R,L,A]of E){let M=N9(0.22,0.19,0.088,0.072,q,q,[1.25,0.58,1.45]);M.hip.position.set(R,L,A),X.add(M.hip),Z.legs.push(M)}let _=c9(5,0.145,0.11,0.23,N);_.root.position.set(0,0.02,-0.44),X.add(_.root),Z.tail=_}else if(J==="cat"){Z.style="quadruped",Z.baseHeight=0.62;let Y=T8({id:"cat_tabby",baseColor:"#d9883a",undercoatColor:"#ad5e1d",highlightColor:"#f2b872",pattern:"tabby",patternColor:"#69340e",seed:41},0.85),q=T8({id:"cat_cream",baseColor:"#f4e6d2",undercoatColor:"#dfd0bc",highlightColor:"#ffffff",seed:42},0.88),H=new Y0;K.add(H),Z.torso=H;let N=l8(0.21,0.68,Y);N.rotation.x=Math.PI/2,N.scale.set(0.92,1,1.02),H.add(N);let X=F0(0.19,q,0.85,0.9,1.1);X.position.set(0,-0.05,0.3),H.add(X);let D=new Y0;D.position.set(0,0.22,0.54),H.add(D),Z.head=D;let O=l8(0.13,0.22,Y);O.rotation.x=0.65,O.position.set(0,-0.1,-0.12),D.add(O),D.add(F0(0.2,Y,1.05,0.94,1.02));let V=F0(0.095,q,1.15,0.8,1);V.position.set(0,-0.055,0.17),D.add(V);let F=F0(0.032,W,1.1,0.8,0.7);F.position.set(0,-0.025,0.255),D.add(F),t8(D,{x:0.095,y:0.04,z:0.165,radius:0.046,iris:"#7db538",slit:!0}),XJ(D,{x:0.09,y:-0.045,z:0.21,len:0.28,count:3,color:16777215});let G=new q8(0.075,0.16,12),E=g8(14393502,0.8);for(let L of[-1,1]){let A=new Y0;A.position.set(L*0.12,0.19,0.01),A.rotation.z=L*-0.22;let M=new b(G,Y);M.castShadow=!0;let C=new b(new q8(0.045,0.11,10),E);C.position.set(0,-0.01,0.024),A.add(M,C),D.add(A),Z.ears.push(A)}let _=[[-0.14,-0.08,0.3],[0.14,-0.08,0.3],[-0.15,-0.08,-0.32],[0.15,-0.08,-0.32]];for(let[L,A,M]of _){let C=N9(0.26,0.24,0.062,0.048,Y,q,[1.15,0.55,1.35]);C.hip.position.set(L,A,M),H.add(C.hip),Z.legs.push(C)}let R=c9(6,0.055,0.036,0.17,Y);R.root.position.set(0,0.1,-0.42),R.root.rotation.x=0.55,H.add(R.root),Z.tail=R}else if(J==="dog"){Z.style="quadruped",Z.baseHeight=0.78;let Y=T8({id:"dog_gold",baseColor:"#d9a455",undercoatColor:"#b07b32",highlightColor:"#f3d296",seed:51},0.88),q=T8({id:"dog_cream",baseColor:"#eed6a8",undercoatColor:"#cfb17c",highlightColor:"#fff0cf",seed:52},0.9),H=new Y0;K.add(H),Z.torso=H;let N=F0(0.32,Y,0.92,1.02,1.2);N.position.set(0,0.02,0.24),H.add(N);let X=l8(0.25,0.62,Y);X.rotation.x=Math.PI/2,X.position.set(0,0.02,-0.14),H.add(X);let D=F0(0.26,q,0.95,1,0.85);D.position.set(0,-0.02,0.44),H.add(D);let O=new Y0;O.position.set(0,0.34,0.64),H.add(O),Z.head=O;let V=l8(0.18,0.28,Y);V.rotation.x=0.58,V.position.set(0,-0.15,-0.14),O.add(V),O.add(F0(0.22,Y,1.02,0.95,1.08));let F=l8(0.105,0.2,q);F.rotation.x=Math.PI/2,F.position.set(0,-0.04,0.23),O.add(F);let G=F0(0.056,$,1.15,0.85,0.85);G.position.set(0,0.005,0.36),O.add(G);let E=F0(0.045,g8(14708090,0.4),0.85,0.35,1.4);E.position.set(0,-0.11,0.27),E.rotation.x=0.35,O.add(E),t8(O,{x:0.115,y:0.05,z:0.175,radius:0.046,iris:"#5c3818"});for(let L of[-1,1]){let A=new Y0;A.position.set(L*0.2,0.08,0.01);let M=F0(0.1,Y,0.42,1.65,0.95);M.position.set(L*0.02,-0.13,0),A.add(M),A.rotation.z=L*0.18,O.add(A),Z.ears.push(A)}let _=[[-0.19,-0.1,0.36],[0.19,-0.1,0.36],[-0.2,-0.1,-0.38],[0.2,-0.1,-0.38]];for(let[L,A,M]of _){let C=N9(0.32,0.31,0.085,0.064,Y,q,[1.2,0.6,1.4]);C.hip.position.set(L,A,M),H.add(C.hip),Z.legs.push(C)}let R=c9(5,0.085,0.045,0.18,q);R.root.position.set(0,0.1,-0.5),R.root.rotation.x=0.35,H.add(R.root),Z.tail=R}else if(J==="hamster"){Z.style="hamster",Z.baseHeight=0.34;let Y=T8({id:"ham_gold",baseColor:"#dfa15a",undercoatColor:"#b37534",highlightColor:"#f8cfa0",seed:61},0.95),q=T8({id:"ham_cream",baseColor:"#faf2e6",undercoatColor:"#e2d4c2",highlightColor:"#ffffff",seed:62},0.95),H=g8(15246765,0.65),N=new Y0;K.add(N),Z.torso=N;let X=F0(0.34,Y,1.06,0.92,1.28);N.add(X);let D=F0(0.3,q,0.98,0.72,1.15);D.position.set(0,-0.1,0.04),N.add(D);let O=new Y0;O.position.set(0,0.08,0.38),N.add(O),Z.head=O,O.add(F0(0.24,Y,1.12,0.95,0.98));for(let E of[-1,1]){let _=F0(0.135,q,1.08,0.95,0.95);_.position.set(E*0.16,-0.05,0.11),O.add(_),Z.cheeks.push(_);let R=new Y0;R.position.set(E*0.17,0.19,-0.02);let L=F0(0.075,H,0.95,1,0.38);R.add(L),R.rotation.z=E*-0.3,O.add(R),Z.ears.push(R)}let V=F0(0.038,W,1.1,0.85,0.8);V.position.set(0,-0.015,0.245),O.add(V),t8(O,{x:0.115,y:0.06,z:0.19,radius:0.048,iris:"#16110e"}),XJ(O,{x:0.1,y:-0.03,z:0.21,len:0.22,count:3,color:16777215});let F=[[-0.2,-0.18,0.2],[0.2,-0.18,0.2],[-0.22,-0.18,-0.22],[0.22,-0.18,-0.22]];for(let[E,_,R]of F){let L=N9(0.08,0.07,0.058,0.044,q,H,[1.3,0.5,1.5]);L.hip.position.set(E,_,R),N.add(L.hip),Z.legs.push(L)}let G=new Y0;G.position.set(0,-0.04,-0.42),G.add(F0(0.055,H,0.9,0.9,1.2)),N.add(G),Z.tail={root:G,segments:[G]}}else if(J==="falcon"||J==="owl"){Z.style="bird",Z.baseHeight=0.56;let Y=J==="owl",q=T8(Y?{id:"owl_plume",baseColor:"#c89b62",undercoatColor:"#916738",highlightColor:"#f5e4c8",pattern:"owl",patternColor:"#5c3f20",seed:71}:{id:"falcon_plume",baseColor:"#485b6e",undercoatColor:"#2c3947",highlightColor:"#8ba2b8",pattern:"feathers",patternColor:"#1f2933",seed:72},0.86),H=T8(Y?{id:"owl_breast",baseColor:"#f7f1e6",undercoatColor:"#dfd3c1",highlightColor:"#ffffff",pattern:"owl",patternColor:"#b59b7c",seed:73}:{id:"falcon_breast",baseColor:"#ece4d5",undercoatColor:"#cfc3ae",highlightColor:"#ffffff",pattern:"feathers",patternColor:"#4d463c",seed:74},0.88),N=g8(Y?14271116:14922029,0.35,0.12),X=g8(Y?7035981:14460712,0.48),D=new Y0;K.add(D),Z.torso=D;let O=F0(0.28,q,0.92,0.95,1.48);O.rotation.x=-0.22,D.add(O);let V=F0(0.25,H,0.88,0.88,1.15);V.position.set(0,-0.04,0.16),D.add(V);let F=new Y0;if(F.position.set(0,0.28,0.36),D.add(F),Z.head=F,F.add(F0(Y?0.23:0.175,Y?H:q,Y?1.12:0.95,1,Y?0.95:1.08)),Y){let _=F0(0.22,q,1.18,1.04,0.55);_.position.set(0,0,-0.04),F.add(_),t8(F,{x:0.095,y:0.04,z:0.17,radius:0.056,iris:"#1e120a"})}else{let _=F0(0.176,g8(2239542,0.8),0.98,0.82,1.02);_.position.set(0,0.05,0.01),F.add(_),t8(F,{x:0.1,y:0.035,z:0.125,radius:0.042,iris:"#d99e26"})}let G=new b(new q8(0.055,0.18,10),N);G.rotation.x=Math.PI/2+0.38,G.position.set(0,-0.03,Y?0.21:0.22),F.add(G);for(let _ of[-1,1]){let R=new Y0;R.position.set(_*0.24,0.1,0.06);let L=F0(0.22,q,2.2,0.22,1.15);L.position.set(_*0.42,0,-0.05),R.add(L);let A=new Y0;A.position.set(_*0.84,0,-0.06),R.add(A);for(let M=0;M<5;M++){let C=F0(0.08,q,3.2-M*0.32,0.16,0.58);C.position.set(_*(0.28-M*0.03),0,-0.08-M*0.075),C.rotation.y=_*(-0.12-M*0.11),A.add(C)}D.add(R),Z.wings.push({root:R,outer:A,side:_})}let E=new Y0;E.position.set(0,-0.04,-0.44);for(let _=-2;_<=2;_++){let R=F0(0.075,q,0.72,0.16,2.6);R.position.set(_*0.055,0,-0.2),R.rotation.y=-_*0.13,E.add(R)}D.add(E),Z.tail={root:E,segments:[E]};for(let _ of[-1,1]){let R=N9(0.18,0.2,0.055,0.034,H,X,[1.5,0.45,1.8]);R.hip.position.set(_*0.12,-0.2,-0.02),D.add(R.hip),Z.legs.push(R)}}else if(J==="fox"){Z.style="quadruped",Z.baseHeight=0.68;let Y=T8({id:"fox_orange",baseColor:"#d9571e",undercoatColor:"#9e330c",highlightColor:"#f58442",seed:81},0.86),q=T8({id:"fox_white",baseColor:"#f7f4ee",undercoatColor:"#dcd6cc",highlightColor:"#ffffff",seed:82},0.88),H=g8(1775381,0.85),N=new Y0;K.add(N),Z.torso=N;let X=l8(0.22,0.74,Y);X.rotation.x=Math.PI/2,N.add(X);let D=F0(0.2,q,0.9,0.95,1.15);D.position.set(0,-0.05,0.34),N.add(D);let O=new Y0;O.position.set(0,0.26,0.58),N.add(O),Z.head=O,O.add(F0(0.19,Y,1.05,0.92,1.08));let V=new b(new q8(0.1,0.28,14),Y);V.rotation.x=Math.PI/2,V.position.set(0,-0.04,0.25),O.add(V);let F=F0(0.085,q,1.05,0.55,1.25);F.position.set(0,-0.09,0.16),O.add(F);let G=F0(0.036,$,1,0.85,0.85);G.position.set(0,-0.03,0.39),O.add(G),t8(O,{x:0.095,y:0.045,z:0.15,radius:0.043,iris:"#d98824",slit:!0});for(let L of[-1,1]){let A=new Y0;A.position.set(L*0.125,0.22,-0.01),A.rotation.z=L*-0.18;let M=new b(new q8(0.075,0.22,12),Y),C=new b(new q8(0.04,0.09,10),H);C.position.y=0.075,A.add(M,C),O.add(A),Z.ears.push(A)}let E=[[-0.15,-0.1,0.32],[0.15,-0.1,0.32],[-0.16,-0.1,-0.34],[0.16,-0.1,-0.34]];for(let[L,A,M]of E){let C=N9(0.28,0.27,0.065,0.046,Y,H,[1.1,0.55,1.35]);C.hip.position.set(L,A,M),N.add(C.hip),Z.legs.push(C)}let _=c9(5,0.135,0.08,0.21,Y),R=F0(0.11,q,0.95,0.95,1.45);R.position.z=-0.18,_.segments[_.segments.length-1].add(R),_.root.position.set(0,0.04,-0.46),N.add(_.root),Z.tail=_}else{Z.style="rabbit",Z.baseHeight=0.44;let Y=T8({id:"rabbit_snow",baseColor:"#f3f2ee",undercoatColor:"#d9d8d2",highlightColor:"#ffffff",seed:91},0.95),q=g8(15446714,0.7),H=new Y0;K.add(H),Z.torso=H;let N=F0(0.32,Y,0.96,0.96,1.25);N.position.set(0,0.02,-0.08),H.add(N);let X=F0(0.24,Y,0.9,0.92,1);X.position.set(0,0.05,0.22),H.add(X);let D=new Y0;D.position.set(0,0.24,0.42),H.add(D),Z.head=D,D.add(F0(0.2,Y,0.95,0.94,1.15));let O=F0(0.036,W,1,0.75,0.8);O.position.set(0,-0.02,0.235),D.add(O),t8(D,{x:0.115,y:0.045,z:0.135,radius:0.048,iris:"#543222"}),XJ(D,{x:0.09,y:-0.03,z:0.19,len:0.22,count:3,color:16777215});for(let F of[-1,1]){let G=new Y0;G.position.set(F*0.085,0.18,-0.04),G.rotation.z=F*-0.14,G.rotation.x=-0.12;let E=F0(0.075,Y,0.72,3.1,0.45);E.position.y=0.22;let _=F0(0.048,q,0.62,2.5,0.35);_.position.set(0,0.21,0.022),G.add(E,_),D.add(G),Z.ears.push(G)}for(let F of[-1,1]){let G=N9(0.15,0.14,0.056,0.042,Y,Y,[1.15,0.55,1.3]);G.hip.position.set(F*0.14,-0.1,0.26),H.add(G.hip),Z.legs.push(G)}for(let F of[-1,1]){let G=N9(0.22,0.2,0.095,0.065,Y,Y,[1.25,0.55,2.3]);G.hip.position.set(F*0.2,-0.08,-0.22),H.add(G.hip),Z.legs.push(G)}let V=new Y0;V.position.set(0,0.04,-0.44),V.add(F0(0.12,Y,1,1,1)),H.add(V),Z.tail={root:V,segments:[V]}}if(J==="snake"){K.clear(),Z.style="snake",Z.baseHeight=0.16,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let Y=T8({id:"snake_scales",baseColor:"#2c7d42",undercoatColor:"#1b542b",highlightColor:"#67b863",pattern:"scales",patternColor:"#14331d",seed:105},0.34,0.55),q=g8(13358750,0.45),H=new D8({color:15086148}),N=new Y0;K.add(N),Z.torso=N;let X=new Y0;X.position.set(0,0.08,0.52),N.add(X),Z.head=X;let D=F0(0.16,Y,1.05,0.62,1.48);X.add(D);let O=F0(0.13,q,0.92,0.35,1.32);O.position.set(0,-0.05,0.02),X.add(O),t8(X,{x:0.1,y:0.04,z:0.08,radius:0.042,iris:"#e8a825",slit:!0});let V=new Y0;V.position.set(0,-0.02,0.22);let F=new b(new a0(0.008,0.008,0.18,5),H);F.rotation.x=Math.PI/2,F.position.z=0.09,V.add(F);for(let E of[-1,1]){let _=new b(new a0(0.006,0.004,0.09,5),H);_.rotation.x=Math.PI/2,_.rotation.z=E*0.45,_.position.set(E*0.025,0,0.2),V.add(_)}X.add(V),Z.tongue=V;let G=c9(10,0.135,0.028,0.24,Y);G.root.position.set(0,0.02,0.36),N.add(G.root),Z.tail=G}if(J==="python"){K.clear(),Z.style="snake",Z.baseHeight=0.2,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let Y=T8({id:"python_scales",baseColor:"#a88442",undercoatColor:"#694d22",highlightColor:"#e0c27b",pattern:"scales",patternColor:"#2e2011",seed:109},0.32,0.58),q=g8(15129011,0.48),H=new D8({color:15086148}),N=new Y0;K.add(N),Z.torso=N;let X=new Y0;X.position.set(0,0.1,0.62),N.add(X),Z.head=X,X.add(F0(0.2,Y,1.08,0.66,1.52));let D=F0(0.16,q,0.94,0.38,1.38);D.position.set(0,-0.06,0.03),X.add(D),t8(X,{x:0.125,y:0.045,z:0.1,radius:0.045,iris:"#d9981e",slit:!0});let O=new Y0;O.position.set(0,-0.02,0.28);let V=new b(new a0(0.009,0.009,0.22,5),H);V.rotation.x=Math.PI/2,V.position.z=0.11,O.add(V);for(let G of[-1,1]){let E=new b(new a0(0.007,0.004,0.11,5),H);E.rotation.x=Math.PI/2,E.rotation.z=G*0.45,E.position.set(G*0.028,0,0.24),O.add(E)}X.add(O),Z.tongue=O;let F=c9(12,0.185,0.036,0.28,Y);F.root.position.set(0,0.02,0.42),N.add(F.root),Z.tail=F}if(J==="hummingbird"||J==="crow"){K.clear(),Z.style="bird",Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let Y=J==="hummingbird";Z.baseHeight=Y?0.48:0.54;let q=Y?T8({id:"hum_green",baseColor:"#179c68",undercoatColor:"#0c6b48",highlightColor:"#48f2a8",pattern:"feathers",patternColor:"#0a4a33",seed:112},0.35,0.6):T8({id:"crow_black",baseColor:"#1f242c",undercoatColor:"#11141a",highlightColor:"#435166",pattern:"feathers",patternColor:"#0a0c10",seed:113},0.42,0.35),H=Y?new r8({color:15080523,roughness:0.22,metalness:0.25,clearcoat:0.85}):q,N=g8(1447964,0.3,0.15),X=new Y0;K.add(X),Z.torso=X;let D=F0(Y?0.2:0.26,q,0.86,0.9,1.45);D.rotation.x=-0.22,X.add(D);let O=F0(Y?0.17:0.22,H,0.84,0.82,1);O.position.set(0,-0.02,0.14),X.add(O);let V=new Y0;if(V.position.set(0,Y?0.2:0.26,Y?0.24:0.34),X.add(V),Z.head=V,V.add(F0(Y?0.14:0.17,q,0.96,0.96,1.1)),Y){let E=F0(0.11,H,1.02,0.72,0.85);E.position.set(0,-0.06,0.08),V.add(E)}t8(V,{x:Y?0.08:0.095,y:0.03,z:0.1,radius:0.034,iris:"#1a1612"});let F=new b(new q8(Y?0.022:0.052,Y?0.44:0.24,10),N);F.rotation.x=Math.PI/2,F.position.set(0,-0.01,Y?0.34:0.24),V.add(F);for(let E of[-1,1]){let _=new Y0;_.position.set(E*(Y?0.15:0.22),0.08,0.04);let R=F0(Y?0.14:0.2,q,Y?2.4:2.2,0.18,Y?0.75:1.1);R.position.set(E*(Y?0.32:0.4),0,-0.04),_.add(R);let L=new Y0;L.position.set(E*(Y?0.6:0.8),0,-0.05),_.add(L);for(let A=0;A<4;A++){let M=F0(Y?0.05:0.075,q,3-A*0.35,0.14,0.52);M.position.set(E*(0.22-A*0.025),0,-0.05-A*0.06),M.rotation.y=E*(-0.1-A*0.11),L.add(M)}X.add(_),Z.wings.push({root:_,outer:L,side:E})}let G=new Y0;G.position.set(0,-0.03,Y?-0.28:-0.4);for(let E=-2;E<=2;E++){let _=F0(Y?0.048:0.07,q,0.68,0.15,2.5);_.position.set(E*0.04,0,-0.16),_.rotation.y=-E*0.14,G.add(_)}X.add(G),Z.tail={root:G,segments:[G]};for(let E of[-1,1]){let _=N9(0.14,0.16,0.04,0.026,N,N,[1.4,0.45,1.7]);_.hip.position.set(E*0.09,-0.16,-0.02),X.add(_.hip),Z.legs.push(_)}}if(J==="bat"){K.clear(),Z.style="bird",Z.baseHeight=0.52,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let Y=T8({id:"bat_fur",baseColor:"#2f242c",undercoatColor:"#1b1419",highlightColor:"#54434f",seed:118},0.92),q=new Z0({color:2497828,roughness:0.65,side:b8}),H=g8(4141627,0.7),N=new Y0;K.add(N),Z.torso=N,N.add(F0(0.24,Y,0.9,0.95,1.32));let X=new Y0;X.position.set(0,0.18,0.34),N.add(X),Z.head=X,X.add(F0(0.175,Y,1,0.92,1.08));let D=F0(0.042,W,1.1,1.1,0.75);D.position.set(0,-0.01,0.19),X.add(D),t8(X,{x:0.085,y:0.035,z:0.135,radius:0.042,iris:"#b83b2c"});for(let O of[-1,1]){let V=new Y0;V.position.set(O*0.11,0.19,0),V.rotation.z=O*-0.22;let F=new b(new q8(0.07,0.24,10),Y);V.add(F),X.add(V),Z.ears.push(V)}for(let O of[-1,1]){let V=new Y0;V.position.set(O*0.2,0.06,0.06);let F=l8(0.032,0.62,H);F.rotation.z=Math.PI/2,F.position.set(O*0.32,0.04,0.05),V.add(F);let G=F0(0.24,q,1.9,0.08,1.45);G.position.set(O*0.36,0,-0.14),V.add(G);let E=new Y0;E.position.set(O*0.68,0.03,0.02),V.add(E);for(let _=0;_<4;_++){let R=l8(0.02,0.58-_*0.06,H);R.rotation.z=Math.PI/2,R.rotation.y=O*(-0.15-_*0.28),R.position.set(O*(0.28-_*0.05),0,-0.06-_*0.11),E.add(R);let L=F0(0.16,q,2.2-_*0.2,0.06,0.88);L.position.set(O*(0.3-_*0.05),0,-0.12-_*0.11),E.add(L)}N.add(V),Z.wings.push({root:V,outer:E,side:O})}for(let O of[-1,1]){let V=N9(0.14,0.14,0.04,0.03,Y,H,[1.2,0.5,1.5]);V.hip.position.set(O*0.1,-0.18,-0.2),N.add(V.hip),Z.legs.push(V)}}if(J==="dragon"){K.clear(),Z.style="dragon",Z.baseHeight=0.78,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let Y=T8({id:"dragon_scales",baseColor:"#a82218",undercoatColor:"#69100b",highlightColor:"#e65432",pattern:"scales",patternColor:"#3d0906",seed:121},0.38,0.52),q=g8(14264402,0.48,0.18),H=g8(15259048,0.35,0.12),N=new Z0({color:7017486,roughness:0.58,side:b8}),X=new Y0;K.add(X),Z.torso=X;let D=F0(0.38,Y,0.96,1,1.38);D.position.set(0,0.04,0.18),X.add(D);let O=F0(0.32,q,0.85,0.65,1.55);O.position.set(0,-0.12,0.08),X.add(O);for(let L=0;L<5;L++){let A=new b(new q8(0.06,0.22,6),H);A.position.set(0,0.38-L*0.02,0.38-L*0.22),A.rotation.x=-0.3,X.add(A)}let V=new Y0;V.position.set(0,0.54,0.88),X.add(V),Z.head=V;let F=l8(0.18,0.54,Y);F.rotation.x=0.68,F.position.set(0,-0.24,-0.24),V.add(F),V.add(F0(0.24,Y,0.96,0.84,1.28));let G=l8(0.13,0.32,Y);G.rotation.x=Math.PI/2,G.position.set(0,-0.04,0.32),V.add(G),t8(V,{x:0.145,y:0.055,z:0.16,radius:0.05,iris:"#ffae19",slit:!0});for(let L of[-1,1]){let A=new b(new q8(0.055,0.48,8),H);A.position.set(L*0.14,0.22,-0.18),A.rotation.x=-0.85,A.rotation.z=L*-0.28,V.add(A)}for(let L of[-1,1]){let A=new Y0;A.position.set(L*0.32,0.26,0.16);let M=l8(0.055,0.95,Y);M.rotation.z=Math.PI/2,M.position.set(L*0.48,0.12,0.04),A.add(M);let C=F0(0.36,N,1.9,0.08,1.35);C.position.set(L*0.52,0.02,-0.22),A.add(C);let f=new Y0;f.position.set(L*0.98,0.1,0.02),A.add(f);for(let B=0;B<4;B++){let k=l8(0.032,0.85-B*0.1,Y);k.rotation.z=Math.PI/2,k.rotation.y=L*(-0.12-B*0.26),k.position.set(L*(0.42-B*0.07),0,-0.1-B*0.15),f.add(k);let j=F0(0.24,N,2.2-B*0.18,0.06,0.95);j.position.set(L*(0.44-B*0.07),0,-0.18-B*0.16),f.add(j)}X.add(A),Z.wings.push({root:A,outer:f,side:L})}let E=[[-0.25,-0.14,0.36],[0.25,-0.14,0.36],[-0.26,-0.14,-0.38],[0.26,-0.14,-0.38]];for(let[L,A,M]of E){let C=N9(0.32,0.3,0.11,0.08,Y,H,[1.3,0.55,1.5]);C.hip.position.set(L,A,M),X.add(C.hip),Z.legs.push(C)}let _=c9(6,0.16,0.045,0.28,Y),R=new b(new q8(0.14,0.32,4),H);R.rotation.x=-Math.PI/2,R.position.z=-0.25,_.segments[_.segments.length-1].add(R),_.root.position.set(0,0.02,-0.48),X.add(_.root),Z.tail=_}if(J==="cougar"||J==="lion"){K.clear(),Z.style="quadruped";let Y=J==="lion";Z.baseHeight=Y?0.84:0.76,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let q=T8(Y?{id:"lion_coat",baseColor:"#cfa052",undercoatColor:"#a67932",highlightColor:"#edd08e",seed:131}:{id:"cougar_coat",baseColor:"#b88c5c",undercoatColor:"#8c643b",highlightColor:"#dfc096",seed:132},0.86),H=T8({id:"bigcat_belly",baseColor:"#efe1c8",undercoatColor:"#d1be9f",highlightColor:"#ffffff",seed:133},0.9),N=T8({id:"lion_mane",baseColor:"#693c18",undercoatColor:"#3b1e0a",highlightColor:"#9c622b",seed:134},0.95),X=g8(2497815,0.85),D=new Y0;K.add(D),Z.torso=D;let O=F0(Y?0.36:0.31,q,0.94,1.04,1.24);O.position.set(0,0.04,0.28),D.add(O);let V=l8(Y?0.28:0.24,0.74,q);V.rotation.x=Math.PI/2,V.position.set(0,0.03,-0.14),D.add(V);let F=F0(0.24,H,0.88,0.68,1.55);F.position.set(0,-0.12,0.04),D.add(F);let G=new Y0;G.position.set(0,Y?0.36:0.3,Y?0.72:0.68),D.add(G),Z.head=G;let E=l8(0.2,0.28,q);if(E.rotation.x=0.62,E.position.set(0,-0.14,-0.16),G.add(E),Y){let C=F0(0.42,N,1.08,1.12,0.92);C.position.set(0,-0.02,-0.08),G.add(C);for(let f=0;f<10;f++){let B=f/10*Math.PI*2,k=F0(0.18,N,1,1.25,0.85);k.position.set(Math.cos(B)*0.32,Math.sin(B)*0.32-0.02,-0.05),G.add(k)}}G.add(F0(0.24,q,1.04,0.94,1.1));let _=F0(0.13,H,1.15,0.85,1.18);_.position.set(0,-0.06,0.22),G.add(_);let R=F0(0.055,$,1.25,0.82,0.75);R.position.set(0,-0.015,0.35),G.add(R),t8(G,{x:0.115,y:0.05,z:0.185,radius:0.048,iris:"#d99a26",slit:!0}),XJ(G,{x:0.11,y:-0.05,z:0.26,len:0.32,count:3,color:16249576});for(let C of[-1,1]){let f=new Y0;f.position.set(C*0.18,0.22,-0.02);let B=F0(0.082,Y?q:X,0.85,1.05,0.45);f.add(B),G.add(f),Z.ears.push(f)}let L=[[-0.21,-0.1,0.4],[0.21,-0.1,0.4],[-0.22,-0.1,-0.42],[0.22,-0.1,-0.42]];for(let[C,f,B]of L){let k=N9(0.35,0.33,0.095,0.072,q,H,[1.28,0.58,1.45]);k.hip.position.set(C,f,B),D.add(k.hip),Z.legs.push(k)}let A=c9(6,0.075,0.042,0.21,q),M=F0(Y?0.12:0.068,Y?N:X,0.9,0.9,1.5);M.position.z=-0.18,A.segments[A.segments.length-1].add(M),A.root.position.set(0,0.08,-0.54),D.add(A.root),Z.tail=A}if(J==="hedgehog"){K.clear(),Z.style="hamster",Z.baseHeight=0.34,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let Y=T8({id:"hedge_face",baseColor:"#c9b399",undercoatColor:"#9c8369",highlightColor:"#ebe0d2",seed:141},0.92),q=g8(4863269,0.78),H=g8(14602686,0.75),N=g8(14393510,0.7),X=new Y0;K.add(X),Z.torso=X,X.add(F0(0.36,Y,1.05,0.88,1.32));let D=new q8(0.042,0.28,6);for(let E=0;E<5;E++){let _=0.16-E*0.14,R=E===0||E===4?7:12;for(let L=0;L<R;L++){let A=(L/(R-1)-0.5)*Math.PI*1.05,M=new b(D,(L+E)%2===0?q:H),C=0.33-Math.abs(E-2)*0.025;M.position.set(Math.sin(A)*C,Math.cos(A)*C*0.85+0.05,_),M.rotation.z=-A,M.rotation.x=-0.58,M.castShadow=!0,X.add(M)}}let O=new Y0;O.position.set(0,0.02,0.44),X.add(O),Z.head=O;let V=new b(new q8(0.18,0.38,14),Y);V.rotation.x=Math.PI/2,V.position.set(0,-0.02,0.08),O.add(V);let F=F0(0.046,$,1,0.9,0.9);F.position.set(0,-0.01,0.27),O.add(F),t8(O,{x:0.115,y:0.06,z:0.06,radius:0.046,iris:"#16110e"});for(let E of[-1,1]){let _=F0(0.072,Y,0.9,1,0.38);_.position.set(E*0.16,0.14,-0.06),O.add(_),Z.ears.push(_)}let G=[[-0.2,-0.18,0.2],[0.2,-0.18,0.2],[-0.22,-0.18,-0.22],[0.22,-0.18,-0.22]];for(let[E,_,R]of G){let L=N9(0.09,0.08,0.056,0.042,Y,N,[1.25,0.5,1.45]);L.hip.position.set(E,_,R),X.add(L.hip),Z.legs.push(L)}}if(J==="hamster"){let Y=new b(new u8(0.46,0.035,8,22),new D8({color:16769126,transparent:!0,opacity:0.85}));Y.rotation.x=Math.PI/2,Y.position.y=-0.12,Y.visible=!1,K.add(Y),Z.flightHalo=Y}let U=k6(J);return Q.scale.setScalar(U.scale),K.position.y=Z.baseHeight,Z}function P6(J,{time:Q,speedRatio:K,isGrounded:Z,isFlying:$,isUnderwater:W,isBurrowed:U,attackTimer:Y,specialTimer:q,ragdollTimer:H=0,animalId:N}){let{bodyPivot:X,torso:D,head:O,legs:V,flippers:F,wings:G,tail:E,ears:_,cheeks:R,tongue:L,flightHalo:A,style:M,baseHeight:C}=J,f=Math.sin(Q*3.1)*0.022;if(D)D.scale.set(1+f,1+f*0.8,1);if(X.rotation.set(0,0,0),X.position.y=C,A)A.visible=$||W,A.rotation.z=Q*4,A.material.color.setHex(W?7272447:16769126);if(H>0){let v=Math.min(1,H);if(X.position.y=C*0.52+Math.abs(Math.sin(Q*8.5))*0.12*v,X.rotation.z=Math.PI/2*0.92+Math.sin(Q*11)*0.38*v,X.rotation.x=Math.cos(Q*9.2)*0.45*v,V.forEach((h,u)=>{h.hip.rotation.x=Math.sin(Q*13+u*1.7)*1.15,h.hip.rotation.z=Math.cos(Q*11+u)*0.65,h.knee.rotation.x=0.6+Math.sin(Q*15+u)*0.5}),G.forEach((h)=>{h.root.rotation.z=h.side*Math.sin(Q*10)*0.9}),E&&E.segments)E.segments.forEach((h,u)=>{h.rotation.y=Math.sin(Q*10+u)*0.55,h.rotation.x=Math.cos(Q*9+u)*0.35});if(O)O.rotation.z=Math.sin(Q*12)*0.5,O.rotation.x=0.35;return}V.forEach((v)=>{v.hip.rotation.z=0});let B=K>0.06,j=Q*(M==="hamster"?18:M==="rabbit"?11:10.5);if(q>0){if(N==="hamster"||N==="hedgehog"){X.rotation.x=Q*19,X.position.y=C+Math.abs(Math.sin(Q*19))*0.14;return}if(N==="seal"){if(X.position.y=C*0.65,X.rotation.x=0.08,O)O.rotation.x=-0.25;F.forEach((v,h)=>{v.rotation.y=(h===0?1:-1)*0.55});return}if(N==="cat")X.position.y=C*0.72}if(N==="hamster"&&$){X.position.y=C+Math.sin(Q*6)*0.12,X.rotation.x=0.25,V.forEach((v)=>{v.hip.rotation.x=1.1});return}if(Y>0){let v=Math.sin(Y/0.45*Math.PI);if(N==="otter")X.rotation.y=(1-Y/0.45)*Math.PI*2;else if(N==="red_panda"){if(X.rotation.x=-0.82*v,X.position.y=C+0.25*v,V[0]&&V[1])V[0].hip.rotation.x=-1.2*v+Math.sin(Q*32)*0.5,V[1].hip.rotation.x=-1.2*v-Math.sin(Q*32)*0.5}else if(N==="seal")X.position.y=C+0.35*v,X.rotation.z=Math.sin(Y*24)*0.45;else if(N==="hamster")R.forEach((h)=>h.scale.setScalar(1+0.48*v));else if(N==="snake"||N==="python"){if(X.position.y=C+0.25*v,X.position.z=0.48*v,O)O.rotation.x=-0.28*v}else if(N==="dragon"||N==="lion"){if(O)O.rotation.x=-0.35*v;X.position.y=C+0.16*v}else X.rotation.x=0.25*v,X.position.z=0.22*v}else X.position.z=0,R.forEach((v)=>v.scale.setScalar(1));if(M==="snake"){let v=B?W?11.5:10.5:2.6,h=B?0.42:0.14;if(O)O.rotation.y=Math.sin(Q*v)*(B?0.25:0.1),O.position.y=W?0.08+Math.sin(Q*5)*0.06:0.14;if(L){let u=Math.sin(Q*7.5)>0.55;L.visible=u,L.rotation.x=Math.sin(Q*34)*0.25}if(E&&E.segments)E.segments.forEach((u,y)=>{u.rotation.y=Math.sin(Q*v-y*0.62)*h,u.rotation.x=W?Math.cos(Q*6-y*0.5)*0.1:0});return}if(W&&(M==="otter"||M==="seal")){if(X.rotation.x=Math.sin(Q*6.5)*0.14,X.rotation.y+=Math.sin(Q*5.2)*0.12,O)O.rotation.y=-Math.sin(Q*5.2)*0.15;if(V.forEach((v,h)=>{v.hip.rotation.x=0.75+Math.sin(Q*7+h)*0.25,v.knee.rotation.x=0.3}),F.forEach((v,h)=>{v.rotation.z=(h===0?1:-1)*Math.sin(Q*6.5)*0.55,v.rotation.y=(h===0?-1:1)*0.35}),E)E.segments.forEach((v,h)=>{v.rotation.x=Math.sin(Q*8-h*0.7)*0.26,v.rotation.y=Math.cos(Q*5-h*0.6)*0.16});return}if(M==="dragon"){let v=$||!Z,h=v?7.8:2.2;if(G.forEach((u)=>{if(v)u.root.rotation.z=u.side*(Math.sin(Q*h)*0.88+0.25),u.root.rotation.y=0,u.outer.rotation.z=u.side*Math.sin(Q*h-0.65)*0.45;else u.root.rotation.z=u.side*0.55,u.root.rotation.y=u.side*-0.45,u.outer.rotation.z=u.side*-0.5}),v)X.position.y=C+Math.sin(Q*h)*0.16,X.rotation.x=0.14,V.forEach((u)=>{u.hip.rotation.x=0.75});else if(B){let u=[0,Math.PI,Math.PI*0.85,Math.PI*1.85];V.forEach((y,l)=>{y.hip.rotation.x=Math.sin(j+u[l])*0.68*Math.min(1,K)})}else V.forEach((u)=>{u.hip.rotation.x*=0.85});if(E&&E.segments)E.segments.forEach((u,y)=>{u.rotation.y=Math.sin(Q*3.8-y*0.5)*0.18});return}if(M==="bird"){let v=N==="hummingbird",h=$||!Z||v,u=v?36:h?11.5:2.2,y=v?0.72:h?0.95:0.06;if(G.forEach((l)=>{if(h){let n=Math.sin(Q*u)*y+0.18;l.root.rotation.z=l.side*n,l.root.rotation.y=0,l.outer.rotation.z=l.side*Math.sin(Q*u-0.7)*0.48}else l.root.rotation.z=l.side*-1.05,l.root.rotation.y=l.side*-0.42,l.outer.rotation.z=l.side*-0.35}),h)X.position.y=C+Math.sin(Q*u)*0.12,X.rotation.x=0.16,V.forEach((l)=>{l.hip.rotation.x=0.85});else if(B)X.position.y=C+Math.abs(Math.sin(j))*0.07,V.forEach((l,n)=>{let m=Math.sin(j+n*Math.PI);l.hip.rotation.x=m*0.65*Math.min(1,K),l.knee.rotation.x=Math.max(0,-m*0.5)});else V.forEach((l)=>{l.hip.rotation.x=0,l.knee.rotation.x=0});if(O)O.rotation.y=Math.sin(Q*1.9)*0.2;return}if(M==="seal"){if(B){let v=Math.sin(Q*9.5);if(X.position.y=C+Math.max(0,v)*0.16,X.rotation.x=Math.cos(Q*9.5)*0.18,F.forEach((h,u)=>{h.rotation.z=(u===0?1:-1)*(0.2+v*0.35),h.rotation.y=(u===0?-1:1)*(0.25+Math.cos(Q*9.5)*0.3)}),E)E.root.rotation.x=-v*0.22}else F.forEach((v,h)=>{v.rotation.z=(h===0?1:-1)*0.12,v.rotation.y=0});if(O)O.rotation.y=Math.sin(Q*1.6)*0.16,O.rotation.x=Math.sin(Q*2.2)*0.05;return}if(M==="rabbit"){if(B||!Z){let v=Math.sin(j);if(X.position.y=C+(Z?Math.max(0,v)*0.28*Math.min(1,K):0),X.rotation.x=-Math.cos(j)*0.25*Math.min(1,K),V.length===4)V[0].hip.rotation.x=v*0.7,V[1].hip.rotation.x=v*0.7,V[2].hip.rotation.x=-v*0.9,V[3].hip.rotation.x=-v*0.9}else V.forEach((v)=>{v.hip.rotation.x=0,v.knee.rotation.x=0});_.forEach((v,h)=>{v.rotation.x=-0.14+Math.sin(Q*3.5+h)*0.12-(B?0.35:0)});return}if(B){let v=Math.min(1.15,K)*(M==="hamster"?0.55:0.78),h=Math.abs(Math.sin(j))*(U?0.04:0.1)*Math.min(1,K);X.position.y+=h,X.rotation.x+=Math.sin(j)*0.07*Math.min(1,K);let u=[0,Math.PI,Math.PI*0.85,Math.PI*1.85];V.forEach((y,l)=>{let n=Math.sin(j+u[l]);y.hip.rotation.x=n*v,y.knee.rotation.x=Math.max(0,-Math.cos(j+u[l])*0.55*Math.min(1,K))})}else V.forEach((v)=>{v.hip.rotation.x*=0.8,v.knee.rotation.x*=0.8});if(E&&E.segments){let v=N==="dog"?9:3.2,h=N==="dog"?0.32:0.14;E.segments.forEach((u,y)=>{u.rotation.y=Math.sin(Q*v-y*0.55)*h,u.rotation.x=Math.cos(Q*2.4-y*0.4)*0.06})}if(O)O.rotation.y=Math.sin(Q*1.5)*0.1;_.forEach((v,h)=>{v.rotation.x=Math.sin(Q*4.2+h*2.1)*0.05})}var qJ=205,E9=-0.35;function $Y(J,Q){if(J>=-14.5&&J<=14.5&&Q>=-10.5&&Q<=8.5)return"house";if(J>v8(Q)+2)return"ocean";if(J>v8(Q)-10)return"beach";if(J>=-58&&J<=56&&Q>=-24&&Q<=42)return"neighborhood";if(Q<-18&&J>=10)return"snow";if(Q<-18&&J<10)return"forest";if(Q>38&&J<54)return"desert";if(J<-58&&Q<=38&&Q>=-18)return"forest";return"neighborhood"}function WY(J){switch(J){case"house":return"Owner's House";case"neighborhood":return"Little Streets";case"forest":return"Big Forest";case"snow":return"Snow Places";case"desert":return"Golden Desert";case"beach":return"Sandy Coast";case"ocean":return"Deep Ocean";default:return"Wildlands"}}function v8(J){return 72+Math.sin(J*0.024)*14+Math.cos(J*0.055)*6}function I8(J,Q){let K=Math.max(Math.abs(J)-46,Math.abs(Q-8)-28),Z=E8.clamp(K/24,0,1),$=v8(Q);if(J>$-10){let U=J-$;if(U>=0)return-0.35-Math.min(7.2,U*0.19+Math.sin(J*0.12)*0.35+Math.cos(Q*0.1)*0.35);else{let Y=(U+10)/10;return E8.lerp(0.35*Z,-0.3,Y)}}let W=0;if(J<18&&Q<-12){let U=E8.clamp((-12-Q)/26,0,1)*E8.clamp((18-J)/24,0,1);W+=U*(Math.sin(J*0.045)*Math.cos(Q*0.045)*3.2+Math.sin(J*0.11+Q*0.09)*0.9+1.2)}if(J>4&&Q<-14){let U=E8.clamp((-14-Q)/28,0,1)*E8.clamp((J-4)/26,0,1),Y=E8.clamp(($-14-J)/20,0,1);W+=U*Y*(3.5+Math.sin(J*0.05)*2.8+Math.cos(Q*0.06)*2.4+Math.sin((J+Q)*0.08)*1.1)}if(Q>34&&J<$-12){let U=E8.clamp((Q-34)/26,0,1),Y=E8.clamp(($-14-J)/22,0,1),q=Math.hypot(J+92,Q-118),H=q<18?-(1-q/18)*2.2:0;W+=U*Y*(1.8+Math.sin(J*0.055+Math.sin(Q*0.03)*2)*2.2+Math.cos(Q*0.04)*1.2)+H}return W*Z}function i5(J,Q){let K=I8(J,Q),Z=v8(Q),$=J>Z-2,W=Math.hypot(J+92,Q-118)<12.5;if(($||W)&&K<E9)return E9-K;return 0}function k9(J,Q,K,Z,$,W=4.5,U="wall"){J.push({minX:Q,maxX:K,minZ:Z,maxZ:$,height:W,tag:U})}function YY(J,Q=J){let K=[],Z=new Y0,$=[],W=[],U=[],Y=new t0(420,32,20),q=new R9({side:Z9,depthWrite:!1,uniforms:{topColor:{value:new d0(2980040)},horizonColor:{value:new d0(13428727)},bottomColor:{value:new d0(9157332)}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = h >= 0.0
          ? mix(horizonColor, topColor, pow(h, 0.55))
          : mix(horizonColor, bottomColor, clamp(-h * 3.0, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `}),H=new b(Y,q);Q.add(H);let N=new Y0,X=new Z0({color:16777215,roughness:0.96,metalness:0}),D=new t0(1,12,10);for(let z=0;z<28;z++){let p=new Y0,a=z/28*Math.PI*2,W0=50+z%5*38;p.position.set(Math.cos(a)*W0,58+z%4*9,Math.sin(a)*W0);for(let V0=0;V0<4;V0++){let A0=new b(D,X);A0.position.set((V0-1.5)*4.5,V0%2*1.4,(V0%3-1)*2.2),A0.scale.set(6.5+V0%2*2.5,3.2,4.8),p.add(A0)}N.add(p)}Q.add(N);let O=440,V=112,F=new z9(O,O,V,V);F.rotateX(-Math.PI/2);let G=F.attributes.position,E=new Float32Array(G.count*3),_=new d0;for(let z=0;z<G.count;z++){let p=G.getX(z),a=G.getZ(z),W0=I8(p,a);G.setY(z,W0);let V0=v8(a),A0=(Math.sin(p*0.17)*Math.cos(a*0.19)+1)*0.5;if(p>V0+2)_.setHex(W0<-3.5?7044988:13613450);else if(p>V0-11)_.setHex(15060372).lerp(new d0(14269566),A0*0.35);else if(a>36&&p<V0-11)if(Math.hypot(p+92,a-118)<14)_.setHex(6921806);else _.setHex(14923885).lerp(new d0(13603658),A0*0.45);else if(a<-18&&p>10){let h0=E8.clamp((p-10)/14,0,1)*E8.clamp((-18-a)/14,0,1);if(_.setHex(5606468).lerp(new d0(15660539),h0),h0>0.6)_.lerp(new d0(13886706),A0*0.25)}else if(a<-18||p<-55)_.setHex(3829298).lerp(new d0(5473342),A0*0.5);else _.setHex(6202184).lerp(new d0(7648598),A0*0.35);E[z*3]=_.r,E[z*3+1]=_.g,E[z*3+2]=_.b}F.setAttribute("color",new o8(E,3)),F.computeVertexNormals();let R=new Z0({vertexColors:!0,roughness:0.92,metalness:0.02}),L=new b(F,R);L.receiveShadow=!0,J.add(L);let A=q9("water");A.repeat.set(22,26);let M=new r8({map:A,color:2006212,roughness:0.14,metalness:0.08,transmission:0.25,transparent:!0,opacity:0.78,side:b8}),C=new z9(190,440,40,60);C.rotateX(-Math.PI/2);let f=new b(C,M);f.position.set(148,E9,0),f.receiveShadow=!0,J.add(f);let B=new b(new T9(12.5,28),M);B.rotation.x=-Math.PI/2,B.position.set(-92,E9,118),J.add(B);let k=new Y0;J.add(k);let j=q9("floor");j.repeat.set(7,5);let v=q9("wood"),h=q9("brick");h.repeat.set(4,2);let u=new b(new n0(28.4,0.24,18.4),new Z0({map:j,roughness:0.72}));u.position.set(0,0.08,-1),u.receiveShadow=!0,k.add(u);let y=new Z0({color:16051424,roughness:0.82}),l=new Z0({color:15656408,roughness:0.88}),n=new Z0({color:7030571,roughness:0.7}),m=new Z0({map:h,color:9388853,roughness:0.85});function G0(z,p,a,W0,V0=5.2,A0=0.48,h0=y){let u0=a-z,r0=W0-p,O8=Math.hypot(u0,r0),M8=(z+a)/2,X9=(p+W0)/2,d8=new b(new n0(O8,V0,A0),h0);d8.position.set(M8,V0/2+0.12,X9),d8.rotation.y=-Math.atan2(r0,u0),d8.castShadow=!0,d8.receiveShadow=!0,k.add(d8);let Y6=Math.min(z,a)-A0*0.65,BJ=Math.max(z,a)+A0*0.65,_Y=Math.min(p,W0)-A0*0.65,BY=Math.max(p,W0)+A0*0.65;k9(K,Y6,BJ,_Y,BY,V0,"house")}G0(-14,8,-2.2,8),G0(2.2,8,14,8),G0(-14,-10,4.5,-10),G0(9.5,-10,14,-10),G0(-14,-10,-14,1.5),G0(-14,4.5,-14,8),G0(14,-10,14,8),G0(-14,-1,-7.5,-1,4.6,0.32,l),G0(-3.5,-1,4.5,-1,4.6,0.32,l),G0(8.5,-1,14,-1,4.6,0.32,l),G0(0,-10,0,-5.5,4.6,0.32,l),G0(0,-2,0,2.2,4.6,0.32,l),G0(0,5.5,0,8,4.6,0.32,l);let I0=new Z0({map:v,roughness:0.78}),l0=new b(new n0(8,0.24,3.6),I0);l0.position.set(0,0.08,9.8),l0.receiveShadow=!0,k.add(l0);let c0=new b(new n0(8,0.24,3.4),I0);c0.position.set(7,0.08,-11.7),c0.receiveShadow=!0,k.add(c0);let Q0=new b(new n0(30.6,0.45,12.2),m);Q0.position.set(0,7.2,-5.8),Q0.rotation.x=0.42,Q0.castShadow=!0,Z.add(Q0);let D0=new b(new n0(30.6,0.45,12.2),m);D0.position.set(0,7.2,3.8),D0.rotation.x=-0.42,D0.castShadow=!0,Z.add(D0);let P0=new b(new n0(2,4.2,2),new Z0({map:h,roughness:0.9}));P0.position.set(-8.5,8.6,-4.5),P0.castShadow=!0,Z.add(P0),J.add(Z);function T0(z,p,a,W0,V0,A0,h0,u0=!1){let r0=new b(new n0(W0,V0,A0),new Z0({color:h0,roughness:0.72}));if(r0.position.set(z,p+V0/2,a),r0.castShadow=!0,r0.receiveShadow=!0,k.add(r0),u0)k9(K,z-W0/2,z+W0/2,a-A0/2,a+A0/2,V0,"furniture");return r0}let M0=new b(new n0(6.8,0.04,4.8),new Z0({color:11751997,roughness:0.95}));M0.position.set(-7.2,0.22,3.4),M0.receiveShadow=!0,k.add(M0),T0(-10.8,0.2,3.4,1.9,0.85,4.8,4154749,!0),T0(-11.5,0.8,3.4,0.55,1.1,4.8,3561581,!1),T0(-7.4,0.2,3.4,1.8,0.65,2.8,8147762,!0),T0(-2,0.2,3.4,1.1,0.9,3.4,5060390,!0),T0(-1.9,1.1,3.4,0.16,1.4,2.5,1448223,!1);let b0=new b(new u8(1.15,0.28,12,24),new Z0({color:14256714,roughness:0.92}));b0.rotation.x=Math.PI/2,b0.position.set(-5.8,0.36,6.2),k.add(b0);let K8=new b(new a0(1.05,1.05,0.18,22),new Z0({color:16047809,roughness:0.95}));K8.position.set(-5.8,0.28,6.2),k.add(K8),T0(12.8,0.2,3.5,1.6,1.4,7.6,14673128,!0),T0(12.6,0.2,0.4,1.7,3.2,1.8,13094870,!0),T0(6.8,0.2,3.8,3.6,1.15,2.2,9396797,!0);for(let z of[3.2,4.2]){let p=new b(new a0(0.32,0.38,0.2,16),new Z0({color:z<3.6?3901124:14046021,roughness:0.35}));p.position.set(z,0.3,6.8),k.add(p)}T0(-10.2,0.2,-5.8,4.8,0.85,3.8,6061214,!0),T0(-12.3,0.9,-5.8,0.5,1.5,3.8,7030056,!1),T0(-11.4,1.05,-6.7,0.8,0.32,1.2,16250094,!1),T0(-11.4,1.05,-4.9,0.8,0.32,1.2,16250094,!1),T0(-2.2,0.2,-8.8,3,1.6,1.3,7556143,!0),T0(12.2,0.2,-8.2,2,1,1.5,9265985,!0);for(let[z,p]of[[2.2,-8.4],[11.8,-2.5]]){let a=new b(new a0(0.45,0.34,0.7,12),new Z0({color:12082493,roughness:0.85}));a.position.set(z,0.55,p);let W0=new b(new t0(0.85,12,10),new Z0({color:4164155,roughness:0.85}));W0.position.set(z,1.35,p),k.add(a,W0)}let Q8=new Z0({map:v,roughness:0.82});function J0(z,p,a,W0){let V0=Math.hypot(a-z,W0-p),A0=new b(new n0(V0,1.85,0.26),Q8);A0.position.set((z+a)/2,0.92,(p+W0)/2),A0.rotation.y=-Math.atan2(W0-p,a-z),A0.castShadow=!0,A0.receiveShadow=!0,J.add(A0),k9(K,Math.min(z,a)-0.3,Math.max(z,a)+0.3,Math.min(p,W0)-0.3,Math.max(p,W0)+0.3,1.85,"fence")}J0(-24,-22,4,-22),J0(10,-22,24,-22),J0(-24,-22,-24,14),J0(24,-22,24,14),J0(-24,14,-5,14),J0(5,14,24,14);let N0=q9("asphalt");N0.repeat.set(22,2);let S=new Z0({map:N0,roughness:0.88}),m0=new Z0({color:13223614,roughness:0.86}),i0=new Z0({color:16043078,roughness:0.6}),H0=new Z0({color:16119280,roughness:0.7});function $0(z,p,a,W0,V0=!0){let A0=new b(new n0(V0?a:a+3.6,0.14,V0?W0+3.6:W0),m0);A0.position.set(z,0.05,p),A0.receiveShadow=!0,J.add(A0);let h0=new b(new n0(a,0.18,W0),S);h0.position.set(z,0.07,p),h0.receiveShadow=!0,J.add(h0);let u0=V0?a:W0,r0=Math.floor(u0/7);for(let O8=0;O8<r0;O8++){let M8=-u0/2+3.5+O8*7,X9=new b(new n0(V0?3.2:0.35,0.03,V0?0.35:3.2),i0);X9.position.set(V0?z+M8:z,0.17,V0?p:p+M8),J.add(X9)}}$0(4,26,128,9.2,!0),$0(-44,2,8.6,76,!1),$0(44,2,8.6,76,!1);for(let z=-3;z<=3;z++){let p=new b(new n0(0.65,0.04,7.6),H0);p.position.set(z*1.15,0.18,26),J.add(p)}let y0=new Z0({color:3093819,roughness:0.45,metalness:0.65}),E0=new Z0({color:16773572,emissive:16765557,emissiveIntensity:1.1});for(let z of[-34,-14,14,34,56]){let p=new b(new a0(0.14,0.18,6.2,8),y0);p.position.set(z,3.1,19.6),p.castShadow=!0;let a=new b(new t0(0.42,10,8),E0);a.position.set(z,6.3,19.6),J.add(p,a)}let s=[{x:-34,z:4,w:11,d:9,color:15127992,roof:4942466},{x:34,z:4,w:11,d:9,color:14279637,roof:8145466},{x:-18,z:39,w:12,d:9,color:15785937,roof:6050664},{x:18,z:39,w:12,d:9,color:15001811,roof:3894876}];for(let z of s){let p=new Y0;p.position.set(z.x,0,z.z);let a=new b(new n0(z.w,5.2,z.d),new Z0({color:z.color,roughness:0.85}));a.position.y=2.6,a.castShadow=!0,a.receiveShadow=!0;let W0=new b(new q8(Math.max(z.w,z.d)*0.78,3.8,4),new Z0({color:z.roof,roughness:0.82}));W0.position.y=7.1,W0.rotation.y=Math.PI/4,W0.castShadow=!0;let V0=new b(new n0(1.6,2.8,0.25),n);V0.position.set(0,1.4,z.z>26?-z.d/2:z.d/2),p.add(a,W0,V0),J.add(p),k9(K,z.x-z.w/2,z.x+z.w/2,z.z-z.d/2,z.z+z.d/2,6,"cottage")}let w=[{x:-24,z:23.2,rot:0,color:13189690},{x:24,z:28.8,rot:Math.PI,color:3569064},{x:-41.5,z:8,rot:Math.PI/2,color:4099160},{x:46.5,z:-8,rot:-Math.PI/2,color:14393392}],I=new Z0({color:1974308,roughness:0.8}),x=new Z0({color:9225182,roughness:0.15,metalness:0.2});for(let z of w){let p=new Y0;p.position.set(z.x,0.2,z.z),p.rotation.y=z.rot;let a=new b(new n0(4.4,1.05,2.15),new Z0({color:z.color,roughness:0.35,metalness:0.25}));a.position.y=0.82,a.castShadow=!0;let W0=new b(new n0(2.3,0.85,1.85),x);W0.position.set(-0.2,1.72,0),W0.castShadow=!0,p.add(a,W0);for(let h0 of[-1.35,1.35])for(let u0 of[-1.05,1.05]){let r0=new b(new a0(0.42,0.42,0.28,12),I);r0.rotation.x=Math.PI/2,r0.position.set(h0,0.42,u0),p.add(r0)}J.add(p);let V0=Math.abs(Math.cos(z.rot))>0.5?2.3:1.25,A0=Math.abs(Math.cos(z.rot))>0.5?1.25:2.3;k9(K,z.x-V0,z.x+V0,z.z-A0,z.z+A0,2.1,"car")}let e=new Z0({map:q9("bark"),roughness:0.92}),K0=new Z0({color:2513963,roughness:0.88}),t=new Z0({color:4160818,roughness:0.88}),k0=new Z0({color:14478325,roughness:0.82}),B0=new Z0({color:3964226,roughness:0.84}),z0=new Z0({color:7961983,roughness:0.92}),e0=new Z0({color:11885884,roughness:0.9}),L0=new r8({color:10281727,roughness:0.14,metalness:0.08,clearcoat:0.9}),o=1337,C0=()=>{return o=o*16807%2147483647,(o-1)/2147483646},O0=new y8,j0=[];for(let z=0;z<340&&j0.length<220;z++){let p=-188+C0()*192,a=-188+C0()*218;if(p>-52&&a>-26)continue;if(Math.hypot(p+118,a+128)<16)continue;if(Math.hypot(p+88,a+72)<9)continue;j0.push({x:p,z:a,scale:0.85+C0()*0.95,isOak:C0()>0.58})}let J8=j0.filter((z)=>!z.isOak).length,Y8=j0.filter((z)=>z.isOak).length,k8=new H9(new a0(0.32,0.55,5.4,8),e,J8),g=new H9(new q8(2.6,5.8,9),K0,J8),_0=new H9(new q8(1.9,4.8,9),K0,J8);k8.castShadow=g.castShadow=_0.castShadow=!0;let U0=new H9(new a0(0.45,0.72,5,8),e,Y8),q0=new H9(new F6(3.2,1),t,Y8);U0.castShadow=q0.castShadow=!0;let v0=0,f0=0;for(let z of j0){let p=I8(z.x,z.z);if(!z.isOak)O0.position.set(z.x,p+2.5*z.scale,z.z),O0.scale.setScalar(z.scale),O0.rotation.set(0,C0()*Math.PI,0),O0.updateMatrix(),k8.setMatrixAt(v0,O0.matrix),O0.position.set(z.x,p+6*z.scale,z.z),O0.updateMatrix(),g.setMatrixAt(v0,O0.matrix),O0.position.set(z.x,p+9.2*z.scale,z.z),O0.updateMatrix(),_0.setMatrixAt(v0,O0.matrix),v0++;else O0.position.set(z.x,p+2.3*z.scale,z.z),O0.scale.setScalar(z.scale),O0.rotation.set(0,C0()*Math.PI,0),O0.updateMatrix(),U0.setMatrixAt(f0,O0.matrix),O0.position.set(z.x,p+6.2*z.scale,z.z),O0.scale.set(z.scale*1.15,z.scale*0.9,z.scale*1.15),O0.updateMatrix(),q0.setMatrixAt(f0,O0.matrix),f0++;k9(K,z.x-0.55*z.scale,z.x+0.55*z.scale,z.z-0.55*z.scale,z.z+0.55*z.scale,8,"tree")}J.add(k8,g,_0,U0,q0);let Z8=[];for(let z=0;z<160&&Z8.length<95;z++){let p=18+C0()*145,a=-188+C0()*158;if(p>v8(a)-16)continue;if(Math.hypot(p-62,a+96)<12)continue;Z8.push({x:p,z:a,scale:0.8+C0()*0.95})}let S8=new H9(new a0(0.3,0.5,4.8,8),e,Z8.length),x8=new H9(new q8(2.5,6.2,9),K0,Z8.length),F8=new H9(new q8(2,4.2,9),k0,Z8.length);S8.castShadow=x8.castShadow=F8.castShadow=!0,Z8.forEach((z,p)=>{let a=I8(z.x,z.z);O0.position.set(z.x,a+2.2*z.scale,z.z),O0.scale.setScalar(z.scale),O0.rotation.set(0,C0()*Math.PI,0),O0.updateMatrix(),S8.setMatrixAt(p,O0.matrix),O0.position.set(z.x,a+5.8*z.scale,z.z),O0.updateMatrix(),x8.setMatrixAt(p,O0.matrix),O0.position.set(z.x,a+7.4*z.scale,z.z),O0.updateMatrix(),F8.setMatrixAt(p,O0.matrix),k9(K,z.x-0.5*z.scale,z.x+0.5*z.scale,z.z-0.5*z.scale,z.z+0.5*z.scale,7,"tree")}),J.add(S8,x8,F8);for(let z=0;z<24;z++){let p=26+C0()*115,a=-170+C0()*135;if(p>v8(a)-18)continue;let W0=I8(p,a),V0=new b(new W9(1.1+C0()*1.4,0),L0);V0.scale.set(0.8,1.9,0.8),V0.position.set(p,W0+1.4,a),V0.rotation.set((C0()-0.5)*0.3,C0()*Math.PI,(C0()-0.5)*0.3),V0.castShadow=!0,J.add(V0)}{let a=I8(62,-96),W0=new Y0;W0.position.set(62,a,-96);let V0=new b(new n0(9,4.6,7.5),new Z0({map:v,roughness:0.88}));V0.position.y=2.3,V0.castShadow=!0;let A0=new b(new q8(7.2,3.6,4),k0);A0.position.y=6.3,A0.rotation.y=Math.PI/4,A0.castShadow=!0,W0.add(V0,A0),J.add(W0),k9(K,57.4,66.6,-99.8,-92.2,5.5,"cabin");let h0=54.5,u0=-90.5,r0=I8(h0,u0),O8=new Y0;O8.position.set(h0,r0,u0);let M8=new b(new t0(1.05,14,12),k0);M8.position.y=0.9;let X9=new b(new t0(0.75,14,12),k0);X9.position.y=2.25;let d8=new b(new t0(0.52,14,12),k0);d8.position.y=3.28;let Y6=new b(new q8(0.11,0.55,8),new Z0({color:15231770}));Y6.rotation.x=Math.PI/2,Y6.position.set(0,3.28,0.62),O8.add(M8,X9,d8,Y6),J.add(O8)}let e8=[];for(let z=0;z<140&&e8.length<75;z++){let p=-182+C0()*224,a=54+C0()*130;if(p>v8(a)-18)continue;if(Math.hypot(p+92,a-118)<18)continue;e8.push({x:p,z:a,scale:0.75+C0()*0.85,rot:C0()*Math.PI*2})}let U9=new H9(new m8(0.45,3.8,6,10),B0,e8.length),T6=new H9(new m8(0.3,1.35,5,8),B0,e8.length),L9=new H9(new m8(0.28,1.15,5,8),B0,e8.length);U9.castShadow=T6.castShadow=L9.castShadow=!0,e8.forEach((z,p)=>{let a=I8(z.x,z.z);O0.position.set(z.x,a+2.2*z.scale,z.z),O0.scale.setScalar(z.scale),O0.rotation.set(0,z.rot,0),O0.updateMatrix(),U9.setMatrixAt(p,O0.matrix);let W0=Math.cos(z.rot),V0=Math.sin(z.rot);O0.position.set(z.x+W0*0.75*z.scale,a+2.6*z.scale,z.z-V0*0.75*z.scale),O0.rotation.set(0,z.rot,-0.45),O0.updateMatrix(),T6.setMatrixAt(p,O0.matrix),O0.position.set(z.x-W0*0.75*z.scale,a+2.1*z.scale,z.z+V0*0.75*z.scale),O0.rotation.set(0,z.rot,0.48),O0.updateMatrix(),L9.setMatrixAt(p,O0.matrix),k9(K,z.x-0.55*z.scale,z.x+0.55*z.scale,z.z-0.55*z.scale,z.z+0.55*z.scale,4.5,"cactus")}),J.add(U9,T6,L9);let DJ=[{x:-138,z:92,rx:14,h:12,rz:10},{x:-56,z:148,rx:12,h:10,rz:11},{x:-152,z:158,rx:16,h:14,rz:12}];for(let z of DJ){let p=I8(z.x,z.z),a=new b(new a0(z.rx*0.72,z.rx,z.h,8),e0);a.position.set(z.x,p+z.h/2-1,z.z),a.castShadow=!0,a.receiveShadow=!0,J.add(a),k9(K,z.x-z.rx*0.8,z.x+z.rx*0.8,z.z-z.rz*0.8,z.z+z.rz*0.8,z.h,"mesa")}{let a=I8(-76,114),W0=new b(new u8(6.8,1.55,10,22,Math.PI),e0);W0.position.set(-76,a+0.4,114),W0.rotation.y=0.55,W0.castShadow=!0,J.add(W0)}for(let z=0;z<8;z++){let p=z/8*Math.PI*2,a=-92+Math.cos(p)*14.5,W0=118+Math.sin(p)*14.5,V0=I8(a,W0),A0=new Y0;A0.position.set(a,V0,W0);let h0=new b(new a0(0.28,0.45,7.2,8),e);h0.position.y=3.5,h0.rotation.z=0.14,h0.castShadow=!0,A0.add(h0);for(let u0=0;u0<6;u0++){let r0=new b(new t0(0.75,8,6),t);r0.scale.set(3.2,0.22,0.85);let O8=u0/6*Math.PI*2;r0.position.set(0.45+Math.cos(O8)*1.9,6.8,Math.sin(O8)*1.9),r0.rotation.y=-O8,r0.rotation.z=-0.35,A0.add(r0)}J.add(A0)}{let z=v8(26)-4,p=28,a=new b(new n0(28,0.35,5.2),I0);a.position.set(z+14,1.3,26),a.castShadow=!0,a.receiveShadow=!0,J.add(a);for(let W0=0;W0<6;W0++){let V0=z+2+W0*4.8;for(let A0 of[23.8,28.2]){let h0=new b(new a0(0.24,0.26,6.5,8),e);h0.position.set(V0,-1.6,A0),J.add(h0)}}}{let z=v8(-24)-8,p=-24,a=I8(z,-24),W0=new Y0;W0.position.set(z,a,-24);for(let h0=0;h0<5;h0++){let u0=new b(new a0(2.2-h0*0.22,2.42-h0*0.22,3.2,16),new Z0({color:h0%2===0?16119282:13187890,roughness:0.75}));u0.position.y=1.6+h0*3.2,u0.castShadow=!0,W0.add(u0)}let V0=new b(new a0(1.15,1.15,2.2,14),E0);V0.position.y=17.1;let A0=new b(new q8(1.6,2.1,14),new Z0({color:2765112}));A0.position.y=19.2,W0.add(V0,A0),J.add(W0),k9(K,z-2.6,z+2.6,-26.6,-21.4,18,"lighthouse")}let OJ=[14700355,3574217,15709237,3778682];for(let z=0;z<6;z++){let p=8+z*16,a=v8(p)-6.5,W0=I8(a,p),V0=new b(new a0(0.08,0.08,3.2,8),n);V0.position.set(a,W0+1.6,p);let A0=new b(new q8(2.2,0.85,12),new Z0({color:OJ[z%OJ.length],roughness:0.8}));A0.position.set(a,W0+3.1,p),A0.castShadow=!0,J.add(V0,A0)}let VJ=[15885183,15900491,12084960,4575669,16240980];for(let z=0;z<65;z++){let p=-120+C0()*240,a=v8(p)+12+C0()*68,W0=I8(a,p),V0=VJ[z%VJ.length],A0=new b(new F6(0.75+C0()*1.15,0),new Z0({color:V0,roughness:0.72}));A0.scale.set(1.1,1.45,1),A0.position.set(a,W0+0.55,p),J.add(A0)}let z6=new Z0({color:2525788,roughness:0.82});for(let z=0;z<55;z++){let p=-110+C0()*220,a=v8(p)+14+C0()*58,W0=I8(a,p),V0=new b(new a0(0.08,0.14,3.6+C0()*2.4,6),z6);V0.position.set(a,W0+2,p),J.add(V0)}{let a=I8(112,24),W0=new Y0;W0.position.set(112,a+0.55,24);let V0=new b(new n0(2.4,1.2,1.5),I0),A0=new b(new t0(0.85,10,8),new Z0({color:16765509,emissive:10052864,emissiveIntensity:0.4,metalness:0.7,roughness:0.2}));A0.scale.set(1.1,0.55,0.7),A0.position.y=0.65,W0.add(V0,A0),J.add(W0)}let RJ=[16747576,4114152,16769090,15883384,7397512];for(let z=0;z<28;z++){let p=new Y0,a=new Z0({color:RJ[z%RJ.length],roughness:0.35,metalness:0.15}),W0=new b(new t0(0.32,10,8),a);W0.scale.set(0.55,0.85,1.7);let V0=new b(new q8(0.28,0.45,5),a);V0.rotation.x=Math.PI/2,V0.position.z=-0.58,p.add(W0,V0);let A0=-70+z%7*24,h0=v8(A0)+22+z%4*14,u0=5+z%5*2.5,r0=-2.2-z%4*1.1;J.add(p),$.push({mesh:p,centerX:h0,centerZ:A0,radius:u0,depth:r0,speed:0.45+z%5*0.16,phase:z*1.1})}for(let z=0;z<45;z++){let p=-175+C0()*235,a=-175+C0()*340;if(p>-52&&p<54&&a>-24&&a<44)continue;if(p>v8(a)-4)continue;let W0=I8(p,a),V0=0.8+C0()*1.7,A0=new b(new F6(V0,0),z0);A0.scale.set(1.2,0.72,1),A0.position.set(p,W0+V0*0.45,a),A0.rotation.set(C0(),C0(),C0()),A0.castShadow=!0,A0.receiveShadow=!0,J.add(A0)}let W6=new T(-118,I8(-118,-128),-128),S9=new Y0;S9.position.copy(W6);let FJ=new Z0({color:9407102,roughness:0.85});for(let z of[-1,1]){let p=new b(new a0(0.9,1.25,8.5,10),FJ);p.position.set(z*4.5,4.25,0),p.castShadow=!0,S9.add(p)}let LJ=new b(new u8(4.5,0.85,10,24,Math.PI),FJ);LJ.position.set(0,8,0),LJ.castShadow=!0,S9.add(LJ);let Q7=new D8({color:5173936,transparent:!0,opacity:0.14,side:b8}),K7=new b(new T9(4.2,24),Q7);K7.position.set(0,4.6,0),S9.add(K7);let _J=new b(new a0(0.55,2.2,70,12,1,!0),new D8({color:16769642,transparent:!0,opacity:0,side:b8,depthWrite:!1}));_J.position.set(0,35,0),S9.add(_J),J.add(S9);let AQ=[{id:"street",label:"Little Street Key",biome:"Little Streets",x:30,z:26,underwater:!1},{id:"forest",label:"Big Forest Relic",biome:"Big Forest",x:-88,z:-72,underwater:!1},{id:"snow",label:"Snow Peak Crystal",biome:"Snow Places",x:64,z:-84,underwater:!1},{id:"desert",label:"Desert Oasis Emblem",biome:"Golden Desert",x:-86,z:105,underwater:!1},{id:"ocean",label:"Sunken Ocean Pearl (Aquatic Only!)",biome:"Deep Ocean",x:112,z:24,underwater:!0}],Z7=new Z0({color:16766533,emissive:14254592,emissiveIntensity:0.55,metalness:0.78,roughness:0.2}),P=new r8({color:10418175,emissive:2009289,emissiveIntensity:0.65,roughness:0.08,clearcoat:1}),d=AQ.map((z)=>{let p=new Y0,a=I8(z.x,z.z)+(z.underwater?1.8:1.65);p.position.set(z.x,a,z.z);let W0=new b(z.underwater?new t0(0.68,18,14):new W9(0.75,0),z.underwater?P:Z7),V0=new b(new u8(1.12,0.09,8,24),z.underwater?P:Z7),A0=new b(new a0(0.16,0.55,16,10,1,!0),new D8({color:z.underwater?6483711:16768870,transparent:!0,opacity:0.24,side:b8,depthWrite:!1}));A0.position.y=8,p.add(W0,V0,A0),J.add(p);let h0={...z,mesh:p,core:W0,ring:V0,baseY:a,collected:!1};return W.push(h0),h0}),i=new Y0,r=q9("soil");r.repeat.set(5,3);let c=new Z0({map:r,color:7228208,roughness:0.96,side:Z9}),R0=new b(new t0(6.8,20,14),c);R0.scale.set(1.1,0.72,1.1),i.add(R0);let w0=new b(new T9(6.8,20),new Z0({map:r,color:4927774,roughness:0.98}));w0.rotation.x=-Math.PI/2,w0.position.y=-0.05,i.add(w0);let x0=new Z0({color:8871740,roughness:0.9});for(let z=0;z<12;z++){let p=z/12*Math.PI*2,a=new b(new a0(0.06,0.14,2.8,6),x0);a.position.set(Math.cos(p)*4.5,2.4,Math.sin(p)*4.5),a.rotation.z=Math.cos(p)*0.45,i.add(a)}let p0=new EQ(16764808,2.2,15);p0.position.set(0,2.2,0),i.add(p0),i.visible=!1,Q.add(i);let $8=new Z0({map:r,color:6045222,roughness:0.98}),W8=new D8({color:1708040});function s0(z,p){let a=I8(z,p),W0=new Y0;W0.position.set(z,a,p);let V0=new b(new u8(0.88,0.34,8,16),$8);V0.rotation.x=Math.PI/2,V0.position.y=0.12;let A0=new b(new T9(0.76,14),W8);if(A0.rotation.x=-Math.PI/2,A0.position.y=0.08,W0.add(V0,A0),J.add(W0),U.push(W0),U.length>24){let h0=U.shift();J.remove(h0)}}let G8=320,V8=new Float32Array(G8*3);for(let z=0;z<G8;z++)V8[z*3]=(Math.random()-0.5)*65,V8[z*3+1]=Math.random()*26,V8[z*3+2]=(Math.random()-0.5)*65;let f8=new h8;f8.setAttribute("position",new o8(V8,3));let w8=new KJ(f8,new V6({color:16777215,size:0.32,transparent:!0,opacity:0.85}));w8.visible=!1,J.add(w8);function L8(z,p,a,W0,V0){A.offset.x=p*0.035,A.offset.y=Math.sin(p*0.35)*0.08,N.rotation.y=p*0.004;let A0=a.x>=-14.8&&a.x<=14.8&&a.z>=-10.8&&a.z<=8.8&&a.y<5.6;Z.visible=!A0;for(let u0 of $){let r0=p*u0.speed+u0.phase,O8=u0.centerX+Math.cos(r0)*u0.radius,M8=u0.centerZ+Math.sin(r0)*u0.radius;u0.mesh.position.set(O8,u0.depth+Math.sin(p*2+u0.phase)*0.3,M8),u0.mesh.rotation.y=-r0}for(let u0 of W){if(u0.collected)continue;u0.mesh.position.y=u0.baseY+Math.sin(p*2.6+u0.x)*0.3,u0.core.rotation.y=p*1.8,u0.ring.rotation.x=p*1.2,u0.ring.rotation.y=p*0.9}Q7.opacity=V0?0.55+Math.sin(p*4)*0.16:0.12,_J.material.opacity=V0?0.3+Math.sin(p*3)*0.08:0;let h0=$Y(a.x,a.z)==="snow"&&!W0;if(w8.visible=h0,h0){w8.position.set(a.x,Math.max(0,a.y-2),a.z);let u0=f8.attributes.position.array;for(let r0=0;r0<G8;r0++)if(u0[r0*3+1]-=z*3.8,u0[r0*3]+=Math.sin(p+r0)*z*0.7,u0[r0*3+1]<0)u0[r0*3+1]=26;f8.attributes.position.needsUpdate=!0}if(i.visible=W0,W0)i.position.set(a.x,a.y,a.z)}function o0(z,p,a){z.x=E8.clamp(z.x,-qJ,qJ),z.z=E8.clamp(z.z,-qJ,qJ);for(let W0 of K){if(z.y>W0.height+0.35)continue;if(a&&(W0.tag==="fence"||W0.tag==="furniture"||W0.tag==="car"||W0.tag==="cactus"||W0.tag==="house"))continue;let V0=E8.clamp(z.x,W0.minX,W0.maxX),A0=E8.clamp(z.z,W0.minZ,W0.maxZ),h0=z.x-V0,u0=z.z-A0,r0=h0*h0+u0*u0;if(r0<p*p){let O8=Math.sqrt(r0);if(O8>0.0001){let M8=p-O8;z.x+=h0/O8*M8,z.z+=u0/O8*M8}else{let M8=Math.abs(z.x-W0.minX),X9=Math.abs(W0.maxX-z.x),d8=Math.abs(z.z-W0.minZ),Y6=Math.abs(W0.maxZ-z.z),BJ=Math.min(M8,X9,d8,Y6);if(BJ===M8)z.x=W0.minX-p;else if(BJ===X9)z.x=W0.maxX+p;else if(BJ===d8)z.z=W0.minZ-p;else z.z=W0.maxZ+p}}}}return{colliders:K,tokens:d,sanctuaryPos:W6,cottages:s,spawnBurrowMound:s0,resolveCollisions:o0,update:L8,getTerrainHeight:I8,getWaterDepthAt:i5,getBiomeAt:$Y,getCoastlineX:v8}}var z8={minX:12,maxX:46,minZ:54,maxZ:86,enclosureMinX:22,enclosureMaxX:36,enclosureMinZ:64,enclosureMaxZ:76,dropPos:new T(29,0.5,70),exitPos:new T(29,0.5,53)};function NJ(J,Q){return J>=z8.minX&&J<=z8.maxX&&Q>=z8.minZ&&Q<=z8.maxZ}function UY(J,Q,K,Z,$,W=J){let U=q9("wood"),Y=Q.colliders,q=new Y0;J.add(q);let H=new Z0({color:10198684,roughness:0.88}),N=new Z0({color:2896440,roughness:0.42,metalness:0.72}),X=new Z0({color:14273464,roughness:0.85}),D=new Z0({color:2911817,roughness:0.78}),O=I8(29,70),V=new b(new n0(34.5,0.25,32.5),H);V.position.set(29,O+0.06,70),V.receiveShadow=!0,q.add(V);let F=new b(new n0(13.6,0.28,11.6),new Z0({color:6461000,roughness:0.94}));F.position.set(29,O+0.09,70),F.receiveShadow=!0,q.add(F);for(let H0 of[-1,1]){let $0=new b(new n0(1.4,5.6,1.4),X);$0.position.set(29+H0*4.2,O+2.8,54),$0.castShadow=!0,q.add($0)}let G=new b(new n0(10.2,1.4,0.9),D);G.position.set(29,O+5.8,54),G.castShadow=!0,q.add(G);function E(H0,$0,y0,E0,s=3.8,w=!1,I="zoo_wall"){let x=Math.hypot(y0-H0,E0-$0),e=(H0+y0)/2,K0=($0+E0)/2,t=-Math.atan2(E0-$0,y0-H0);if(w){let k0=new Y0;k0.position.set(e,O,K0),k0.rotation.y=t;let B0=new b(new n0(x,0.16,0.16),N);B0.position.y=s;let z0=new b(new n0(x,0.24,0.22),H);z0.position.y=0.12,k0.add(B0,z0);let e0=Math.max(2,Math.floor(x/0.85));for(let L0=0;L0<=e0;L0++){let o=-x/2+L0/e0*x,C0=new b(new a0(0.055,0.055,s,6),N);C0.position.set(o,s/2,0),C0.castShadow=!0,k0.add(C0)}q.add(k0)}else{let k0=new b(new n0(x,s,0.65),X);k0.position.set(e,O+s/2,K0),k0.rotation.y=t,k0.castShadow=!0,k0.receiveShadow=!0,q.add(k0)}Y.push({minX:Math.min(H0,y0)-0.38,maxX:Math.max(H0,y0)+0.38,minZ:Math.min($0,E0)-0.38,maxZ:Math.max($0,E0)+0.38,height:s,tag:I})}E(12,54,25.2,54,4.2,!1,"zoo_wall"),E(32.8,54,46,54,4.2,!1,"zoo_wall"),E(12,86,46,86,4.2,!1,"zoo_wall"),E(12,54,12,86,4.2,!1,"zoo_wall"),E(46,54,46,86,4.2,!1,"zoo_wall"),E(22,64,27.3,64,2.3,!0,"fence"),E(30.7,64,36,64,2.3,!0,"fence"),E(22,76,36,76,2.3,!0,"fence"),E(22,64,22,76,2.3,!0,"fence"),E(36,64,36,76,2.3,!0,"fence");let _=new b(new n0(3.2,2.2,0.24),new Z0({map:U,color:11893565,roughness:0.8}));_.position.set(29,O+1.15,64),_.castShadow=!0,q.add(_);let R={minX:27.3,maxX:30.7,minZ:63.7,maxZ:64.3,height:2.2,tag:"fence"};Y.push(R);let L=!1;function A(H0){L=H0,_.visible=!H0,R.height=H0?-10:2.2}let M=[],C=[{x:15.5,z:57.5,sweepCenterX:24,sweepCenterZ:60.5,sweepAmpX:7.5,sweepAmpZ:3.5,speed:0.85,phase:0},{x:42.5,z:57.5,sweepCenterX:34,sweepCenterZ:60.5,sweepAmpX:7.5,sweepAmpZ:3.5,speed:0.78,phase:2.4},{x:29,z:82.5,sweepCenterX:29,sweepCenterZ:79.5,sweepAmpX:11.5,sweepAmpZ:2.6,speed:0.92,phase:1.2}],f=new D8({color:16773258,transparent:!0,opacity:0.22,side:b8,depthWrite:!1}),B=new D8({color:16771430,transparent:!0,opacity:0.48,depthWrite:!1}),k=new Z0({color:16777215,emissive:16770672,emissiveIntensity:1.8});for(let H0 of C){let $0=new Y0;$0.position.set(H0.x,O,H0.z);for(let x of[-0.9,0.9])for(let e of[-0.9,0.9]){let K0=new b(new a0(0.11,0.14,7.6,6),N);K0.position.set(x,3.8,e),K0.castShadow=!0,$0.add(K0)}let y0=new b(new n0(2.6,0.3,2.6),N);y0.position.y=7.6,$0.add(y0);let E0=new b(new a0(0.42,0.55,0.9,10),k);E0.position.y=8.2,$0.add(E0),q.add($0);let s=new q8(3.8,1,18,1,!0);s.translate(0,-0.5,0),s.rotateX(-Math.PI/2);let w=new b(s,f.clone());w.position.set(H0.x,O+8.2,H0.z),J.add(w);let I=new b(new T9(3.7,24),B.clone());I.rotation.x=-Math.PI/2,I.position.set(H0.sweepCenterX,O+0.24,H0.sweepCenterZ),J.add(I),M.push({...H0,origin:new T(H0.x,O+8.2,H0.z),target:new T(H0.sweepCenterX,O+0.24,H0.sweepCenterZ),radius:3.65,beamMesh:w,spotDisc:I,head:E0})}let j=[];function v(H0){let $0=new Y0,y0=new D8({color:1118481});if(H0==="mouse"||H0==="vole"){let s=new Z0({color:H0==="vole"?14541803:9404012,roughness:0.92}),w=new Z0({color:15114667,roughness:0.7}),I=new b(new t0(0.22,12,10),s);I.scale.set(0.85,0.78,1.35),I.position.y=0.2,I.castShadow=!0;let x=new b(new t0(0.14,10,8),s);x.scale.set(0.9,0.85,1.25),x.position.set(0,0.24,0.26);let e=new b(new t0(0.035,8,6),w);e.position.set(0,0.23,0.43);for(let t of[-1,1]){let k0=new b(new t0(0.07,8,6),w);k0.scale.set(1,1,0.35),k0.position.set(t*0.11,0.35,0.2);let B0=new b(new t0(0.025,6,6),y0);B0.position.set(t*0.075,0.27,0.35),$0.add(k0,B0)}let K0=new b(new a0(0.015,0.025,0.48,6),w);K0.rotation.x=Math.PI/2-0.15,K0.position.set(0,0.16,-0.45),$0.add(I,x,e,K0)}else if(H0==="lizard"){let E0=new Z0({color:7252047,roughness:0.6}),s=new Z0({color:14264385,roughness:0.7}),w=new b(new m8(0.12,0.42,6,10),E0);w.rotation.x=Math.PI/2,w.position.y=0.14,w.castShadow=!0;let I=new b(new q8(0.12,0.26,8),s);I.rotation.x=Math.PI/2,I.position.set(0,0.16,0.4);let x=new b(new q8(0.08,0.65,7),E0);x.rotation.x=-Math.PI/2,x.position.set(0,0.12,-0.55),$0.add(w,I,x);for(let e of[-1,1])for(let K0 of[-0.14,0.14]){let t=new b(new m8(0.03,0.16,4,6),E0);t.rotation.z=e*1.1,t.position.set(e*0.16,0.09,K0),$0.add(t)}}else if(H0==="crab"){let E0=new Z0({color:14240564,roughness:0.45}),s=new b(new t0(0.24,12,10),E0);s.scale.set(1.25,0.55,0.95),s.position.y=0.18,s.castShadow=!0,$0.add(s);for(let w of[-1,1]){let I=new b(new t0(0.1,8,6),E0);I.scale.set(0.85,0.7,1.35),I.position.set(w*0.28,0.2,0.24);let x=new b(new t0(0.03,6,6),y0);x.position.set(w*0.11,0.34,0.18),$0.add(I,x)}}else{let E0=new Z0({color:10904370,roughness:0.9}),s=new Z0({color:15127740,roughness:0.92}),w=new b(new m8(0.16,0.28,6,10),E0);w.rotation.x=Math.PI/2,w.position.y=0.25,w.castShadow=!0;let I=new b(new t0(0.13,10,8),E0);I.position.set(0,0.34,0.28);let x=new b(new t0(0.15,10,8),s);x.scale.set(0.8,1.85,0.9),x.position.set(0,0.48,-0.28),x.rotation.x=-0.35,$0.add(w,I,x)}return $0}[{kind:"mouse",x:-16,z:-14},{kind:"mouse",x:16,z:16},{kind:"squirrel",x:-28,z:-16},{kind:"squirrel",x:-58,z:-48},{kind:"squirrel",x:-96,z:-60},{kind:"squirrel",x:-128,z:-92},{kind:"mouse",x:-72,z:-106},{kind:"squirrel",x:-45,z:-85},{kind:"vole",x:42,z:-55},{kind:"vole",x:75,z:-72},{kind:"vole",x:54,z:-115},{kind:"vole",x:92,z:-102},{kind:"lizard",x:-55,z:75},{kind:"lizard",x:-88,z:96},{kind:"lizard",x:-115,z:122},{kind:"lizard",x:-65,z:132},{kind:"crab",x:v8(10)-5,z:10},{kind:"crab",x:v8(42)-5,z:42},{kind:"crab",x:v8(-14)-5,z:-14},{kind:"crab",x:v8(68)-5,z:68}].forEach((H0,$0)=>{let y0=v(H0.kind),E0=I8(H0.x,H0.z);y0.position.set(H0.x,E0,H0.z),J.add(y0),j.push({id:$0,kind:H0.kind,mesh:y0,home:new T(H0.x,E0,H0.z),pos:new T(H0.x,E0,H0.z),angle:$0*1.4,speed:H0.kind==="lizard"?5.8:H0.kind==="squirrel"?5.2:4.2,alive:!0,respawnTimer:0,wanderTimer:1+$0%3})});let u=new Y0;W.add(u);let y=new b(new t0(12,18,14),new D8({color:16773288})),l=new b(new t0(9.5,18,14),new D8({color:15134463}));u.add(y,l);let n=450,m=new Float32Array(n*3);for(let H0=0;H0<n;H0++){let $0=Math.random()*Math.PI*2,y0=Math.acos(0.15+Math.random()*0.85),E0=340;m[H0*3]=340*Math.sin(y0)*Math.cos($0),m[H0*3+1]=340*Math.cos(y0),m[H0*3+2]=340*Math.sin(y0)*Math.sin($0)}let G0=new h8;G0.setAttribute("position",new o8(m,3));let I0=new V6({color:16777215,size:2.2,transparent:!0,opacity:0}),l0=new KJ(G0,I0);W.add(l0);let c0=null;W.traverse((H0)=>{if(H0.isMesh&&H0.material&&H0.material.uniforms&&H0.material.uniforms.topColor)c0=H0.material});let Q0=new d0(2652361),D0=new d0(13494520),P0=new d0(3817594),T0=new d0(15895890),M0=new d0(593956),b0=new d0(1780042),K8=new d0,Q8=new d0,J0=new d0,N0=0.16,S=95,m0=0;function i0(H0,$0,y0,E0,s,w=!1,I=!0){if(!w)N0=(N0+H0/S)%1,m0+=H0;let x=N0*Math.PI*2,e=Math.sin(x),K0=Math.cos(x);y.position.set(K0*260,e*240,-90),l.position.set(-K0*260,-e*240,90),y.visible=e>-0.15,l.visible=e<0.2;let t=E8.clamp((e+0.18)/0.55,0,1),k0=Math.exp(-Math.pow(e/0.22,2)),B0=1-t;if(K8.copy(M0).lerp(Q0,t),K8.lerp(P0,k0*0.55),Q8.copy(b0).lerp(D0,t),Q8.lerp(T0,k0*0.85),c0)c0.uniforms.topColor.value.copy(K8),c0.uniforms.horizonColor.value.copy(Q8),c0.uniforms.bottomColor.value.copy(Q8).multiplyScalar(0.75);if(I0.opacity=E8.clamp((B0-0.35)*1.4,0,0.95),l0.rotation.y=m0*0.004,e>=-0.05)K.position.set(K0*90,Math.max(18,e*110),40),K.color.setHex(16774365).lerp(new d0(16751705),k0*0.7),K.intensity=0.5+t*1.45;else K.position.set(-K0*85,Math.max(22,-e*100),-35),K.color.setHex(8956646),K.intensity=0.55;Z.intensity=0.32+t*0.55,$.intensity=0.22+t*0.16,J0.copy(Q8);let z0="☀️ Day";if(e<-0.12)z0="\uD83C\uDF19 Night";else if(e<0.22&&K0>0)z0="\uD83C\uDF05 Dawn";else if(e<0.22&&K0<=0)z0="\uD83C\uDF07 Sunset";let e0=!1;if(!I)return{dayTime:N0,daylight:t,nightFactor:B0,phaseLabel:z0,fogColor:J0,spottedBySpotlight:!1};let L0=0.18+B0*0.22;for(let o of M){let C0=o.sweepCenterX+Math.sin(m0*o.speed+o.phase)*o.sweepAmpX,O0=o.sweepCenterZ+Math.cos(m0*o.speed*0.75+o.phase)*o.sweepAmpZ;o.target.set(C0,O+0.24,O0),o.spotDisc.position.copy(o.target);let j0=o.origin.distanceTo(o.target);if(o.beamMesh.position.copy(o.origin),o.beamMesh.lookAt(o.target),o.beamMesh.scale.set(1,1,j0),o.beamMesh.material.opacity=L0,o.spotDisc.material.opacity=0.35+B0*0.35,o.head.lookAt(o.target),!w&&!E0&&!s&&NJ(y0.x,y0.z)&&y0.y<O+7.5)if(Math.hypot(y0.x-C0,y0.z-O0)<o.radius)e0=!0,o.spotDisc.material.color.setHex(16726072),o.beamMesh.material.color.setHex(16732754);else o.spotDisc.material.color.setHex(16771430),o.beamMesh.material.color.setHex(16773258);else o.spotDisc.material.color.setHex(16771430),o.beamMesh.material.color.setHex(16773258)}if(w)return{dayTime:N0,daylight:t,nightFactor:B0,phaseLabel:z0,fogColor:J0,spottedBySpotlight:!1};for(let o of j){if(!o.alive){if(o.respawnTimer-=H0,o.respawnTimer<=0)o.alive=!0,o.pos.copy(o.home),o.mesh.visible=!0;continue}let C0=Math.hypot(y0.x-o.pos.x,y0.z-o.pos.z),O0=o.speed*0.45;if(C0<9.5&&!E0)o.angle=Math.atan2(o.pos.x-y0.x,o.pos.z-y0.z),O0=o.speed;else if(o.wanderTimer-=H0,o.wanderTimer<=0){o.wanderTimer=1.4+Math.random()*2.5;let g=Math.hypot(o.pos.x-o.home.x,o.pos.z-o.home.z)>14;o.angle=g?Math.atan2(o.home.x-o.pos.x,o.home.z-o.pos.z):o.angle+(Math.random()-0.5)*2.2}let j0=o.pos.x+Math.sin(o.angle)*O0*H0,J8=o.pos.z+Math.cos(o.angle)*O0*H0;if(j0<v8(J8)-1.5)o.pos.x=j0,o.pos.z=J8;else o.angle+=Math.PI*0.8;let Y8=I8(o.pos.x,o.pos.z),k8=Math.abs(Math.sin(m0*14+o.id))*(o.kind==="squirrel"||o.kind==="vole"?0.2:0.06);o.pos.y=Y8,o.mesh.position.set(o.pos.x,Y8+k8,o.pos.z),o.mesh.rotation.y=o.angle}return{dayTime:N0,daylight:t,nightFactor:B0,phaseLabel:z0,fogColor:J0,spottedBySpotlight:e0}}return{spotlights:M,preyList:j,setEnclosureGateOpen:A,isEnclosureGateOpen:()=>L,update:i0,setDayTime:(H0)=>{N0=H0%1}}}var $6=135,s8={minX:-16,maxX:16,minZ:-14,maxZ:12,kennelPos:new T(-8,0.35,-6),doorX:0,doorZ:12};function tJ(J,Q){return J>=s8.minX&&J<=s8.maxX&&Q>=s8.minZ&&Q<=s8.maxZ}function XY(J){let Q=new Y0;Q.visible=!1,J.add(Q);let K=[],Z=new Y0;Q.add(Z);let $=q9("asphalt");$.repeat.set(36,36);let W=q9("floor");W.repeat.set(6,5),q9("brick").repeat.set(4,3);let Y=new b(new z9($6*2.4,$6*2.4),new Z0({map:$,color:4541010,roughness:0.9}));Y.rotation.x=-Math.PI/2,Y.receiveShadow=!0,Q.add(Y);let q=new Z0({color:12501703,roughness:0.86}),H=new Z0({color:16108613,roughness:0.65}),N=new Z0({color:16119282,roughness:0.7});for(let J0 of[22,-32,74])for(let N0=-110;N0<=110;N0+=9){let S=new b(new n0(4.2,0.04,0.42),H);S.position.set(N0,0.03,J0),Q.add(S)}for(let J0 of[-52,52])for(let N0=-110;N0<=110;N0+=9){let S=new b(new n0(0.42,0.04,4.2),H);S.position.set(J0,0.03,N0),Q.add(S)}for(let J0=-3;J0<=3;J0++){let N0=new b(new n0(0.75,0.05,8.2),N);N0.position.set(J0*1.35,0.04,22),Q.add(N0)}let X=new b(new n0(36,0.2,30),q);X.position.set(0,0.1,-1),X.receiveShadow=!0,Q.add(X);let D=new b(new n0(32,0.24,26),new Z0({map:W,color:15130064,roughness:0.68}));D.position.set(0,0.16,-1),D.receiveShadow=!0,Q.add(D);let O=new Z0({color:15789027,roughness:0.82}),V=new Z0({color:3573432,roughness:0.65}),F=new Z0({color:3884111,metalness:0.72,roughness:0.35});function G(J0,N0,S,m0,i0=5.4,H0=O,$0="wall"){let y0=Math.hypot(S-J0,m0-N0),E0=new b(new n0(y0,i0,0.55),H0);E0.position.set((J0+S)/2,i0/2+0.18,(N0+m0)/2),E0.rotation.y=-Math.atan2(m0-N0,S-J0),E0.castShadow=!0,E0.receiveShadow=!0,Q.add(E0),K.push({minX:Math.min(J0,S)-0.35,maxX:Math.max(J0,S)+0.35,minZ:Math.min(N0,m0)-0.35,maxZ:Math.max(N0,m0)+0.35,height:i0,tag:$0})}G(-16,12,-3.2,12),G(3.2,12,16,12),G(-16,-14,6,-14),G(10,-14,16,-14),G(-16,-14,-16,12),G(16,-14,16,12);let E=new b(new n0(11,1.8,0.6),V);E.position.set(0,6.2,12.2),Q.add(E);let _=new b(new n0(33.4,0.5,27.4),new Z0({color:3889523,roughness:0.78}));_.position.set(0,5.75,-1),Z.add(_),G(-13,-11,-3,-11,2.5,F,"fence"),G(-13,-11,-13,-1,2.5,F,"fence"),G(-3,-11,-3,-1,2.5,F,"fence"),G(-13,-1,-9.8,-1,2.5,F,"fence"),G(-6.2,-1,-3,-1,2.5,F,"fence");let R=new b(new n0(3.6,2.4,0.25),new Z0({color:14261048,roughness:0.6}));R.position.set(-8,1.38,-1),Q.add(R);let L={minX:-9.9,maxX:-6.1,minZ:-1.35,maxZ:-0.65,height:2.5,tag:"fence"};K.push(L);let A=!1;function M(J0){A=J0,R.visible=!J0,L.height=J0?-10:2.5}let C=new b(new n0(6.5,1.3,1.6),new Z0({color:9068347,roughness:0.72}));C.position.set(8.5,0.9,5.5),C.castShadow=!0,Q.add(C),K.push({minX:5.1,maxX:11.9,minZ:4.5,maxZ:6.5,height:1.4,tag:"furniture"});let f=[],B=[],k=[6385794,4937832,8095894,9206638,5399930,7306636];[[-82,-72,22,42,20],[-82,-16,22,54,22],[-82,46,24,38,22],[-82,98,22,48,20],[-26,-72,22,48,20],[26,-72,24,58,22],[82,-72,24,52,22],[82,-16,22,46,20],[82,46,22,62,24],[82,98,24,40,20],[-26,98,24,44,20],[26,98,22,52,22],[-116,-42,20,66,20],[116,-42,20,68,20],[-116,62,20,56,20],[116,62,20,60,20]].forEach(([J0,N0,S,m0,i0],H0)=>{let $0=k[H0%k.length],y0=new b(new n0(S,m0,i0),new Z0({color:$0,roughness:0.55,metalness:0.25}));y0.position.set(J0,m0/2,N0),y0.castShadow=!0,y0.receiveShadow=!0,Q.add(y0);let E0=new b(new n0(S+6,0.22,i0+6),q);E0.position.set(J0,0.11,N0),E0.receiveShadow=!0,Q.add(E0);let s=new Z0({color:11196144,emissive:16770206,emissiveIntensity:0.25,roughness:0.2,metalness:0.3});f.push(s);let w=Math.floor(m0/6.5);for(let I=1;I<w;I++){let x=new b(new n0(S+0.25,2.2,i0+0.25),s);x.position.set(J0,I*6.2,N0),Q.add(x)}B.push({x:J0,z:N0,w:S,d:i0}),K.push({minX:J0-S/2,maxX:J0+S/2,minZ:N0-i0/2,maxZ:N0+i0/2,height:m0,tag:"building"})});let v=new T(0,0,48),h=new b(new a0(16,16.5,0.25,28),q);h.position.set(0,0.12,48),h.receiveShadow=!0,Q.add(h);let u=new b(new u8(6.8,0.65,10,28),new Z0({color:14212320,roughness:0.65}));u.rotation.x=Math.PI/2,u.position.set(0,0.65,48),Q.add(u);let y=new b(new a0(6.6,6.6,0.45,24),new r8({color:2536153,roughness:0.12,transparent:!0,opacity:0.8}));y.position.set(0,0.55,48),Q.add(y);let l=new b(new a0(0.65,1.2,4.2,12),new Z0({color:13686492,roughness:0.55}));l.position.set(0,2.2,48),Q.add(l);let n=new Z0({color:2370096,metalness:0.7,roughness:0.4}),m=new Z0({color:16774084,emissive:16765546,emissiveIntensity:1.2});for(let J0 of[-42,-20,20,42])for(let N0 of[17,27,-27]){let S=new b(new a0(0.14,0.18,7.2,8),n);S.position.set(J0,3.6,N0);let m0=new b(new t0(0.45,8,8),m);m0.position.set(J0,7.3,N0),Q.add(S,m0)}let G0=[{x:-24,z:24.5,w:4.6,h:1.6,d:2.2,color:15908388},{x:26,z:19.5,w:4.6,h:1.6,d:2.2,color:15908388},{x:-49.5,z:4,w:2.6,h:3,d:9.2,color:3044792},{x:54.5,z:42,w:2.6,h:3,d:9.2,color:13187892}];for(let J0 of G0){let N0=new b(new n0(J0.w,J0.h,J0.d),new Z0({color:J0.color,roughness:0.38,metalness:0.22}));N0.position.set(J0.x,J0.h/2+0.45,J0.z),N0.castShadow=!0,Q.add(N0),K.push({minX:J0.x-J0.w/2,maxX:J0.x+J0.w/2,minZ:J0.z-J0.d/2,maxZ:J0.z+J0.d/2,height:J0.h+0.5,tag:"car"})}let I0=[];function l0(J0){let N0=new Y0,S=new Z0({color:15777436,roughness:0.72}),m0=new Z0({color:J0,roughness:0.8}),i0=new Z0({color:3820131,roughness:0.85}),H0=[];for(let s of[-1,1]){let w=new Y0;w.position.set(s*0.18,0.92,0);let I=new b(new m8(0.11,0.65,6,8),i0);I.position.y=-0.38,w.add(I),N0.add(w),H0.push(w)}let $0=new b(new m8(0.28,0.58,6,10),m0);$0.position.y=1.4,$0.castShadow=!0;let y0=new b(new t0(0.24,12,10),S);y0.position.y=2.06;let E0=new b(new W9(0.2,0),new D8({color:16740020}));return E0.position.y=2.75,N0.add($0,y0,E0),{root:N0,legs:H0,heart:E0}}let c0=[{name:"Pet Adopter (Maya)",shirt:14904220,start:new T(4,0.2,6),patrol:[new T(4,0.2,6),new T(-2,0.2,4),new T(2,0.2,-6)]},{name:"Pet Adopter (Sam)",shirt:5417080,start:new T(-4,0.2,18),patrol:[new T(-12,0.2,18),new T(12,0.2,18),new T(0,0.2,34)]}];for(let J0 of c0){let N0=l0(J0.shirt);N0.root.position.copy(J0.start),Q.add(N0.root),I0.push({...J0,rig:N0,pos:J0.start.clone(),wpIndex:1,stunTimer:0,iceTimer:0,iceMesh:null})}let Q0=[];[{kind:"pigeon",x:8,z:42},{kind:"pigeon",x:-10,z:54},{kind:"mouse",x:-34,z:14},{kind:"mouse",x:34,z:-18},{kind:"pigeon",x:18,z:62},{kind:"mouse",x:-42,z:-42}].forEach((J0,N0)=>{let S=new Y0,m0=new Z0({color:J0.kind==="pigeon"?9280166:8023133,roughness:0.85}),i0=new b(new t0(0.22,10,8),m0);i0.scale.set(0.85,0.85,1.35),i0.position.y=0.22;let H0=new b(new t0(0.13,8,8),m0);H0.position.set(0,0.34,0.24),S.add(i0,H0),S.position.set(J0.x,0.1,J0.z),Q.add(S),Q0.push({id:100+N0,kind:J0.kind,mesh:S,home:new T(J0.x,0.1,J0.z),pos:new T(J0.x,0.1,J0.z),angle:N0*1.5,speed:4.8,alive:!0,respawnTimer:0,wanderTimer:1.5})});let P0=new Z0({color:16766533,emissive:14254592,emissiveIntensity:0.55,metalness:0.78,roughness:0.2}),T0=[{id:"city_plaza",label:"City Plaza Key",x:0,z:62},{id:"city_alley",label:"Skyscraper Emblem",x:-52,z:-48},{id:"city_east",label:"Downtown Badge",x:52,z:32}].map((J0)=>{let N0=new Y0;N0.position.set(J0.x,1.8,J0.z);let S=new b(new W9(0.75,0),P0),m0=new b(new u8(1.12,0.09,8,24),P0);return N0.add(S,m0),Q.add(N0),{...J0,mesh:N0,core:S,ring:m0,baseY:1.8,collected:!1,underwater:!1}});function M0(){return 0.15}function b0(J0,N0){if(Math.hypot(J0-v.x,N0-v.z)<6.4)return 1.1;return 0}function K8(J0,N0,S){J0.x=E8.clamp(J0.x,-$6,$6),J0.z=E8.clamp(J0.z,-$6,$6);for(let m0 of K){if(J0.y>m0.height+0.35)continue;if(S&&(m0.tag==="fence"||m0.tag==="furniture"||m0.tag==="car"))continue;let i0=E8.clamp(J0.x,m0.minX,m0.maxX),H0=E8.clamp(J0.z,m0.minZ,m0.maxZ),$0=J0.x-i0,y0=J0.z-H0,E0=$0*$0+y0*y0;if(E0<N0*N0){let s=Math.sqrt(E0);if(s>0.0001)J0.x+=$0/s*(N0-s),J0.z+=y0/s*(N0-s);else J0.z=m0.maxZ+N0}}}function Q8(J0,N0,S,m0,i0,H0,$0,y0){if(!Q.visible)return;Z.visible=!(tJ(S.x,S.z)&&S.y<5.8);let E0=0.15+m0*1.1;for(let s of f)s.emissiveIntensity=E0;for(let s of T0){if(s.collected)continue;s.mesh.position.y=s.baseY+Math.sin(N0*2.6+s.x)*0.28,s.core.rotation.y=N0*1.8,s.ring.rotation.x=N0*1.2}if(i0)return;for(let s of I0){if(s.rig.heart.rotation.y=N0*3,s.stunTimer>0){s.stunTimer-=J0;continue}if(s.iceTimer>0){if(s.iceTimer-=J0,s.iceTimer<=0&&s.iceMesh)s.rig.root.remove(s.iceMesh),s.iceMesh=null;continue}let w=Math.hypot(S.x-s.pos.x,S.z-s.pos.z),I;if(!H0&&w<17&&S.y<5.5){if(I=S,Math.random()<0.008&&y0)y0(`\uD83D\uDC96 ${s.name}: "Aww, what a cute animal! I'm adopting you!"`)}else if(I=s.patrol[s.wpIndex],Math.hypot(I.x-s.pos.x,I.z-s.pos.z)<1.8)s.wpIndex=(s.wpIndex+1)%s.patrol.length,I=s.patrol[s.wpIndex];let x=I.x-s.pos.x,e=I.z-s.pos.z,K0=Math.hypot(x,e);if(K0>0.6){let t=I===S?6:4.2;s.pos.x+=x/K0*t*J0,s.pos.z+=e/K0*t*J0,K8(s.pos,0.6,!1),s.rig.root.rotation.y=Math.atan2(x,e);let k0=Math.sin(N0*8)*0.55;s.rig.legs[0].rotation.x=k0,s.rig.legs[1].rotation.x=-k0}if(s.rig.root.position.copy(s.pos),!H0&&w<1.95&&S.y<2.2){if($0)$0(s)}}for(let s of Q0){if(!s.alive){if(s.respawnTimer-=J0,s.respawnTimer<=0)s.alive=!0,s.pos.copy(s.home),s.mesh.visible=!0;continue}if(Math.hypot(S.x-s.pos.x,S.z-s.pos.z)<9&&!H0)s.angle=Math.atan2(s.pos.x-S.x,s.pos.z-S.z);else if(s.wanderTimer-=J0,s.wanderTimer<=0)s.wanderTimer=1.6+Math.random()*2,s.angle+=(Math.random()-0.5)*2.4;s.pos.x+=Math.sin(s.angle)*s.speed*J0,s.pos.z+=Math.cos(s.angle)*s.speed*J0,K8(s.pos,0.4,!1),s.mesh.position.set(s.pos.x,0.16+Math.abs(Math.sin(N0*14+s.id))*0.12,s.pos.z),s.mesh.rotation.y=s.angle}}return{root:Q,colliders:K,buildings:B,adopters:I0,cityPrey:Q0,cityTokens:T0,fountainPos:v,setKennelOpen:M,isKennelOpen:()=>A,getTerrainHeight:M0,getWaterDepthAt:b0,resolveCollisions:K8,update:Q8}}var o5=["Come back inside!","Bath time!!","Hey! Get back here!","Who left the door open?!","Treats are inside!"],a5=["Target sighted! Firing dart!","Back to the Zoo you go!","Hold still—tranq dart!","Escaped animal spotted!"];function r5({shirtColor:J,pantsColor:Q,hatColor:K,isZookeeper:Z=!1,isHunter:$=!1}){let W=new Y0,U=new Z0({color:15448469,roughness:0.72}),Y=new Z0({color:J,roughness:0.8}),q=new Z0({color:Q,roughness:0.85}),H=new Z0({color:2761760,roughness:0.78}),N=new Z0({color:K,roughness:0.82}),X=new Y0;W.add(X);let D=[];for(let B of[-1,1]){let k=new Y0;k.position.set(B*0.2,0.95,0);let j=new b(new m8(0.125,0.68,6,10),q);j.position.y=-0.4,j.castShadow=!0;let v=new b(new t0(0.14,10,8),H);v.scale.set(0.95,0.55,1.45),v.position.set(0,-0.84,0.08),k.add(j,v),X.add(k),D.push(k)}let O=new b(new m8(0.32,0.62,8,14),Y);O.position.y=1.42,O.scale.set(1.05,1,0.78),O.castShadow=!0,X.add(O);let V=[];for(let B of[-1,1]){let k=new Y0;k.position.set(B*0.42,1.72,0);let j=new b(new m8(0.1,0.55,6,10),Y);j.position.y=-0.28,j.castShadow=!0;let v=new b(new t0(0.095,8,8),U);v.position.y=-0.62,k.add(j,v),X.add(k),V.push(k)}let F=new Y0;F.position.set(0,2.1,0);let G=new b(new t0(0.26,14,12),U);G.castShadow=!0,F.add(G);let E=new D8({color:1710102});for(let B of[-1,1]){let k=new b(new t0(0.035,8,6),E);k.position.set(B*0.095,0.03,0.235),F.add(k)}let _=new b(new a0(0.39,0.42,0.07,14),N);_.position.y=0.16;let R=new b(new t0(0.27,12,10,0,Math.PI*2,0,Math.PI/2),N);R.position.y=0.17,F.add(_,R),X.add(F);let L=null;if(Z){let B=new Y0;B.position.set(0,-0.58,0.22);let k=new Z0({color:2765112,metalness:0.7,roughness:0.35}),j=new b(new n0(0.1,0.14,0.42),new Z0({color:7029795})),v=new b(new a0(0.04,0.045,0.72,8),k);v.rotation.x=Math.PI/2,v.position.set(0,0.05,0.38);let h=new b(new a0(0.035,0.035,0.28,8),k);h.rotation.x=Math.PI/2,h.position.set(0,0.13,0.18);let u=new b(new a0(0.04,0.04,0.18,8),new Z0({color:3794374,emissive:1481860,emissiveIntensity:0.8}));u.position.set(0,-0.06,0.28),B.add(j,v,h,u),V[1].add(B),L=new y8,L.position.set(0,0.05,0.78),B.add(L)}else{let B=new b(new a0(0.032,0.032,$?1.45:1.05,6),new Z0({color:$?4861464:9067314}));B.rotation.x=Math.PI/3,B.position.set(0,-0.6,0.42);let k=new b(new u8($?0.42:0.28,0.032,8,16),new Z0({color:$?9401428:14410472}));if(k.position.set(0,-0.26,$?1.12:0.92),V[1].add(B,k),$){let j=new b(new q8(0.42,0.72,10,1,!0),new Z0({color:12100482,wireframe:!0,side:b8}));j.rotation.x=-Math.PI/2,j.position.set(0,-0.26,1.45),V[1].add(j)}}let A=new Y0;A.position.y=2.65;let M=new D8({color:16769090});for(let B=0;B<4;B++){let k=B/4*Math.PI*2,j=new b(new W9(0.11,0),M);j.position.set(Math.cos(k)*0.45,0,Math.sin(k)*0.45),A.add(j)}A.visible=!1,W.add(A);let C=new b(new n0(1.35,2.55,1.35),new r8({color:9237247,roughness:0.08,metalness:0.05,transparent:!0,opacity:0.52,clearcoat:1}));C.position.y=1.28,C.visible=!1,W.add(C);let f=new b(new q8(0.16,0.44,6),new D8({color:Z?3011280:$?10246692:16731195}));return f.rotation.x=Math.PI,f.position.y=2.88,f.visible=!1,W.add(f),{root:W,body:X,legs:D,arms:V,head:F,stunGroup:A,iceBlock:C,alertDot:f,gunTip:L}}var t5=["Got my capture net ready!","Into the net—off to the Pet Shelter!","You won't outrun my brown uniform!","Caught a wild one—driving to the City!"];function HY(J,Q){let K=[],Z=[],$=[{server:"wildlands",role:"owner",name:"Owner (Mom)",shirtColor:13195852,pantsColor:3494000,hatColor:15124366,speed:6.2,visionRange:14,waypoints:[new T(6,0,4),new T(6,0,-5),new T(-4,0,-5),new T(-4,0,2)]},{server:"wildlands",role:"owner",name:"Owner (Dad)",shirtColor:3962536,pantsColor:4541010,hatColor:2902894,speed:6.8,visionRange:18,waypoints:[new T(-14,0,18),new T(16,0,18),new T(16,0,30),new T(-14,0,30)]},{server:"wildlands",role:"zookeeper",name:"Zookeeper Ranger",shirtColor:12100460,pantsColor:7036219,hatColor:9403466,speed:6.5,visionRange:25,waypoints:[new T(-34,0,26),new T(34,0,26),new T(34,0,46),new T(-34,0,46)]},{server:"wildlands",role:"zookeeper",name:"Zookeeper Tracker",shirtColor:11048030,pantsColor:6049843,hatColor:8219711,speed:6.9,visionRange:26,waypoints:[new T(-46,0,-28),new T(-10,0,-45),new T(34,0,-42),new T(12,0,-24)]},{server:"wildlands",role:"zookeeper",name:"Zoo Guard",shirtColor:10390616,pantsColor:5195310,hatColor:7562041,speed:5.8,visionRange:22,waypoints:[new T(17,0,59),new T(41,0,59),new T(41,0,80),new T(17,0,80)]},{server:"wildlands",role:"hunter",name:"Hunter (Brown Uniform)",shirtColor:7029286,pantsColor:4663830,hatColor:5386520,speed:7.4,visionRange:24,waypoints:[new T(-56,0,-18),new T(-82,0,-52),new T(-42,0,-68),new T(-30,0,-24)]},{server:"wildlands",role:"hunter",name:"Desert Hunter",shirtColor:7226664,pantsColor:4335124,hatColor:5518106,speed:7.3,visionRange:25,waypoints:[new T(-45,0,62),new T(-12,0,68),new T(-22,0,102),new T(-62,0,92)]},{server:"city",role:"hunter",name:"City Hunter",shirtColor:7029286,pantsColor:4532244,hatColor:5386520,speed:7.4,visionRange:25,waypoints:[new T(-38,0,22),new T(38,0,22),new T(38,0,64),new T(-38,0,64)]},{server:"city",role:"zookeeper",name:"City Zookeeper",shirtColor:12100460,pantsColor:7036219,hatColor:9403466,speed:6.6,visionRange:25,waypoints:[new T(-42,0,-32),new T(42,0,-32),new T(42,0,-10),new T(-42,0,-10)]}];for(let F of $){let G=r5({shirtColor:F.shirtColor,pantsColor:F.pantsColor,hatColor:F.hatColor,isZookeeper:F.role==="zookeeper",isHunter:F.role==="hunter"}),E=F.waypoints[0].clone();E.y=F.server==="wildlands"?I8(E.x,E.z):0.15,G.root.position.copy(E),G.root.visible=F.server==="wildlands",J.add(G.root),K.push({...F,rig:G,pos:E,wpIndex:1,yaw:0,alerted:!1,stunTimer:0,iceTimer:0,shootCooldown:0.8,grabCooldown:0,lastSpeechTime:-10})}let W=new Z0({color:13620958,metalness:0.8,roughness:0.2}),U=new Z0({color:3339732,emissive:1484942,emissiveIntensity:1.1}),Y=new Z0({color:16731227,emissive:11016232,emissiveIntensity:0.5});function q(F,G,E){let _=new Y0,R=new b(new a0(0.045,0.045,0.44,8),U);R.rotation.x=Math.PI/2;let L=new b(new q8(0.03,0.18,6),W);L.rotation.x=Math.PI/2,L.position.z=0.28;let A=new b(new q8(0.09,0.18,6),Y);A.rotation.x=-Math.PI/2,A.position.z=-0.26,_.add(R,L,A),_.position.copy(F);let M=G.clone().sub(F);if(M.lengthSq()<0.01)M.set(0,0,1);if(M.normalize(),_.lookAt(F.clone().add(M)),J.add(_),Z.push({mesh:_,pos:F.clone(),vel:M.multiplyScalar(28),life:2.2}),E)E()}let H="wildlands";function N(F){H=F,O();for(let G of K)G.rig.root.visible=G.server===F,G.alerted=!1,G.rig.alertDot.visible=!1}function X(F,G,E=4.2){let _=0;for(let R of K){if(R.server!==H)continue;if(Math.hypot(R.pos.x-F.x,R.pos.z-F.z)<=G){R.stunTimer=Math.max(R.stunTimer,E);let A=R.pos.x-F.x,M=R.pos.z-F.z,C=Math.max(0.01,Math.hypot(A,M));R.pos.x+=A/C*2.5,R.pos.z+=M/C*2.5,_++}}return _}function D(F,G,E=8){let _=0;for(let R of K){if(R.server!==H)continue;if(Math.hypot(R.pos.x-F.x,R.pos.z-F.z)<=G)R.iceTimer=Math.max(R.iceTimer,E),R.rig.iceBlock.visible=!0,_++}return _}function O(){while(Z.length>0){let F=Z.pop();J.remove(F.mesh)}}function V(F,G,{playerPos:E,playerBurrowed:_,playerUnderwater:R,stealthFactor:L,owlSlowFactor:A,decoyPos:M,ragdollActive:C,timeFrozen:f=!1,activeWorld:B=Q,onOwnerCatch:k,onHunterCatch:j,onDartHit:v,onDartFired:h,onSpeech:u}){if(f)return;for(let y of K){if(y.server!==H)continue;if(y.grabCooldown>0)y.grabCooldown-=F;if(y.shootCooldown>0)y.shootCooldown-=F;if(y.iceTimer>0){if(y.iceTimer-=F,y.rig.iceBlock.visible=!0,y.rig.alertDot.visible=!1,y.iceTimer<=0)y.rig.iceBlock.visible=!1;continue}else y.rig.iceBlock.visible=!1;if(y.stunTimer>0){y.stunTimer-=F,y.rig.stunGroup.visible=!0,y.rig.stunGroup.rotation.y=G*5.2,y.rig.alertDot.visible=!1,y.rig.body.rotation.x=0.22,y.rig.body.rotation.z=Math.sin(G*12)*0.14;continue}y.rig.stunGroup.visible=!1,y.rig.body.rotation.x=0,y.rig.body.rotation.z=0;let l=_||R||C,n=Math.hypot(E.x-y.pos.x,E.z-y.pos.z),m=y.visionRange*L,G0=E.y>y.pos.y+13,I0=null;if(M&&Math.hypot(M.x-y.pos.x,M.z-y.pos.z)<28)I0=M,y.alerted=!0;else if(!l&&!G0&&n<m){if(I0=E,!y.alerted&&G-y.lastSpeechTime>6.5){y.lastSpeechTime=G;let b0=y.role==="zookeeper"?a5:y.role==="hunter"?t5:o5,K8=b0[Math.floor(Math.random()*b0.length)];if(u)u(y.name,K8,y.role)}y.alerted=!0}else y.alerted=!1;if(y.rig.alertDot.visible=y.alerted,y.alerted)y.rig.alertDot.position.y=2.88+Math.sin(G*9)*0.12;let l0=y.speed*(y.alerted?1.08:0.62)*A,c0=I0;if(!c0){if(c0=y.waypoints[y.wpIndex],Math.hypot(c0.x-y.pos.x,c0.z-y.pos.z)<1.8)y.wpIndex=(y.wpIndex+1)%y.waypoints.length,c0=y.waypoints[y.wpIndex]}let Q0=c0.x-y.pos.x,D0=c0.z-y.pos.z,P0=Math.hypot(Q0,D0);if(P0>0.2)y.yaw=Math.atan2(Q0,D0),y.rig.root.rotation.y=y.yaw;let T0=!1;if(y.role==="zookeeper"&&y.alerted&&I0===E&&n<y.visionRange){if(T0=!0,y.rig.arms[1].rotation.x=-Math.PI/2+0.12,n<12)l0*=0.35;if(y.shootCooldown<=0){y.shootCooldown=2.35;let b0=new T;if(y.rig.gunTip)y.rig.gunTip.getWorldPosition(b0);else b0.set(y.pos.x,y.pos.y+1.65,y.pos.z);let K8=E.clone().add(new T(0,0.55,0));q(b0,K8,h)}}else y.rig.arms[1].rotation.x*=0.85;if(P0>1.2){if(y.pos.x+=Q0/P0*l0*F,y.pos.z+=D0/P0*l0*F,B.resolveCollisions(y.pos,0.65,!1),H==="wildlands"){let b0=Q.getCoastlineX(y.pos.z);if(y.pos.x>b0-2.5)y.pos.x=b0-2.5}}y.pos.y=H==="wildlands"?I8(y.pos.x,y.pos.z):0.15,y.rig.root.position.copy(y.pos);let M0=Math.sin(G*(y.alerted?10:6.2))*(P0>1.2?0.6:0);if(y.rig.legs[0].rotation.x=M0,y.rig.legs[1].rotation.x=-M0,y.rig.arms[0].rotation.x=-M0*0.7,!T0)y.rig.arms[1].rotation.x=M0*0.7;if(y.role==="owner"&&!l&&y.grabCooldown<=0&&n<2.05&&Math.abs(E.y-y.pos.y)<1.8){if(y.grabCooldown=2.6,k)k(y)}if(y.role==="hunter"&&!l&&y.grabCooldown<=0&&n<2.35&&Math.abs(E.y-y.pos.y)<2){if(y.grabCooldown=5,j)j(y)}}for(let y=Z.length-1;y>=0;y--){let l=Z[y];l.life-=F,l.pos.addScaledVector(l.vel,F),l.mesh.position.copy(l.pos);let n=H==="wildlands"?I8(l.pos.x,l.pos.z):0.15;if(l.life<=0||l.pos.y<n){J.remove(l.mesh),Z.splice(y,1);continue}if(!_&&!R&&!C){let m=Math.hypot(l.pos.x-E.x,l.pos.z-E.z),G0=Math.abs(l.pos.y-(E.y+0.6));if(m<1.05&&G0<1.05){if(J.remove(l.mesh),Z.splice(y,1),v)v()}}}}return{npcs:K,darts:Z,setActiveServer:N,stunNearby:X,freezeNearby:D,clearDarts:O,update:V}}var EJ=[{id:"house",name:"Owner's House",server:"wildlands",icon:"\uD83C\uDFE0"},{id:"neighborhood",name:"Little Streets",server:"wildlands",icon:"\uD83D\uDEE3️"},{id:"forest",name:"Big Forest",server:"wildlands",icon:"\uD83C\uDF32"},{id:"snow",name:"Snow Places",server:"wildlands",icon:"❄️"},{id:"desert",name:"Golden Desert",server:"wildlands",icon:"\uD83C\uDFDC️"},{id:"city",name:"Big City Server",server:"city",icon:"\uD83C\uDFD9️"}];function qY(J,Q,K){let Z=!1,$="Wild Legends",W=[],U=[],Y=new Set,q=[],H=[{animalId:"fox",server:"wildlands",x:-18,z:18},{animalId:"dog",server:"wildlands",x:18,z:22},{animalId:"cat",server:"wildlands",x:-24,z:-12},{animalId:"red_panda",server:"wildlands",x:-58,z:-38},{animalId:"lion",server:"wildlands",x:-72,z:72},{animalId:"cougar",server:"wildlands",x:44,z:-56},{animalId:"falcon",server:"wildlands",x:-32,z:-48},{animalId:"hedgehog",server:"wildlands",x:26,z:14},{animalId:"dragon",server:"wildlands",x:56,z:-76},{animalId:"bat",server:"city",x:-20,z:26},{animalId:"crow",server:"city",x:22,z:36},{animalId:"otter",server:"wildlands",x:64,z:18}],N=new D8({color:6550974});H.forEach((R,L)=>{let A=k6(R.animalId),M=C6(R.animalId),C=R.server==="wildlands"?I8(R.x,R.z):0.15;M.root.position.set(R.x,C,R.z);let f=new b(new W9(0.24,0),N);f.position.y=2,M.root.add(f),(R.server==="city"?K:Q).add(M.root),U.push({id:`wild_${L}`,animalId:R.animalId,spec:A,rig:M,beacon:f,server:R.server,home:new T(R.x,C,R.z),pos:new T(R.x,C,R.z),yaw:L*1.1,wanderTimer:1.5+L%3,recruited:!1})});function X(R){return Z=!0,$=R&&R.trim()?R.trim().slice(0,26):"Wild Legends",$}function D(R,L,A){if(!Z)return null;if(W.length>=6)return null;let M=k6(R),C=C6(R),f=W.length/6*Math.PI*2,B=L.clone().add(new T(Math.cos(f)*2.4,0.1,Math.sin(f)*2.4));C.root.position.copy(B);let k=new b(new u8(0.32,0.045,6,16),new D8({color:16768853}));k.rotation.x=Math.PI/2,k.position.y=1.9,C.root.add(k),J.add(C.root);let j={id:`pack_${Date.now()}_${W.length}`,animalId:R,spec:M,rig:C,packRing:k,pos:B,yaw:0,attackCd:0,attackAnim:0,sparringCd:3.5+Math.random()*4,server:A};return W.push(j),j}function O(R,L,A=16){let M=null,C=A;for(let f of U){if(f.recruited||f.server!==L)continue;let B=Math.hypot(f.pos.x-R.x,f.pos.z-R.z);if(B<C)C=B,M=f}return M}function V(R,L){if(!Z||!R||R.recruited||W.length>=6)return null;return R.recruited=!0,R.rig.root.visible=!1,D(R.animalId,R.pos,L)}function F(R,L,A){if(Y.has(R))return!1;Y.add(R);let M=new Y0;M.position.copy(L);let C=new b(new a0(0.09,0.12,6.2,8),new Z0({color:16769126,metalness:0.75,roughness:0.25}));C.position.y=3.1,C.castShadow=!0;let f=new b(new n0(2.6,1.45,0.12),new Z0({color:3067023,emissive:1474648,emissiveIntensity:0.55}));f.position.set(1.3,5.2,0);let B=new b(new W9(0.45,0),new D8({color:16769618}));return B.position.set(0,6.45,0),M.add(C,f,B),(A==="city"?K:Q).add(M),q.push(M),!0}function G(R){W.forEach((L,A)=>{let M=A/Math.max(1,W.length)*Math.PI*2;L.pos.set(R.x+Math.cos(M)*2.4,R.y,R.z+Math.sin(M)*2.4),L.rig.root.position.copy(L.pos)})}function E(){Z=!1,$="Wild Legends",Y.clear();while(W.length>0){let R=W.pop();J.remove(R.rig.root)}while(q.length>0){let R=q.pop();if(R.parent)R.parent.remove(R)}for(let R of U)R.recruited=!1,R.rig.root.visible=!0,R.pos.copy(R.home)}function _(R,L,{playerPos:A,playerYaw:M,isFlying:C,isUnderwater:f,isBurrowed:B,activeServer:k,activeWorld:j,npcs:v,adopters:h,timeFrozen:u,onPackAttackEnemy:y,onFriendlyFireShield:l}){if(!u)for(let n of U){if(n.recruited||n.server!==k)continue;if(n.beacon.rotation.y=L*2.4,n.beacon.position.y=2+Math.sin(L*3.2+n.home.x)*0.22,n.wanderTimer-=R,n.wanderTimer<=0){n.wanderTimer=2+Math.random()*2.6;let G0=Math.hypot(n.pos.x-n.home.x,n.pos.z-n.home.z)>12;n.yaw=G0?Math.atan2(n.home.x-n.pos.x,n.home.z-n.pos.z):n.yaw+(Math.random()-0.5)*2.2}n.pos.x+=Math.sin(n.yaw)*3.4*R,n.pos.z+=Math.cos(n.yaw)*3.4*R,j.resolveCollisions(n.pos,0.6,!1);let m=j.getTerrainHeight(n.pos.x,n.pos.z);n.pos.y=Math.max(m,E9),n.rig.root.position.copy(n.pos),n.rig.root.rotation.y=n.yaw,P6(n.rig,{time:L+n.home.x,speedRatio:0.55,isGrounded:!n.spec.canFly,isFlying:n.spec.canFly,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:n.animalId})}for(let n=0;n<W.length;n++){let m=W[n];if(m.packRing.rotation.z=L*2.5,m.attackCd>0)m.attackCd-=R;if(m.attackAnim>0)m.attackAnim=Math.max(0,m.attackAnim-R);if(m.sparringCd>0)m.sparringCd-=R;let G0=null,I0=16;if(!B){for(let N0 of v){if(N0.server!==k||N0.stunTimer>0.4||N0.iceTimer>0)continue;let S=Math.hypot(N0.pos.x-A.x,N0.pos.z-A.z);if(S<I0)I0=S,G0=N0}if(k==="city"&&h)for(let N0 of h){if(N0.stunTimer>0.4||N0.iceTimer>0)continue;let S=Math.hypot(N0.pos.x-A.x,N0.pos.z-A.z);if(S<I0)I0=S,G0=N0}}let l0,c0=2.6;if(G0)l0=G0.pos,c0=1.6;else{let N0=M+Math.PI+(n-(W.length-1)/2)*0.75;l0=new T(A.x+Math.sin(N0)*(3.2+n%2*1.4),A.y,A.z+Math.cos(N0)*(3.2+n%2*1.4)),c0=0.8}let Q0=l0.x-m.pos.x,D0=l0.z-m.pos.z,P0=Math.hypot(Q0,D0),T0=0;if(P0>c0){let N0=Math.min(P0-c0,(m.spec.speed*1.05+P0*0.35)*R);m.pos.x+=Q0/P0*N0,m.pos.z+=D0/P0*N0,j.resolveCollisions(m.pos,0.55,!1);let m0=Math.atan2(Q0,D0)-m.yaw;while(m0>Math.PI)m0-=Math.PI*2;while(m0<-Math.PI)m0+=Math.PI*2;m.yaw+=m0*Math.min(1,10*R),T0=1}if(G0&&P0<2.8&&m.attackCd<=0){if(m.attackCd=1.8,m.attackAnim=0.45,G0.stunTimer=Math.max(G0.stunTimer||0,4),y)y(m,G0)}let M0=Math.hypot(m.pos.x-A.x,m.pos.z-A.z);if(!G0&&M0<2.6&&m.sparringCd<=0&&m.attackCd<=0){if(m.sparringCd=14+Math.random()*10,m.attackAnim=0.42,l)l(m)}let b0=j.getTerrainHeight(m.pos.x,m.pos.z),K8=C&&m.spec.canFly||m.spec.canFly&&P0>6,Q8=f&&m.spec.canDiveUnderwater,J0=K8?Math.max(b0+1.5,A.y+0.5+Math.sin(L*3+n)*0.4):Q8?Math.max(b0+0.5,A.y):Math.max(b0,E9);m.pos.y=E8.lerp(m.pos.y,J0,Math.min(1,8*R)),m.rig.root.position.copy(m.pos),m.rig.root.rotation.y=m.yaw,P6(m.rig,{time:L+n*0.7,speedRatio:T0,isGrounded:!K8,isFlying:K8,isUnderwater:Q8,isBurrowed:!1,attackTimer:m.attackAnim,specialTimer:0,ragdollTimer:0,animalId:m.animalId})}}return{members:W,wildNpcs:U,conqueredZones:Y,isPackStarted:()=>Z,getPackName:()=>$,startPack:X,addPackMember:D,findNearestRecruitableWildNpc:O,recruitWildNpc:V,plantConquestFlag:F,teleportPackTo:G,resetAll:E,update:_}}function PZ(J,Q,K="world"){if(!J)return;let Z=J.getContext("2d"),$=J.width,W=J.height;if(Z.clearRect(0,0,$,W),Q.activeServer==="city"&&K!=="house"){Jq(Z,$,W,Q,K);return}if(K==="house"){e5(Z,$,W,Q);return}let U=K==="mini"?115:qJ+5,Y=K==="mini"?Q.playerPos.x:0,q=K==="mini"?Q.playerPos.z:0,H=(G)=>((G-Y)/(U*2)+0.5)*$,N=(G)=>((G-q)/(U*2)+0.5)*W,X=$/(U*2);Z.fillStyle="#2d5c2c",Z.fillRect(0,0,$,W),Z.fillStyle="#5a9c46",Z.fillRect(H(-56),N(-24),112*X,66*X),Z.fillStyle="#dcebf7",Z.fillRect(H(10),N(-210),195*X,192*X),Z.fillStyle="#dfae60",Z.fillRect(H(-210),N(36),275*X,174*X),Z.fillStyle="#26a0c4",Z.beginPath(),Z.arc(H(-92),N(118),Math.max(4,13*X),0,Math.PI*2),Z.fill(),Z.fillStyle="#e7cf93",Z.beginPath(),Z.moveTo($,0);for(let G=-210;G<=210;G+=12)Z.lineTo(H(v8(G)-10),N(G));Z.lineTo($,W),Z.closePath(),Z.fill(),Z.fillStyle="#187ca3",Z.beginPath(),Z.moveTo($,0);for(let G=-210;G<=210;G+=12)Z.lineTo(H(v8(G)+1),N(G));Z.lineTo($,W),Z.closePath(),Z.fill(),Z.fillStyle="#9c6e44";let D=v8(26)-4;Z.fillRect(H(D),N(23.5),28*X,Math.max(2.5,5*X)),Z.fillStyle="#474c54",Z.fillRect(H(-60),N(21.4),128*X,Math.max(3,9.2*X)),Z.fillRect(H(-48.3),N(-36),Math.max(3,8.6*X),76*X),Z.fillRect(H(39.7),N(-36),Math.max(3,8.6*X),76*X),Z.strokeStyle="#f2ca46",Z.lineWidth=Math.max(1,X*0.6),Z.setLineDash([4,4]),Z.beginPath(),Z.moveTo(H(-58),N(26)),Z.lineTo(H(66),N(26)),Z.stroke(),Z.setLineDash([]),Z.fillStyle="#c4a682";for(let G of Q.world.cottages)Z.fillRect(H(G.x-G.w/2),N(G.z-G.d/2),G.w*X,G.d*X);Z.fillStyle="#f4ead8",Z.strokeStyle="#73452c",Z.lineWidth=Math.max(1.2,0.8*X),Z.fillRect(H(-14),N(-10),28*X,18*X),Z.strokeRect(H(-14),N(-10),28*X,18*X),Z.beginPath(),Z.moveTo(H(-14),N(-1)),Z.lineTo(H(14),N(-1)),Z.moveTo(H(0),N(-10)),Z.lineTo(H(0),N(8)),Z.stroke(),Z.fillStyle="rgba(130,136,134,0.88)",Z.fillRect(H(z8.minX),N(z8.minZ),(z8.maxX-z8.minX)*X,(z8.maxZ-z8.minZ)*X),Z.strokeStyle="#2c6e49",Z.lineWidth=2,Z.strokeRect(H(z8.minX),N(z8.minZ),(z8.maxX-z8.minX)*X,(z8.maxZ-z8.minZ)*X),Z.fillStyle="#5e9145",Z.fillRect(H(z8.enclosureMinX),N(z8.enclosureMinZ),(z8.enclosureMaxX-z8.enclosureMinX)*X,(z8.enclosureMaxZ-z8.enclosureMinZ)*X);for(let G of Q.zoo.spotlights)Z.fillStyle="rgba(255, 232, 95, 0.55)",Z.beginPath(),Z.arc(H(G.target.x),N(G.target.z),Math.max(3,G.radius*X),0,Math.PI*2),Z.fill();let O=Q.world.sanctuaryPos;if(Z.fillStyle=Q.sanctuaryUnlocked?"#4ef2b0":"#a8b5b0",Z.beginPath(),Z.arc(H(O.x),N(O.z),K==="mini"?5:7,0,Math.PI*2),Z.fill(),Z.strokeStyle="#ffffff",Z.lineWidth=1.6,Z.stroke(),Q.nestPos)Z.fillStyle="#ff9be0",Z.beginPath(),Z.arc(H(Q.nestPos.x),N(Q.nestPos.z),K==="mini"?4.8:6.5,0,Math.PI*2),Z.fill(),Z.strokeStyle="#4a1b39",Z.lineWidth=1.6,Z.stroke();Z.fillStyle="#a8ff78";for(let G of Q.zoo.preyList){if(!G.alive)continue;Z.beginPath(),Z.arc(H(G.pos.x),N(G.pos.z),K==="mini"?2.2:2.8,0,Math.PI*2),Z.fill()}for(let G of Q.world.tokens){if(G.collected)continue;Z.fillStyle=G.underwater?"#5cf2ff":"#ffd845",Z.beginPath(),Z.arc(H(G.x),N(G.z),K==="mini"?4.2:5.5,0,Math.PI*2),Z.fill(),Z.strokeStyle="#1b1b1b",Z.lineWidth=1.2,Z.stroke()}for(let G of Q.npcs){if(G.server!=="wildlands")continue;Z.fillStyle=G.role==="zookeeper"?"#2df2d0":G.role==="hunter"?"#9c5a24":"#ff4d4d",Z.beginPath(),Z.arc(H(G.pos.x),N(G.pos.z),K==="mini"?3.8:4.6,0,Math.PI*2),Z.fill(),Z.strokeStyle="#111",Z.lineWidth=1,Z.stroke()}if(K==="world"){Z.font="700 13px system-ui, -apple-system, sans-serif",Z.textAlign="center";let G=[{text:"\uD83C\uDFE0 OWNER'S HOUSE",x:0,z:-1,col:"#2b1b10"},{text:"\uD83D\uDEE3️ LITTLE STREETS",x:-16,z:34,col:"#ffffff"},{text:"\uD83C\uDF32 BIG FOREST",x:-118,z:-72,col:"#eefbe8"},{text:"✨ FREEDOM SANCTUARY",x:-118,z:-140,col:"#7affcb"},{text:"❄️ SNOW PLACES",x:75,z:-115,col:"#1c3b57"},{text:"\uD83C\uDFDC️ GOLDEN DESERT",x:-102,z:145,col:"#4a290b"},{text:"\uD83C\uDF0A DEEP OCEAN",x:148,z:5,col:"#e8fbff"},{text:"\uD83E\uDD81 CITY ZOO",x:29,z:93,col:"#ffe878"}];for(let E of G){Z.fillStyle="rgba(10,16,22,0.52)";let _=Z.measureText(E.text),R=H(E.x),L=N(E.z);Z.fillRect(R-_.width/2-5,L-11,_.width+10,16),Z.fillStyle=E.col,Z.fillText(E.text,R,L+1)}}let V=H(Q.playerPos.x),F=N(Q.playerPos.z);Z.save(),Z.translate(V,F),Z.rotate(-Q.playerYaw+Math.PI),Z.fillStyle=Q.isBurrowed?"#d98a4a":Q.isUnderwater?"#4df2ff":"#ffffff",Z.strokeStyle="#111820",Z.lineWidth=2,Z.beginPath(),Z.moveTo(0,-8),Z.lineTo(6,6),Z.lineTo(0,3),Z.lineTo(-6,6),Z.closePath(),Z.fill(),Z.stroke(),Z.restore()}function e5(J,Q,K,Z){let q=(V)=>(V- -26)/52*Q,H=(V)=>(V- -24)/56*K,N=Q/52,X=K/56;J.fillStyle="#5c9c47",J.fillRect(0,0,Q,K),J.fillStyle="#40454d",J.fillRect(0,H(21.4),Q,9.2*X),J.strokeStyle="#f2ca46",J.lineWidth=2,J.setLineDash([10,10]),J.beginPath(),J.moveTo(0,H(26)),J.lineTo(Q,H(26)),J.stroke(),J.setLineDash([]),J.strokeStyle="#7c5330",J.lineWidth=4,J.strokeRect(q(-24),H(-22),48*N,36*X),J.fillStyle="#ad7e52",J.fillRect(q(-4),H(8),8*N,3.6*X),J.fillRect(q(3),H(-13.4),8*N,3.4*X),J.fillStyle="#dcb98e",J.fillRect(q(-14),H(-10),28*N,18*X),J.fillStyle="rgba(180,82,61,0.18)",J.fillRect(q(-14),H(-1),14*N,9*X),J.fillStyle="rgba(215,230,238,0.35)",J.fillRect(q(0),H(-1),14*N,9*X),J.fillStyle="rgba(92,124,158,0.22)",J.fillRect(q(-14),H(-10),14*N,9*X),J.fillStyle="rgba(82,158,88,0.22)",J.fillRect(q(0),H(-10),14*N,9*X),J.fillStyle="#3f657d",J.fillRect(q(-11.8),H(1),2*N,4.8*X),J.fillStyle="#7c5332",J.fillRect(q(-8.3),H(2),1.8*N,2.8*X),J.fillStyle="#d98a4a",J.beginPath(),J.arc(q(-5.8),H(6.2),1.15*N,0,Math.PI*2),J.fill(),J.fillStyle="#5c7c9e",J.fillRect(q(-12.6),H(-7.7),4.8*N,3.8*X),J.fillStyle="#8f623d",J.fillRect(q(5),H(2.7),3.6*N,2.2*X),J.strokeStyle="#36261a",J.lineWidth=5;let D=[[-14,8,-2.2,8],[2.2,8,14,8],[-14,-10,4.5,-10],[9.5,-10,14,-10],[-14,-10,-14,1.5],[-14,4.5,-14,8],[14,-10,14,8],[-14,-1,-7.5,-1],[-3.5,-1,4.5,-1],[8.5,-1,14,-1],[0,-10,0,-5.5],[0,-2,0,2.2],[0,5.5,0,8]];for(let[V,F,G,E]of D)J.beginPath(),J.moveTo(q(V),H(F)),J.lineTo(q(G),H(E)),J.stroke();J.font="700 13px system-ui, -apple-system, sans-serif",J.textAlign="center";let O=[["LIVING ROOM",-7,3.2,"#2d1c10"],["\uD83D\uDECF️ PET BED",-5.8,6.6,"#5c2d0c"],["KITCHEN",7,3.6,"#1f2d38"],["BEDROOM",-7,-5.4,"#1c2a3a"],["SUNROOM",7,-5.4,"#1b3b1e"],["\uD83D\uDEAA FRONT DOOR",0,9.8,"#ffffff"],["\uD83D\uDEAA BACK PATIO",7,-11.8,"#ffffff"],["\uD83D\uDC3E PET FLAP",-16.8,3,"#ffffff"],["\uD83D\uDEE3️ LITTLE STREET",0,26.5,"#ffe066"]];for(let[V,F,G,E]of O)J.fillStyle=E,J.fillText(V,q(F),H(G));for(let V of Z.npcs){if(V.pos.x<-26||V.pos.x>26||V.pos.z<-24||V.pos.z>32)continue;J.fillStyle=V.role==="zookeeper"?"#2df2d0":"#ff4d4d",J.beginPath(),J.arc(q(V.pos.x),H(V.pos.z),6,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.lineWidth=1.5,J.stroke()}if(Z.playerPos.x>=-26&&Z.playerPos.x<=26&&Z.playerPos.z>=-24&&Z.playerPos.z<=32)J.save(),J.translate(q(Z.playerPos.x),H(Z.playerPos.z)),J.rotate(-Z.playerYaw+Math.PI),J.fillStyle="#ffffff",J.strokeStyle="#111",J.lineWidth=2,J.beginPath(),J.moveTo(0,-10),J.lineTo(7,7),J.lineTo(0,4),J.lineTo(-7,7),J.closePath(),J.fill(),J.stroke(),J.restore()}function Jq(J,Q,K,Z,$){let W=$==="mini"?75:$6+5,U=$==="mini"?Z.playerPos.x:0,Y=$==="mini"?Z.playerPos.z:0,q=(X)=>((X-U)/(W*2)+0.5)*Q,H=(X)=>((X-Y)/(W*2)+0.5)*K,N=Q/(W*2);J.fillStyle="#383d45",J.fillRect(0,0,Q,K),J.strokeStyle="#f2ca46",J.lineWidth=Math.max(1,N*0.6),J.setLineDash([5,5]);for(let X of[22,-32,74])J.beginPath(),J.moveTo(q(-125),H(X)),J.lineTo(q(125),H(X)),J.stroke();for(let X of[-52,52])J.beginPath(),J.moveTo(q(X),H(-125)),J.lineTo(q(X),H(125)),J.stroke();J.setLineDash([]),J.fillStyle="#68788a",J.strokeStyle="#252c36",J.lineWidth=1.5;for(let X of Z.cityServer.buildings)J.fillRect(q(X.x-X.w/2),H(X.z-X.d/2),X.w*N,X.d*N),J.strokeRect(q(X.x-X.w/2),H(X.z-X.d/2),X.w*N,X.d*N);J.fillStyle="#aeb4ba",J.beginPath(),J.arc(q(0),H(48),16*N,0,Math.PI*2),J.fill(),J.fillStyle="#26b2d9",J.beginPath(),J.arc(q(0),H(48),6.8*N,0,Math.PI*2),J.fill(),J.fillStyle="#f0ebe3",J.strokeStyle="#3686b8",J.lineWidth=2.2,J.fillRect(q(s8.minX),H(s8.minZ),(s8.maxX-s8.minX)*N,(s8.maxZ-s8.minZ)*N),J.strokeRect(q(s8.minX),H(s8.minZ),(s8.maxX-s8.minX)*N,(s8.maxZ-s8.minZ)*N);for(let X of Z.cityServer.cityTokens){if(X.collected)continue;J.fillStyle="#ffd845",J.beginPath(),J.arc(q(X.x),H(X.z),$==="mini"?4.2:5.5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.lineWidth=1.2,J.stroke()}J.fillStyle="#a8ff78";for(let X of Z.cityServer.cityPrey){if(!X.alive)continue;J.beginPath(),J.arc(q(X.pos.x),H(X.pos.z),2.5,0,Math.PI*2),J.fill()}for(let X of Z.cityServer.adopters)J.fillStyle="#ff6eb4",J.beginPath(),J.arc(q(X.pos.x),H(X.pos.z),$==="mini"?4:5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.stroke();for(let X of Z.npcs){if(X.server!=="city")continue;J.fillStyle=X.role==="zookeeper"?"#2df2d0":"#9c5a24",J.beginPath(),J.arc(q(X.pos.x),H(X.pos.z),$==="mini"?4:5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.stroke()}if($==="world"){J.font="700 13px system-ui, -apple-system, sans-serif",J.textAlign="center";let X=[["\uD83C\uDFE5 PET SHELTER",0,-1,"#1d4d6e"],["⛲ CENTRAL PLAZA FOUNTAIN",0,56,"#dff8ff"],["\uD83C\uDFD9️ WEST SKYSCRAPERS",-82,18,"#ffffff"],["\uD83C\uDFD9️ EAST SKYSCRAPERS",82,18,"#ffffff"],["\uD83D\uDE95 DOWNTOWN AVENUE",0,24,"#ffe878"]];for(let[D,O,V,F]of X){J.fillStyle="rgba(10,16,22,0.58)";let G=J.measureText(D);J.fillRect(q(O)-G.width/2-5,H(V)-11,G.width+10,16),J.fillStyle=F,J.fillText(D,q(O),H(V)+1)}}J.save(),J.translate(q(Z.playerPos.x),H(Z.playerPos.z)),J.rotate(-Z.playerYaw+Math.PI),J.fillStyle="#ffffff",J.strokeStyle="#111",J.lineWidth=2,J.beginPath(),J.moveTo(0,-8),J.lineTo(6,6),J.lineTo(0,3),J.lineTo(-6,6),J.closePath(),J.fill(),J.stroke(),J.restore()}class NY{constructor(){this.ctx=null,this.muted=!1}ensureContext(){if(this.muted)return null;if(!this.ctx&&typeof window!=="undefined"){let J=window.AudioContext||window.webkitAudioContext;if(J)this.ctx=new J}if(this.ctx&&this.ctx.state==="suspended")this.ctx.resume().catch(()=>{});return this.ctx}tone(J,Q,K,Z="sine",$=0.14){let W=this.ensureContext();if(!W)return;let U=W.currentTime,Y=W.createOscillator(),q=W.createGain();Y.type=Z,Y.frequency.setValueAtTime(J,U),Y.frequency.exponentialRampToValueAtTime(Math.max(20,Q),U+K),q.gain.setValueAtTime(0.001,U),q.gain.linearRampToValueAtTime($,U+0.02),q.gain.exponentialRampToValueAtTime(0.001,U+K),Y.connect(q),q.connect(W.destination),Y.start(U),Y.stop(U+K+0.02)}playAttack(){this.tone(360,110,0.22,"sawtooth",0.13),this.tone(540,220,0.14,"triangle",0.1)}playSpecial(){this.tone(280,740,0.28,"triangle",0.14),setTimeout(()=>this.tone(480,960,0.22,"sine",0.1),80)}playBurrow(J=!0){if(J)this.tone(180,62,0.34,"triangle",0.18);else this.tone(80,260,0.26,"triangle",0.16)}playSplash(){this.tone(310,130,0.3,"sine",0.16),this.tone(520,190,0.24,"triangle",0.09)}playDartShoot(){this.tone(920,280,0.12,"sawtooth",0.1)}playTranquilized(){this.tone(440,95,0.65,"sine",0.18),setTimeout(()=>this.tone(220,65,0.55,"triangle",0.14),160)}playAlarm(){this.tone(720,520,0.22,"square",0.12),setTimeout(()=>this.tone(760,540,0.24,"square",0.12),240)}playToken(){this.tone(523,659,0.18,"triangle",0.14),setTimeout(()=>this.tone(659,880,0.24,"triangle",0.14),110),setTimeout(()=>this.tone(880,1046,0.32,"sine",0.15),220)}playPreyCatch(){this.tone(420,680,0.15,"triangle",0.12)}playHurt(){this.tone(260,105,0.28,"sawtooth",0.15)}playVictory(){[523,659,784,1046].forEach((J,Q)=>{setTimeout(()=>this.tone(J,J*1.02,0.36,"triangle",0.15),Q*130)})}toggleMute(){return this.muted=!this.muted,this.muted}}var R8=new NY;class TZ{constructor(J,Q){this.canvas=J,this.ui=Q,this.mode="select",this.activeServer="wildlands",this.selectedAnimalId="otter",this.spec=k6(this.selectedAnimalId),this.renderer=new CZ({canvas:J,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=S7,this.renderer.toneMapping=g7,this.renderer.toneMappingExposure=1.08,this.scene=new KQ,this.scene.fog=new dJ(13494520,0.0042),this.camera=new K9(56,window.innerWidth/window.innerHeight,0.15,520),this.hemiLight=new NQ(14283007,6057542,0.85),this.scene.add(this.hemiLight),this.ambientLight=new OQ(16777215,0.32),this.scene.add(this.ambientLight),this.sunLight=new DQ(16774365,1.85),this.sunLight.position.set(55,85,45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;let K=95;this.sunLight.shadow.camera.left=-K,this.sunLight.shadow.camera.right=K,this.sunLight.shadow.camera.top=K,this.sunLight.shadow.camera.bottom=-K,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.wildlandsGroup=new Y0,this.scene.add(this.wildlandsGroup),this.world=YY(this.wildlandsGroup,this.scene),this.zoo=UY(this.wildlandsGroup,this.world,this.sunLight,this.hemiLight,this.ambientLight,this.scene),this.cityServer=XY(this.scene),this.npcManager=HY(this.scene,this.world),this.packManager=qY(this.scene,this.wildlandsGroup,this.cityServer.root),this.packOpen=!1,this.pedestal=new Y0;let Z=new b(new a0(1.75,2.05,0.45,24),new Z0({color:6263880,roughness:0.9}));Z.position.y=-0.22,Z.receiveShadow=!0,this.pedestal.add(Z),this.pedestal.position.set(-5.8,0.25,6.2),this.scene.add(this.pedestal),this.captureNetMesh=new b(new t0(1.25,10,8),new Z0({color:12757896,wireframe:!0})),this.captureNetMesh.visible=!1,this.scene.add(this.captureNetMesh),this.playerPos=new T(-5.8,0.25,6.2),this.playerVel=new T,this.playerYaw=Math.PI,this.isGrounded=!0,this.isFlying=!1,this.isUnderwater=!1,this.isBurrowed=!1,this.hearts=3,this.maxHearts=3,this.tokensCollected=0,this.tokensNeeded=3,this.preyCaught=0,this.stunnedCount=0,this.escapedZooCount=0,this.wasInZoo=!1,this.wasInShelter=!1,this.freeRoamAfterWin=!1,this.attackCooldown=0,this.attackAnimTimer=0,this.specialCooldown=0,this.specialActiveTimer=0,this.invulnTimer=0,this.speedBoostTimer=0,this.ragdollTimer=0,this.blackoutTimer=0,this.blackoutAction=null,this.spotlightLockout=0,this.drownTimer=0,this.timeStopTimer=0,this.hamsterPowerCooldown=0,this.decoyMesh=null,this.decoyPos=null,this.decoyTimer=0,this.scentLine=null,this.projectiles=[],this.particles=[],this.shockwaves=[],this.nestPos=null,this.nestMesh=null,this.nestServer="wildlands",this.babies=[],this.camYaw=Math.PI,this.camPitch=0.34,this.camDist=7.4,this.isDraggingCam=!1,this.lastMouseX=0,this.lastMouseY=0,this.touchCamId=null,this.keys={},this.joyX=0,this.joyY=0,this.holdFlyUp=!1,this.holdFlyDown=!1,this.mapOpen=!1,this.mapMode="world",this.playerRig=null,this.setAnimal(this.selectedAnimalId),this.clock=new VQ,this.elapsed=0,this.hudTick=0,this.bindEvents(),this.animate=this.animate.bind(this),requestAnimationFrame(this.animate)}setAnimal(J){if(this.selectedAnimalId=J,this.spec=k6(J),this.playerRig)this.scene.remove(this.playerRig.root);if(this.playerRig=C6(J),this.playerRig.root.position.copy(this.playerPos),this.scene.add(this.playerRig.root),!this.spec.canDiveUnderwater&&this.isUnderwater)this.exitUnderwater();if(!this.spec.canBurrow&&this.isBurrowed)this.toggleBurrow(!0);if(!this.spec.canFly&&this.isFlying)this.isFlying=!1;if(this.ui.onAnimalChanged)this.ui.onAnimalChanged(this.spec)}startGame(){this.mode="playing",this.pedestal.visible=!1,this.hearts=this.maxHearts,this.tokensCollected=0,this.preyCaught=0,this.stunnedCount=0,this.freeRoamAfterWin=!1,this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.ragdollTimer=0,this.blackoutTimer=0,this.blackoutAction=null,this.drownTimer=0,this.timeStopTimer=0,this.hamsterPowerCooldown=0,this.captureNetMesh.visible=!1,this.attackCooldown=0,this.specialCooldown=0,this.specialActiveTimer=0,this.invulnTimer=1.5;for(let J of this.world.tokens)J.collected=!1,J.mesh.visible=!0;for(let J of this.cityServer.cityTokens)J.collected=!1,J.mesh.visible=!0;if(this.zoo.setEnclosureGateOpen(!1),this.cityServer.setKennelOpen(!1),this.npcManager.clearDarts(),this.nestMesh)this.scene.remove(this.nestMesh),this.nestMesh=null,this.nestPos=null;while(this.babies.length>0){let J=this.babies.pop();this.scene.remove(J.rig.root)}this.packManager.resetAll(),this.switchServer("wildlands",new T(-5.8,0.24,5.2),!0),this.playerVel.set(0,0,0),this.playerYaw=0,this.camYaw=0.25,this.camPitch=0.34,this.wasInZoo=!1,this.wasInShelter=!1,this.ui.onToast("\uD83D\uDC3E You're inside your Owner's House! Watch out for Owners, Dart Zookeepers, Brown-Uniform Hunters & water (5s drown for land animals)!","info"),this.ui.onModeChanged("playing")}getActiveWorld(){return this.activeServer==="city"?this.cityServer:this.world}switchServer(J,Q=null,K=!1){if(this.activeServer=J,this.wildlandsGroup.visible=J==="wildlands",this.cityServer.root.visible=J==="city",this.npcManager.setActiveServer(J),this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.drownTimer=0,this.nestMesh)this.nestMesh.visible=this.nestServer===J;if(Q)this.playerPos.copy(Q);else if(J==="city")this.playerPos.set(0,0.2,32);else this.playerPos.set(0,0.2,26);if(this.playerVel.set(0,0,0),this.babies.forEach((Z,$)=>{Z.pos.copy(this.playerPos).add(new T(($+1)*1.1,0,1.2)),Z.rig.root.position.copy(Z.pos)}),this.packManager.teleportPackTo(this.playerPos),!K)if(J==="city")this.ui.onToast("\uD83C\uDFD9️ Connected to BIG CITY SERVER! Far from the forest — explore skyscrapers, Plaza Fountain & Pet Shelter!","info");else this.ui.onToast("\uD83C\uDF32 Connected to WILDLANDS SERVER! House, Little Streets, Big Forest, Snow, Desert, Ocean & City Zoo!","info")}returnToSelect(){this.mode="select",this.switchServer("wildlands",new T(-5.8,0.25,6.2),!0),this.pedestal.visible=!0,this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.ragdollTimer=0,this.captureNetMesh.visible=!1,this.playerRig.root.position.copy(this.playerPos),this.ui.onModeChanged("select")}continueFreeRoam(){this.freeRoamAfterWin=!0,this.mode="playing",this.ui.onModeChanged("playing"),this.ui.onToast("\uD83C\uDF0D Free Roam active! Keep exploring Wildlands & Big City Server, or switch animals anytime.","success")}triggerAttack(){if(this.mode!=="playing"||this.attackCooldown>0||this.ragdollTimer>0||this.blackoutTimer>0)return;this.attackCooldown=this.spec.attackCooldown,this.attackAnimTimer=0.45,R8.playAttack();let J=new T(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw)),Q=this.playerPos.clone().addScaledVector(J,1.8),K=this.spec.id==="lion"?11:this.spec.id==="dog"||this.spec.id==="owl"||this.spec.id==="rabbit"||this.spec.id==="bat"||this.spec.id==="crow"||this.spec.id==="hedgehog"?8.8:this.spec.id==="dragon"?7.5:4.8,Z=this.spec.id==="dragon"?16734751:this.spec.id==="bat"?10841087:this.spec.id==="lion"?16764733:this.spec.id==="hedgehog"?14267266:this.spec.id==="hummingbird"?3012008:this.spec.id==="crow"?6057858:this.spec.id==="snake"||this.spec.id==="python"?4584056:this.spec.id==="otter"?5104383:this.spec.id==="owl"?12759295:16758853;if(this.spawnShockwave(this.playerPos,K,Z),this.spawnParticles(Q,Z,14,4.8),this.spec.id==="hamster")for(let Y=-1;Y<=1;Y++){let q=this.playerYaw+Y*0.14,H=new T(Math.sin(q),0.08,Math.cos(q)).normalize(),N=new b(new q8(0.11,0.28,6),new Z0({color:3880238}));N.position.copy(this.playerPos).add(new T(0,0.5,0)),this.scene.add(N),this.projectiles.push({mesh:N,pos:N.position.clone(),vel:H.multiplyScalar(24),life:1.4,kind:"stun"})}else if(this.spec.id==="dragon")for(let Y=-1;Y<=1;Y++){let q=this.playerYaw+Y*0.12,H=new T(Math.sin(q),-0.04,Math.cos(q)).normalize(),N=new b(new t0(0.32,10,8),new D8({color:Y===0?16768322:16734751}));N.position.copy(this.playerPos).add(new T(0,1,0)),this.scene.add(N),this.projectiles.push({mesh:N,pos:N.position.clone(),vel:H.multiplyScalar(28),life:1.8,kind:"fire"})}else if(this.spec.id==="hedgehog")for(let Y=0;Y<10;Y++){let q=Y/10*Math.PI*2,H=new T(Math.sin(q),0.06,Math.cos(q)).normalize(),N=new b(new q8(0.065,0.45,5),new Z0({color:Y%2===0?6045222:15260358}));N.rotation.x=Math.PI/2,N.position.copy(this.playerPos).add(new T(0,0.45,0)),this.scene.add(N),this.projectiles.push({mesh:N,pos:N.position.clone(),vel:H.multiplyScalar(22),life:0.9,kind:"stun"})}if(this.spec.id==="cat"||this.spec.id==="fox"||this.spec.id==="snake"||this.spec.id==="python"||this.spec.id==="falcon"||this.spec.id==="cougar"||this.spec.id==="hummingbird"||this.spec.id==="crow"){let Y=this.spec.id==="cougar"||this.spec.id==="hummingbird"?15:11;this.playerVel.x+=J.x*Y,this.playerVel.z+=J.z*Y}let $=this.spec.id==="lion"||this.spec.id==="python"||this.spec.id==="dragon"?6:this.spec.id==="snake"||this.spec.id==="owl"||this.spec.id==="bat"||this.spec.id==="hedgehog"?5.5:4.2,W=this.npcManager.stunNearby(Q,K,$),U=0;if(this.activeServer==="city"){for(let Y of this.cityServer.adopters)if(Math.hypot(Y.pos.x-Q.x,Y.pos.z-Q.z)<=K)Y.stunTimer=Math.max(Y.stunTimer,$),U++}if(W+U>0)this.stunnedCount+=W+U,this.ui.onToast(`\uD83D\uDCA5 ${this.spec.attackName}! Stunned ${W+U} pursuer${W+U>1?"s":""}!`,"success");if(this.activeServer==="wildlands"&&!this.zoo.isEnclosureGateOpen()&&Math.hypot(this.playerPos.x-29,this.playerPos.z-64)<5.5)this.zoo.setEnclosureGateOpen(!0),this.spawnParticles(new T(29,1.4,64),11893565,20,6),this.ui.onToast("\uD83D\uDD13 Smashed open the Zoo Enclosure Gate! Now dodge the sweeping Spotlights!","success");if(this.activeServer==="city"&&!this.cityServer.isKennelOpen()&&Math.hypot(this.playerPos.x+8,this.playerPos.z+1)<5.5)this.cityServer.setKennelOpen(!0),this.spawnParticles(new T(-8,1.4,-1),14261048,20,6),this.ui.onToast("\uD83D\uDD13 Broke open the Pet Shelter Kennel! Sprint past the Adopters out into the Big City!","success");this.tryCatchPrey(Q,K*0.72)}triggerTimeStop(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.timeStopTimer=7,this.hamsterPowerCooldown=2,R8.playSpecial(),this.spawnShockwave(this.playerPos,28,7272447),this.ui.onToast("⏱️ HAMSTER TIME STOP (7s)!! Everything in the world is frozen solid!","success")}triggerHamsterFire(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=0.8,this.attackAnimTimer=0.45,R8.playAttack();for(let J=-2;J<=2;J++){let Q=this.playerYaw+J*0.1,K=new T(Math.sin(Q),0.02,Math.cos(Q)).normalize(),Z=new b(new t0(0.32,10,8),new D8({color:J%2===0?16731162:16765503}));Z.position.copy(this.playerPos).add(new T(0,0.55,0)),this.scene.add(Z),this.projectiles.push({mesh:Z,pos:Z.position.clone(),vel:K.multiplyScalar(28),life:1.7,kind:"fire"})}if(this.activeServer==="city"&&!this.cityServer.isKennelOpen()&&Math.hypot(this.playerPos.x+8,this.playerPos.z+1)<8)this.cityServer.setKennelOpen(!0);if(this.activeServer==="wildlands"&&!this.zoo.isEnclosureGateOpen()&&Math.hypot(this.playerPos.x-29,this.playerPos.z-64)<8)this.zoo.setEnclosureGateOpen(!0);this.spawnParticles(this.playerPos,16736799,18,5),this.ui.onToast("\uD83D\uDD25 HAMSTER FIRE BREATH! Scorching blazing fireballs!","success")}triggerHamsterWater(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=0.8,this.attackAnimTimer=0.45,R8.playSplash();for(let J=-2;J<=2;J++){let Q=this.playerYaw+J*0.09,K=new T(Math.sin(Q),0.03,Math.cos(Q)).normalize(),Z=new b(new t0(0.3,10,8),new D8({color:J%2===0?2537707:9369087}));Z.position.copy(this.playerPos).add(new T(0,0.55,0)),this.scene.add(Z),this.projectiles.push({mesh:Z,pos:Z.position.clone(),vel:K.multiplyScalar(30),life:1.5,kind:"water"})}this.spawnShockwave(this.playerPos,9.5,4580095),this.npcManager.stunNearby(this.playerPos,9.5,5),this.ui.onToast("\uD83D\uDCA7 HAMSTER WATER BREATH! High-pressure hydro torrent!","info")}triggerHamsterFreeze(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=1.2,this.attackAnimTimer=0.45,R8.playSpecial(),this.spawnShockwave(this.playerPos,16,10286847),this.spawnParticles(this.playerPos,12122623,26,6);let J=this.npcManager.freezeNearby(this.playerPos,16,8.5),Q=0;if(this.activeServer==="city"){for(let K of this.cityServer.adopters)if(Math.hypot(K.pos.x-this.playerPos.x,K.pos.z-this.playerPos.z)<=16){if(K.iceTimer=8.5,!K.iceMesh){let Z=new b(new n0(1.3,2.5,1.3),new r8({color:9237247,transparent:!0,opacity:0.55,roughness:0.1}));Z.position.y=1.25,K.rig.root.add(Z),K.iceMesh=Z}Q++}}for(let K=-1;K<=1;K++){let Z=this.playerYaw+K*0.14,$=new T(Math.sin(Z),0.02,Math.cos(Z)).normalize(),W=new b(new W9(0.32,0),new D8({color:10418431}));W.position.copy(this.playerPos).add(new T(0,0.55,0)),this.scene.add(W),this.projectiles.push({mesh:W,pos:W.position.clone(),vel:$.multiplyScalar(28),life:1.6,kind:"ice"})}this.ui.onToast(`❄️ HAMSTER ICE FREEZE! Froze ${J+Q} target${J+Q===1?"":"s"} in solid 3D ice!`,"success")}tryCatchPrey(J,Q){let K=this.activeServer==="city"?this.cityServer.cityPrey:this.zoo.preyList;for(let Z of K){if(!Z.alive)continue;if(Math.hypot(Z.pos.x-J.x,Z.pos.z-J.z)<Q){if(Z.alive=!1,Z.mesh.visible=!1,Z.respawnTimer=22,this.preyCaught++,this.speedBoostTimer=Math.max(this.speedBoostTimer,3.5),this.hearts<this.maxHearts)this.hearts++;R8.playPreyCatch(),this.spawnParticles(Z.pos,10223477,14,4),this.ui.onToast(`\uD83C\uDF56 Caught a 3D ${Z.kind}! +Speed Boost & Heart restored!`,"success");break}}}triggerSpecial(){if(this.mode!=="playing"||this.specialCooldown>0||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.spec.id==="otter"){if(this.getActiveWorld().getWaterDepthAt(this.playerPos.x,this.playerPos.z)>0.25||this.isUnderwater){this.toggleUnderwaterDive(),this.specialCooldown=this.spec.specialCooldown;return}this.specialCooldown=3.2,this.specialActiveTimer=2.5,this.speedBoostTimer=2.5,R8.playSpecial(),this.spawnParticles(this.playerPos,6022399,14,4),this.ui.onToast("\uD83E\uDDA6 Otter Aqua-Dash! Head East to the Ocean or SW Oasis to Dive Underwater!","info");return}this.specialCooldown=this.spec.specialCooldown,R8.playSpecial();let J=new T(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw));switch(this.spec.id){case"seal":this.specialActiveTimer=3.4,this.speedBoostTimer=3.4,this.playerVel.x=J.x*22,this.playerVel.z=J.z*22,this.spawnParticles(this.playerPos,13102335,18,5),this.ui.onToast("\uD83E\uDDAD Belly Hydro-Slide! Blasting forward!","info");break;case"snake":case"python":this.specialActiveTimer=3.8,this.speedBoostTimer=3.8,this.playerVel.x=J.x*22,this.playerVel.z=J.z*22,this.spawnParticles(this.playerPos,this.spec.id==="python"?14264389:4584056,16,4.5),this.ui.onToast(`\uD83D\uDC0D ${this.spec.specialName}! Blazing slither speed on land & underwater!`,"info");break;case"red_panda":this.isGrounded=!1,this.playerVel.y=16.8,this.playerVel.x+=J.x*11,this.playerVel.z+=J.z*11,this.spawnParticles(this.playerPos,15891771,16,5),this.ui.onToast("\uD83E\uDD9D Canopy Vault! Soaring right over fences & guards!","info");break;case"cat":this.specialActiveTimer=6,this.spawnParticles(this.playerPos,10089067,12,3),this.ui.onToast("\uD83D\uDC08 Shadow Prowl active (6s)! Owners, Zookeepers & Hunters barely notice you.","info");break;case"dog":this.specialActiveTimer=5.5,this.speedBoostTimer=5.5,this.updateDogScentTrail(),this.spawnParticles(this.playerPos,16765514,18,5),this.ui.onToast("\uD83D\uDC15 Scent Sprint! Follow the golden trail toward the nearest Escape Token!","info");break;case"hamster":this.specialActiveTimer=4.5,this.speedBoostTimer=4.5,this.spawnParticles(this.playerPos,16107642,16,4.5),this.ui.onToast("\uD83D\uDC39 Cosmic Turbo Fur-Ball! Try Space to FLY, V to Swim Underwater, or T/1/2/3 Super-Powers!","info");break;case"hedgehog":this.specialActiveTimer=4.2,this.speedBoostTimer=4.2,this.playerVel.x=J.x*26,this.playerVel.z=J.z*26,this.spawnShockwave(this.playerPos,6.5,14267266),this.spawnParticles(this.playerPos,15260358,20,6),this.npcManager.stunNearby(this.playerPos,6.5,4.5),this.ui.onToast("\uD83E\uDD94 SUPERSONIC SPIN-DASH! Blazing spiny hedgehog roll!","success");break;case"falcon":this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,12.5),this.playerVel.x+=J.x*22,this.playerVel.z+=J.z*22,this.speedBoostTimer=3,this.spawnParticles(this.playerPos,11066623,18,6),this.ui.onToast("\uD83E\uDD85 Skyward Jet-Gust! Hold Space to fly even higher!","info");break;case"owl":this.specialActiveTimer=6,this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,9.5),this.spawnParticles(this.playerPos,15261951,16,4),this.ui.onToast("\uD83E\uDD89 Silent Night Glide (6s)! Pursuers slowed & stealth boosted!","info");break;case"dragon":this.isFlying=!0,this.isGrounded=!1,this.specialActiveTimer=4,this.speedBoostTimer=4,this.playerVel.y=Math.max(this.playerVel.y,14.5),this.playerVel.x+=J.x*24,this.playerVel.z+=J.z*24,this.spawnShockwave(this.playerPos,10,16734751),this.spawnParticles(this.playerPos,16758832,26,7),this.npcManager.stunNearby(this.playerPos,10,5),this.ui.onToast("\uD83D\uDC09 Inferno Sky Roar! Soaring skyward in a blazing firestorm!","success");break;case"bat":this.isFlying=!0,this.isGrounded=!1,this.specialActiveTimer=6,this.speedBoostTimer=4,this.playerVel.y=Math.max(this.playerVel.y,10.5),this.playerVel.x+=J.x*16,this.playerVel.z+=J.z*16,this.spawnParticles(this.playerPos,10185727,18,5),this.ui.onToast("\uD83E\uDD87 Midnight Swoop (6s)! Silent night stealth flight active!","info");break;case"hummingbird":this.isFlying=!0,this.isGrounded=!1,this.speedBoostTimer=3,this.playerVel.y=Math.max(this.playerVel.y,9),this.playerVel.x=J.x*28,this.playerVel.z=J.z*28,this.spawnParticles(this.playerPos,3012008,18,6),this.ui.onToast("\uD83D\uDC26 Hyper-Hover Zip! Blur-speed aerial dash!","info");break;case"crow":this.isFlying=!0,this.isGrounded=!1,this.speedBoostTimer=3.5,this.playerVel.y=Math.max(this.playerVel.y,11.5),this.playerVel.x+=J.x*22,this.playerVel.z+=J.z*22,this.spawnShockwave(this.playerPos,8,6057858),this.spawnParticles(this.playerPos,2963272,18,5.5),this.npcManager.stunNearby(this.playerPos,8,3.5),this.ui.onToast("\uD83D\uDC26‍⬛ Shadow Flock Dive! Confused nearby guards & rocketed skyward!","info");break;case"cougar":this.isGrounded=!1,this.playerVel.y=18.2,this.playerVel.x+=J.x*18,this.playerVel.z+=J.z*18,this.speedBoostTimer=3.2,this.spawnParticles(this.playerPos,14262630,18,5.5),this.ui.onToast("\uD83D\uDC06 Mountain Ambush Leap! Clearing fences & zoo walls in one bound!","info");break;case"lion":this.specialActiveTimer=4.5,this.speedBoostTimer=4.5,this.playerVel.x=J.x*24,this.playerVel.z=J.z*24,this.spawnShockwave(this.playerPos,9,16764733),this.spawnParticles(this.playerPos,16764733,22,6),this.npcManager.stunNearby(this.playerPos,9,4.5),this.ui.onToast("\uD83E\uDD81 Savanna Charge! Unstoppable royal stampede!","success");break;case"fox":this.specialActiveTimer=5.5,this.speedBoostTimer=4,this.spawnFoxDecoy(),this.ui.onToast("\uD83E\uDD8A Phantom Decoy deployed! Pursuers are lured to your illusion!","info");break;case"rabbit":this.isGrounded=!1,this.playerVel.y=18.5,this.playerVel.x+=J.x*14,this.playerVel.z+=J.z*14,this.speedBoostTimer=3.2,this.spawnParticles(this.playerPos,16777215,18,5),this.ui.onToast("\uD83D\uDC07 Super Zig-Zag Hop! Massive vertical bound!","info");break}}toggleBurrow(J=!1){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;let Q=this.getActiveWorld();if(this.isBurrowed||J){if(!this.isBurrowed)return;this.isBurrowed=!1;let K=Q.getTerrainHeight(this.playerPos.x,this.playerPos.z);if(this.playerPos.y=Math.max(K,E9+0.1)+0.2,this.playerVel.y=7.5,this.activeServer==="wildlands")this.world.spawnBurrowMound(this.playerPos.x,this.playerPos.z);if(this.spawnParticles(this.playerPos,7228208,22,5.5),R8.playBurrow(!1),this.npcManager.stunNearby(this.playerPos,4.2,3)>0)this.ui.onToast("\uD83D\uDC3E Popped out of the earth & startled a nearby guard!","success");else this.ui.onToast("\uD83C\uDF3F Surfaced back above ground!","info");return}if(!this.spec.canBurrow){this.ui.onToast(`\uD83D\uDEAB Only land animals can burrow underground! (${this.spec.name} cannot burrow)`,"warn");return}if(this.isUnderwater||Q.getWaterDepthAt(this.playerPos.x,this.playerPos.z)>0.2){this.ui.onToast("\uD83C\uDF0A You need solid ground (soil/grass/sand/snow) to burrow!","warn");return}if(!this.isGrounded&&this.playerPos.y>Q.getTerrainHeight(this.playerPos.x,this.playerPos.z)+1.5){this.ui.onToast("⬇️ Land on the ground first to burrow underground!","warn");return}if(this.isBurrowed=!0,this.isFlying=!1,this.activeServer==="wildlands")this.world.spawnBurrowMound(this.playerPos.x,this.playerPos.z);this.spawnParticles(this.playerPos,6044964,24,5.5),this.playerPos.y=Q.getTerrainHeight(this.playerPos.x,this.playerPos.z)-2.6,R8.playBurrow(!0),this.ui.onToast("\uD83D\uDD73️ Burrowed underground! Stay under as long as you want — invisible to owners, hunters, darts & spotlights!","success")}toggleUnderwaterDive(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;if(!this.spec.canDiveUnderwater){this.ui.onToast("\uD83D\uDEAB Only aquatic animals (Otter, Seal, Snakes, Python) & Cosmic Hamster can go underwater!","warn");return}if(this.isBurrowed){this.ui.onToast("\uD83D\uDD73️ Surface from your burrow first before swimming!","warn");return}let J=this.getActiveWorld(),Q=J.getWaterDepthAt(this.playerPos.x,this.playerPos.z);if(this.isUnderwater){this.exitUnderwater();return}if(Q<0.25){this.ui.onToast("\uD83C\uDF0A Wade into the Ocean (East), Desert Oasis (SW), or City Fountain first to dive underwater!","info");return}this.isUnderwater=!0,this.playerPos.y=Math.max(J.getTerrainHeight(this.playerPos.x,this.playerPos.z)+0.4,E9-2.2),this.spawnParticles(this.playerPos,8058111,22,5),R8.playSplash(),this.ui.onToast(`\uD83C\uDF0A Breathing underwater as ${this.spec.name}! Explore coral reefs, fish & the Sunken Pearl!`,"success")}exitUnderwater(){this.isUnderwater=!1,this.playerPos.y=(this.activeServer==="city"?0.6:E9)+0.35,this.playerVel.y=6.5,R8.playSplash(),this.spawnParticles(this.playerPos,12122367,18,5)}triggerJump(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.spec.canFly){this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,9.5);return}if(this.isGrounded&&!this.isBurrowed&&!this.isUnderwater)this.playerVel.y=this.spec.jumpForce*(this.spec.id==="cat"&&this.specialActiveTimer>0?1.25:1),this.isGrounded=!1}buildOrHatchNest(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.isBurrowed||this.isUnderwater){this.ui.onToast("\uD83C\uDF3F Return to dry ground above surface to build a Nest or hatch Babies!","warn");return}if(this.activeServer==="wildlands"&&NJ(this.playerPos.x,this.playerPos.z)){this.ui.onToast("\uD83E\uDD81 Escape the City Zoo first before building your Nest!","warn");return}if(this.activeServer==="city"&&tJ(this.playerPos.x,this.playerPos.z)){this.ui.onToast("\uD83C\uDFE5 Escape the Pet Shelter first before building your Nest!","warn");return}let J=this.getActiveWorld(),Q=this.nestPos&&this.nestServer===this.activeServer&&Math.hypot(this.playerPos.x-this.nestPos.x,this.playerPos.z-this.nestPos.z)<7;if(!this.nestPos||!Q&&this.babies.length===0){if(this.nestMesh)this.scene.remove(this.nestMesh);let W=J.getTerrainHeight(this.playerPos.x,this.playerPos.z);this.nestPos=new T(this.playerPos.x,W,this.playerPos.z),this.nestServer=this.activeServer;let U=new Y0;U.position.copy(this.nestPos);let Y=new Z0({color:7030570,roughness:0.94}),q=new Z0({color:6067782,roughness:0.92}),H=new Z0({color:16248800,roughness:0.35}),N=new b(new u8(1.18,0.34,10,22),Y);N.rotation.x=Math.PI/2,N.position.y=0.24,N.castShadow=!0,N.receiveShadow=!0,U.add(N);for(let D=0;D<12;D++){let O=D/12*Math.PI*2,V=new b(new a0(0.04,0.05,0.95,5),Y);V.position.set(Math.cos(O)*1.15,0.28,Math.sin(O)*1.15),V.rotation.z=Math.PI/2-0.15,V.rotation.y=O+0.5,U.add(V)}let X=new b(new a0(0.95,1.05,0.18,18),q);X.position.y=0.12,X.receiveShadow=!0,U.add(X);for(let[D,O]of[[-0.28,0.18],[0.28,0.12],[0,-0.26]]){let V=new b(new t0(0.18,12,10),H);V.scale.set(0.85,1.18,0.85),V.position.set(D,0.32,O),U.add(V)}this.scene.add(U),this.nestMesh=U,R8.playToken(),this.spawnParticles(this.nestPos,16757734,20,4.5),this.ui.onToast('\uD83E\uDEBA Built a cozy 3D Nest! Press "Have Baby" (N) right here to hatch adorable 3D babies!',"success");return}if(!Q){let W=J.getTerrainHeight(this.playerPos.x,this.playerPos.z);this.nestPos.set(this.playerPos.x,W,this.playerPos.z),this.nestServer=this.activeServer,this.nestMesh.visible=!0,this.nestMesh.position.copy(this.nestPos),this.spawnParticles(this.nestPos,16757734,16,4),R8.playToken(),this.ui.onToast("\uD83E\uDEBA Moved your 3D Nest here! Press (N) again to hatch another baby!","info");return}if(this.babies.length>=5){this.ui.onToast("\uD83D\uDC96 Your family is full (5 adorable 3D babies)! Bring them 3D prey to make them cheer!","info"),this.spawnParticles(this.nestPos,16743096,18,5);return}let K=C6(this.spec.id);K.root.scale.multiplyScalar(0.5);let Z=this.babies.length/5*Math.PI*2,$=this.nestPos.clone().add(new T(Math.cos(Z)*1.1,0.1,Math.sin(Z)*1.1));K.root.position.copy($),this.scene.add(K.root),this.babies.push({rig:K,animalId:this.spec.id,spec:this.spec,pos:$,yaw:this.playerYaw}),R8.playVictory(),this.spawnParticles($,16745928,24,5.5),this.ui.onToast(`\uD83D\uDC23 A baby ${this.spec.name} was born! (${this.babies.length}/5) They'll follow you on your escape!`,"success")}updateBabies(J){let Q=this.getActiveWorld();for(let K=0;K<this.babies.length;K++){let Z=this.babies[K],$;if((this.isBurrowed||this.activeServer==="wildlands"&&NJ(this.playerPos.x,this.playerPos.z))&&this.nestPos&&this.nestServer===this.activeServer){let V=K/Math.max(1,this.babies.length)*Math.PI*2;$=this.nestPos.clone().add(new T(Math.cos(V)*0.9,0.1,Math.sin(V)*0.9))}else if(K===0)$=this.playerPos.clone();else $=this.babies[K-1].pos.clone();let W=$.x-Z.pos.x,U=$.z-Z.pos.z,Y=Math.hypot(W,U),q=K===0?2.1:1.5,H=0;if(Y>q){let V=Math.min(Y-q,(Z.spec.speed*1.05+Y*0.35)*J);Z.pos.x+=W/Y*V,Z.pos.z+=U/Y*V;let G=Math.atan2(W,U)-Z.yaw;while(G>Math.PI)G-=Math.PI*2;while(G<-Math.PI)G+=Math.PI*2;Z.yaw+=G*Math.min(1,10*J),H=0.95}let N=Q.getTerrainHeight(Z.pos.x,Z.pos.z),X=this.isUnderwater&&Z.spec.canDiveUnderwater,D=this.isFlying&&Z.spec.canFly,O=D?Math.max(N+0.5,this.playerPos.y-0.3+Math.sin(this.elapsed*3+K)*0.35):X?Math.max(N+0.4,this.playerPos.y):Math.max(N,E9);Z.pos.y=E8.lerp(Z.pos.y,O,Math.min(1,8*J)),Z.rig.root.position.copy(Z.pos),Z.rig.root.rotation.y=Z.yaw,P6(Z.rig,{time:this.elapsed*1.35+K*0.8,speedRatio:H,isGrounded:!D,isFlying:D,isUnderwater:X,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:Z.animalId})}}triggerTranquilizedToZoo(J="dart"){if(this.blackoutTimer>0)return;if(this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.drownTimer=0,this.ragdollTimer=4.6,this.blackoutTimer=2.6,this.blackoutAction="zoo",this.spotlightLockout=4.5,this.npcManager.clearDarts(),J==="spotlight")R8.playAlarm(),this.ui.onBlackout(!0,"\uD83D\uDEA8 SPOTTED BY ZOO SPOTLIGHT!","Guards caught you and put you right back inside the Zoo Enclosure...");else R8.playTranquilized(),this.ui.onBlackout(!0,"\uD83D\uDC89 TRANQUILIZED BY ZOOKEEPER!","Everything fades to black... Waking up inside the City Zoo as a ragdoll...")}triggerHunterCapture(J){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.drownTimer=0,this.ragdollTimer=3.2,this.blackoutTimer=2.9,this.blackoutAction="shelter",this.npcManager.clearDarts(),this.captureNetMesh.visible=!0,this.captureNetMesh.position.copy(this.playerPos).add(new T(0,0.5,0)),R8.playAlarm(),this.ui.onBlackout(!0,"\uD83D\uDD78️ CAUGHT IN THE HUNTER'S NET!",`${J.name} (Brown Uniform) trapped you in a net and drove you far away to the Big City Pet Shelter...`)}triggerAdoptedByHuman(J){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.drownTimer=0,this.blackoutTimer=2.5,this.blackoutAction="adopted",R8.playToken(),this.ui.onBlackout(!0,`\uD83D\uDC96 ADOPTED BY ${J.name.toUpperCase()}!`,"Someone adopted you from the Pet Shelter and brought you to a house... Try to escape all over again!")}triggerDrown(){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.drownTimer=0,this.blackoutTimer=2.2,this.blackoutAction="drown",R8.playSplash(),R8.playHurt(),this.ui.onBlackout(!0,"\uD83C\uDF0A YOU DROWNED IN WATER!",`${this.spec.name} is a land animal and stayed in water for over 5 seconds! Respawning safely on dry land...`)}completeBlackoutAction(){let J=this.blackoutAction;if(this.blackoutAction=null,this.captureNetMesh.visible=!1,this.ui.onBlackout(!1,"",""),J==="zoo"){if(this.activeServer!=="wildlands")this.switchServer("wildlands",null,!0);let Q=this.world.getTerrainHeight(z8.dropPos.x,z8.dropPos.z);this.playerPos.set(z8.dropPos.x,Q+1.8,z8.dropPos.z),this.playerVel.set((Math.random()-0.5)*4,2.5,(Math.random()-0.5)*4),this.zoo.setEnclosureGateOpen(!1),this.wasInZoo=!0,this.ragdollTimer=2.3,this.ui.onToast("\uD83E\uDD81 Woke up in the CITY ZOO as a ragdoll! Attack the wooden gate (or burrow/fly out) & dodge Spotlights!","warn")}else if(J==="shelter")this.switchServer("city",s8.kennelPos.clone(),!0),this.cityServer.setKennelOpen(!1),this.wasInShelter=!0,this.ragdollTimer=0.8,this.ui.onToast("\uD83C\uDFE5 You ended up in the BIG CITY PET SHELTER! Attack the kennel door & escape before Adopters adopt you!","warn");else if(J==="adopted")this.switchServer("wildlands",new T(-5.8,0.24,5.2),!0),this.hearts=this.maxHearts,this.invulnTimer=2.5,this.ui.onToast("\uD83C\uDFE0 You got adopted and brought back to the House! Make another daring escape!","info");else if(J==="drown"){if(this.activeServer==="city")this.playerPos.set(0,0.24,30);else if(this.nestPos&&this.nestServer==="wildlands")this.playerPos.copy(this.nestPos).add(new T(0,0.4,0));else this.playerPos.set(-5.8,0.24,5.2);this.playerVel.set(0,0,0),this.invulnTimer=2.2,this.ui.onToast("\uD83D\uDCA8 Respawned safely on dry land! Stay out of deep water (or pick an aquatic animal / Cosmic Hamster)!","info")}}spawnFoxDecoy(){if(this.decoyMesh)this.scene.remove(this.decoyMesh);let J=C6("fox");J.root.traverse((Q)=>{if(Q.isMesh&&Q.material)Q.material=Q.material.clone(),Q.material.transparent=!0,Q.material.opacity=0.65}),J.root.position.copy(this.playerPos),J.root.rotation.y=this.playerYaw,this.scene.add(J.root),this.decoyMesh=J.root,this.decoyPos=this.playerPos.clone(),this.decoyTimer=6}updateDogScentTrail(){if(this.scentLine)this.scene.remove(this.scentLine),this.scentLine=null;let J=this.activeServer==="city"?this.cityServer.cityTokens:this.world.tokens,Q=null,K=1/0;for(let Y of J){if(Y.collected||Y.underwater&&!this.spec.canDiveUnderwater)continue;let q=Math.hypot(Y.x-this.playerPos.x,Y.z-this.playerPos.z);if(q<K)K=q,Q=new T(Y.x,Y.baseY,Y.z)}if(!Q)Q=this.activeServer==="city"?new T(0,2,48):this.world.sanctuaryPos.clone().add(new T(0,2,0));let Z=this.getActiveWorld(),$=[];for(let Y=0;Y<=16;Y++){let q=this.playerPos.clone().lerp(Q,Y/16);q.y=Math.max(Z.getTerrainHeight(q.x,q.z)+1.1,q.y),$.push(q)}let W=new h8().setFromPoints($),U=new nJ({color:16769090,transparent:!0,opacity:0.9});this.scentLine=new ZQ(W,U),this.scene.add(this.scentLine)}spawnParticles(J,Q,K=12,Z=4){let $=new t0(0.11,6,5),W=new D8({color:Q});for(let U=0;U<K;U++){let Y=new b($,W);Y.position.copy(J).add(new T(0,0.4,0));let q=Math.random()*Math.PI*2,H=new T(Math.cos(q)*Z*(0.4+Math.random()),Z*(0.4+Math.random()*0.8),Math.sin(q)*Z*(0.4+Math.random()));this.scene.add(Y),this.particles.push({mesh:Y,vel:H,life:0.55+Math.random()*0.35})}}spawnShockwave(J,Q,K){let Z=new b(new oJ(0.35,0.65,28),new D8({color:K,side:b8,transparent:!0,opacity:0.85}));Z.rotation.x=-Math.PI/2,Z.position.set(J.x,J.y+0.35,J.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,maxRadius:Q,life:0.42,maxLife:0.42})}animate(){requestAnimationFrame(this.animate);let J=Math.min(this.clock.getDelta(),0.05);if(this.elapsed+=J,this.timeStopTimer>0)this.timeStopTimer=Math.max(0,this.timeStopTimer-J);if(this.hamsterPowerCooldown>0)this.hamsterPowerCooldown=Math.max(0,this.hamsterPowerCooldown-J);let Q=this.timeStopTimer>0,K=this.tokensCollected>=this.tokensNeeded,Z=this.activeServer==="wildlands";if(Z)this.world.update(Q?0:J,this.elapsed,this.playerPos,this.isBurrowed,K);else this.world.update(0,this.elapsed,this.playerPos,this.isBurrowed,K);let $=this.zoo.update(J,this.elapsed,this.playerPos,this.isBurrowed,this.isUnderwater,Q,Z);if(!Z&&this.mode==="playing"){let W=this.isBurrowed||this.isUnderwater||this.ragdollTimer>0||this.blackoutTimer>0;this.cityServer.update(J,this.elapsed,this.playerPos,$.nightFactor,Q,W,(U)=>this.triggerAdoptedByHuman(U),(U)=>this.ui.onSpeech(U))}if(this.isUnderwater)this.scene.fog.color.setHex(1273738),this.scene.fog.density=0.032;else if(this.isBurrowed)this.scene.fog.color.setHex(3547668),this.scene.fog.density=0.065;else if(Q)this.scene.fog.color.setHex(4882088),this.scene.fog.density=0.008;else this.scene.fog.color.copy($.fogColor),this.scene.fog.density=0.0042;if(this.mode==="select"){this.playerRig.root.position.set(-5.8,0.25,6.2),this.playerRig.root.rotation.y=this.elapsed*0.72,P6(this.playerRig,{time:this.elapsed,speedRatio:0.35,isGrounded:!this.spec.canFly,isFlying:this.spec.canFly,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:this.spec.id});let W=0.45;this.camera.position.set(-5.8+Math.sin(W)*3.7,1.85,6.2+Math.cos(W)*3.7),this.camera.lookAt(-5.8,0.92,6.2),this.renderer.render(this.scene,this.camera);return}if(this.blackoutTimer>0){if(this.blackoutTimer-=J,this.blackoutTimer<=0&&this.blackoutAction)this.completeBlackoutAction()}if(this.mode==="playing")this.updatePlaying(J,$,K,Q);if(this.updateFX(J),this.sunLight.target.position.set(this.playerPos.x,0,this.playerPos.z),this.renderer.render(this.scene,this.camera),this.hudTick+=J,this.hudTick>=0.065){this.hudTick=0;let U=this.getActiveWorld().getWaterDepthAt(this.playerPos.x,this.playerPos.z),Y="";if(this.activeServer==="city")Y=tJ(this.playerPos.x,this.playerPos.z)?"\uD83C\uDFE5 Big City · Pet Shelter":"\uD83C\uDFD9️ Big City Server";else{let H=this.world.getBiomeAt(this.playerPos.x,this.playerPos.z);Y=NJ(this.playerPos.x,this.playerPos.z)?"\uD83E\uDD81 City Zoo":WY(H)}let q={spec:this.spec,activeServer:this.activeServer,hearts:this.hearts,maxHearts:this.maxHearts,tokensCollected:this.tokensCollected,tokensNeeded:this.tokensNeeded,preyCaught:this.preyCaught,babyCount:this.babies.length,packStarted:this.packManager.isPackStarted(),packName:this.packManager.getPackName(),packCount:this.packManager.members.length,conquestCount:this.packManager.conqueredZones.size,hasNest:!!this.nestPos,nearNest:!!this.nestPos&&this.nestServer===this.activeServer&&Math.hypot(this.playerPos.x-this.nestPos.x,this.playerPos.z-this.nestPos.z)<7,nestPos:this.nestServer===this.activeServer?this.nestPos:null,biomeLabel:Y,dayPhase:$.phaseLabel,isBurrowed:this.isBurrowed,isUnderwater:this.isUnderwater,isFlying:this.isFlying,isRagdoll:this.ragdollTimer>0,drownTimer:this.drownTimer,timeStopTimer:this.timeStopTimer,nearWater:U>0.25,attackCd:this.attackCooldown,specialCd:this.specialCooldown,sanctuaryUnlocked:K,playerPos:this.playerPos,playerYaw:this.playerYaw,world:this.world,zoo:this.zoo,cityServer:this.cityServer,npcs:this.npcManager.npcs};if(this.ui.onHudUpdate)this.ui.onHudUpdate(q);if(this.ui.miniMapCanvas)PZ(this.ui.miniMapCanvas,q,"mini");if(this.mapOpen&&this.ui.fullMapCanvas)PZ(this.ui.fullMapCanvas,q,this.mapMode)}}togglePackModal(J){if(this.packOpen=J!==void 0?J:!this.packOpen,this.ui.onPackToggle)this.ui.onPackToggle(this.packOpen);if(this.packOpen&&this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}getPackSummary(){let J=this.packManager.findNearestRecruitableWildNpc(this.playerPos,this.activeServer,18);return{started:this.packManager.isPackStarted(),name:this.packManager.getPackName(),members:this.packManager.members.map((Q)=>({name:Q.spec.name,icon:Q.spec.icon})),conquered:Array.from(this.packManager.conqueredZones),zones:EJ,nearbyWild:J?{name:J.spec.name,icon:J.spec.icon}:null}}startPack(J){let Q=this.packManager.startPack(J);if(R8.playVictory(),this.spawnShockwave(this.playerPos,10,6550974),this.ui.onToast(`\uD83D\uDC3A Pack "${Q}" started! Invite NPC animals & conquer all 6 territories together!`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}inviteNearbyToPack(){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first before inviting animals!","warn");return}let J=this.packManager.findNearestRecruitableWildNpc(this.playerPos,this.activeServer,20);if(!J){this.ui.onToast("\uD83D\uDC3E No roaming wild NPC right next to you — pick any animal below to invite right now!","info");return}let Q=this.packManager.recruitWildNpc(J,this.activeServer);if(!Q){this.ui.onToast("\uD83D\uDC3A Your Pack is already at full strength (6/6 members)!","info");return}if(R8.playToken(),this.spawnParticles(Q.pos,6550974,20,5),this.ui.onToast(`\uD83D\uDC3A ${Q.spec.icon} ${Q.spec.name} joined "${this.packManager.getPackName()}"! (0 friendly-fire damage!)`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}inviteSpeciesToPack(J){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first!","warn");return}let Q=this.packManager.addPackMember(J,this.playerPos,this.activeServer);if(!Q){this.ui.onToast("\uD83D\uDC3A Your Pack is already full (6/6 allies)!","info");return}if(R8.playToken(),this.spawnParticles(Q.pos,16769126,20,5),this.ui.onToast(`\uD83D\uDC3A Invited ${Q.spec.icon} ${Q.spec.name} to your Pack! Ready to conquer together!`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}conquerCurrentZone(){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first to conquer territories!","warn");return}if(this.packManager.members.length===0){this.ui.onToast("\uD83D\uDC3E Invite at least 1 animal into your Pack to conquer territories together!","warn");return}let J="neighborhood";if(this.activeServer==="city")J="city";else{let U=this.world.getBiomeAt(this.playerPos.x,this.playerPos.z);if(U==="house"||U==="neighborhood"||U==="forest"||U==="snow"||U==="desert")J=U;else J="neighborhood"}let Q=EJ.find((U)=>U.id===J)||EJ[0],K=this.getActiveWorld(),Z=new T(this.playerPos.x,K.getTerrainHeight(this.playerPos.x,this.playerPos.z),this.playerPos.z);if(!this.packManager.plantConquestFlag(J,Z,this.activeServer)){this.ui.onToast(`\uD83D\uDEA9 Your Pack already conquered ${Q.name}! Travel to another biome or Big City Server!`,"info");return}this.npcManager.stunNearby(this.playerPos,14,5.5),this.spawnShockwave(this.playerPos,16,16769126),this.spawnParticles(Z,6550974,30,7),R8.playVictory();let W=this.packManager.conqueredZones.size;if(W>=EJ.length)this.ui.onToast(`\uD83D\uDC51 WORLD CONQUERED!! "${this.packManager.getPackName()}" rules ALL 6 territories!`,"success");else this.ui.onToast(`\uD83D\uDEA9 CONQUERED ${Q.name}! (${W}/${EJ.length} Territories ruled by "${this.packManager.getPackName()}")`,"success");if(this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}updatePlaying(J,Q,K,Z){let $=this.getActiveWorld();if(this.attackCooldown>0)this.attackCooldown=Math.max(0,this.attackCooldown-J);if(this.attackAnimTimer>0)this.attackAnimTimer=Math.max(0,this.attackAnimTimer-J);if(this.specialCooldown>0)this.specialCooldown=Math.max(0,this.specialCooldown-J);if(this.specialActiveTimer>0){if(this.specialActiveTimer=Math.max(0,this.specialActiveTimer-J),this.specialActiveTimer<=0&&this.scentLine)this.scene.remove(this.scentLine),this.scentLine=null}if(this.invulnTimer>0)this.invulnTimer-=J;if(this.speedBoostTimer>0)this.speedBoostTimer-=J;if(this.spotlightLockout>0)this.spotlightLockout-=J;if(this.ragdollTimer>0)this.ragdollTimer=Math.max(0,this.ragdollTimer-J);if(this.decoyTimer>0){if(this.decoyTimer-=J,this.decoyTimer<=0&&this.decoyMesh)this.scene.remove(this.decoyMesh),this.decoyMesh=null,this.decoyPos=null}if(this.keys.KeyQ)this.camYaw+=2.1*J;if(this.keys.KeyR)this.camYaw-=2.1*J;let W=0,U=0;if(this.ragdollTimer<=0&&this.blackoutTimer<=0&&!this.packOpen){if(this.keys.KeyW||this.keys.ArrowUp)U-=1;if(this.keys.KeyS||this.keys.ArrowDown)U+=1;if(this.keys.KeyA||this.keys.ArrowLeft)W-=1;if(this.keys.KeyD||this.keys.ArrowRight)W+=1;if(Math.abs(this.joyX)>0.08||Math.abs(this.joyY)>0.08)W+=this.joyX,U+=this.joyY}let Y=Math.hypot(W,U),q=Math.min(1,Y),H=0,N=this.spec.speed*(this.speedBoostTimer>0?1.55:1)*(this.isBurrowed?0.92:1)*(this.isUnderwater?1.2:1)*(this.isFlying?1.38:1);if(Y>0.05){let L=Math.sin(this.camYaw),A=Math.cos(this.camYaw),M=(W*A+U*L)/Y,C=(-W*L+U*A)/Y;this.playerVel.x=E8.lerp(this.playerVel.x,M*N*q,10*J),this.playerVel.z=E8.lerp(this.playerVel.z,C*N*q,10*J);let B=Math.atan2(M,C)-this.playerYaw;while(B>Math.PI)B-=Math.PI*2;while(B<-Math.PI)B+=Math.PI*2;this.playerYaw+=B*Math.min(1,12*J),H=Math.hypot(this.playerVel.x,this.playerVel.z)/this.spec.speed}else{let L=this.ragdollTimer>0?3.2:8.5;this.playerVel.x*=Math.max(0,1-L*J),this.playerVel.z*=Math.max(0,1-L*J),H=Math.hypot(this.playerVel.x,this.playerVel.z)/this.spec.speed}if(this.isBurrowed){if(this.drownTimer=0,this.playerPos.x+=this.playerVel.x*J,this.playerPos.z+=this.playerVel.z*J,$.resolveCollisions(this.playerPos,0.55,!0),this.activeServer==="wildlands"){let L=this.world.getCoastlineX(this.playerPos.z);if(this.playerPos.x>L-3)this.playerPos.x=L-3}if(this.playerPos.y=$.getTerrainHeight(this.playerPos.x,this.playerPos.z)-2.6,Y>0.1&&Math.random()<0.25)this.spawnParticles(this.playerPos,6899499,1,2.2)}else if(this.isUnderwater){this.drownTimer=0;let L=0;if(this.keys.Space||this.holdFlyUp)L+=6.5;if(this.keys.ShiftLeft||this.keys.ShiftRight||this.keys.KeyC||this.holdFlyDown)L-=6.5;this.playerPos.x+=this.playerVel.x*J,this.playerPos.z+=this.playerVel.z*J,this.playerPos.y+=L*J,$.resolveCollisions(this.playerPos,0.55,!1);let A=$.getTerrainHeight(this.playerPos.x,this.playerPos.z);if($.getWaterDepthAt(this.playerPos.x,this.playerPos.z)<0.2)this.exitUnderwater();else this.playerPos.y=E8.clamp(this.playerPos.y,A+0.55,E9-0.55);if(Math.random()<0.22)this.spawnParticles(this.playerPos,10287103,1,1.8)}else{if(this.spec.canFly&&(this.keys.Space||this.holdFlyUp)&&this.ragdollTimer<=0&&!this.packOpen)this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=E8.lerp(this.playerVel.y,9.2,7*J);else if(this.isFlying&&this.spec.canFly)if(this.keys.ShiftLeft||this.keys.ShiftRight||this.keys.KeyC||this.holdFlyDown)this.playerVel.y=E8.lerp(this.playerVel.y,-9.5,8*J);else this.playerVel.y=E8.lerp(this.playerVel.y,-1.6,5*J);else this.playerVel.y-=28*J;this.playerPos.x+=this.playerVel.x*J,this.playerPos.y+=this.playerVel.y*J,this.playerPos.z+=this.playerVel.z*J,$.resolveCollisions(this.playerPos,0.58,!1);let L=$.getTerrainHeight(this.playerPos.x,this.playerPos.z),A=$.getWaterDepthAt(this.playerPos.x,this.playerPos.z),M=this.activeServer==="city"?0.55:E9,C=A>0.15?M-0.15:L;if(this.playerPos.y<=C)this.playerPos.y=C,this.playerVel.y=0,this.isGrounded=!0,this.isFlying=!1;else this.isGrounded=!1;if(this.playerPos.y>46)this.playerPos.y=46;if(A>0.12&&this.playerPos.y<=M+0.45&&!this.isFlying&&!this.spec.canDiveUnderwater){if(this.drownTimer+=J,Math.random()<0.28)this.spawnParticles(this.playerPos,11073279,1,2.5);if(this.drownTimer>=5)this.triggerDrown()}else this.drownTimer=Math.max(0,this.drownTimer-J*2.5);if(this.speedBoostTimer>0||this.specialActiveTimer>0)this.tryCatchPrey(this.playerPos,1.8)}if(this.updateBabies(J),this.packManager.update(J,this.elapsed,{playerPos:this.playerPos,playerYaw:this.playerYaw,isFlying:this.isFlying,isUnderwater:this.isUnderwater,isBurrowed:this.isBurrowed,activeServer:this.activeServer,activeWorld:$,npcs:this.npcManager.npcs,adopters:this.cityServer.adopters,timeFrozen:Z,onPackAttackEnemy:(L,A)=>{this.spawnParticles(A.pos,16769126,12,4.5),this.spawnShockwave(A.pos,4.5,6550974),R8.playAttack(),this.ui.onSpeech(`\uD83D\uDC3A Packmate ${L.spec.name} stunned ${A.name||"guard"}!`)},onFriendlyFireShield:(L)=>{this.spawnParticles(this.playerPos,6550974,8,3.2),this.ui.onSpeech(`\uD83D\uDEE1️ ${L.spec.name} (Pack Member) swiped nearby — 0 damage taken!`)}}),this.activeServer==="wildlands"&&this.wasInZoo&&!NJ(this.playerPos.x,this.playerPos.z))this.wasInZoo=!1,this.escapedZooCount++,this.ui.onToast("\uD83C\uDF89 YOU ESCAPED THE CITY ZOO!! Run free across the biomes!","success"),R8.playToken();if(this.activeServer==="city"&&this.wasInShelter&&!tJ(this.playerPos.x,this.playerPos.z))this.wasInShelter=!1,this.ui.onToast("\uD83C\uDF89 YOU ESCAPED THE PET SHELTER!! Explore the Big City or switch back to Wildlands!","success"),R8.playToken();if(this.activeServer==="wildlands"&&Q.spottedBySpotlight&&this.spotlightLockout<=0&&this.blackoutTimer<=0)this.triggerTranquilizedToZoo("spotlight");let X=this.spec.id==="cat"&&this.specialActiveTimer>0?0.24:(this.spec.id==="owl"||this.spec.id==="bat")&&this.specialActiveTimer>0?0.3:1,D=this.spec.id==="owl"&&this.specialActiveTimer>0?0.45:1;this.npcManager.update(J,this.elapsed,{playerPos:this.playerPos,playerBurrowed:this.isBurrowed,playerUnderwater:this.isUnderwater,stealthFactor:X,owlSlowFactor:D,decoyPos:this.decoyPos,ragdollActive:this.ragdollTimer>0||this.blackoutTimer>0,timeFrozen:Z,activeWorld:$,onDartFired:()=>R8.playDartShoot(),onDartHit:()=>{if(this.invulnTimer>0)return;this.triggerTranquilizedToZoo("dart")},onHunterCatch:(L)=>{if(this.invulnTimer>0)return;this.triggerHunterCapture(L)},onOwnerCatch:(L)=>{if(this.invulnTimer>0)return;this.invulnTimer=2.4,this.hearts=Math.max(0,this.hearts-1),R8.playHurt(),this.spawnParticles(this.playerPos,16731469,16,5);let A=this.playerPos.x-L.pos.x,M=this.playerPos.z-L.pos.z,C=Math.max(0.01,Math.hypot(A,M));if(this.playerVel.x=A/C*14,this.playerVel.z=M/C*14,this.playerVel.y=6.5,this.hearts<=0)this.mode="lost",this.ui.onModeChanged("lost");else this.ui.onToast(`\uD83D\uDC94 ${L.name} grabbed you! (${this.hearts} hearts left — Attack or Burrow to escape!)`,"warn")},onSpeech:(L,A,M)=>{let C=M==="zookeeper"?"\uD83D\uDD2B":M==="hunter"?"\uD83D\uDD78️":"\uD83C\uDFE0";this.ui.onSpeech(`${C} ${L}: "${A}"`)}});let O=this.activeServer==="city"?this.cityServer.cityTokens:this.world.tokens;for(let L of O){if(L.collected)continue;if(L.underwater&&!this.isUnderwater)continue;let A=Math.hypot(this.playerPos.x-L.x,this.playerPos.z-L.z),M=Math.abs(this.playerPos.y-L.baseY);if(A<2.8&&M<3.4)if(L.collected=!0,L.mesh.visible=!1,this.tokensCollected++,R8.playToken(),this.spawnParticles(new T(L.x,L.baseY,L.z),16769093,24,6),this.tokensCollected===this.tokensNeeded)this.ui.onToast(`✨ Collected ${L.label}! Wild Freedom Sanctuary is UNLOCKED in the Big Forest (Wildlands NW)!`,"success");else this.ui.onToast(`⭐ Collected ${L.label}! (${this.tokensCollected}/${this.tokensNeeded} needed for Freedom)`,"success")}if(this.activeServer==="wildlands"&&K&&!this.freeRoamAfterWin){if(Math.hypot(this.playerPos.x-this.world.sanctuaryPos.x,this.playerPos.z-this.world.sanctuaryPos.z)<5.5)this.mode="won",R8.playVictory(),this.ui.onModeChanged("won")}this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,P6(this.playerRig,{time:this.elapsed,speedRatio:H,isGrounded:this.isGrounded,isFlying:this.isFlying,isUnderwater:this.isUnderwater,isBurrowed:this.isBurrowed,attackTimer:this.attackAnimTimer,specialTimer:this.specialActiveTimer,ragdollTimer:this.ragdollTimer,animalId:this.spec.id});let V=this.isBurrowed?4.3:this.isUnderwater?6.2:this.camDist,F=this.isBurrowed?0.25:this.camPitch,G=this.playerPos.x+Math.sin(this.camYaw)*Math.cos(F)*V,E=this.playerPos.y+1.15+Math.sin(F)*V,_=this.playerPos.z+Math.cos(this.camYaw)*Math.cos(F)*V,R=E;if(!this.isBurrowed&&!this.isUnderwater){let L=$.getTerrainHeight(G,_);R=Math.max(E,L+0.9)}this.camera.position.lerp(new T(G,R,_),Math.min(1,10*J)),this.camera.lookAt(this.playerPos.x,this.playerPos.y+0.72,this.playerPos.z)}updateFX(J){for(let Q=this.projectiles.length-1;Q>=0;Q--){let K=this.projectiles[Q];K.life-=J,K.pos.addScaledVector(K.vel,J),K.mesh.position.copy(K.pos);let Z=K.kind==="ice"?this.npcManager.freezeNearby(K.pos,2.5,8.5):this.npcManager.stunNearby(K.pos,2.2,K.kind==="fire"?5.5:4.4);if(Z>0||K.life<=0){if(Z>0)this.spawnParticles(K.pos,K.kind==="ice"?10287103:K.kind==="water"?4577791:16756272,12,4.5);this.scene.remove(K.mesh),this.projectiles.splice(Q,1)}}for(let Q=this.particles.length-1;Q>=0;Q--){let K=this.particles[Q];if(K.life-=J,K.vel.y-=11*J,K.mesh.position.addScaledVector(K.vel,J),K.mesh.scale.setScalar(Math.max(0.01,K.life*1.4)),K.life<=0)this.scene.remove(K.mesh),this.particles.splice(Q,1)}for(let Q=this.shockwaves.length-1;Q>=0;Q--){let K=this.shockwaves[Q];K.life-=J;let Z=1-K.life/K.maxLife,$=0.5+Z*K.maxRadius;if(K.mesh.scale.setScalar($),K.mesh.material.opacity=(1-Z)*0.85,K.life<=0)this.scene.remove(K.mesh),this.shockwaves.splice(Q,1)}}toggleTimeOfDay(){this.zoo.setDayTime(this.lastNightToggle?0.22:0.74),this.lastNightToggle=!this.lastNightToggle}toggleMap(J,Q){if(this.mapOpen=J!==void 0?J:!this.mapOpen,Q)this.mapMode=Q;if(this.ui.onMapToggle)this.ui.onMapToggle(this.mapOpen,this.mapMode)}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",(Q)=>{if(document.activeElement&&document.activeElement.tagName==="INPUT")return;if(this.keys[Q.code]=!0,this.mode!=="playing")return;if(Q.code==="KeyP"){this.togglePackModal();return}if(this.packOpen)return;if(Q.code==="Space"&&!this.spec.canFly)this.triggerJump();if(Q.code==="KeyF")this.triggerAttack();if(Q.code==="KeyE")this.triggerSpecial();if(Q.code==="KeyB")this.toggleBurrow();if(Q.code==="KeyV"||Q.code==="KeyU")this.toggleUnderwaterDive();if(Q.code==="KeyN")this.buildOrHatchNest();if(Q.code==="KeyM")this.toggleMap();if(Q.code==="KeyT")this.triggerTimeStop();if(Q.code==="Digit1")this.triggerHamsterFire();if(Q.code==="Digit2")this.triggerHamsterWater();if(Q.code==="Digit3")this.triggerHamsterFreeze()}),window.addEventListener("keyup",(Q)=>{this.keys[Q.code]=!1}),this.canvas.addEventListener("pointerdown",(Q)=>{if(this.mode!=="playing")return;if(Q.button===2){this.triggerSpecial();return}if(this.touchCamId===null)this.touchCamId=Q.pointerId,this.isDraggingCam=!0,this.lastMouseX=Q.clientX,this.lastMouseY=Q.clientY}),window.addEventListener("pointermove",(Q)=>{if(!this.isDraggingCam||Q.pointerId!==this.touchCamId)return;let K=Q.clientX-this.lastMouseX,Z=Q.clientY-this.lastMouseY;this.lastMouseX=Q.clientX,this.lastMouseY=Q.clientY,this.camYaw-=K*0.0068,this.camPitch=E8.clamp(this.camPitch+Z*0.0052,0.08,1.15)});let J=(Q)=>{if(Q.pointerId===this.touchCamId)this.touchCamId=null,this.isDraggingCam=!1};window.addEventListener("pointerup",J),window.addEventListener("pointercancel",J),this.canvas.addEventListener("wheel",(Q)=>{this.camDist=E8.clamp(this.camDist+Q.deltaY*0.005,3.8,14)}),this.canvas.addEventListener("contextmenu",(Q)=>Q.preventDefault())}}var X0=(J)=>document.getElementById(J),Qq=X0("game-canvas"),Kq=X0("minimap-canvas"),Zq=X0("fullmap-canvas"),$q=X0("select-overlay"),Wq=X0("hud-overlay"),Yq=X0("win-overlay"),Uq=X0("lose-overlay"),EY=X0("map-modal"),GY=X0("pack-modal"),Xq=X0("blackout-overlay"),DY=null,OY=null;function zZ(J,Q="info"){let K=X0("toast-banner");K.textContent=J,K.className=`toast-banner visible ${Q}`,clearTimeout(DY),DY=setTimeout(()=>K.classList.remove("visible"),4600)}function Hq(J){let Q=X0("speech-banner");Q.textContent=J,Q.classList.add("visible"),clearTimeout(OY),OY=setTimeout(()=>Q.classList.remove("visible"),3400)}function VY(J){X0("sel-icon").textContent=J.icon,X0("sel-name").textContent=J.name,X0("sel-tag").textContent=J.tag,X0("sel-summary").textContent=J.summary,X0("sel-attack-name").textContent=J.attackName,X0("sel-attack-desc").textContent=J.attackDesc,X0("sel-special-name").textContent=J.specialName,X0("sel-special-desc").textContent=J.specialDesc;let Q=[];if(J.canDiveUnderwater)Q.push('<span class="pill aqua">\uD83C\uDF0A Can Dive Underwater</span>');else Q.push('<span class="pill muted">\uD83D\uDEAB No Underwater Diving</span>');if(J.canBurrow)Q.push('<span class="pill earth">\uD83D\uDD73️ Can Burrow Underground</span>');else Q.push('<span class="pill muted">\uD83D\uDEAB No Burrowing</span>');if(J.canFly)Q.push('<span class="pill sky">\uD83E\uDEBD Can Fly</span>');X0("sel-traits").innerHTML=Q.join("")}var U8=new TZ(Qq,{miniMapCanvas:Kq,fullMapCanvas:Zq,onAnimalChanged:(J)=>{VY(J),document.querySelectorAll(".animal-card").forEach((Q)=>{Q.classList.toggle("active",Q.dataset.id===J.id)}),X0("hud-animal-icon").textContent=J.icon,X0("hud-animal-name").textContent=J.name,X0("btn-attack-label").textContent=J.attackName,X0("btn-special-label").textContent=J.specialName,X0("btn-dive").classList.toggle("locked",!J.canDiveUnderwater),X0("btn-burrow").classList.toggle("locked",!J.canBurrow),X0("fly-controls").classList.toggle("hidden",!J.canFly),X0("hamster-power-bar").classList.toggle("hidden",!J.isCosmicHamster)},onModeChanged:(J)=>{if($q.classList.toggle("hidden",J!=="select"),Wq.classList.toggle("hidden",J!=="playing"),Yq.classList.toggle("hidden",J!=="won"),Uq.classList.toggle("hidden",J!=="lost"),J!=="playing")EY.classList.add("hidden"),GY.classList.add("hidden")},onToast:zZ,onSpeech:Hq,onBlackout:(J,Q,K)=>{X0("blackout-title").textContent=Q,X0("blackout-sub").textContent=K,Xq.classList.toggle("hidden",!J)},onMapToggle:(J,Q)=>{EY.classList.toggle("hidden",!J),X0("tab-world-map").classList.toggle("active",Q==="world"),X0("tab-house-map").classList.toggle("active",Q==="house")},onPackToggle:(J)=>{GY.classList.toggle("hidden",!J)},onPackRefresh:(J)=>{if(X0("pack-modal-title").textContent=J.started?`\uD83D\uDC3A Pack: ${J.name}`:"\uD83D\uDC3A Animal Pack & World Conquest",X0("pack-start-section").classList.toggle("hidden",J.started),X0("pack-active-section").classList.toggle("hidden",!J.started),!J.started)return;X0("pack-member-count").textContent=`${J.members.length}`,X0("pack-conquest-count").textContent=`${J.conquered.length}/${J.zones.length}`;let Q=X0("btn-invite-nearby");Q.textContent=J.nearbyWild?`➕ Invite Nearby ${J.nearbyWild.icon} ${J.nearbyWild.name}`:"➕ Invite Nearby Wild NPC";let K=X0("pack-member-list");K.innerHTML=J.members.length?J.members.map(($)=>`<span class="pack-member-chip">${$.icon} ${$.name}</span>`).join(""):'<span class="pack-desc" style="margin:0">No pack members yet — invite animals below!</span>';let Z=X0("conquest-zone-list");Z.innerHTML=J.zones.map(($)=>{let W=J.conquered.includes($.id);return`<div class="zone-chip${W?" conquered":""}">${W?"✅":"⬜"} ${$.icon} ${$.name}</div>`}).join("")},onHudUpdate:(J)=>{X0("hud-hearts").textContent="❤️".repeat(J.hearts)+"\uD83D\uDDA4".repeat(Math.max(0,J.maxHearts-J.hearts)),X0("hud-tokens").textContent=`${J.tokensCollected}/${J.tokensNeeded}`,X0("hud-prey").textContent=`${J.preyCaught}`,X0("hud-babies").textContent=`${J.babyCount||0}`,X0("hud-pack").textContent=`${J.packCount||0}`,X0("hud-conquest").textContent=`${J.conquestCount||0}/6`,X0("btn-pack-label").textContent=J.packStarted?`Pack (${J.packCount})`:"Start Pack",X0("hud-biome").textContent=J.biomeLabel,X0("hud-dayphase").textContent=J.dayPhase,X0("btn-server-switch").textContent=J.activeServer==="city"?"\uD83C\uDF32 Wildlands Server":"\uD83C\uDFD9️ Big City Server";let Q=J.drownTimer>0.08;if(X0("drown-banner").classList.toggle("hidden",!Q),Q){let $=Math.max(0,5-J.drownTimer);X0("drown-text").textContent=`\uD83C\uDF0A DROWNING IN ${$.toFixed(1)}s! Get back to dry land!`,X0("drown-fill").style.width=`${Math.min(100,J.drownTimer/5*100)}%`}let K=J.timeStopTimer>0;if(X0("timestop-banner").classList.toggle("hidden",!K),K)X0("timestop-banner").textContent=`⏱️ TIME STOPPED (${J.timeStopTimer.toFixed(1)}s)!!`;if(!J.hasNest)X0("btn-nest-icon").textContent="\uD83E\uDEBA",X0("btn-nest-label").textContent="Build Nest";else if(J.nearNest)X0("btn-nest-icon").textContent="\uD83D\uDC23",X0("btn-nest-label").textContent=`Have Baby (${J.babyCount}/5)`;else X0("btn-nest-icon").textContent="\uD83E\uDEBA",X0("btn-nest-label").textContent="Move Nest";X0("touch-jump-icon").textContent=J.spec.canFly?"\uD83E\uDEBD":"⬆️",X0("touch-jump-label").textContent=J.spec.canFly?"Hold Fly":"Jump";let Z=X0("hud-status-pill");if(J.isRagdoll)Z.textContent="\uD83D\uDCAB RAGDOLL (Waking up!)",Z.className="status-pill danger";else if(K)Z.textContent="⏱️ TIME FROZEN (Hamster God Mode)",Z.className="status-pill aqua";else if(J.isBurrowed)Z.textContent="\uD83D\uDD73️ UNDERGROUND (Stay as long as you want)",Z.className="status-pill earth";else if(J.isUnderwater)Z.textContent="\uD83C\uDF0A UNDERWATER (Breathing Underwater)",Z.className="status-pill aqua";else if(J.isFlying)Z.textContent="\uD83E\uDEBD FLYING HIGH",Z.className="status-pill sky";else if(J.sanctuaryUnlocked)Z.textContent="✨ FREEDOM SANCTUARY OPEN (Wildlands NW)",Z.className="status-pill gold";else Z.textContent="\uD83D\uDC3E ESCAPING",Z.className="status-pill";X0("btn-attack-cd").textContent=J.attackCd>0?`${J.attackCd.toFixed(1)}s`:"F",X0("btn-special-cd").textContent=J.specialCd>0?`${J.specialCd.toFixed(1)}s`:"E",X0("btn-burrow-label").textContent=J.isBurrowed?"Surface Up":"Burrow",X0("btn-burrow").classList.toggle("active-toggle",J.isBurrowed),X0("btn-dive-label").textContent=J.isUnderwater?"Surface":"Dive Underwater",X0("btn-dive").classList.toggle("active-toggle",J.isUnderwater)}}),qq=X0("animal-grid"),Nq=X0("pack-recruit-grid");for(let J of HJ){let Q=document.createElement("button");Q.className=`animal-card${J.id===U8.selectedAnimalId?" active":""}${J.isModAnimal?" mod-card":""}`,Q.dataset.id=J.id,Q.innerHTML=`
    <span class="card-icon">${J.icon}</span>
    <span class="card-name">${J.name}</span>
    <span class="card-tag">${J.tag}</span>
  `,Q.addEventListener("click",()=>U8.setAnimal(J.id)),qq.appendChild(Q);let K=document.createElement("button");K.className="pack-recruit-btn",K.innerHTML=`<span>${J.icon}</span><span>${J.name}</span>`,K.addEventListener("click",()=>U8.inviteSpeciesToPack(J.id)),Nq.appendChild(K)}X0("btn-play").addEventListener("click",()=>U8.startGame());X0("btn-switch-animal").addEventListener("click",()=>U8.returnToSelect());X0("btn-attack").addEventListener("click",()=>U8.triggerAttack());X0("btn-special").addEventListener("click",()=>U8.triggerSpecial());X0("btn-burrow").addEventListener("click",()=>U8.toggleBurrow());X0("btn-dive").addEventListener("click",()=>U8.toggleUnderwaterDive());X0("btn-nest").addEventListener("click",()=>U8.buildOrHatchNest());X0("btn-pack").addEventListener("click",()=>U8.togglePackModal(!0));X0("btn-close-pack").addEventListener("click",()=>U8.togglePackModal(!1));X0("btn-start-pack").addEventListener("click",()=>U8.startPack(X0("pack-name-input").value));X0("btn-invite-nearby").addEventListener("click",()=>U8.inviteNearbyToPack());X0("btn-conquer-zone").addEventListener("click",()=>U8.conquerCurrentZone());X0("btn-map").addEventListener("click",()=>U8.toggleMap(!0,"world"));X0("minimap-wrap").addEventListener("click",()=>U8.toggleMap(!0,"world"));X0("btn-close-map").addEventListener("click",()=>U8.toggleMap(!1));X0("tab-world-map").addEventListener("click",()=>U8.toggleMap(!0,"world"));X0("tab-house-map").addEventListener("click",()=>U8.toggleMap(!0,"house"));X0("btn-server-switch").addEventListener("click",()=>{let J=U8.activeServer==="city"?"wildlands":"city";U8.switchServer(J)});X0("btn-ham-time").addEventListener("click",()=>U8.triggerTimeStop());X0("btn-ham-fire").addEventListener("click",()=>U8.triggerHamsterFire());X0("btn-ham-water").addEventListener("click",()=>U8.triggerHamsterWater());X0("btn-ham-freeze").addEventListener("click",()=>U8.triggerHamsterFreeze());X0("btn-time-toggle").addEventListener("click",()=>{U8.toggleTimeOfDay(),zZ("\uD83C\uDF17 Switched Day / Night phase!","info")});var eJ=!0;X0("btn-touch-toggle").addEventListener("click",()=>{eJ=!eJ,X0("touch-joystick-wrap").classList.toggle("hidden",!eJ),X0("touch-right-pad").classList.toggle("hidden",!eJ),zZ(eJ?"\uD83D\uDCF1 Touchscreen controls enabled!":"⌨️ Touchscreen joystick hidden.","info")});X0("btn-mute").addEventListener("click",()=>{let J=R8.toggleMute();X0("btn-mute").textContent=J?"\uD83D\uDD07":"\uD83D\uDD0A"});var wZ=(J,Q,K)=>{J.addEventListener("pointerdown",(Z)=>{Z.preventDefault(),Q()}),J.addEventListener("pointerup",K),J.addEventListener("pointercancel",K),J.addEventListener("pointerleave",K)};wZ(X0("btn-fly-up"),()=>{U8.holdFlyUp=!0},()=>{U8.holdFlyUp=!1});wZ(X0("btn-fly-down"),()=>{U8.holdFlyDown=!0},()=>{U8.holdFlyDown=!1});wZ(X0("btn-touch-jump"),()=>{if(U8.triggerJump(),U8.spec.canFly)U8.holdFlyUp=!0},()=>{U8.holdFlyUp=!1});var GJ=X0("touch-joystick-base"),RY=X0("touch-joystick-knob"),MQ=null,J7=42;function FY(J,Q){let K=GJ.getBoundingClientRect(),Z=K.left+K.width/2,$=K.top+K.height/2,W=J-Z,U=Q-$,Y=Math.hypot(W,U);if(Y>J7)W=W/Y*J7,U=U/Y*J7;RY.style.transform=`translate(${W}px, ${U}px)`,U8.joyX=W/J7,U8.joyY=U/J7}function LY(){MQ=null,RY.style.transform="translate(0px, 0px)",U8.joyX=0,U8.joyY=0}GJ.addEventListener("pointerdown",(J)=>{J.preventDefault(),MQ=J.pointerId,GJ.setPointerCapture(J.pointerId),FY(J.clientX,J.clientY)});GJ.addEventListener("pointermove",(J)=>{if(J.pointerId!==MQ)return;J.preventDefault(),FY(J.clientX,J.clientY)});GJ.addEventListener("pointerup",(J)=>{if(J.pointerId!==MQ)return;LY()});GJ.addEventListener("pointercancel",LY);X0("btn-freeroam").addEventListener("click",()=>U8.continueFreeRoam());X0("btn-win-restart").addEventListener("click",()=>U8.returnToSelect());X0("btn-lose-retry").addEventListener("click",()=>U8.startGame());X0("btn-lose-switch").addEventListener("click",()=>U8.returnToSelect());VY(U8.spec);
