var v$="172";var f$=0,BK=1,y$=2;var IK=1,i7=2,c9=3,VJ=0,G9=1,h8=2,k6=0,aJ=1,AK=2,MK=3,CK=4,b$=5,OJ=100,h$=101,x$=102,g$=103,p$=104,m$=200,u$=201,l$=202,d$=203,c$=204,n$=205,s$=206,i$=207,o$=208,a$=209,r$=210,t$=211,e$=212,JW=213,QW=214,o7=0,a7=1,r7=2,rJ=3,t7=4,e7=5,JQ=6,QQ=7,KW=0,ZW=1,$W=2,U6=0,WW=1,UW=2,YW=3,KQ=4,XW=5,HW=6,qW=7;var FJ=301,x6=302,ZQ=303,$Q=304,tJ=306,RJ=1000,NW=1001,EW=1002,LJ=1003,GW=1004;var eJ=1005;var g6=1006,WQ=1007;var _J=1008;var P6=1009,DW=1010,VW=1011,J7=1012,kK=1013,BJ=1014,T6=1015,Q7=1016,PK=1017,TK=1018,IJ=1020,OW=35902,FW=1021,RW=1022,n9=1023,LW=1024,_W=1025,UQ=1026,K7=1027,BW=1028,wK=1029,IW=1030,zK=1031;var SK=1033,YQ=33776,XQ=33777,HQ=33778,qQ=33779,jK=35840,vK=35841,fK=35842,yK=35843,bK=36196,hK=37492,xK=37496,gK=37808,pK=37809,mK=37810,uK=37811,lK=37812,dK=37813,cK=37814,nK=37815,sK=37816,iK=37817,oK=37818,aK=37819,rK=37820,tK=37821,NQ=36492,eK=36494,JZ=36495,AW=36283,QZ=36284,KZ=36285,ZZ=36286;var MW=3201;var CW=0,kW=1,p6="",AJ="srgb",Z7="srgb-linear",$Z="linear",b8="srgb";var PW=512,TW=513,wW=514,WZ=515,zW=516,SW=517,jW=518,vW=519;var UZ="300 es",fW=2000;class w6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let K=this._listeners;if(K[J]===void 0)K[J]=[];if(K[J].indexOf(Q)===-1)K[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let K=this._listeners;return K[J]!==void 0&&K[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let $=Z.indexOf(Q);if($!==-1)Z.splice($,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let K=this._listeners[J.type];if(K!==void 0){J.target=this;let Z=K.slice(0);for(let $=0,W=Z.length;$<W;$++)Z[$].call(this,J);J.target=null}}}var q9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Z$=1234567,cJ=Math.PI/180,DJ=180/Math.PI;function MJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,K=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(q9[J&255]+q9[J>>8&255]+q9[J>>16&255]+q9[J>>24&255]+"-"+q9[Q&255]+q9[Q>>8&255]+"-"+q9[Q>>16&15|64]+q9[Q>>24&255]+"-"+q9[K&63|128]+q9[K>>8&255]+"-"+q9[K>>16&255]+q9[K>>24&255]+q9[Z&255]+q9[Z>>8&255]+q9[Z>>16&255]+q9[Z>>24&255]).toLowerCase()}function V8(J,Q,K){return Math.max(Q,Math.min(K,J))}function YZ(J,Q){return(J%Q+Q)%Q}function JY(J,Q,K,Z,$){return Z+(J-Q)*($-Z)/(K-Q)}function QY(J,Q,K){if(J!==Q)return(K-J)/(Q-J);else return 0}function nJ(J,Q,K){return(1-K)*J+K*Q}function KY(J,Q,K,Z){return nJ(J,Q,1-Math.exp(-K*Z))}function ZY(J,Q=1){return Q-Math.abs(YZ(J,Q*2)-Q)}function $Y(J,Q,K){if(J<=Q)return 0;if(J>=K)return 1;return J=(J-Q)/(K-Q),J*J*(3-2*J)}function WY(J,Q,K){if(J<=Q)return 0;if(J>=K)return 1;return J=(J-Q)/(K-Q),J*J*J*(J*(J*6-15)+10)}function UY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function YY(J,Q){return J+Math.random()*(Q-J)}function XY(J){return J*(0.5-Math.random())}function HY(J){if(J!==void 0)Z$=J;let Q=Z$+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function qY(J){return J*cJ}function NY(J){return J*DJ}function EY(J){return(J&J-1)===0&&J!==0}function GY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function DY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function VY(J,Q,K,Z,$){let{cos:W,sin:Y}=Math,U=W(K/2),X=Y(K/2),q=W((Q+Z)/2),N=Y((Q+Z)/2),H=W((Q-Z)/2),E=Y((Q-Z)/2),V=W((Z-Q)/2),O=Y((Z-Q)/2);switch($){case"XYX":J.set(U*N,X*H,X*E,U*q);break;case"YZY":J.set(X*E,U*N,X*H,U*q);break;case"ZXZ":J.set(X*H,X*E,U*N,U*q);break;case"XZX":J.set(U*N,X*O,X*V,U*q);break;case"YXY":J.set(X*V,U*N,X*O,U*q);break;case"ZYZ":J.set(X*O,X*V,U*N,U*q);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+$)}}function EJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function _9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var X8={DEG2RAD:cJ,RAD2DEG:DJ,generateUUID:MJ,clamp:V8,euclideanModulo:YZ,mapLinear:JY,inverseLerp:QY,lerp:nJ,damp:KY,pingpong:ZY,smoothstep:$Y,smootherstep:WY,randInt:UY,randFloat:YY,randFloatSpread:XY,seededRandom:HY,degToRad:qY,radToDeg:NY,isPowerOfTwo:EY,ceilPowerOfTwo:GY,floorPowerOfTwo:DY,setQuaternionFromProperEuler:VY,normalize:_9,denormalize:EJ};class l0{constructor(J=0,Q=0){l0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,K=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*K+Z[6],this.y=Z[1]*Q+Z[4]*K+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=V8(this.x,J.x,Q.x),this.y=V8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=V8(this.x,J,Q),this.y=V8(this.y,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(V8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(V8(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y;return Q*Q+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let K=Math.cos(Q),Z=Math.sin(Q),$=this.x-J.x,W=this.y-J.y;return this.x=$*K-W*Z+J.x,this.y=$*Z+W*K+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class D8{constructor(J,Q,K,Z,$,W,Y,U,X){if(D8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,K,Z,$,W,Y,U,X)}set(J,Q,K,Z,$,W,Y,U,X){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=Y,q[3]=Q,q[4]=$,q[5]=U,q[6]=K,q[7]=W,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],this}extractBasis(J,Q,K){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),K.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,Z=Q.elements,$=this.elements,W=K[0],Y=K[3],U=K[6],X=K[1],q=K[4],N=K[7],H=K[2],E=K[5],V=K[8],O=Z[0],R=Z[3],G=Z[6],D=Z[1],L=Z[4],F=Z[7],A=Z[2],_=Z[5],C=Z[8];return $[0]=W*O+Y*D+U*A,$[3]=W*R+Y*L+U*_,$[6]=W*G+Y*F+U*C,$[1]=X*O+q*D+N*A,$[4]=X*R+q*L+N*_,$[7]=X*G+q*F+N*C,$[2]=H*O+E*D+V*A,$[5]=H*R+E*L+V*_,$[8]=H*G+E*F+V*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],Y=J[5],U=J[6],X=J[7],q=J[8];return Q*W*q-Q*Y*X-K*$*q+K*Y*U+Z*$*X-Z*W*U}invert(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],Y=J[5],U=J[6],X=J[7],q=J[8],N=q*W-Y*X,H=Y*U-q*$,E=X*$-W*U,V=Q*N+K*H+Z*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/V;return J[0]=N*O,J[1]=(Z*X-q*K)*O,J[2]=(Y*K-Z*W)*O,J[3]=H*O,J[4]=(q*Q-Z*U)*O,J[5]=(Z*$-Y*Q)*O,J[6]=E*O,J[7]=(K*U-X*Q)*O,J[8]=(W*Q-K*$)*O,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,K,Z,$,W,Y){let U=Math.cos($),X=Math.sin($);return this.set(K*U,K*X,-K*(U*W+X*Y)+W+J,-Z*X,Z*U,-Z*(-X*W+U*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(iQ.makeScale(J,Q)),this}rotate(J){return this.premultiply(iQ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(iQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,K,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,K=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==K[Z])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<9;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var iQ=new D8;function XZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function oJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function yW(){let J=oJ("canvas");return J.style.display="block",J}var $$={};function m6(J){if(J in $$)return;$$[J]=!0,console.warn(J)}function bW(J,Q,K){return new Promise(function(Z,$){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:$();break;case J.TIMEOUT_EXPIRED:setTimeout(W,K);break;default:Z()}}setTimeout(W,K)})}function hW(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function xW(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var W$=new D8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),U$=new D8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function OY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,W,Y){if(this.enabled===!1||W===Y||!W||!Y)return $;if(this.spaces[W].transfer==="srgb")$.r=W6($.r),$.g=W6($.g),$.b=W6($.b);if(this.spaces[W].primaries!==this.spaces[Y].primaries)$.applyMatrix3(this.spaces[W].toXYZ),$.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")$.r=GJ($.r),$.g=GJ($.g),$.b=GJ($.b);return $},fromWorkingColorSpace:function($,W){return this.convert($,this.workingColorSpace,W)},toWorkingColorSpace:function($,W){return this.convert($,W,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,W=this.workingColorSpace){return $.fromArray(this.spaces[W].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,W,Y){return $.copy(this.spaces[W].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],K=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:W$,fromXYZ:U$,luminanceCoefficients:K,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:W$,fromXYZ:U$,luminanceCoefficients:K,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var C8=OY();function W6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function GJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var e6;class HZ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(e6===void 0)e6=oJ("canvas");e6.width=J.width,e6.height=J.height;let K=e6.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);Q=e6}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=oJ("canvas");Q.width=J.width,Q.height=J.height;let K=Q.getContext("2d");K.drawImage(J,0,0,J.width,J.height);let Z=K.getImageData(0,0,J.width,J.height),$=Z.data;for(let W=0;W<$.length;W++)$[W]=W6($[W]/255)*255;return K.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let K=0;K<Q.length;K++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[K]=Math.floor(W6(Q[K]/255)*255);else Q[K]=W6(Q[K]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var FY=0;class EQ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:FY++}),this.uuid=MJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let K={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let $;if(Array.isArray(Z)){$=[];for(let W=0,Y=Z.length;W<Y;W++)if(Z[W].isDataTexture)$.push(oQ(Z[W].image));else $.push(oQ(Z[W]))}else $=oQ(Z);K.url=$}if(!Q)J.images[this.uuid]=K;return K}}function oQ(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return HZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var RY=0;class U9 extends w6{constructor(J=U9.DEFAULT_IMAGE,Q=U9.DEFAULT_MAPPING,K=1001,Z=1001,$=1006,W=1008,Y=1023,U=1009,X=U9.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:RY++}),this.uuid=MJ(),this.name="",this.source=new EQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=K,this.wrapT=Z,this.magFilter=$,this.minFilter=W,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=U,this.offset=new l0(0,0),this.repeat=new l0(1,1),this.center=new l0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new D8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let K={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)K.userData=this.userData;if(!Q)J.textures[this.uuid]=K;return K}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}U9.DEFAULT_IMAGE=null;U9.DEFAULT_MAPPING=300;U9.DEFAULT_ANISOTROPY=1;class S8{constructor(J=0,Q=0,K=0,Z=1){S8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=K,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,K,Z){return this.x=J,this.y=Q,this.z=K,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,K=this.y,Z=this.z,$=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*K+W[8]*Z+W[12]*$,this.y=W[1]*Q+W[5]*K+W[9]*Z+W[13]*$,this.z=W[2]*Q+W[6]*K+W[10]*Z+W[14]*$,this.w=W[3]*Q+W[7]*K+W[11]*Z+W[15]*$,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,K,Z,$,W=0.01,Y=0.1,U=J.elements,X=U[0],q=U[4],N=U[8],H=U[1],E=U[5],V=U[9],O=U[2],R=U[6],G=U[10];if(Math.abs(q-H)<0.01&&Math.abs(N-O)<0.01&&Math.abs(V-R)<0.01){if(Math.abs(q+H)<0.1&&Math.abs(N+O)<0.1&&Math.abs(V+R)<0.1&&Math.abs(X+E+G-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(X+1)/2,F=(E+1)/2,A=(G+1)/2,_=(q+H)/4,C=(N+O)/4,P=(V+R)/4;if(L>F&&L>A)if(L<0.01)K=0,Z=0.707106781,$=0.707106781;else K=Math.sqrt(L),Z=_/K,$=C/K;else if(F>A)if(F<0.01)K=0.707106781,Z=0,$=0.707106781;else Z=Math.sqrt(F),K=_/Z,$=P/Z;else if(A<0.01)K=0.707106781,Z=0.707106781,$=0;else $=Math.sqrt(A),K=C/$,Z=P/$;return this.set(K,Z,$,Q),this}let D=Math.sqrt((R-V)*(R-V)+(N-O)*(N-O)+(H-q)*(H-q));if(Math.abs(D)<0.001)D=1;return this.x=(R-V)/D,this.y=(N-O)/D,this.z=(H-q)/D,this.w=Math.acos((X+E+G-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=V8(this.x,J.x,Q.x),this.y=V8(this.y,J.y,Q.y),this.z=V8(this.z,J.z,Q.z),this.w=V8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=V8(this.x,J,Q),this.y=V8(this.y,J,Q),this.z=V8(this.z,J,Q),this.w=V8(this.w,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(V8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this.w=J.w+(Q.w-J.w)*K,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qZ extends w6{constructor(J=1,Q=1,K={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new S8(0,0,J,Q),this.scissorTest=!1,this.viewport=new S8(0,0,J,Q);let Z={width:J,height:Q,depth:1};K=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},K);let $=new U9(Z,K.mapping,K.wrapS,K.wrapT,K.magFilter,K.minFilter,K.format,K.type,K.anisotropy,K.colorSpace);$.flipY=!1,$.generateMipmaps=K.generateMipmaps,$.internalFormat=K.internalFormat,this.textures=[];let W=K.count;for(let Y=0;Y<W;Y++)this.textures[Y]=$.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=K.depthBuffer,this.stencilBuffer=K.stencilBuffer,this.resolveDepthBuffer=K.resolveDepthBuffer,this.resolveStencilBuffer=K.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=K.depthTexture,this.samples=K.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,K=1){if(this.width!==J||this.height!==Q||this.depth!==K){this.width=J,this.height=Q,this.depth=K;for(let Z=0,$=this.textures.length;Z<$;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=K;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let K=0,Z=J.textures.length;K<Z;K++)this.textures[K]=J.textures[K].clone(),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new EQ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Y6 extends qZ{constructor(J=1,Q=1,K={}){super(J,Q,K);this.isWebGLRenderTarget=!0}}class GQ extends U9{constructor(J=null,Q=1,K=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:K,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class NZ extends U9{constructor(J=null,Q=1,K=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:K,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class z6{constructor(J=0,Q=0,K=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=K,this._w=Z}static slerpFlat(J,Q,K,Z,$,W,Y){let U=K[Z+0],X=K[Z+1],q=K[Z+2],N=K[Z+3],H=$[W+0],E=$[W+1],V=$[W+2],O=$[W+3];if(Y===0){J[Q+0]=U,J[Q+1]=X,J[Q+2]=q,J[Q+3]=N;return}if(Y===1){J[Q+0]=H,J[Q+1]=E,J[Q+2]=V,J[Q+3]=O;return}if(N!==O||U!==H||X!==E||q!==V){let R=1-Y,G=U*H+X*E+q*V+N*O,D=G>=0?1:-1,L=1-G*G;if(L>Number.EPSILON){let A=Math.sqrt(L),_=Math.atan2(A,G*D);R=Math.sin(R*_)/A,Y=Math.sin(Y*_)/A}let F=Y*D;if(U=U*R+H*F,X=X*R+E*F,q=q*R+V*F,N=N*R+O*F,R===1-Y){let A=1/Math.sqrt(U*U+X*X+q*q+N*N);U*=A,X*=A,q*=A,N*=A}}J[Q]=U,J[Q+1]=X,J[Q+2]=q,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,K,Z,$,W){let Y=K[Z],U=K[Z+1],X=K[Z+2],q=K[Z+3],N=$[W],H=$[W+1],E=$[W+2],V=$[W+3];return J[Q]=Y*V+q*N+U*E-X*H,J[Q+1]=U*V+q*H+X*N-Y*E,J[Q+2]=X*V+q*E+Y*H-U*N,J[Q+3]=q*V-Y*N-U*H-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,K,Z){return this._x=J,this._y=Q,this._z=K,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:K,_y:Z,_z:$,_order:W}=J,Y=Math.cos,U=Math.sin,X=Y(K/2),q=Y(Z/2),N=Y($/2),H=U(K/2),E=U(Z/2),V=U($/2);switch(W){case"XYZ":this._x=H*q*N+X*E*V,this._y=X*E*N-H*q*V,this._z=X*q*V+H*E*N,this._w=X*q*N-H*E*V;break;case"YXZ":this._x=H*q*N+X*E*V,this._y=X*E*N-H*q*V,this._z=X*q*V-H*E*N,this._w=X*q*N+H*E*V;break;case"ZXY":this._x=H*q*N-X*E*V,this._y=X*E*N+H*q*V,this._z=X*q*V+H*E*N,this._w=X*q*N-H*E*V;break;case"ZYX":this._x=H*q*N-X*E*V,this._y=X*E*N+H*q*V,this._z=X*q*V-H*E*N,this._w=X*q*N+H*E*V;break;case"YZX":this._x=H*q*N+X*E*V,this._y=X*E*N+H*q*V,this._z=X*q*V-H*E*N,this._w=X*q*N-H*E*V;break;case"XZY":this._x=H*q*N-X*E*V,this._y=X*E*N-H*q*V,this._z=X*q*V+H*E*N,this._w=X*q*N+H*E*V;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let K=Q/2,Z=Math.sin(K);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos(K),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,K=Q[0],Z=Q[4],$=Q[8],W=Q[1],Y=Q[5],U=Q[9],X=Q[2],q=Q[6],N=Q[10],H=K+Y+N;if(H>0){let E=0.5/Math.sqrt(H+1);this._w=0.25/E,this._x=(q-U)*E,this._y=($-X)*E,this._z=(W-Z)*E}else if(K>Y&&K>N){let E=2*Math.sqrt(1+K-Y-N);this._w=(q-U)/E,this._x=0.25*E,this._y=(Z+W)/E,this._z=($+X)/E}else if(Y>N){let E=2*Math.sqrt(1+Y-K-N);this._w=($-X)/E,this._x=(Z+W)/E,this._y=0.25*E,this._z=(U+q)/E}else{let E=2*Math.sqrt(1+N-K-Y);this._w=(W-Z)/E,this._x=($+X)/E,this._y=(U+q)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let K=J.dot(Q)+1;if(K<Number.EPSILON)if(K=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=K;else this._x=0,this._y=-J.z,this._z=J.y,this._w=K;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=K;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(V8(this.dot(J),-1,1)))}rotateTowards(J,Q){let K=this.angleTo(J);if(K===0)return this;let Z=Math.min(1,Q/K);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:K,_y:Z,_z:$,_w:W}=J,Y=Q._x,U=Q._y,X=Q._z,q=Q._w;return this._x=K*q+W*Y+Z*X-$*U,this._y=Z*q+W*U+$*Y-K*X,this._z=$*q+W*X+K*U-Z*Y,this._w=W*q-K*Y-Z*U-$*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let K=this._x,Z=this._y,$=this._z,W=this._w,Y=W*J._w+K*J._x+Z*J._y+$*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=W,this._x=K,this._y=Z,this._z=$,this;let U=1-Y*Y;if(U<=Number.EPSILON){let E=1-Q;return this._w=E*W+Q*this._w,this._x=E*K+Q*this._x,this._y=E*Z+Q*this._y,this._z=E*$+Q*this._z,this.normalize(),this}let X=Math.sqrt(U),q=Math.atan2(X,Y),N=Math.sin((1-Q)*q)/X,H=Math.sin(Q*q)/X;return this._w=W*N+this._w*H,this._x=K*N+this._x*H,this._y=Z*N+this._y*H,this._z=$*N+this._z*H,this._onChangeCallback(),this}slerpQuaternions(J,Q,K){return this.copy(J).slerp(Q,K)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),K=Math.random(),Z=Math.sqrt(1-K),$=Math.sqrt(K);return this.set(Z*Math.sin(J),Z*Math.cos(J),$*Math.sin(Q),$*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(J=0,Q=0,K=0){w.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=K}set(J,Q,K){if(K===void 0)K=this.z;return this.x=J,this.y=Q,this.z=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(Y$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(Y$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements;return this.x=$[0]*Q+$[3]*K+$[6]*Z,this.y=$[1]*Q+$[4]*K+$[7]*Z,this.z=$[2]*Q+$[5]*K+$[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements,W=1/($[3]*Q+$[7]*K+$[11]*Z+$[15]);return this.x=($[0]*Q+$[4]*K+$[8]*Z+$[12])*W,this.y=($[1]*Q+$[5]*K+$[9]*Z+$[13])*W,this.z=($[2]*Q+$[6]*K+$[10]*Z+$[14])*W,this}applyQuaternion(J){let Q=this.x,K=this.y,Z=this.z,$=J.x,W=J.y,Y=J.z,U=J.w,X=2*(W*Z-Y*K),q=2*(Y*Q-$*Z),N=2*($*K-W*Q);return this.x=Q+U*X+W*N-Y*q,this.y=K+U*q+Y*X-$*N,this.z=Z+U*N+$*q-W*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements;return this.x=$[0]*Q+$[4]*K+$[8]*Z,this.y=$[1]*Q+$[5]*K+$[9]*Z,this.z=$[2]*Q+$[6]*K+$[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=V8(this.x,J.x,Q.x),this.y=V8(this.y,J.y,Q.y),this.z=V8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=V8(this.x,J,Q),this.y=V8(this.y,J,Q),this.z=V8(this.z,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(V8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:K,y:Z,z:$}=J,W=Q.x,Y=Q.y,U=Q.z;return this.x=Z*U-$*Y,this.y=$*W-K*U,this.z=K*Y-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let K=J.dot(this)/Q;return this.copy(J).multiplyScalar(K)}projectOnPlane(J){return aQ.copy(this).projectOnVector(J),this.sub(aQ)}reflect(J){return this.sub(aQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(V8(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y,Z=this.z-J.z;return Q*Q+K*K+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,K){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin(K),this.y=Math.cos(Q)*J,this.z=Z*Math.cos(K),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,K){return this.x=J*Math.sin(Q),this.y=K,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),K=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=K,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,K=Math.sqrt(1-Q*Q);return this.x=K*Math.cos(J),this.y=Q,this.z=K*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var aQ=new w,Y$=new z6;class X6{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q+=3)this.expandByPoint(h9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,K=J.count;Q<K;Q++)this.expandByPoint(h9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let K=h9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(K),this.max.copy(J).add(K),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let K=J.geometry;if(K!==void 0){let $=K.getAttribute("position");if(Q===!0&&$!==void 0&&J.isInstancedMesh!==!0)for(let W=0,Y=$.count;W<Y;W++){if(J.isMesh===!0)J.getVertexPosition(W,h9);else h9.fromBufferAttribute($,W);h9.applyMatrix4(J.matrixWorld),this.expandByPoint(h9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();B7.copy(J.boundingBox)}else{if(K.boundingBox===null)K.computeBoundingBox();B7.copy(K.boundingBox)}B7.applyMatrix4(J.matrixWorld),this.union(B7)}}let Z=J.children;for(let $=0,W=Z.length;$<W;$++)this.expandByObject(Z[$],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,h9),h9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,K;if(J.normal.x>0)Q=J.normal.x*this.min.x,K=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,K=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,K+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,K+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,K+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,K+=J.normal.z*this.min.z;return Q<=-J.constant&&K>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(hJ),I7.subVectors(this.max,hJ),JJ.subVectors(J.a,hJ),QJ.subVectors(J.b,hJ),KJ.subVectors(J.c,hJ),_6.subVectors(QJ,JJ),B6.subVectors(KJ,QJ),f6.subVectors(JJ,KJ);let Q=[0,-_6.z,_6.y,0,-B6.z,B6.y,0,-f6.z,f6.y,_6.z,0,-_6.x,B6.z,0,-B6.x,f6.z,0,-f6.x,-_6.y,_6.x,0,-B6.y,B6.x,0,-f6.y,f6.x,0];if(!rQ(Q,JJ,QJ,KJ,I7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!rQ(Q,JJ,QJ,KJ,I7))return!1;return A7.crossVectors(_6,B6),Q=[A7.x,A7.y,A7.z],rQ(Q,JJ,QJ,KJ,I7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,h9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(h9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return e9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),e9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),e9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),e9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),e9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),e9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),e9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),e9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(e9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var e9=[new w,new w,new w,new w,new w,new w,new w,new w],h9=new w,B7=new X6,JJ=new w,QJ=new w,KJ=new w,_6=new w,B6=new w,f6=new w,hJ=new w,I7=new w,A7=new w,y6=new w;function rQ(J,Q,K,Z,$){for(let W=0,Y=J.length-3;W<=Y;W+=3){y6.fromArray(J,W);let U=$.x*Math.abs(y6.x)+$.y*Math.abs(y6.y)+$.z*Math.abs(y6.z),X=Q.dot(y6),q=K.dot(y6),N=Z.dot(y6);if(Math.max(-Math.max(X,q,N),Math.min(X,q,N))>U)return!1}return!0}var LY=new X6,xJ=new w,tQ=new w;class H6{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let K=this.center;if(Q!==void 0)K.copy(Q);else LY.setFromPoints(J).getCenter(K);let Z=0;for(let $=0,W=J.length;$<W;$++)Z=Math.max(Z,K.distanceToSquared(J[$]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let K=this.center.distanceToSquared(J);if(Q.copy(J),K>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;xJ.subVectors(J,this.center);let Q=xJ.lengthSq();if(Q>this.radius*this.radius){let K=Math.sqrt(Q),Z=(K-this.radius)*0.5;this.center.addScaledVector(xJ,Z/K),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else tQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(xJ.copy(J.center).add(tQ)),this.expandByPoint(xJ.copy(J.center).sub(tQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var J6=new w,eQ=new w,M7=new w,I6=new w,JK=new w,C7=new w,QK=new w;class $7{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,J6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let K=Q.dot(this.direction);if(K<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,K)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=J6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return J6.copy(this.origin).addScaledVector(this.direction,Q),J6.distanceToSquared(J)}distanceSqToSegment(J,Q,K,Z){eQ.copy(J).add(Q).multiplyScalar(0.5),M7.copy(Q).sub(J).normalize(),I6.copy(this.origin).sub(eQ);let $=J.distanceTo(Q)*0.5,W=-this.direction.dot(M7),Y=I6.dot(this.direction),U=-I6.dot(M7),X=I6.lengthSq(),q=Math.abs(1-W*W),N,H,E,V;if(q>0)if(N=W*U-Y,H=W*Y-U,V=$*q,N>=0)if(H>=-V)if(H<=V){let O=1/q;N*=O,H*=O,E=N*(N+W*H+2*Y)+H*(W*N+H+2*U)+X}else H=$,N=Math.max(0,-(W*H+Y)),E=-N*N+H*(H+2*U)+X;else H=-$,N=Math.max(0,-(W*H+Y)),E=-N*N+H*(H+2*U)+X;else if(H<=-V)N=Math.max(0,-(-W*$+Y)),H=N>0?-$:Math.min(Math.max(-$,-U),$),E=-N*N+H*(H+2*U)+X;else if(H<=V)N=0,H=Math.min(Math.max(-$,-U),$),E=H*(H+2*U)+X;else N=Math.max(0,-(W*$+Y)),H=N>0?$:Math.min(Math.max(-$,-U),$),E=-N*N+H*(H+2*U)+X;else H=W>0?-$:$,N=Math.max(0,-(W*H+Y)),E=-N*N+H*(H+2*U)+X;if(K)K.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(eQ).addScaledVector(M7,H);return E}intersectSphere(J,Q){J6.subVectors(J.center,this.origin);let K=J6.dot(this.direction),Z=J6.dot(J6)-K*K,$=J.radius*J.radius;if(Z>$)return null;let W=Math.sqrt($-Z),Y=K-W,U=K+W;if(U<0)return null;if(Y<0)return this.at(U,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let K=-(this.origin.dot(J.normal)+J.constant)/Q;return K>=0?K:null}intersectPlane(J,Q){let K=this.distanceToPlane(J);if(K===null)return null;return this.at(K,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let K,Z,$,W,Y,U,X=1/this.direction.x,q=1/this.direction.y,N=1/this.direction.z,H=this.origin;if(X>=0)K=(J.min.x-H.x)*X,Z=(J.max.x-H.x)*X;else K=(J.max.x-H.x)*X,Z=(J.min.x-H.x)*X;if(q>=0)$=(J.min.y-H.y)*q,W=(J.max.y-H.y)*q;else $=(J.max.y-H.y)*q,W=(J.min.y-H.y)*q;if(K>W||$>Z)return null;if($>K||isNaN(K))K=$;if(W<Z||isNaN(Z))Z=W;if(N>=0)Y=(J.min.z-H.z)*N,U=(J.max.z-H.z)*N;else Y=(J.max.z-H.z)*N,U=(J.min.z-H.z)*N;if(K>U||Y>Z)return null;if(Y>K||K!==K)K=Y;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at(K>=0?K:Z,Q)}intersectsBox(J){return this.intersectBox(J,J6)!==null}intersectTriangle(J,Q,K,Z,$){JK.subVectors(Q,J),C7.subVectors(K,J),QK.crossVectors(JK,C7);let W=this.direction.dot(QK),Y;if(W>0){if(Z)return null;Y=1}else if(W<0)Y=-1,W=-W;else return null;I6.subVectors(this.origin,J);let U=Y*this.direction.dot(C7.crossVectors(I6,C7));if(U<0)return null;let X=Y*this.direction.dot(JK.cross(I6));if(X<0)return null;if(U+X>W)return null;let q=-Y*I6.dot(QK);if(q<0)return null;return this.at(q/W,$)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class w8{constructor(J,Q,K,Z,$,W,Y,U,X,q,N,H,E,V,O,R){if(w8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,K,Z,$,W,Y,U,X,q,N,H,E,V,O,R)}set(J,Q,K,Z,$,W,Y,U,X,q,N,H,E,V,O,R){let G=this.elements;return G[0]=J,G[4]=Q,G[8]=K,G[12]=Z,G[1]=$,G[5]=W,G[9]=Y,G[13]=U,G[2]=X,G[6]=q,G[10]=N,G[14]=H,G[3]=E,G[7]=V,G[11]=O,G[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new w8().fromArray(this.elements)}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],Q[9]=K[9],Q[10]=K[10],Q[11]=K[11],Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],Q[15]=K[15],this}copyPosition(J){let Q=this.elements,K=J.elements;return Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,K){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),K.setFromMatrixColumn(this,2),this}makeBasis(J,Q,K){return this.set(J.x,Q.x,K.x,0,J.y,Q.y,K.y,0,J.z,Q.z,K.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,K=J.elements,Z=1/ZJ.setFromMatrixColumn(J,0).length(),$=1/ZJ.setFromMatrixColumn(J,1).length(),W=1/ZJ.setFromMatrixColumn(J,2).length();return Q[0]=K[0]*Z,Q[1]=K[1]*Z,Q[2]=K[2]*Z,Q[3]=0,Q[4]=K[4]*$,Q[5]=K[5]*$,Q[6]=K[6]*$,Q[7]=0,Q[8]=K[8]*W,Q[9]=K[9]*W,Q[10]=K[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,K=J.x,Z=J.y,$=J.z,W=Math.cos(K),Y=Math.sin(K),U=Math.cos(Z),X=Math.sin(Z),q=Math.cos($),N=Math.sin($);if(J.order==="XYZ"){let H=W*q,E=W*N,V=Y*q,O=Y*N;Q[0]=U*q,Q[4]=-U*N,Q[8]=X,Q[1]=E+V*X,Q[5]=H-O*X,Q[9]=-Y*U,Q[2]=O-H*X,Q[6]=V+E*X,Q[10]=W*U}else if(J.order==="YXZ"){let H=U*q,E=U*N,V=X*q,O=X*N;Q[0]=H+O*Y,Q[4]=V*Y-E,Q[8]=W*X,Q[1]=W*N,Q[5]=W*q,Q[9]=-Y,Q[2]=E*Y-V,Q[6]=O+H*Y,Q[10]=W*U}else if(J.order==="ZXY"){let H=U*q,E=U*N,V=X*q,O=X*N;Q[0]=H-O*Y,Q[4]=-W*N,Q[8]=V+E*Y,Q[1]=E+V*Y,Q[5]=W*q,Q[9]=O-H*Y,Q[2]=-W*X,Q[6]=Y,Q[10]=W*U}else if(J.order==="ZYX"){let H=W*q,E=W*N,V=Y*q,O=Y*N;Q[0]=U*q,Q[4]=V*X-E,Q[8]=H*X+O,Q[1]=U*N,Q[5]=O*X+H,Q[9]=E*X-V,Q[2]=-X,Q[6]=Y*U,Q[10]=W*U}else if(J.order==="YZX"){let H=W*U,E=W*X,V=Y*U,O=Y*X;Q[0]=U*q,Q[4]=O-H*N,Q[8]=V*N+E,Q[1]=N,Q[5]=W*q,Q[9]=-Y*q,Q[2]=-X*q,Q[6]=E*N+V,Q[10]=H-O*N}else if(J.order==="XZY"){let H=W*U,E=W*X,V=Y*U,O=Y*X;Q[0]=U*q,Q[4]=-N,Q[8]=X*q,Q[1]=H*N+O,Q[5]=W*q,Q[9]=E*N-V,Q[2]=V*N-E,Q[6]=Y*q,Q[10]=O*N+H}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(_Y,J,BY)}lookAt(J,Q,K){let Z=this.elements;if(P9.subVectors(J,Q),P9.lengthSq()===0)P9.z=1;if(P9.normalize(),A6.crossVectors(K,P9),A6.lengthSq()===0){if(Math.abs(K.z)===1)P9.x+=0.0001;else P9.z+=0.0001;P9.normalize(),A6.crossVectors(K,P9)}return A6.normalize(),k7.crossVectors(P9,A6),Z[0]=A6.x,Z[4]=k7.x,Z[8]=P9.x,Z[1]=A6.y,Z[5]=k7.y,Z[9]=P9.y,Z[2]=A6.z,Z[6]=k7.z,Z[10]=P9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,Z=Q.elements,$=this.elements,W=K[0],Y=K[4],U=K[8],X=K[12],q=K[1],N=K[5],H=K[9],E=K[13],V=K[2],O=K[6],R=K[10],G=K[14],D=K[3],L=K[7],F=K[11],A=K[15],_=Z[0],C=Z[4],P=Z[8],v=Z[12],B=Z[1],M=Z[5],y=Z[9],c=Z[13],b=Z[2],u=Z[6],n=Z[10],e=Z[14],S=Z[3],p=Z[7],L0=Z[11],C0=Z[15];return $[0]=W*_+Y*B+U*b+X*S,$[4]=W*C+Y*M+U*u+X*p,$[8]=W*P+Y*y+U*n+X*L0,$[12]=W*v+Y*c+U*e+X*C0,$[1]=q*_+N*B+H*b+E*S,$[5]=q*C+N*M+H*u+E*p,$[9]=q*P+N*y+H*n+E*L0,$[13]=q*v+N*c+H*e+E*C0,$[2]=V*_+O*B+R*b+G*S,$[6]=V*C+O*M+R*u+G*p,$[10]=V*P+O*y+R*n+G*L0,$[14]=V*v+O*c+R*e+G*C0,$[3]=D*_+L*B+F*b+A*S,$[7]=D*C+L*M+F*u+A*p,$[11]=D*P+L*y+F*n+A*L0,$[15]=D*v+L*c+F*e+A*C0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[4],Z=J[8],$=J[12],W=J[1],Y=J[5],U=J[9],X=J[13],q=J[2],N=J[6],H=J[10],E=J[14],V=J[3],O=J[7],R=J[11],G=J[15];return V*(+$*U*N-Z*X*N-$*Y*H+K*X*H+Z*Y*E-K*U*E)+O*(+Q*U*E-Q*X*H+$*W*H-Z*W*E+Z*X*q-$*U*q)+R*(+Q*X*N-Q*Y*E-$*W*N+K*W*E+$*Y*q-K*X*q)+G*(-Z*Y*q-Q*U*N+Q*Y*H+Z*W*N-K*W*H+K*U*q)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,K){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=K;return this}invert(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],Y=J[5],U=J[6],X=J[7],q=J[8],N=J[9],H=J[10],E=J[11],V=J[12],O=J[13],R=J[14],G=J[15],D=N*R*X-O*H*X+O*U*E-Y*R*E-N*U*G+Y*H*G,L=V*H*X-q*R*X-V*U*E+W*R*E+q*U*G-W*H*G,F=q*O*X-V*N*X+V*Y*E-W*O*E-q*Y*G+W*N*G,A=V*N*U-q*O*U-V*Y*H+W*O*H+q*Y*R-W*N*R,_=Q*D+K*L+Z*F+$*A;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/_;return J[0]=D*C,J[1]=(O*H*$-N*R*$-O*Z*E+K*R*E+N*Z*G-K*H*G)*C,J[2]=(Y*R*$-O*U*$+O*Z*X-K*R*X-Y*Z*G+K*U*G)*C,J[3]=(N*U*$-Y*H*$-N*Z*X+K*H*X+Y*Z*E-K*U*E)*C,J[4]=L*C,J[5]=(q*R*$-V*H*$+V*Z*E-Q*R*E-q*Z*G+Q*H*G)*C,J[6]=(V*U*$-W*R*$-V*Z*X+Q*R*X+W*Z*G-Q*U*G)*C,J[7]=(W*H*$-q*U*$+q*Z*X-Q*H*X-W*Z*E+Q*U*E)*C,J[8]=F*C,J[9]=(V*N*$-q*O*$-V*K*E+Q*O*E+q*K*G-Q*N*G)*C,J[10]=(W*O*$-V*Y*$+V*K*X-Q*O*X-W*K*G+Q*Y*G)*C,J[11]=(q*Y*$-W*N*$-q*K*X+Q*N*X+W*K*E-Q*Y*E)*C,J[12]=A*C,J[13]=(q*O*Z-V*N*Z+V*K*H-Q*O*H-q*K*R+Q*N*R)*C,J[14]=(V*Y*Z-W*O*Z-V*K*U+Q*O*U+W*K*R-Q*Y*R)*C,J[15]=(W*N*Z-q*Y*Z+q*K*U-Q*N*U-W*K*H+Q*Y*H)*C,this}scale(J){let Q=this.elements,K=J.x,Z=J.y,$=J.z;return Q[0]*=K,Q[4]*=Z,Q[8]*=$,Q[1]*=K,Q[5]*=Z,Q[9]*=$,Q[2]*=K,Q[6]*=Z,Q[10]*=$,Q[3]*=K,Q[7]*=Z,Q[11]*=$,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],K=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,K,Z))}makeTranslation(J,Q,K){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,K,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(1,0,0,0,0,Q,-K,0,0,K,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,0,K,0,0,1,0,0,-K,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,0,K,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let K=Math.cos(Q),Z=Math.sin(Q),$=1-K,W=J.x,Y=J.y,U=J.z,X=$*W,q=$*Y;return this.set(X*W+K,X*Y-Z*U,X*U+Z*Y,0,X*Y+Z*U,q*Y+K,q*U-Z*W,0,X*U-Z*Y,q*U+Z*W,$*U*U+K,0,0,0,0,1),this}makeScale(J,Q,K){return this.set(J,0,0,0,0,Q,0,0,0,0,K,0,0,0,0,1),this}makeShear(J,Q,K,Z,$,W){return this.set(1,K,$,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,K){let Z=this.elements,$=Q._x,W=Q._y,Y=Q._z,U=Q._w,X=$+$,q=W+W,N=Y+Y,H=$*X,E=$*q,V=$*N,O=W*q,R=W*N,G=Y*N,D=U*X,L=U*q,F=U*N,A=K.x,_=K.y,C=K.z;return Z[0]=(1-(O+G))*A,Z[1]=(E+F)*A,Z[2]=(V-L)*A,Z[3]=0,Z[4]=(E-F)*_,Z[5]=(1-(H+G))*_,Z[6]=(R+D)*_,Z[7]=0,Z[8]=(V+L)*C,Z[9]=(R-D)*C,Z[10]=(1-(H+O))*C,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,K){let Z=this.elements,$=ZJ.set(Z[0],Z[1],Z[2]).length(),W=ZJ.set(Z[4],Z[5],Z[6]).length(),Y=ZJ.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)$=-$;J.x=Z[12],J.y=Z[13],J.z=Z[14],x9.copy(this);let X=1/$,q=1/W,N=1/Y;return x9.elements[0]*=X,x9.elements[1]*=X,x9.elements[2]*=X,x9.elements[4]*=q,x9.elements[5]*=q,x9.elements[6]*=q,x9.elements[8]*=N,x9.elements[9]*=N,x9.elements[10]*=N,Q.setFromRotationMatrix(x9),K.x=$,K.y=W,K.z=Y,this}makePerspective(J,Q,K,Z,$,W,Y=2000){let U=this.elements,X=2*$/(Q-J),q=2*$/(K-Z),N=(Q+J)/(Q-J),H=(K+Z)/(K-Z),E,V;if(Y===2000)E=-(W+$)/(W-$),V=-2*W*$/(W-$);else if(Y===2001)E=-W/(W-$),V=-W*$/(W-$);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return U[0]=X,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=q,U[9]=H,U[13]=0,U[2]=0,U[6]=0,U[10]=E,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,K,Z,$,W,Y=2000){let U=this.elements,X=1/(Q-J),q=1/(K-Z),N=1/(W-$),H=(Q+J)*X,E=(K+Z)*q,V,O;if(Y===2000)V=(W+$)*N,O=-2*N;else if(Y===2001)V=$*N,O=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return U[0]=2*X,U[4]=0,U[8]=0,U[12]=-H,U[1]=0,U[5]=2*q,U[9]=0,U[13]=-E,U[2]=0,U[6]=0,U[10]=O,U[14]=-V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,K=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==K[Z])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<16;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J[Q+9]=K[9],J[Q+10]=K[10],J[Q+11]=K[11],J[Q+12]=K[12],J[Q+13]=K[13],J[Q+14]=K[14],J[Q+15]=K[15],J}}var ZJ=new w,x9=new w8,_Y=new w(0,0,0),BY=new w(1,1,1),A6=new w,k7=new w,P9=new w,X$=new w8,H$=new z6;class p9{constructor(J=0,Q=0,K=0,Z=p9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=K,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,K,Z=this._order){return this._x=J,this._y=Q,this._z=K,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,K=!0){let Z=J.elements,$=Z[0],W=Z[4],Y=Z[8],U=Z[1],X=Z[5],q=Z[9],N=Z[2],H=Z[6],E=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(V8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-q,E),this._z=Math.atan2(-W,$);else this._x=Math.atan2(H,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-V8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(Y,E),this._z=Math.atan2(U,X);else this._y=Math.atan2(-N,$),this._z=0;break;case"ZXY":if(this._x=Math.asin(V8(H,-1,1)),Math.abs(H)<0.9999999)this._y=Math.atan2(-N,E),this._z=Math.atan2(-W,X);else this._y=0,this._z=Math.atan2(U,$);break;case"ZYX":if(this._y=Math.asin(-V8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(H,E),this._z=Math.atan2(U,$);else this._x=0,this._z=Math.atan2(-W,X);break;case"YZX":if(this._z=Math.asin(V8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-N,$);else this._x=0,this._y=Math.atan2(Y,E);break;case"XZY":if(this._z=Math.asin(-V8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(H,X),this._y=Math.atan2(Y,$);else this._x=Math.atan2(-q,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,K===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,K){return X$.makeRotationFromQuaternion(J),this.setFromRotationMatrix(X$,Q,K)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return H$.setFromEuler(this),this.setFromQuaternion(H$,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}p9.DEFAULT_ORDER="XYZ";class DQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var IY=0,q$=new w,$J=new z6,Q6=new w8,P7=new w,gJ=new w,AY=new w,MY=new z6,N$=new w(1,0,0),E$=new w(0,1,0),G$=new w(0,0,1),D$={type:"added"},CY={type:"removed"},WJ={type:"childadded",child:null},KK={type:"childremoved",child:null};class m8 extends w6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:IY++}),this.uuid=MJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=m8.DEFAULT_UP.clone();let J=new w,Q=new p9,K=new z6,Z=new w(1,1,1);function $(){K.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion(K,void 0,!1)}Q._onChange($),K._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:K},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new w8},normalMatrix:{value:new D8}}),this.matrix=new w8,this.matrixWorld=new w8,this.matrixAutoUpdate=m8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=m8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new DQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return $J.setFromAxisAngle(J,Q),this.quaternion.multiply($J),this}rotateOnWorldAxis(J,Q){return $J.setFromAxisAngle(J,Q),this.quaternion.premultiply($J),this}rotateX(J){return this.rotateOnAxis(N$,J)}rotateY(J){return this.rotateOnAxis(E$,J)}rotateZ(J){return this.rotateOnAxis(G$,J)}translateOnAxis(J,Q){return q$.copy(J).applyQuaternion(this.quaternion),this.position.add(q$.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(N$,J)}translateY(J){return this.translateOnAxis(E$,J)}translateZ(J){return this.translateOnAxis(G$,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(Q6.copy(this.matrixWorld).invert())}lookAt(J,Q,K){if(J.isVector3)P7.copy(J);else P7.set(J,Q,K);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),gJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Q6.lookAt(gJ,P7,this.up);else Q6.lookAt(P7,gJ,this.up);if(this.quaternion.setFromRotationMatrix(Q6),Z)Q6.extractRotation(Z.matrixWorld),$J.setFromRotationMatrix(Q6),this.quaternion.premultiply($J.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(D$),WJ.child=J,this.dispatchEvent(WJ),WJ.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let K=0;K<arguments.length;K++)this.remove(arguments[K]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(CY),KK.child=J,this.dispatchEvent(KK),KK.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),Q6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),Q6.multiply(J.parent.matrixWorld);return J.applyMatrix4(Q6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(D$),WJ.child=J,this.dispatchEvent(WJ),WJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let K=0,Z=this.children.length;K<Z;K++){let W=this.children[K].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,K=[]){if(this[J]===Q)K.push(this);let Z=this.children;for(let $=0,W=Z.length;$<W;$++)Z[$].getObjectsByProperty(J,Q,K);return K}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gJ,J,AY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gJ,MY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let $=0,W=Z.length;$<W;$++)Z[$].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",K={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},K.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function $(Y,U){if(Y[U.uuid]===void 0)Y[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=$(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let U=Y.shapes;if(Array.isArray(U))for(let X=0,q=U.length;X<q;X++){let N=U[X];$(J.shapes,N)}else $(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)$(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let U=0,X=this.material.length;U<X;U++)Y.push($(J.materials,this.material[U]));Z.material=Y}else Z.material=$(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let U=this.animations[Y];Z.animations.push($(J.animations,U))}}if(Q){let Y=W(J.geometries),U=W(J.materials),X=W(J.textures),q=W(J.images),N=W(J.shapes),H=W(J.skeletons),E=W(J.animations),V=W(J.nodes);if(Y.length>0)K.geometries=Y;if(U.length>0)K.materials=U;if(X.length>0)K.textures=X;if(q.length>0)K.images=q;if(N.length>0)K.shapes=N;if(H.length>0)K.skeletons=H;if(E.length>0)K.animations=E;if(V.length>0)K.nodes=V}return K.object=Z,K;function W(Y){let U=[];for(let X in Y){let q=Y[X];delete q.metadata,U.push(q)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let K=0;K<J.children.length;K++){let Z=J.children[K];this.add(Z.clone())}return this}}m8.DEFAULT_UP=new w(0,1,0);m8.DEFAULT_MATRIX_AUTO_UPDATE=!0;m8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var g9=new w,K6=new w,ZK=new w,Z6=new w,UJ=new w,YJ=new w,V$=new w,$K=new w,WK=new w,UK=new w,YK=new S8,XK=new S8,HK=new S8;class z9{constructor(J=new w,Q=new w,K=new w){this.a=J,this.b=Q,this.c=K}static getNormal(J,Q,K,Z){Z.subVectors(K,Q),g9.subVectors(J,Q),Z.cross(g9);let $=Z.lengthSq();if($>0)return Z.multiplyScalar(1/Math.sqrt($));return Z.set(0,0,0)}static getBarycoord(J,Q,K,Z,$){g9.subVectors(Z,Q),K6.subVectors(K,Q),ZK.subVectors(J,Q);let W=g9.dot(g9),Y=g9.dot(K6),U=g9.dot(ZK),X=K6.dot(K6),q=K6.dot(ZK),N=W*X-Y*Y;if(N===0)return $.set(0,0,0),null;let H=1/N,E=(X*U-Y*q)*H,V=(W*q-Y*U)*H;return $.set(1-E-V,V,E)}static containsPoint(J,Q,K,Z){if(this.getBarycoord(J,Q,K,Z,Z6)===null)return!1;return Z6.x>=0&&Z6.y>=0&&Z6.x+Z6.y<=1}static getInterpolation(J,Q,K,Z,$,W,Y,U){if(this.getBarycoord(J,Q,K,Z,Z6)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector($,Z6.x),U.addScaledVector(W,Z6.y),U.addScaledVector(Y,Z6.z),U}static getInterpolatedAttribute(J,Q,K,Z,$,W){return YK.setScalar(0),XK.setScalar(0),HK.setScalar(0),YK.fromBufferAttribute(J,Q),XK.fromBufferAttribute(J,K),HK.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(YK,$.x),W.addScaledVector(XK,$.y),W.addScaledVector(HK,$.z),W}static isFrontFacing(J,Q,K,Z){return g9.subVectors(K,Q),K6.subVectors(J,Q),g9.cross(K6).dot(Z)<0?!0:!1}set(J,Q,K){return this.a.copy(J),this.b.copy(Q),this.c.copy(K),this}setFromPointsAndIndices(J,Q,K,Z){return this.a.copy(J[Q]),this.b.copy(J[K]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,K,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,K),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return g9.subVectors(this.c,this.b),K6.subVectors(this.a,this.b),g9.cross(K6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return z9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return z9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,K,Z,$){return z9.getInterpolation(J,this.a,this.b,this.c,Q,K,Z,$)}containsPoint(J){return z9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return z9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let K=this.a,Z=this.b,$=this.c,W,Y;UJ.subVectors(Z,K),YJ.subVectors($,K),$K.subVectors(J,K);let U=UJ.dot($K),X=YJ.dot($K);if(U<=0&&X<=0)return Q.copy(K);WK.subVectors(J,Z);let q=UJ.dot(WK),N=YJ.dot(WK);if(q>=0&&N<=q)return Q.copy(Z);let H=U*N-q*X;if(H<=0&&U>=0&&q<=0)return W=U/(U-q),Q.copy(K).addScaledVector(UJ,W);UK.subVectors(J,$);let E=UJ.dot(UK),V=YJ.dot(UK);if(V>=0&&E<=V)return Q.copy($);let O=E*X-U*V;if(O<=0&&X>=0&&V<=0)return Y=X/(X-V),Q.copy(K).addScaledVector(YJ,Y);let R=q*V-E*N;if(R<=0&&N-q>=0&&E-V>=0)return V$.subVectors($,Z),Y=(N-q)/(N-q+(E-V)),Q.copy(Z).addScaledVector(V$,Y);let G=1/(R+O+H);return W=O*G,Y=H*G,Q.copy(K).addScaledVector(UJ,W).addScaledVector(YJ,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var gW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},M6={h:0,s:0,l:0},T7={h:0,s:0,l:0};function qK(J,Q,K){if(K<0)K+=1;if(K>1)K-=1;if(K<0.16666666666666666)return J+(Q-J)*6*K;if(K<0.5)return Q;if(K<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-K);return J}class d0{constructor(J,Q,K){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,K)}set(J,Q,K){if(Q===void 0&&K===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,K);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,C8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,K,Z=C8.workingColorSpace){return this.r=J,this.g=Q,this.b=K,C8.toWorkingColorSpace(this,Z),this}setHSL(J,Q,K,Z=C8.workingColorSpace){if(J=YZ(J,1),Q=V8(Q,0,1),K=V8(K,0,1),Q===0)this.r=this.g=this.b=K;else{let $=K<=0.5?K*(1+Q):K+Q-K*Q,W=2*K-$;this.r=qK(W,$,J+0.3333333333333333),this.g=qK(W,$,J),this.b=qK(W,$,J-0.3333333333333333)}return C8.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function K($){if($===void 0)return;if(parseFloat($)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let $,W=Z[1],Y=Z[2];switch(W){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return K($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,Q);if($=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return K($[4]),this.setRGB(Math.min(100,parseInt($[1],10))/100,Math.min(100,parseInt($[2],10))/100,Math.min(100,parseInt($[3],10))/100,Q);break;case"hsl":case"hsla":if($=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return K($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let $=Z[1],W=$.length;if(W===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt($,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let K=gW[J.toLowerCase()];if(K!==void 0)this.setHex(K,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=W6(J.r),this.g=W6(J.g),this.b=W6(J.b),this}copyLinearToSRGB(J){return this.r=GJ(J.r),this.g=GJ(J.g),this.b=GJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return C8.fromWorkingColorSpace(N9.copy(this),J),Math.round(V8(N9.r*255,0,255))*65536+Math.round(V8(N9.g*255,0,255))*256+Math.round(V8(N9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=C8.workingColorSpace){C8.fromWorkingColorSpace(N9.copy(this),Q);let{r:K,g:Z,b:$}=N9,W=Math.max(K,Z,$),Y=Math.min(K,Z,$),U,X,q=(Y+W)/2;if(Y===W)U=0,X=0;else{let N=W-Y;switch(X=q<=0.5?N/(W+Y):N/(2-W-Y),W){case K:U=(Z-$)/N+(Z<$?6:0);break;case Z:U=($-K)/N+2;break;case $:U=(K-Z)/N+4;break}U/=6}return J.h=U,J.s=X,J.l=q,J}getRGB(J,Q=C8.workingColorSpace){return C8.fromWorkingColorSpace(N9.copy(this),Q),J.r=N9.r,J.g=N9.g,J.b=N9.b,J}getStyle(J="srgb"){C8.fromWorkingColorSpace(N9.copy(this),J);let{r:Q,g:K,b:Z}=N9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${K.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(K*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,K){return this.getHSL(M6),this.setHSL(M6.h+J,M6.s+Q,M6.l+K)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,K){return this.r=J.r+(Q.r-J.r)*K,this.g=J.g+(Q.g-J.g)*K,this.b=J.b+(Q.b-J.b)*K,this}lerpHSL(J,Q){this.getHSL(M6),J.getHSL(T7);let K=nJ(M6.h,T7.h,Q),Z=nJ(M6.s,T7.s,Q),$=nJ(M6.l,T7.l,Q);return this.setHSL(K,Z,$),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,K=this.g,Z=this.b,$=J.elements;return this.r=$[0]*Q+$[3]*K+$[6]*Z,this.g=$[1]*Q+$[4]*K+$[7]*Z,this.b=$[2]*Q+$[5]*K+$[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var N9=new d0;d0.NAMES=gW;var kY=0;class q6 extends w6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:kY++}),this.uuid=MJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new d0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let K=J[Q];if(K===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(K);else if(Z&&Z.isVector3&&(K&&K.isVector3))Z.copy(K);else this[Q]=K}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let K={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.color&&this.color.isColor)K.color=this.color.getHex();if(this.roughness!==void 0)K.roughness=this.roughness;if(this.metalness!==void 0)K.metalness=this.metalness;if(this.sheen!==void 0)K.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)K.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)K.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)K.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)K.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)K.specular=this.specular.getHex();if(this.specularIntensity!==void 0)K.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)K.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)K.shininess=this.shininess;if(this.clearcoat!==void 0)K.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)K.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)K.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)K.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)K.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,K.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)K.dispersion=this.dispersion;if(this.iridescence!==void 0)K.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)K.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)K.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)K.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)K.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)K.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)K.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)K.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)K.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)K.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)K.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)K.lightMap=this.lightMap.toJSON(J).uuid,K.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)K.aoMap=this.aoMap.toJSON(J).uuid,K.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)K.bumpMap=this.bumpMap.toJSON(J).uuid,K.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)K.normalMap=this.normalMap.toJSON(J).uuid,K.normalMapType=this.normalMapType,K.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)K.displacementMap=this.displacementMap.toJSON(J).uuid,K.displacementScale=this.displacementScale,K.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)K.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)K.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)K.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)K.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)K.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)K.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(K.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)K.combine=this.combine}if(this.envMapRotation!==void 0)K.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)K.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)K.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)K.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)K.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)K.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)K.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)K.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)K.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)K.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)K.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)K.size=this.size;if(this.shadowSide!==null)K.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)K.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)K.blending=this.blending;if(this.side!==0)K.side=this.side;if(this.vertexColors===!0)K.vertexColors=!0;if(this.opacity<1)K.opacity=this.opacity;if(this.transparent===!0)K.transparent=!0;if(this.blendSrc!==204)K.blendSrc=this.blendSrc;if(this.blendDst!==205)K.blendDst=this.blendDst;if(this.blendEquation!==100)K.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)K.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)K.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)K.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)K.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)K.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)K.depthFunc=this.depthFunc;if(this.depthTest===!1)K.depthTest=this.depthTest;if(this.depthWrite===!1)K.depthWrite=this.depthWrite;if(this.colorWrite===!1)K.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)K.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)K.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)K.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)K.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)K.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)K.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)K.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)K.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)K.rotation=this.rotation;if(this.polygonOffset===!0)K.polygonOffset=!0;if(this.polygonOffsetFactor!==0)K.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)K.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)K.linewidth=this.linewidth;if(this.dashSize!==void 0)K.dashSize=this.dashSize;if(this.gapSize!==void 0)K.gapSize=this.gapSize;if(this.scale!==void 0)K.scale=this.scale;if(this.dithering===!0)K.dithering=!0;if(this.alphaTest>0)K.alphaTest=this.alphaTest;if(this.alphaHash===!0)K.alphaHash=!0;if(this.alphaToCoverage===!0)K.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)K.premultipliedAlpha=!0;if(this.forceSinglePass===!0)K.forceSinglePass=!0;if(this.wireframe===!0)K.wireframe=!0;if(this.wireframeLinewidth>1)K.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")K.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")K.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)K.flatShading=!0;if(this.visible===!1)K.visible=!1;if(this.toneMapped===!1)K.toneMapped=!1;if(this.fog===!1)K.fog=!1;if(Object.keys(this.userData).length>0)K.userData=this.userData;function Z($){let W=[];for(let Y in $){let U=$[Y];delete U.metadata,W.push(U)}return W}if(Q){let $=Z(J.textures),W=Z(J.images);if($.length>0)K.textures=$;if(W.length>0)K.images=W}return K}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,K=null;if(Q!==null){let Z=Q.length;K=new Array(Z);for(let $=0;$!==Z;++$)K[$]=Q[$].clone()}return this.clippingPlanes=K,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class O8 extends q6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new d0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new p9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var i8=new w,w7=new l0;class Z9{constructor(J,Q,K=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=K,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,K){J*=this.itemSize,K*=Q.itemSize;for(let Z=0,$=this.itemSize;Z<$;Z++)this.array[J+Z]=Q.array[K+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,K=this.count;Q<K;Q++)w7.fromBufferAttribute(this,Q),w7.applyMatrix3(J),this.setXY(Q,w7.x,w7.y);else if(this.itemSize===3)for(let Q=0,K=this.count;Q<K;Q++)i8.fromBufferAttribute(this,Q),i8.applyMatrix3(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}applyMatrix4(J){for(let Q=0,K=this.count;Q<K;Q++)i8.fromBufferAttribute(this,Q),i8.applyMatrix4(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}applyNormalMatrix(J){for(let Q=0,K=this.count;Q<K;Q++)i8.fromBufferAttribute(this,Q),i8.applyNormalMatrix(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}transformDirection(J){for(let Q=0,K=this.count;Q<K;Q++)i8.fromBufferAttribute(this,Q),i8.transformDirection(J),this.setXYZ(Q,i8.x,i8.y,i8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let K=this.array[J*this.itemSize+Q];if(this.normalized)K=EJ(K,this.array);return K}setComponent(J,Q,K){if(this.normalized)K=_9(K,this.array);return this.array[J*this.itemSize+Q]=K,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=EJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=_9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=EJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=_9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=EJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=_9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=EJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=_9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,K){if(J*=this.itemSize,this.normalized)Q=_9(Q,this.array),K=_9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this}setXYZ(J,Q,K,Z){if(J*=this.itemSize,this.normalized)Q=_9(Q,this.array),K=_9(K,this.array),Z=_9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=Z,this}setXYZW(J,Q,K,Z,$){if(J*=this.itemSize,this.normalized)Q=_9(Q,this.array),K=_9(K,this.array),Z=_9(Z,this.array),$=_9($,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=Z,this.array[J+3]=$,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class VQ extends Z9{constructor(J,Q,K){super(new Uint16Array(J),Q,K)}}class OQ extends Z9{constructor(J,Q,K){super(new Uint32Array(J),Q,K)}}class P8 extends Z9{constructor(J,Q,K){super(new Float32Array(J),Q,K)}}var PY=0,w9=new w8,NK=new m8,XJ=new w,T9=new X6,pJ=new X6,K9=new w;class c8 extends w6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PY++}),this.uuid=MJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((XZ(J))?OQ:VQ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,K=0){this.groups.push({start:J,count:Q,materialIndex:K})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let K=this.attributes.normal;if(K!==void 0){let $=new D8().getNormalMatrix(J);K.applyNormalMatrix($),K.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return w9.makeRotationFromQuaternion(J),this.applyMatrix4(w9),this}rotateX(J){return w9.makeRotationX(J),this.applyMatrix4(w9),this}rotateY(J){return w9.makeRotationY(J),this.applyMatrix4(w9),this}rotateZ(J){return w9.makeRotationZ(J),this.applyMatrix4(w9),this}translate(J,Q,K){return w9.makeTranslation(J,Q,K),this.applyMatrix4(w9),this}scale(J,Q,K){return w9.makeScale(J,Q,K),this.applyMatrix4(w9),this}lookAt(J){return NK.lookAt(J),NK.updateMatrix(),this.applyMatrix4(NK.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(XJ).negate(),this.translate(XJ.x,XJ.y,XJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let K=[];for(let Z=0,$=J.length;Z<$;Z++){let W=J[Z];K.push(W.x,W.y,W.z||0)}this.setAttribute("position",new P8(K,3))}else{let K=Math.min(J.length,Q.count);for(let Z=0;Z<K;Z++){let $=J[Z];Q.setXYZ(Z,$.x,$.y,$.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new X6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let K=0,Z=Q.length;K<Z;K++){let $=Q[K];if(T9.setFromBufferAttribute($),this.morphTargetsRelative)K9.addVectors(this.boundingBox.min,T9.min),this.boundingBox.expandByPoint(K9),K9.addVectors(this.boundingBox.max,T9.max),this.boundingBox.expandByPoint(K9);else this.boundingBox.expandByPoint(T9.min),this.boundingBox.expandByPoint(T9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new H6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let K=this.boundingSphere.center;if(T9.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Y=Q[$];if(pJ.setFromBufferAttribute(Y),this.morphTargetsRelative)K9.addVectors(T9.min,pJ.min),T9.expandByPoint(K9),K9.addVectors(T9.max,pJ.max),T9.expandByPoint(K9);else T9.expandByPoint(pJ.min),T9.expandByPoint(pJ.max)}T9.getCenter(K);let Z=0;for(let $=0,W=J.count;$<W;$++)K9.fromBufferAttribute(J,$),Z=Math.max(Z,K.distanceToSquared(K9));if(Q)for(let $=0,W=Q.length;$<W;$++){let Y=Q[$],U=this.morphTargetsRelative;for(let X=0,q=Y.count;X<q;X++){if(K9.fromBufferAttribute(Y,X),U)XJ.fromBufferAttribute(J,X),K9.add(XJ);Z=Math.max(Z,K.distanceToSquared(K9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:K,normal:Z,uv:$}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Z9(new Float32Array(4*K.count),4));let W=this.getAttribute("tangent"),Y=[],U=[];for(let P=0;P<K.count;P++)Y[P]=new w,U[P]=new w;let X=new w,q=new w,N=new w,H=new l0,E=new l0,V=new l0,O=new w,R=new w;function G(P,v,B){X.fromBufferAttribute(K,P),q.fromBufferAttribute(K,v),N.fromBufferAttribute(K,B),H.fromBufferAttribute($,P),E.fromBufferAttribute($,v),V.fromBufferAttribute($,B),q.sub(X),N.sub(X),E.sub(H),V.sub(H);let M=1/(E.x*V.y-V.x*E.y);if(!isFinite(M))return;O.copy(q).multiplyScalar(V.y).addScaledVector(N,-E.y).multiplyScalar(M),R.copy(N).multiplyScalar(E.x).addScaledVector(q,-V.x).multiplyScalar(M),Y[P].add(O),Y[v].add(O),Y[B].add(O),U[P].add(R),U[v].add(R),U[B].add(R)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let P=0,v=D.length;P<v;++P){let B=D[P],M=B.start,y=B.count;for(let c=M,b=M+y;c<b;c+=3)G(J.getX(c+0),J.getX(c+1),J.getX(c+2))}let L=new w,F=new w,A=new w,_=new w;function C(P){A.fromBufferAttribute(Z,P),_.copy(A);let v=Y[P];L.copy(v),L.sub(A.multiplyScalar(A.dot(v))).normalize(),F.crossVectors(_,v);let M=F.dot(U[P])<0?-1:1;W.setXYZW(P,L.x,L.y,L.z,M)}for(let P=0,v=D.length;P<v;++P){let B=D[P],M=B.start,y=B.count;for(let c=M,b=M+y;c<b;c+=3)C(J.getX(c+0)),C(J.getX(c+1)),C(J.getX(c+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let K=this.getAttribute("normal");if(K===void 0)K=new Z9(new Float32Array(Q.count*3),3),this.setAttribute("normal",K);else for(let H=0,E=K.count;H<E;H++)K.setXYZ(H,0,0,0);let Z=new w,$=new w,W=new w,Y=new w,U=new w,X=new w,q=new w,N=new w;if(J)for(let H=0,E=J.count;H<E;H+=3){let V=J.getX(H+0),O=J.getX(H+1),R=J.getX(H+2);Z.fromBufferAttribute(Q,V),$.fromBufferAttribute(Q,O),W.fromBufferAttribute(Q,R),q.subVectors(W,$),N.subVectors(Z,$),q.cross(N),Y.fromBufferAttribute(K,V),U.fromBufferAttribute(K,O),X.fromBufferAttribute(K,R),Y.add(q),U.add(q),X.add(q),K.setXYZ(V,Y.x,Y.y,Y.z),K.setXYZ(O,U.x,U.y,U.z),K.setXYZ(R,X.x,X.y,X.z)}else for(let H=0,E=Q.count;H<E;H+=3)Z.fromBufferAttribute(Q,H+0),$.fromBufferAttribute(Q,H+1),W.fromBufferAttribute(Q,H+2),q.subVectors(W,$),N.subVectors(Z,$),q.cross(N),K.setXYZ(H+0,q.x,q.y,q.z),K.setXYZ(H+1,q.x,q.y,q.z),K.setXYZ(H+2,q.x,q.y,q.z);this.normalizeNormals(),K.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,K=J.count;Q<K;Q++)K9.fromBufferAttribute(J,Q),K9.normalize(),J.setXYZ(Q,K9.x,K9.y,K9.z)}toNonIndexed(){function J(Y,U){let{array:X,itemSize:q,normalized:N}=Y,H=new X.constructor(U.length*q),E=0,V=0;for(let O=0,R=U.length;O<R;O++){if(Y.isInterleavedBufferAttribute)E=U[O]*Y.data.stride+Y.offset;else E=U[O]*q;for(let G=0;G<q;G++)H[V++]=X[E++]}return new Z9(H,q,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new c8,K=this.index.array,Z=this.attributes;for(let Y in Z){let U=Z[Y],X=J(U,K);Q.setAttribute(Y,X)}let $=this.morphAttributes;for(let Y in $){let U=[],X=$[Y];for(let q=0,N=X.length;q<N;q++){let H=X[q],E=J(H,K);U.push(E)}Q.morphAttributes[Y]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let Y=0,U=W.length;Y<U;Y++){let X=W[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let U=this.parameters;for(let X in U)if(U[X]!==void 0)J[X]=U[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let K=this.attributes;for(let U in K){let X=K[U];J.data.attributes[U]=X.toJSON(J.data)}let Z={},$=!1;for(let U in this.morphAttributes){let X=this.morphAttributes[U],q=[];for(let N=0,H=X.length;N<H;N++){let E=X[N];q.push(E.toJSON(J.data))}if(q.length>0)Z[U]=q,$=!0}if($)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let K=J.index;if(K!==null)this.setIndex(K.clone(Q));let Z=J.attributes;for(let X in Z){let q=Z[X];this.setAttribute(X,q.clone(Q))}let $=J.morphAttributes;for(let X in $){let q=[],N=$[X];for(let H=0,E=N.length;H<E;H++)q.push(N[H].clone(Q));this.morphAttributes[X]=q}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let X=0,q=W.length;X<q;X++){let N=W[X];this.addGroup(N.start,N.count,N.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var O$=new w8,b6=new $7,z7=new H6,F$=new w,S7=new w,j7=new w,v7=new w,EK=new w,f7=new w,R$=new w,y7=new w;class z extends m8{constructor(J=new c8,Q=new O8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let Y=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=$}}}}getVertexPosition(J,Q){let K=this.geometry,Z=K.attributes.position,$=K.morphAttributes.position,W=K.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if($&&Y){f7.set(0,0,0);for(let U=0,X=$.length;U<X;U++){let q=Y[U],N=$[U];if(q===0)continue;if(EK.fromBufferAttribute(N,J),W)f7.addScaledVector(EK,q);else f7.addScaledVector(EK.sub(Q),q)}Q.add(f7)}return Q}raycast(J,Q){let K=this.geometry,Z=this.material,$=this.matrixWorld;if(Z===void 0)return;if(K.boundingSphere===null)K.computeBoundingSphere();if(z7.copy(K.boundingSphere),z7.applyMatrix4($),b6.copy(J.ray).recast(J.near),z7.containsPoint(b6.origin)===!1){if(b6.intersectSphere(z7,F$)===null)return;if(b6.origin.distanceToSquared(F$)>(J.far-J.near)**2)return}if(O$.copy($).invert(),b6.copy(J.ray).applyMatrix4(O$),K.boundingBox!==null){if(b6.intersectsBox(K.boundingBox)===!1)return}this._computeIntersections(J,Q,b6)}_computeIntersections(J,Q,K){let Z,$=this.geometry,W=this.material,Y=$.index,U=$.attributes.position,X=$.attributes.uv,q=$.attributes.uv1,N=$.attributes.normal,H=$.groups,E=$.drawRange;if(Y!==null)if(Array.isArray(W))for(let V=0,O=H.length;V<O;V++){let R=H[V],G=W[R.materialIndex],D=Math.max(R.start,E.start),L=Math.min(Y.count,Math.min(R.start+R.count,E.start+E.count));for(let F=D,A=L;F<A;F+=3){let _=Y.getX(F),C=Y.getX(F+1),P=Y.getX(F+2);if(Z=b7(this,G,J,K,X,q,N,_,C,P),Z)Z.faceIndex=Math.floor(F/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let V=Math.max(0,E.start),O=Math.min(Y.count,E.start+E.count);for(let R=V,G=O;R<G;R+=3){let D=Y.getX(R),L=Y.getX(R+1),F=Y.getX(R+2);if(Z=b7(this,W,J,K,X,q,N,D,L,F),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(W))for(let V=0,O=H.length;V<O;V++){let R=H[V],G=W[R.materialIndex],D=Math.max(R.start,E.start),L=Math.min(U.count,Math.min(R.start+R.count,E.start+E.count));for(let F=D,A=L;F<A;F+=3){let _=F,C=F+1,P=F+2;if(Z=b7(this,G,J,K,X,q,N,_,C,P),Z)Z.faceIndex=Math.floor(F/3),Z.face.materialIndex=R.materialIndex,Q.push(Z)}}else{let V=Math.max(0,E.start),O=Math.min(U.count,E.start+E.count);for(let R=V,G=O;R<G;R+=3){let D=R,L=R+1,F=R+2;if(Z=b7(this,W,J,K,X,q,N,D,L,F),Z)Z.faceIndex=Math.floor(R/3),Q.push(Z)}}}}function TY(J,Q,K,Z,$,W,Y,U){let X;if(Q.side===1)X=Z.intersectTriangle(Y,W,$,!0,U);else X=Z.intersectTriangle($,W,Y,Q.side===0,U);if(X===null)return null;y7.copy(U),y7.applyMatrix4(J.matrixWorld);let q=K.ray.origin.distanceTo(y7);if(q<K.near||q>K.far)return null;return{distance:q,point:y7.clone(),object:J}}function b7(J,Q,K,Z,$,W,Y,U,X,q){J.getVertexPosition(U,S7),J.getVertexPosition(X,j7),J.getVertexPosition(q,v7);let N=TY(J,Q,K,Z,S7,j7,v7,R$);if(N){let H=new w;if(z9.getBarycoord(R$,S7,j7,v7,H),$)N.uv=z9.getInterpolatedAttribute($,U,X,q,H,new l0);if(W)N.uv1=z9.getInterpolatedAttribute(W,U,X,q,H,new l0);if(Y){if(N.normal=z9.getInterpolatedAttribute(Y,U,X,q,H,new w),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let E={a:U,b:X,c:q,normal:new w,materialIndex:0};z9.getNormal(S7,j7,v7,E.normal),N.face=E,N.barycoord=H}return N}class h0 extends c8{constructor(J=1,Q=1,K=1,Z=1,$=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:K,widthSegments:Z,heightSegments:$,depthSegments:W};let Y=this;Z=Math.floor(Z),$=Math.floor($),W=Math.floor(W);let U=[],X=[],q=[],N=[],H=0,E=0;V("z","y","x",-1,-1,K,Q,J,W,$,0),V("z","y","x",1,-1,K,Q,-J,W,$,1),V("x","z","y",1,1,J,K,Q,Z,W,2),V("x","z","y",1,-1,J,K,-Q,Z,W,3),V("x","y","z",1,-1,J,Q,K,Z,$,4),V("x","y","z",-1,-1,J,Q,-K,Z,$,5),this.setIndex(U),this.setAttribute("position",new P8(X,3)),this.setAttribute("normal",new P8(q,3)),this.setAttribute("uv",new P8(N,2));function V(O,R,G,D,L,F,A,_,C,P,v){let B=F/C,M=A/P,y=F/2,c=A/2,b=_/2,u=C+1,n=P+1,e=0,S=0,p=new w;for(let L0=0;L0<n;L0++){let C0=L0*M-c;for(let i0=0;i0<u;i0++){let a0=i0*B-y;p[O]=a0*D,p[R]=C0*L,p[G]=b,X.push(p.x,p.y,p.z),p[O]=0,p[R]=0,p[G]=_>0?1:-1,q.push(p.x,p.y,p.z),N.push(i0/C),N.push(1-L0/P),e+=1}}for(let L0=0;L0<P;L0++)for(let C0=0;C0<C;C0++){let i0=H+C0+u*L0,a0=H+C0+u*(L0+1),Y0=H+(C0+1)+u*(L0+1),_0=H+(C0+1)+u*L0;U.push(i0,a0,_0),U.push(a0,Y0,_0),S+=6}Y.addGroup(E,S,v),E+=S,H+=e}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function u6(J){let Q={};for(let K in J){Q[K]={};for(let Z in J[K]){let $=J[K][Z];if($&&($.isColor||$.isMatrix3||$.isMatrix4||$.isVector2||$.isVector3||$.isVector4||$.isTexture||$.isQuaternion))if($.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[K][Z]=null;else Q[K][Z]=$.clone();else if(Array.isArray($))Q[K][Z]=$.slice();else Q[K][Z]=$}}return Q}function D9(J){let Q={};for(let K=0;K<J.length;K++){let Z=u6(J[K]);for(let $ in Z)Q[$]=Z[$]}return Q}function wY(J){let Q=[];for(let K=0;K<J.length;K++)Q.push(J[K].clone());return Q}function EZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return C8.workingColorSpace}var pW={clone:u6,merge:D9},zY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class S9 extends q6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zY,this.fragmentShader=SY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=u6(J.uniforms),this.uniformsGroups=wY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let K={};for(let Z in this.extensions)if(this.extensions[Z]===!0)K[Z]=!0;if(Object.keys(K).length>0)Q.extensions=K;return Q}}class FQ extends m8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new w8,this.projectionMatrix=new w8,this.projectionMatrixInverse=new w8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var C6=new w,L$=new l0,_$=new l0;class E9 extends FQ{constructor(J=50,Q=1,K=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=K,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=DJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(cJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return DJ*2*Math.atan(Math.tan(cJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,K){C6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(C6.x,C6.y).multiplyScalar(-J/C6.z),C6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),K.set(C6.x,C6.y).multiplyScalar(-J/C6.z)}getViewSize(J,Q){return this.getViewBounds(J,L$,_$),Q.subVectors(_$,L$)}setViewOffset(J,Q,K,Z,$,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=Z,this.view.width=$,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(cJ*0.5*this.fov)/this.zoom,K=2*Q,Z=this.aspect*K,$=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:X}=W;$+=W.offsetX*Z/U,Q-=W.offsetY*K/X,Z*=W.width/U,K*=W.height/X}let Y=this.filmOffset;if(Y!==0)$+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective($,$+Z,Q,Q-K,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var HJ=-90,qJ=1;class GZ extends m8{constructor(J,Q,K){super();this.type="CubeCamera",this.renderTarget=K,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new E9(HJ,qJ,J,Q);Z.layers=this.layers,this.add(Z);let $=new E9(HJ,qJ,J,Q);$.layers=this.layers,this.add($);let W=new E9(HJ,qJ,J,Q);W.layers=this.layers,this.add(W);let Y=new E9(HJ,qJ,J,Q);Y.layers=this.layers,this.add(Y);let U=new E9(HJ,qJ,J,Q);U.layers=this.layers,this.add(U);let X=new E9(HJ,qJ,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[K,Z,$,W,Y,U]=Q;for(let X of Q)this.remove(X);if(J===2000)K.up.set(0,1,0),K.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)K.up.set(0,-1,0),K.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:K,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[$,W,Y,U,X,q]=this.children,N=J.getRenderTarget(),H=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),V=J.xr.enabled;J.xr.enabled=!1;let O=K.texture.generateMipmaps;K.texture.generateMipmaps=!1,J.setRenderTarget(K,0,Z),J.render(Q,$),J.setRenderTarget(K,1,Z),J.render(Q,W),J.setRenderTarget(K,2,Z),J.render(Q,Y),J.setRenderTarget(K,3,Z),J.render(Q,U),J.setRenderTarget(K,4,Z),J.render(Q,X),K.texture.generateMipmaps=O,J.setRenderTarget(K,5,Z),J.render(Q,q),J.setRenderTarget(N,H,E),J.xr.enabled=V,K.texture.needsPMREMUpdate=!0}}class RQ extends U9{constructor(J,Q,K,Z,$,W,Y,U,X,q){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,K,Z,$,W,Y,U,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class DZ extends Y6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let K={width:J,height:J,depth:1},Z=[K,K,K,K,K,K];this.texture=new RQ(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let K={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new h0(5,5,5),$=new S9({name:"CubemapFromEquirect",uniforms:u6(K.uniforms),vertexShader:K.vertexShader,fragmentShader:K.fragmentShader,side:1,blending:0});$.uniforms.tEquirect.value=Q;let W=new z(Z,$),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new GZ(1,10,this).update(J,W),Q.minFilter=Y,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q,K,Z){let $=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,K,Z);J.setRenderTarget($)}}class W7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new d0(J),this.density=Q}clone(){return new W7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class LQ extends m8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new p9,this.environmentIntensity=1,this.environmentRotation=new p9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class VZ extends U9{constructor(J=null,Q=1,K=1,Z,$,W,Y,U,X=1003,q=1003,N,H){super(null,W,Y,U,X,q,Z,$,N,H);this.isDataTexture=!0,this.image={data:J,width:Q,height:K},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class c7 extends Z9{constructor(J,Q,K,Z=1){super(J,Q,K);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var NJ=new w8,B$=new w8,h7=[],I$=new X6,jY=new w8,mJ=new z,uJ=new H6;class I9 extends z{constructor(J,Q,K){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new c7(new Float32Array(K*16),16),this.instanceColor=null,this.morphTexture=null,this.count=K,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<K;Z++)this.setMatrixAt(Z,jY)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new X6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let K=0;K<Q;K++)this.getMatrixAt(K,NJ),I$.copy(J.boundingBox).applyMatrix4(NJ),this.boundingBox.union(I$)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new H6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let K=0;K<Q;K++)this.getMatrixAt(K,NJ),uJ.copy(J.boundingSphere).applyMatrix4(NJ),this.boundingSphere.union(uJ)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let K=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,$=K.length+1,W=J*$+1;for(let Y=0;Y<K.length;Y++)K[Y]=Z[W+Y]}raycast(J,Q){let K=this.matrixWorld,Z=this.count;if(mJ.geometry=this.geometry,mJ.material=this.material,mJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(uJ.copy(this.boundingSphere),uJ.applyMatrix4(K),J.ray.intersectsSphere(uJ)===!1)return;for(let $=0;$<Z;$++){this.getMatrixAt($,NJ),B$.multiplyMatrices(K,NJ),mJ.matrixWorld=B$,mJ.raycast(J,h7);for(let W=0,Y=h7.length;W<Y;W++){let U=h7[W];U.instanceId=$,U.object=this,Q.push(U)}h7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new c7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let K=Q.morphTargetInfluences,Z=K.length+1;if(this.morphTexture===null)this.morphTexture=new VZ(new Float32Array(Z*this.count),Z,this.count,1028,1015);let $=this.morphTexture.source.data.data,W=0;for(let X=0;X<K.length;X++)W+=K[X];let Y=this.geometry.morphTargetsRelative?1:1-W,U=Z*J;$[U]=Y,$.set(K,U+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}var GK=new w,vY=new w,fY=new D8;class $6{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,K,Z){return this.normal.set(J,Q,K),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,K){let Z=GK.subVectors(K,Q).cross(vY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let K=J.delta(GK),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let $=-(J.start.dot(this.normal)+this.constant)/Z;if($<0||$>1)return null;return Q.copy(J.start).addScaledVector(K,$)}intersectsLine(J){let Q=this.distanceToPoint(J.start),K=this.distanceToPoint(J.end);return Q<0&&K>0||K<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let K=Q||fY.getNormalMatrix(J),Z=this.coplanarPoint(GK).applyMatrix4(J),$=this.normal.applyMatrix3(K).normalize();return this.constant=-Z.dot($),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var h6=new H6,x7=new w;class U7{constructor(J=new $6,Q=new $6,K=new $6,Z=new $6,$=new $6,W=new $6){this.planes=[J,Q,K,Z,$,W]}set(J,Q,K,Z,$,W){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy(K),Y[3].copy(Z),Y[4].copy($),Y[5].copy(W),this}copy(J){let Q=this.planes;for(let K=0;K<6;K++)Q[K].copy(J.planes[K]);return this}setFromProjectionMatrix(J,Q=2000){let K=this.planes,Z=J.elements,$=Z[0],W=Z[1],Y=Z[2],U=Z[3],X=Z[4],q=Z[5],N=Z[6],H=Z[7],E=Z[8],V=Z[9],O=Z[10],R=Z[11],G=Z[12],D=Z[13],L=Z[14],F=Z[15];if(K[0].setComponents(U-$,H-X,R-E,F-G).normalize(),K[1].setComponents(U+$,H+X,R+E,F+G).normalize(),K[2].setComponents(U+W,H+q,R+V,F+D).normalize(),K[3].setComponents(U-W,H-q,R-V,F-D).normalize(),K[4].setComponents(U-Y,H-N,R-O,F-L).normalize(),Q===2000)K[5].setComponents(U+Y,H+N,R+O,F+L).normalize();else if(Q===2001)K[5].setComponents(Y,N,O,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();h6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();h6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(h6)}intersectsSprite(J){return h6.center.set(0,0,0),h6.radius=0.7071067811865476,h6.applyMatrix4(J.matrixWorld),this.intersectsSphere(h6)}intersectsSphere(J){let Q=this.planes,K=J.center,Z=-J.radius;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(K)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let K=0;K<6;K++){let Z=Q[K];if(x7.x=Z.normal.x>0?J.max.x:J.min.x,x7.y=Z.normal.y>0?J.max.y:J.min.y,x7.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(x7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let K=0;K<6;K++)if(Q[K].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Y7 extends q6{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new d0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var n7=new w,s7=new w,A$=new w8,lJ=new $7,g7=new H6,DK=new w,M$=new w;class _Q extends m8{constructor(J=new c8,Q=new Y7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,K=[0];for(let Z=1,$=Q.count;Z<$;Z++)n7.fromBufferAttribute(Q,Z-1),s7.fromBufferAttribute(Q,Z),K[Z]=K[Z-1],K[Z]+=n7.distanceTo(s7);J.setAttribute("lineDistance",new P8(K,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Q){let K=this.geometry,Z=this.matrixWorld,$=J.params.Line.threshold,W=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(g7.copy(K.boundingSphere),g7.applyMatrix4(Z),g7.radius+=$,J.ray.intersectsSphere(g7)===!1)return;A$.copy(Z).invert(),lJ.copy(J.ray).applyMatrix4(A$);let Y=$/((this.scale.x+this.scale.y+this.scale.z)/3),U=Y*Y,X=this.isLineSegments?2:1,q=K.index,H=K.attributes.position;if(q!==null){let E=Math.max(0,W.start),V=Math.min(q.count,W.start+W.count);for(let O=E,R=V-1;O<R;O+=X){let G=q.getX(O),D=q.getX(O+1),L=p7(this,J,lJ,U,G,D);if(L)Q.push(L)}if(this.isLineLoop){let O=q.getX(V-1),R=q.getX(E),G=p7(this,J,lJ,U,O,R);if(G)Q.push(G)}}else{let E=Math.max(0,W.start),V=Math.min(H.count,W.start+W.count);for(let O=E,R=V-1;O<R;O+=X){let G=p7(this,J,lJ,U,O,O+1);if(G)Q.push(G)}if(this.isLineLoop){let O=p7(this,J,lJ,U,V-1,E);if(O)Q.push(O)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let Y=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=$}}}}}function p7(J,Q,K,Z,$,W){let Y=J.geometry.attributes.position;if(n7.fromBufferAttribute(Y,$),s7.fromBufferAttribute(Y,W),K.distanceSqToSegment(n7,s7,DK,M$)>Z)return;DK.applyMatrix4(J.matrixWorld);let X=Q.ray.origin.distanceTo(DK);if(X<Q.near||X>Q.far)return;return{distance:X,point:M$.clone().applyMatrix4(J.matrixWorld),index:$,face:null,faceIndex:null,barycoord:null,object:J}}class l6 extends q6{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new d0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var C$=new w8,_K=new $7,m7=new H6,u7=new w;class CJ extends m8{constructor(J=new c8,Q=new l6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let K=this.geometry,Z=this.matrixWorld,$=J.params.Points.threshold,W=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(m7.copy(K.boundingSphere),m7.applyMatrix4(Z),m7.radius+=$,J.ray.intersectsSphere(m7)===!1)return;C$.copy(Z).invert(),_K.copy(J.ray).applyMatrix4(C$);let Y=$/((this.scale.x+this.scale.y+this.scale.z)/3),U=Y*Y,X=K.index,N=K.attributes.position;if(X!==null){let H=Math.max(0,W.start),E=Math.min(X.count,W.start+W.count);for(let V=H,O=E;V<O;V++){let R=X.getX(V);u7.fromBufferAttribute(N,R),k$(u7,R,U,Z,J,Q,this)}}else{let H=Math.max(0,W.start),E=Math.min(N.count,W.start+W.count);for(let V=H,O=E;V<O;V++)u7.fromBufferAttribute(N,V),k$(u7,V,U,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let Y=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=$}}}}}function k$(J,Q,K,Z,$,W,Y){let U=_K.distanceSqToPoint(J);if(U<K){let X=new w;_K.closestPointToPoint(J,X),X.applyMatrix4(Z);let q=$.ray.origin.distanceTo(X);if(q<$.near||q>$.far)return;W.push({distance:q,distanceToRay:Math.sqrt(U),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class U0 extends m8{constructor(){super();this.isGroup=!0,this.type="Group"}}class d6 extends U9{constructor(J,Q,K,Z,$,W,Y,U,X){super(J,Q,K,Z,$,W,Y,U,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class BQ extends U9{constructor(J,Q,K,Z,$,W,Y,U,X,q=1026){if(q!==1026&&q!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(K===void 0&&q===1026)K=1014;if(K===void 0&&q===1027)K=1020;super(null,Z,$,W,Y,U,q,K,X);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=U!==void 0?U:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class j9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let K=this.getUtoTmapping(J);return this.getPoint(K,Q)}getPoints(J=5){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPoint(K/J));return Q}getSpacedPoints(J=5){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPointAt(K/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],K,Z=this.getPoint(0),$=0;Q.push(0);for(let W=1;W<=J;W++)K=this.getPoint(W/J),$+=K.distanceTo(Z),Q.push($),Z=K;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let K=this.getLengths(),Z=0,$=K.length,W;if(Q)W=Q;else W=J*K[$-1];let Y=0,U=$-1,X;while(Y<=U)if(Z=Math.floor(Y+(U-Y)/2),X=K[Z]-W,X<0)Y=Z+1;else if(X>0)U=Z-1;else{U=Z;break}if(Z=U,K[Z]===W)return Z/($-1);let q=K[Z],H=K[Z+1]-q,E=(W-q)/H;return(Z+E)/($-1)}getTangent(J,Q){let Z=J-0.0001,$=J+0.0001;if(Z<0)Z=0;if($>1)$=1;let W=this.getPoint(Z),Y=this.getPoint($),U=Q||(W.isVector2?new l0:new w);return U.copy(Y).sub(W).normalize(),U}getTangentAt(J,Q){let K=this.getUtoTmapping(J);return this.getTangent(K,Q)}computeFrenetFrames(J,Q){let K=new w,Z=[],$=[],W=[],Y=new w,U=new w8;for(let E=0;E<=J;E++){let V=E/J;Z[E]=this.getTangentAt(V,new w)}$[0]=new w,W[0]=new w;let X=Number.MAX_VALUE,q=Math.abs(Z[0].x),N=Math.abs(Z[0].y),H=Math.abs(Z[0].z);if(q<=X)X=q,K.set(1,0,0);if(N<=X)X=N,K.set(0,1,0);if(H<=X)K.set(0,0,1);Y.crossVectors(Z[0],K).normalize(),$[0].crossVectors(Z[0],Y),W[0].crossVectors(Z[0],$[0]);for(let E=1;E<=J;E++){if($[E]=$[E-1].clone(),W[E]=W[E-1].clone(),Y.crossVectors(Z[E-1],Z[E]),Y.length()>Number.EPSILON){Y.normalize();let V=Math.acos(V8(Z[E-1].dot(Z[E]),-1,1));$[E].applyMatrix4(U.makeRotationAxis(Y,V))}W[E].crossVectors(Z[E],$[E])}if(Q===!0){let E=Math.acos(V8($[0].dot($[J]),-1,1));if(E/=J,Z[0].dot(Y.crossVectors($[0],$[J]))>0)E=-E;for(let V=1;V<=J;V++)$[V].applyMatrix4(U.makeRotationAxis(Z[V],E*V)),W[V].crossVectors(Z[V],$[V])}return{tangents:Z,normals:$,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class X7 extends j9{constructor(J=0,Q=0,K=1,Z=1,$=0,W=Math.PI*2,Y=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=K,this.yRadius=Z,this.aStartAngle=$,this.aEndAngle=W,this.aClockwise=Y,this.aRotation=U}getPoint(J,Q=new l0){let K=Q,Z=Math.PI*2,$=this.aEndAngle-this.aStartAngle,W=Math.abs($)<Number.EPSILON;while($<0)$+=Z;while($>Z)$-=Z;if($<Number.EPSILON)if(W)$=0;else $=Z;if(this.aClockwise===!0&&!W)if($===Z)$=-Z;else $=$-Z;let Y=this.aStartAngle+J*$,U=this.aX+this.xRadius*Math.cos(Y),X=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let q=Math.cos(this.aRotation),N=Math.sin(this.aRotation),H=U-this.aX,E=X-this.aY;U=H*q-E*N+this.aX,X=H*N+E*q+this.aY}return K.set(U,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class OZ extends X7{constructor(J,Q,K,Z,$,W){super(J,Q,K,K,Z,$,W);this.isArcCurve=!0,this.type="ArcCurve"}}function FZ(){let J=0,Q=0,K=0,Z=0;function $(W,Y,U,X){J=W,Q=U,K=-3*W+3*Y-2*U-X,Z=2*W-2*Y+U+X}return{initCatmullRom:function(W,Y,U,X,q){$(Y,U,q*(U-W),q*(X-Y))},initNonuniformCatmullRom:function(W,Y,U,X,q,N,H){let E=(Y-W)/q-(U-W)/(q+N)+(U-Y)/N,V=(U-Y)/N-(X-Y)/(N+H)+(X-U)/H;E*=N,V*=N,$(Y,U,E,V)},calc:function(W){let Y=W*W,U=Y*W;return J+Q*W+K*Y+Z*U}}}var l7=new w,VK=new FZ,OK=new FZ,FK=new FZ;class RZ extends j9{constructor(J=[],Q=!1,K="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=K,this.tension=Z}getPoint(J,Q=new w){let K=Q,Z=this.points,$=Z.length,W=($-(this.closed?0:1))*J,Y=Math.floor(W),U=W-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/$)+1)*$;else if(U===0&&Y===$-1)Y=$-2,U=1;let X,q;if(this.closed||Y>0)X=Z[(Y-1)%$];else l7.subVectors(Z[0],Z[1]).add(Z[0]),X=l7;let N=Z[Y%$],H=Z[(Y+1)%$];if(this.closed||Y+2<$)q=Z[(Y+2)%$];else l7.subVectors(Z[$-1],Z[$-2]).add(Z[$-1]),q=l7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,V=Math.pow(X.distanceToSquared(N),E),O=Math.pow(N.distanceToSquared(H),E),R=Math.pow(H.distanceToSquared(q),E);if(O<0.0001)O=1;if(V<0.0001)V=O;if(R<0.0001)R=O;VK.initNonuniformCatmullRom(X.x,N.x,H.x,q.x,V,O,R),OK.initNonuniformCatmullRom(X.y,N.y,H.y,q.y,V,O,R),FK.initNonuniformCatmullRom(X.z,N.z,H.z,q.z,V,O,R)}else if(this.curveType==="catmullrom")VK.initCatmullRom(X.x,N.x,H.x,q.x,this.tension),OK.initCatmullRom(X.y,N.y,H.y,q.y,this.tension),FK.initCatmullRom(X.z,N.z,H.z,q.z,this.tension);return K.set(VK.calc(U),OK.calc(U),FK.calc(U)),K}copy(J){super.copy(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,K=this.points.length;Q<K;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(new w().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function P$(J,Q,K,Z,$){let W=(Z-Q)*0.5,Y=($-K)*0.5,U=J*J,X=J*U;return(2*K-2*Z+W+Y)*X+(-3*K+3*Z-2*W-Y)*U+W*J+K}function yY(J,Q){let K=1-J;return K*K*Q}function bY(J,Q){return 2*(1-J)*J*Q}function hY(J,Q){return J*J*Q}function sJ(J,Q,K,Z){return yY(J,Q)+bY(J,K)+hY(J,Z)}function xY(J,Q){let K=1-J;return K*K*K*Q}function gY(J,Q){let K=1-J;return 3*K*K*J*Q}function pY(J,Q){return 3*(1-J)*J*J*Q}function mY(J,Q){return J*J*J*Q}function iJ(J,Q,K,Z,$){return xY(J,Q)+gY(J,K)+pY(J,Z)+mY(J,$)}class IQ extends j9{constructor(J=new l0,Q=new l0,K=new l0,Z=new l0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=K,this.v3=Z}getPoint(J,Q=new l0){let K=Q,Z=this.v0,$=this.v1,W=this.v2,Y=this.v3;return K.set(iJ(J,Z.x,$.x,W.x,Y.x),iJ(J,Z.y,$.y,W.y,Y.y)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class LZ extends j9{constructor(J=new w,Q=new w,K=new w,Z=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=K,this.v3=Z}getPoint(J,Q=new w){let K=Q,Z=this.v0,$=this.v1,W=this.v2,Y=this.v3;return K.set(iJ(J,Z.x,$.x,W.x,Y.x),iJ(J,Z.y,$.y,W.y,Y.y),iJ(J,Z.z,$.z,W.z,Y.z)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class AQ extends j9{constructor(J=new l0,Q=new l0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new l0){let K=Q;if(J===1)K.copy(this.v2);else K.copy(this.v2).sub(this.v1),K.multiplyScalar(J).add(this.v1);return K}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new l0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class _Z extends j9{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let K=Q;if(J===1)K.copy(this.v2);else K.copy(this.v2).sub(this.v1),K.multiplyScalar(J).add(this.v1);return K}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class MQ extends j9{constructor(J=new l0,Q=new l0,K=new l0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=K}getPoint(J,Q=new l0){let K=Q,Z=this.v0,$=this.v1,W=this.v2;return K.set(sJ(J,Z.x,$.x,W.x),sJ(J,Z.y,$.y,W.y)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class BZ extends j9{constructor(J=new w,Q=new w,K=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=K}getPoint(J,Q=new w){let K=Q,Z=this.v0,$=this.v1,W=this.v2;return K.set(sJ(J,Z.x,$.x,W.x),sJ(J,Z.y,$.y,W.y),sJ(J,Z.z,$.z,W.z)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class CQ extends j9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new l0){let K=Q,Z=this.points,$=(Z.length-1)*J,W=Math.floor($),Y=$-W,U=Z[W===0?W:W-1],X=Z[W],q=Z[W>Z.length-2?Z.length-1:W+1],N=Z[W>Z.length-3?Z.length-1:W+2];return K.set(P$(Y,U.x,X.x,q.x,N.x),P$(Y,U.y,X.y,q.y,N.y)),K}copy(J){super.copy(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,K=this.points.length;Q<K;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(new l0().fromArray(Z))}return this}}var T$=Object.freeze({__proto__:null,ArcCurve:OZ,CatmullRomCurve3:RZ,CubicBezierCurve:IQ,CubicBezierCurve3:LZ,EllipseCurve:X7,LineCurve:AQ,LineCurve3:_Z,QuadraticBezierCurve:MQ,QuadraticBezierCurve3:BZ,SplineCurve:CQ});class IZ extends j9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let K=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new T$[K](Q,J))}return this}getPoint(J,Q){let K=J*this.getLength(),Z=this.getCurveLengths(),$=0;while($<Z.length){if(Z[$]>=K){let W=Z[$]-K,Y=this.curves[$],U=Y.getLength(),X=U===0?0:1-W/U;return Y.getPointAt(X,Q)}$++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let K=0,Z=this.curves.length;K<Z;K++)Q+=this.curves[K].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPoint(K/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],K;for(let Z=0,$=this.curves;Z<$.length;Z++){let W=$[Z],Y=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,U=W.getPoints(Y);for(let X=0;X<U.length;X++){let q=U[X];if(K&&K.equals(q))continue;Q.push(q),K=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,K=J.curves.length;Q<K;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,K=this.curves.length;Q<K;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,K=J.curves.length;Q<K;Q++){let Z=J.curves[Q];this.curves.push(new T$[Z.type]().fromJSON(Z))}return this}}class AZ extends IZ{constructor(J){super();if(this.type="Path",this.currentPoint=new l0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,K=J.length;Q<K;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let K=new AQ(this.currentPoint.clone(),new l0(J,Q));return this.curves.push(K),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,K,Z){let $=new MQ(this.currentPoint.clone(),new l0(J,Q),new l0(K,Z));return this.curves.push($),this.currentPoint.set(K,Z),this}bezierCurveTo(J,Q,K,Z,$,W){let Y=new IQ(this.currentPoint.clone(),new l0(J,Q),new l0(K,Z),new l0($,W));return this.curves.push(Y),this.currentPoint.set($,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),K=new CQ(Q);return this.curves.push(K),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,K,Z,$,W){let Y=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+Y,Q+U,K,Z,$,W),this}absarc(J,Q,K,Z,$,W){return this.absellipse(J,Q,K,K,Z,$,W),this}ellipse(J,Q,K,Z,$,W,Y,U){let X=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+X,Q+q,K,Z,$,W,Y,U),this}absellipse(J,Q,K,Z,$,W,Y,U){let X=new X7(J,Q,K,Z,$,W,Y,U);if(this.curves.length>0){let N=X.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(X);let q=X.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class kQ extends c8{constructor(J=[new l0(0,-0.5),new l0(0.5,0),new l0(0,0.5)],Q=12,K=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:K,phiLength:Z},Q=Math.floor(Q),Z=V8(Z,0,Math.PI*2);let $=[],W=[],Y=[],U=[],X=[],q=1/Q,N=new w,H=new l0,E=new w,V=new w,O=new w,R=0,G=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:R=J[D+1].x-J[D].x,G=J[D+1].y-J[D].y,E.x=G*1,E.y=-R,E.z=G*0,O.copy(E),E.normalize(),U.push(E.x,E.y,E.z);break;case J.length-1:U.push(O.x,O.y,O.z);break;default:R=J[D+1].x-J[D].x,G=J[D+1].y-J[D].y,E.x=G*1,E.y=-R,E.z=G*0,V.copy(E),E.x+=O.x,E.y+=O.y,E.z+=O.z,E.normalize(),U.push(E.x,E.y,E.z),O.copy(V)}for(let D=0;D<=Q;D++){let L=K+D*q*Z,F=Math.sin(L),A=Math.cos(L);for(let _=0;_<=J.length-1;_++){N.x=J[_].x*F,N.y=J[_].y,N.z=J[_].x*A,W.push(N.x,N.y,N.z),H.x=D/Q,H.y=_/(J.length-1),Y.push(H.x,H.y);let C=U[3*_+0]*F,P=U[3*_+1],v=U[3*_+0]*A;X.push(C,P,v)}}for(let D=0;D<Q;D++)for(let L=0;L<J.length-1;L++){let F=L+D*J.length,A=F,_=F+J.length,C=F+J.length+1,P=F+1;$.push(A,_,P),$.push(C,P,_)}this.setIndex($),this.setAttribute("position",new P8(W,3)),this.setAttribute("uv",new P8(Y,2)),this.setAttribute("normal",new P8(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new kQ(J.points,J.segments,J.phiStart,J.phiLength)}}class o8 extends kQ{constructor(J=1,Q=1,K=4,Z=8){let $=new AZ;$.absarc(0,-Q/2,J,Math.PI*1.5,0),$.absarc(0,Q/2,J,0,Math.PI*0.5);super($.getPoints(K),Z);this.type="CapsuleGeometry",this.parameters={radius:J,length:Q,capSegments:K,radialSegments:Z}}static fromJSON(J){return new o8(J.radius,J.length,J.capSegments,J.radialSegments)}}class m9 extends c8{constructor(J=1,Q=32,K=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:K,thetaLength:Z},Q=Math.max(3,Q);let $=[],W=[],Y=[],U=[],X=new w,q=new l0;W.push(0,0,0),Y.push(0,0,1),U.push(0.5,0.5);for(let N=0,H=3;N<=Q;N++,H+=3){let E=K+N/Q*Z;X.x=J*Math.cos(E),X.y=J*Math.sin(E),W.push(X.x,X.y,X.z),Y.push(0,0,1),q.x=(W[H]/J+1)/2,q.y=(W[H+1]/J+1)/2,U.push(q.x,q.y)}for(let N=1;N<=Q;N++)$.push(N,N+1,0);this.setIndex($),this.setAttribute("position",new P8(W,3)),this.setAttribute("normal",new P8(Y,3)),this.setAttribute("uv",new P8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new m9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class x0 extends c8{constructor(J=1,Q=1,K=1,Z=32,$=1,W=!1,Y=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:K,radialSegments:Z,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:U};let X=this;Z=Math.floor(Z),$=Math.floor($);let q=[],N=[],H=[],E=[],V=0,O=[],R=K/2,G=0;if(D(),W===!1){if(J>0)L(!0);if(Q>0)L(!1)}this.setIndex(q),this.setAttribute("position",new P8(N,3)),this.setAttribute("normal",new P8(H,3)),this.setAttribute("uv",new P8(E,2));function D(){let F=new w,A=new w,_=0,C=(Q-J)/K;for(let P=0;P<=$;P++){let v=[],B=P/$,M=B*(Q-J)+J;for(let y=0;y<=Z;y++){let c=y/Z,b=c*U+Y,u=Math.sin(b),n=Math.cos(b);A.x=M*u,A.y=-B*K+R,A.z=M*n,N.push(A.x,A.y,A.z),F.set(u,C,n).normalize(),H.push(F.x,F.y,F.z),E.push(c,1-B),v.push(V++)}O.push(v)}for(let P=0;P<Z;P++)for(let v=0;v<$;v++){let B=O[v][P],M=O[v+1][P],y=O[v+1][P+1],c=O[v][P+1];if(J>0||v!==0)q.push(B,M,c),_+=3;if(Q>0||v!==$-1)q.push(M,y,c),_+=3}X.addGroup(G,_,0),G+=_}function L(F){let A=V,_=new l0,C=new w,P=0,v=F===!0?J:Q,B=F===!0?1:-1;for(let y=1;y<=Z;y++)N.push(0,R*B,0),H.push(0,B,0),E.push(0.5,0.5),V++;let M=V;for(let y=0;y<=Z;y++){let b=y/Z*U+Y,u=Math.cos(b),n=Math.sin(b);C.x=v*n,C.y=R*B,C.z=v*u,N.push(C.x,C.y,C.z),H.push(0,B,0),_.x=u*0.5+0.5,_.y=n*0.5*B+0.5,E.push(_.x,_.y),V++}for(let y=0;y<Z;y++){let c=A+y,b=M+y;if(F===!0)q.push(b,b+1,c);else q.push(b+1,b,c);P+=3}X.addGroup(G,P,F===!0?1:2),G+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class U8 extends x0{constructor(J=1,Q=1,K=32,Z=1,$=!1,W=0,Y=Math.PI*2){super(0,J,Q,K,Z,$,W,Y);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:K,heightSegments:Z,openEnded:$,thetaStart:W,thetaLength:Y}}static fromJSON(J){return new U8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class H7 extends c8{constructor(J=[],Q=[],K=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:K,detail:Z};let $=[],W=[];if(Y(Z),X(K),q(),this.setAttribute("position",new P8($,3)),this.setAttribute("normal",new P8($.slice(),3)),this.setAttribute("uv",new P8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function Y(D){let L=new w,F=new w,A=new w;for(let _=0;_<Q.length;_+=3)E(Q[_+0],L),E(Q[_+1],F),E(Q[_+2],A),U(L,F,A,D)}function U(D,L,F,A){let _=A+1,C=[];for(let P=0;P<=_;P++){C[P]=[];let v=D.clone().lerp(F,P/_),B=L.clone().lerp(F,P/_),M=_-P;for(let y=0;y<=M;y++)if(y===0&&P===_)C[P][y]=v;else C[P][y]=v.clone().lerp(B,y/M)}for(let P=0;P<_;P++)for(let v=0;v<2*(_-P)-1;v++){let B=Math.floor(v/2);if(v%2===0)H(C[P][B+1]),H(C[P+1][B]),H(C[P][B]);else H(C[P][B+1]),H(C[P+1][B+1]),H(C[P+1][B])}}function X(D){let L=new w;for(let F=0;F<$.length;F+=3)L.x=$[F+0],L.y=$[F+1],L.z=$[F+2],L.normalize().multiplyScalar(D),$[F+0]=L.x,$[F+1]=L.y,$[F+2]=L.z}function q(){let D=new w;for(let L=0;L<$.length;L+=3){D.x=$[L+0],D.y=$[L+1],D.z=$[L+2];let F=R(D)/2/Math.PI+0.5,A=G(D)/Math.PI+0.5;W.push(F,1-A)}V(),N()}function N(){for(let D=0;D<W.length;D+=6){let L=W[D+0],F=W[D+2],A=W[D+4],_=Math.max(L,F,A),C=Math.min(L,F,A);if(_>0.9&&C<0.1){if(L<0.2)W[D+0]+=1;if(F<0.2)W[D+2]+=1;if(A<0.2)W[D+4]+=1}}}function H(D){$.push(D.x,D.y,D.z)}function E(D,L){let F=D*3;L.x=J[F+0],L.y=J[F+1],L.z=J[F+2]}function V(){let D=new w,L=new w,F=new w,A=new w,_=new l0,C=new l0,P=new l0;for(let v=0,B=0;v<$.length;v+=9,B+=6){D.set($[v+0],$[v+1],$[v+2]),L.set($[v+3],$[v+4],$[v+5]),F.set($[v+6],$[v+7],$[v+8]),_.set(W[B+0],W[B+1]),C.set(W[B+2],W[B+3]),P.set(W[B+4],W[B+5]),A.copy(D).add(L).add(F).divideScalar(3);let M=R(A);O(_,B+0,D,M),O(C,B+2,L,M),O(P,B+4,F,M)}}function O(D,L,F,A){if(A<0&&D.x===1)W[L]=D.x-1;if(F.x===0&&F.z===0)W[L]=A/2/Math.PI+0.5}function R(D){return Math.atan2(D.z,-D.x)}function G(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H7(J.vertices,J.indices,J.radius,J.details)}}class N6 extends H7{constructor(J=1,Q=0){let K=(1+Math.sqrt(5))/2,Z=1/K,$=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Z,-K,0,-Z,K,0,Z,-K,0,Z,K,-Z,-K,0,-Z,K,0,Z,-K,0,Z,K,0,-K,0,-Z,K,0,-Z,-K,0,Z,K,0,Z],W=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super($,W,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new N6(J.radius,J.detail)}}class V9 extends H7{constructor(J=1,Q=0){let K=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(K,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new V9(J.radius,J.detail)}}class u9 extends c8{constructor(J=1,Q=1,K=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:K,heightSegments:Z};let $=J/2,W=Q/2,Y=Math.floor(K),U=Math.floor(Z),X=Y+1,q=U+1,N=J/Y,H=Q/U,E=[],V=[],O=[],R=[];for(let G=0;G<q;G++){let D=G*H-W;for(let L=0;L<X;L++){let F=L*N-$;V.push(F,-D,0),O.push(0,0,1),R.push(L/Y),R.push(1-G/U)}}for(let G=0;G<U;G++)for(let D=0;D<Y;D++){let L=D+X*G,F=D+X*(G+1),A=D+1+X*(G+1),_=D+1+X*G;E.push(L,F,_),E.push(F,A,_)}this.setIndex(E),this.setAttribute("position",new P8(V,3)),this.setAttribute("normal",new P8(O,3)),this.setAttribute("uv",new P8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u9(J.width,J.height,J.widthSegments,J.heightSegments)}}class q7 extends c8{constructor(J=0.5,Q=1,K=32,Z=1,$=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:K,phiSegments:Z,thetaStart:$,thetaLength:W},K=Math.max(3,K),Z=Math.max(1,Z);let Y=[],U=[],X=[],q=[],N=J,H=(Q-J)/Z,E=new w,V=new l0;for(let O=0;O<=Z;O++){for(let R=0;R<=K;R++){let G=$+R/K*W;E.x=N*Math.cos(G),E.y=N*Math.sin(G),U.push(E.x,E.y,E.z),X.push(0,0,1),V.x=(E.x/Q+1)/2,V.y=(E.y/Q+1)/2,q.push(V.x,V.y)}N+=H}for(let O=0;O<Z;O++){let R=O*(K+1);for(let G=0;G<K;G++){let D=G+R,L=D,F=D+K+1,A=D+K+2,_=D+1;Y.push(L,F,_),Y.push(F,A,_)}}this.setIndex(Y),this.setAttribute("position",new P8(U,3)),this.setAttribute("normal",new P8(X,3)),this.setAttribute("uv",new P8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class c0 extends c8{constructor(J=1,Q=32,K=16,Z=0,$=Math.PI*2,W=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:K,phiStart:Z,phiLength:$,thetaStart:W,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),K=Math.max(2,Math.floor(K));let U=Math.min(W+Y,Math.PI),X=0,q=[],N=new w,H=new w,E=[],V=[],O=[],R=[];for(let G=0;G<=K;G++){let D=[],L=G/K,F=0;if(G===0&&W===0)F=0.5/Q;else if(G===K&&U===Math.PI)F=-0.5/Q;for(let A=0;A<=Q;A++){let _=A/Q;N.x=-J*Math.cos(Z+_*$)*Math.sin(W+L*Y),N.y=J*Math.cos(W+L*Y),N.z=J*Math.sin(Z+_*$)*Math.sin(W+L*Y),V.push(N.x,N.y,N.z),H.copy(N).normalize(),O.push(H.x,H.y,H.z),R.push(_+F,1-L),D.push(X++)}q.push(D)}for(let G=0;G<K;G++)for(let D=0;D<Q;D++){let L=q[G][D+1],F=q[G][D],A=q[G+1][D],_=q[G+1][D+1];if(G!==0||W>0)E.push(L,F,_);if(G!==K-1||U<Math.PI)E.push(F,A,_)}this.setIndex(E),this.setAttribute("position",new P8(V,3)),this.setAttribute("normal",new P8(O,3)),this.setAttribute("uv",new P8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class x8 extends c8{constructor(J=1,Q=0.4,K=12,Z=48,$=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:K,tubularSegments:Z,arc:$},K=Math.floor(K),Z=Math.floor(Z);let W=[],Y=[],U=[],X=[],q=new w,N=new w,H=new w;for(let E=0;E<=K;E++)for(let V=0;V<=Z;V++){let O=V/Z*$,R=E/K*Math.PI*2;N.x=(J+Q*Math.cos(R))*Math.cos(O),N.y=(J+Q*Math.cos(R))*Math.sin(O),N.z=Q*Math.sin(R),Y.push(N.x,N.y,N.z),q.x=J*Math.cos(O),q.y=J*Math.sin(O),H.subVectors(N,q).normalize(),U.push(H.x,H.y,H.z),X.push(V/Z),X.push(E/K)}for(let E=1;E<=K;E++)for(let V=1;V<=Z;V++){let O=(Z+1)*E+V-1,R=(Z+1)*(E-1)+V-1,G=(Z+1)*(E-1)+V,D=(Z+1)*E+V;W.push(O,R,D),W.push(R,G,D)}this.setIndex(W),this.setAttribute("position",new P8(Y,3)),this.setAttribute("normal",new P8(U,3)),this.setAttribute("uv",new P8(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class i extends q6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new d0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new d0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new p9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class r8 extends i{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new l0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return V8(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new d0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new d0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new d0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class MZ extends q6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class CZ extends q6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function d7(J,Q,K){if(!J||!K&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function uY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class kJ{constructor(J,Q,K,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor(K),this.sampleValues=Q,this.valueSize=K,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,K=this._cachedIndex,Z=Q[K],$=Q[K-1];K:{J:{let W;Q:{Z:if(!(J<Z)){for(let Y=K+2;;){if(Z===void 0){if(J<$)break Z;return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}if(K===Y)break;if($=Z,Z=Q[++K],J<Z)break J}W=Q.length;break Q}if(!(J>=$)){let Y=Q[1];if(J<Y)K=2,$=Y;for(let U=K-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===U)break;if(Z=$,$=Q[--K-1],J>=$)break J}W=K,K=0;break Q}break K}while(K<W){let Y=K+W>>>1;if(J<Q[Y])W=Y;else K=Y+1}if(Z=Q[K],$=Q[K-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}this._cachedIndex=K,this.intervalChanged_(K,$,Z)}return this.interpolate_(K,$,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,K=this.sampleValues,Z=this.valueSize,$=J*Z;for(let W=0;W!==Z;++W)Q[W]=K[$+W];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class kZ extends kJ{constructor(J,Q,K,Z){super(J,Q,K,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,K){let Z=this.parameterPositions,$=J-2,W=J+1,Y=Z[$],U=Z[W];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:$=J,Y=2*Q-K;break;case 2402:$=Z.length-2,Y=Q+Z[$]-Z[$+1];break;default:$=J,Y=K}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,U=2*K-Q;break;case 2402:W=1,U=K+Z[1]-Z[0];break;default:W=J-1,U=Q}let X=(K-Q)*0.5,q=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/(U-K),this._offsetPrev=$*q,this._offsetNext=W*q}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,U=J*Y,X=U-Y,q=this._offsetPrev,N=this._offsetNext,H=this._weightPrev,E=this._weightNext,V=(K-Q)/(Z-Q),O=V*V,R=O*V,G=-H*R+2*H*O-H*V,D=(1+H)*R+(-1.5-2*H)*O+(-0.5+H)*V+1,L=(-1-E)*R+(1.5+E)*O+0.5*V,F=E*R-E*O;for(let A=0;A!==Y;++A)$[A]=G*W[q+A]+D*W[X+A]+L*W[U+A]+F*W[N+A];return $}}class PZ extends kJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,U=J*Y,X=U-Y,q=(K-Q)/(Z-Q),N=1-q;for(let H=0;H!==Y;++H)$[H]=W[X+H]*N+W[U+H]*q;return $}}class TZ extends kJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class l9{constructor(J,Q,K,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=d7(Q,this.TimeBufferType),this.values=d7(K,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,K;if(Q.toJSON!==this.toJSON)K=Q.toJSON(J);else{K={name:J.name,times:d7(J.times,Array),values:d7(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)K.interpolation=Z}return K.type=J.ValueTypeName,K}InterpolantFactoryMethodDiscrete(J){return new TZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new PZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new kZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let K="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(K);return console.warn("THREE.KeyframeTrack:",K),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let K=0,Z=Q.length;K!==Z;++K)Q[K]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let K=0,Z=Q.length;K!==Z;++K)Q[K]*=J}return this}trim(J,Q){let K=this.times,Z=K.length,$=0,W=Z-1;while($!==Z&&K[$]<J)++$;while(W!==-1&&K[W]>Q)--W;if(++W,$!==0||W!==Z){if($>=W)W=Math.max(W,1),$=W-1;let Y=this.getValueSize();this.times=K.slice($,W),this.values=this.values.slice($*Y,W*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let K=this.times,Z=this.values,$=K.length;if($===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let Y=0;Y!==$;Y++){let U=K[Y];if(typeof U==="number"&&isNaN(U)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,U),J=!1;break}if(W!==null&&W>U){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,U,W),J=!1;break}W=U}if(Z!==void 0){if(uY(Z))for(let Y=0,U=Z.length;Y!==U;++Y){let X=Z[Y];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),K=this.getValueSize(),Z=this.getInterpolation()===2302,$=J.length-1,W=1;for(let Y=1;Y<$;++Y){let U=!1,X=J[Y],q=J[Y+1];if(X!==q&&(Y!==1||X!==J[0]))if(!Z){let N=Y*K,H=N-K,E=N+K;for(let V=0;V!==K;++V){let O=Q[N+V];if(O!==Q[H+V]||O!==Q[E+V]){U=!0;break}}}else U=!0;if(U){if(Y!==W){J[W]=J[Y];let N=Y*K,H=W*K;for(let E=0;E!==K;++E)Q[H+E]=Q[N+E]}++W}}if($>0){J[W]=J[$];for(let Y=$*K,U=W*K,X=0;X!==K;++X)Q[U+X]=Q[Y+X];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*K);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}l9.prototype.TimeBufferType=Float32Array;l9.prototype.ValueBufferType=Float32Array;l9.prototype.DefaultInterpolation=2301;class c6 extends l9{constructor(J,Q,K){super(J,Q,K)}}c6.prototype.ValueTypeName="bool";c6.prototype.ValueBufferType=Array;c6.prototype.DefaultInterpolation=2300;c6.prototype.InterpolantFactoryMethodLinear=void 0;c6.prototype.InterpolantFactoryMethodSmooth=void 0;class wZ extends l9{}wZ.prototype.ValueTypeName="color";class zZ extends l9{}zZ.prototype.ValueTypeName="number";class SZ extends kJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,U=(K-Q)/(Z-Q),X=J*Y;for(let q=X+Y;X!==q;X+=4)z6.slerpFlat($,0,W,X-Y,W,X,U);return $}}class PQ extends l9{InterpolantFactoryMethodLinear(J){return new SZ(this.times,this.values,this.getValueSize(),J)}}PQ.prototype.ValueTypeName="quaternion";PQ.prototype.InterpolantFactoryMethodSmooth=void 0;class n6 extends l9{constructor(J,Q,K){super(J,Q,K)}}n6.prototype.ValueTypeName="string";n6.prototype.ValueBufferType=Array;n6.prototype.DefaultInterpolation=2300;n6.prototype.InterpolantFactoryMethodLinear=void 0;n6.prototype.InterpolantFactoryMethodSmooth=void 0;class jZ extends l9{}jZ.prototype.ValueTypeName="vector";class vZ{constructor(J,Q,K){let Z=this,$=!1,W=0,Y=0,U=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=K,this.itemStart=function(q){if(Y++,$===!1){if(Z.onStart!==void 0)Z.onStart(q,W,Y)}$=!0},this.itemEnd=function(q){if(W++,Z.onProgress!==void 0)Z.onProgress(q,W,Y);if(W===Y){if($=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(U)return U(q);return q},this.setURLModifier=function(q){return U=q,this},this.addHandler=function(q,N){return X.push(q,N),this},this.removeHandler=function(q){let N=X.indexOf(q);if(N!==-1)X.splice(N,2);return this},this.getHandler=function(q){for(let N=0,H=X.length;N<H;N+=2){let E=X[N],V=X[N+1];if(E.global)E.lastIndex=0;if(E.test(q))return V}return null}}}var mW=new vZ;class fZ{constructor(J){this.manager=J!==void 0?J:mW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let K=this;return new Promise(function(Z,$){K.load(J,Z,Q,$)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}fZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class PJ extends m8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new d0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class TQ extends PJ{constructor(J,Q,K){super(J,K);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(m8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new d0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var RK=new w8,w$=new w,z$=new w;class yZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new l0(512,512),this.map=null,this.mapPass=null,this.matrix=new w8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new U7,this._frameExtents=new l0(1,1),this._viewportCount=1,this._viewports=[new S8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,K=this.matrix;w$.setFromMatrixPosition(J.matrixWorld),Q.position.copy(w$),z$.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(z$),Q.updateMatrixWorld(),RK.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(RK),K.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),K.multiply(RK)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var S$=new w8,dJ=new w,LK=new w;class uW extends yZ{constructor(){super(new E9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new l0(4,2),this._viewportCount=6,this._viewports=[new S8(2,1,1,1),new S8(0,1,1,1),new S8(3,1,1,1),new S8(1,1,1,1),new S8(3,0,1,1),new S8(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(J,Q=0){let K=this.camera,Z=this.matrix,$=J.distance||K.far;if($!==K.far)K.far=$,K.updateProjectionMatrix();dJ.setFromMatrixPosition(J.matrixWorld),K.position.copy(dJ),LK.copy(K.position),LK.add(this._cubeDirections[Q]),K.up.copy(this._cubeUps[Q]),K.lookAt(LK),K.updateMatrixWorld(),Z.makeTranslation(-dJ.x,-dJ.y,-dJ.z),S$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),this._frustum.setFromProjectionMatrix(S$)}}class wQ extends PJ{constructor(J,Q,K=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=K,this.decay=Z,this.shadow=new uW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class zQ extends FQ{constructor(J=-1,Q=1,K=1,Z=-1,$=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=K,this.bottom=Z,this.near=$,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,K,Z,$,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=Z,this.view.width=$,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),K=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,$=K-J,W=K+J,Y=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=X*this.view.offsetX,W=$+X*this.view.width,Y-=q*this.view.offsetY,U=Y-q*this.view.height}this.projectionMatrix.makeOrthographic($,W,Y,U,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class lW extends yZ{constructor(){super(new zQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class SQ extends PJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(m8.DEFAULT_UP),this.updateMatrix(),this.target=new m8,this.shadow=new lW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class jQ extends PJ{constructor(J,Q){super(J,Q);this.isAmbientLight=!0,this.type="AmbientLight"}}class bZ extends E9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class vQ{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=j$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=j$();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}function j$(){return performance.now()}var hZ="\\[\\]\\.:\\/",lY=new RegExp("["+hZ+"]","g"),xZ="[^"+hZ+"]",dY="[^"+hZ.replace("\\.","")+"]",cY=/((?:WC+[\/:])*)/.source.replace("WC",xZ),nY=/(WCOD+)?/.source.replace("WCOD",dY),sY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xZ),iY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xZ),oY=new RegExp("^"+cY+nY+sY+iY+"$"),aY=["material","materials","bones","map"];class dW{constructor(J,Q,K){let Z=K||z8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let K=this._targetGroup.nCachedObjects_,Z=this._bindings[K];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let K=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,$=K.length;Z!==$;++Z)K[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].unbind()}}class z8{constructor(J,Q,K){this.path=Q,this.parsedPath=K||z8.parseTrackName(Q),this.node=z8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,K){if(!(J&&J.isAnimationObjectGroup))return new z8(J,Q,K);else return new z8.Composite(J,Q,K)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(lY,"")}static parseTrackName(J){let Q=oY.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let K={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=K.nodeName&&K.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let $=K.nodeName.substring(Z+1);if(aY.indexOf($)!==-1)K.nodeName=K.nodeName.substring(0,Z),K.objectName=$}if(K.propertyName===null||K.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return K}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let K=J.skeleton.getBoneByName(Q);if(K!==void 0)return K}if(J.children){let K=function($){for(let W=0;W<$.length;W++){let Y=$[W];if(Y.name===Q||Y.uuid===Q)return Y;let U=K(Y.children);if(U)return U}return null},Z=K(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)J[Q++]=K[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,K=Q.objectName,Z=Q.propertyName,$=Q.propertyIndex;if(!J)J=z8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(K){let X=Q.objectIndex;switch(K){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===X){X=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[K]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[K]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let W=J[Z];if(W===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if($!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[$]!==void 0)$=J.morphTargetDictionary[$]}U=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=$}else if(W.fromArray!==void 0&&W.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))U=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}z8.Composite=dW;z8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};z8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};z8.prototype.GetterByBindingType=[z8.prototype._getValue_direct,z8.prototype._getValue_array,z8.prototype._getValue_arrayElement,z8.prototype._getValue_toArray];z8.prototype.SetterByBindingTypeAndVersioning=[[z8.prototype._setValue_direct,z8.prototype._setValue_direct_setNeedsUpdate,z8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[z8.prototype._setValue_array,z8.prototype._setValue_array_setNeedsUpdate,z8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[z8.prototype._setValue_arrayElement,z8.prototype._setValue_arrayElement_setNeedsUpdate,z8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[z8.prototype._setValue_fromArray,z8.prototype._setValue_fromArray_setNeedsUpdate,z8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dq=new Float32Array(1);function gZ(J,Q,K,Z){let $=rY(Z);switch(K){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/$.components*$.byteLength;case 1029:return J*Q/$.components*$.byteLength;case 1030:return J*Q*2/$.components*$.byteLength;case 1031:return J*Q*2/$.components*$.byteLength;case 1022:return J*Q*3/$.components*$.byteLength;case 1023:return J*Q*4/$.components*$.byteLength;case 1033:return J*Q*4/$.components*$.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${K} format.`)}function rY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function DU(){let J=null,Q=!1,K=null,Z=null;function $(W,Y){K(W,Y),Z=J.requestAnimationFrame($)}return{start:function(){if(Q===!0)return;if(K===null)return;Z=J.requestAnimationFrame($),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(W){K=W},setContext:function(W){J=W}}}function tY(J){let Q=new WeakMap;function K(U,X){let{array:q,usage:N}=U,H=q.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,q,N),U.onUploadCallback();let V;if(q instanceof Float32Array)V=J.FLOAT;else if(q instanceof Uint16Array)if(U.isFloat16BufferAttribute)V=J.HALF_FLOAT;else V=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)V=J.SHORT;else if(q instanceof Uint32Array)V=J.UNSIGNED_INT;else if(q instanceof Int32Array)V=J.INT;else if(q instanceof Int8Array)V=J.BYTE;else if(q instanceof Uint8Array)V=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)V=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:E,type:V,bytesPerElement:q.BYTES_PER_ELEMENT,version:U.version,size:H}}function Z(U,X,q){let{array:N,updateRanges:H}=X;if(J.bindBuffer(q,U),H.length===0)J.bufferSubData(q,0,N);else{H.sort((V,O)=>V.start-O.start);let E=0;for(let V=1;V<H.length;V++){let O=H[E],R=H[V];if(R.start<=O.start+O.count+1)O.count=Math.max(O.count,R.start+R.count-O.start);else++E,H[E]=R}H.length=E+1;for(let V=0,O=H.length;V<O;V++){let R=H[V];J.bufferSubData(q,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}X.clearUpdateRanges()}X.onUploadCallback()}function $(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;let X=Q.get(U);if(X)J.deleteBuffer(X.buffer),Q.delete(U)}function Y(U,X){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let N=Q.get(U);if(!N||N.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let q=Q.get(U);if(q===void 0)Q.set(U,K(U,X));else if(q.version<U.version){if(q.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,U,X),q.version=U.version}}return{get:$,remove:W,update:Y}}var eY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JX=`#ifdef USE_ALPHAHASH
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
#endif`,QX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$X=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WX=`#ifdef USE_AOMAP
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
#endif`,UX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YX=`#ifdef USE_BATCHING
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
#endif`,XX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,EX=`#ifdef USE_IRIDESCENCE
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
#endif`,GX=`#ifdef USE_BUMPMAP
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
#endif`,DX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,FX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,LX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_X=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,BX=`#if defined( USE_COLOR_ALPHA )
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
#endif`,IX=`#define PI 3.141592653589793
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
} // validated`,AX=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,MX=`vec3 transformedNormal = objectNormal;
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
#endif`,CX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wX="gl_FragColor = linearToOutputTexel( gl_FragColor );",zX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,SX=`#ifdef USE_ENVMAP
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
#endif`,jX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vX=`#ifdef USE_ENVMAP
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
#endif`,fX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yX=`#ifdef USE_ENVMAP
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
#endif`,bX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pX=`#ifdef USE_GRADIENTMAP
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
}`,mX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dX=`uniform bool receiveShadow;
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
#endif`,cX=`#ifdef USE_ENVMAP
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
#endif`,nX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aX=`PhysicalMaterial material;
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
#endif`,rX=`struct PhysicalMaterial {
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
}`,tX=`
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
#endif`,eX=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h1=`float getShadowMask() {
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,p1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,JH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QH=`#ifdef ENVMAP_TYPE_CUBE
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
}`,KH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$H=`#include <common>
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
}`,WH=`#if DEPTH_PACKING == 3200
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
}`,UH=`#define DISTANCE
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
}`,YH=`#define DISTANCE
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
}`,XH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qH=`uniform float scale;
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
}`,NH=`uniform vec3 diffuse;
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
}`,EH=`#include <common>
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
}`,GH=`uniform vec3 diffuse;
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
}`,DH=`#define LAMBERT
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
}`,VH=`#define LAMBERT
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
}`,OH=`#define MATCAP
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
}`,FH=`#define MATCAP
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
}`,RH=`#define NORMAL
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
}`,LH=`#define NORMAL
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
}`,_H=`#define PHONG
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
}`,BH=`#define PHONG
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
}`,IH=`#define STANDARD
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
}`,AH=`#define STANDARD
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
}`,MH=`#define TOON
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
}`,CH=`#define TOON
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
}`,kH=`uniform float size;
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
}`,PH=`uniform vec3 diffuse;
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
}`,TH=`#include <common>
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
}`,wH=`uniform vec3 color;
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
}`,zH=`uniform float rotation;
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
}`,SH=`uniform vec3 diffuse;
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
}`,F8={alphahash_fragment:eY,alphahash_pars_fragment:JX,alphamap_fragment:QX,alphamap_pars_fragment:KX,alphatest_fragment:ZX,alphatest_pars_fragment:$X,aomap_fragment:WX,aomap_pars_fragment:UX,batching_pars_vertex:YX,batching_vertex:XX,begin_vertex:HX,beginnormal_vertex:qX,bsdfs:NX,iridescence_fragment:EX,bumpmap_pars_fragment:GX,clipping_planes_fragment:DX,clipping_planes_pars_fragment:VX,clipping_planes_pars_vertex:OX,clipping_planes_vertex:FX,color_fragment:RX,color_pars_fragment:LX,color_pars_vertex:_X,color_vertex:BX,common:IX,cube_uv_reflection_fragment:AX,defaultnormal_vertex:MX,displacementmap_pars_vertex:CX,displacementmap_vertex:kX,emissivemap_fragment:PX,emissivemap_pars_fragment:TX,colorspace_fragment:wX,colorspace_pars_fragment:zX,envmap_fragment:SX,envmap_common_pars_fragment:jX,envmap_pars_fragment:vX,envmap_pars_vertex:fX,envmap_physical_pars_fragment:cX,envmap_vertex:yX,fog_vertex:bX,fog_pars_vertex:hX,fog_fragment:xX,fog_pars_fragment:gX,gradientmap_pars_fragment:pX,lightmap_pars_fragment:mX,lights_lambert_fragment:uX,lights_lambert_pars_fragment:lX,lights_pars_begin:dX,lights_toon_fragment:nX,lights_toon_pars_fragment:sX,lights_phong_fragment:iX,lights_phong_pars_fragment:oX,lights_physical_fragment:aX,lights_physical_pars_fragment:rX,lights_fragment_begin:tX,lights_fragment_maps:eX,lights_fragment_end:J1,logdepthbuf_fragment:Q1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:$1,map_fragment:W1,map_pars_fragment:U1,map_particle_fragment:Y1,map_particle_pars_fragment:X1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:q1,morphinstance_vertex:N1,morphcolor_vertex:E1,morphnormal_vertex:G1,morphtarget_pars_vertex:D1,morphtarget_vertex:V1,normal_fragment_begin:O1,normal_fragment_maps:F1,normal_pars_fragment:R1,normal_pars_vertex:L1,normal_vertex:_1,normalmap_pars_fragment:B1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:A1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:C1,opaque_fragment:k1,packing:P1,premultiplied_alpha_fragment:T1,project_vertex:w1,dithering_fragment:z1,dithering_pars_fragment:S1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:y1,shadowmap_vertex:b1,shadowmask_pars_fragment:h1,skinbase_vertex:x1,skinning_pars_vertex:g1,skinning_vertex:p1,skinnormal_vertex:m1,specularmap_fragment:u1,specularmap_pars_fragment:l1,tonemapping_fragment:d1,tonemapping_pars_fragment:c1,transmission_fragment:n1,transmission_pars_fragment:s1,uv_pars_fragment:i1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:r1,background_vert:t1,background_frag:e1,backgroundCube_vert:JH,backgroundCube_frag:QH,cube_vert:KH,cube_frag:ZH,depth_vert:$H,depth_frag:WH,distanceRGBA_vert:UH,distanceRGBA_frag:YH,equirect_vert:XH,equirect_frag:HH,linedashed_vert:qH,linedashed_frag:NH,meshbasic_vert:EH,meshbasic_frag:GH,meshlambert_vert:DH,meshlambert_frag:VH,meshmatcap_vert:OH,meshmatcap_frag:FH,meshnormal_vert:RH,meshnormal_frag:LH,meshphong_vert:_H,meshphong_frag:BH,meshphysical_vert:IH,meshphysical_frag:AH,meshtoon_vert:MH,meshtoon_frag:CH,points_vert:kH,points_frag:PH,shadow_vert:TH,shadow_frag:wH,sprite_vert:zH,sprite_frag:SH},b0={common:{diffuse:{value:new d0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new D8},alphaMap:{value:null},alphaMapTransform:{value:new D8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new D8}},envmap:{envMap:{value:null},envMapRotation:{value:new D8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new D8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new D8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new D8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new D8},normalScale:{value:new l0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new D8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new D8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new D8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new D8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new d0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new d0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new D8},alphaTest:{value:0},uvTransform:{value:new D8}},sprite:{diffuse:{value:new d0(16777215)},opacity:{value:1},center:{value:new l0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new D8},alphaMap:{value:null},alphaMapTransform:{value:new D8},alphaTest:{value:0}}},s9={basic:{uniforms:D9([b0.common,b0.specularmap,b0.envmap,b0.aomap,b0.lightmap,b0.fog]),vertexShader:F8.meshbasic_vert,fragmentShader:F8.meshbasic_frag},lambert:{uniforms:D9([b0.common,b0.specularmap,b0.envmap,b0.aomap,b0.lightmap,b0.emissivemap,b0.bumpmap,b0.normalmap,b0.displacementmap,b0.fog,b0.lights,{emissive:{value:new d0(0)}}]),vertexShader:F8.meshlambert_vert,fragmentShader:F8.meshlambert_frag},phong:{uniforms:D9([b0.common,b0.specularmap,b0.envmap,b0.aomap,b0.lightmap,b0.emissivemap,b0.bumpmap,b0.normalmap,b0.displacementmap,b0.fog,b0.lights,{emissive:{value:new d0(0)},specular:{value:new d0(1118481)},shininess:{value:30}}]),vertexShader:F8.meshphong_vert,fragmentShader:F8.meshphong_frag},standard:{uniforms:D9([b0.common,b0.envmap,b0.aomap,b0.lightmap,b0.emissivemap,b0.bumpmap,b0.normalmap,b0.displacementmap,b0.roughnessmap,b0.metalnessmap,b0.fog,b0.lights,{emissive:{value:new d0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:F8.meshphysical_vert,fragmentShader:F8.meshphysical_frag},toon:{uniforms:D9([b0.common,b0.aomap,b0.lightmap,b0.emissivemap,b0.bumpmap,b0.normalmap,b0.displacementmap,b0.gradientmap,b0.fog,b0.lights,{emissive:{value:new d0(0)}}]),vertexShader:F8.meshtoon_vert,fragmentShader:F8.meshtoon_frag},matcap:{uniforms:D9([b0.common,b0.bumpmap,b0.normalmap,b0.displacementmap,b0.fog,{matcap:{value:null}}]),vertexShader:F8.meshmatcap_vert,fragmentShader:F8.meshmatcap_frag},points:{uniforms:D9([b0.points,b0.fog]),vertexShader:F8.points_vert,fragmentShader:F8.points_frag},dashed:{uniforms:D9([b0.common,b0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:F8.linedashed_vert,fragmentShader:F8.linedashed_frag},depth:{uniforms:D9([b0.common,b0.displacementmap]),vertexShader:F8.depth_vert,fragmentShader:F8.depth_frag},normal:{uniforms:D9([b0.common,b0.bumpmap,b0.normalmap,b0.displacementmap,{opacity:{value:1}}]),vertexShader:F8.meshnormal_vert,fragmentShader:F8.meshnormal_frag},sprite:{uniforms:D9([b0.sprite,b0.fog]),vertexShader:F8.sprite_vert,fragmentShader:F8.sprite_frag},background:{uniforms:{uvTransform:{value:new D8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:F8.background_vert,fragmentShader:F8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new D8}},vertexShader:F8.backgroundCube_vert,fragmentShader:F8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:F8.cube_vert,fragmentShader:F8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:F8.equirect_vert,fragmentShader:F8.equirect_frag},distanceRGBA:{uniforms:D9([b0.common,b0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:F8.distanceRGBA_vert,fragmentShader:F8.distanceRGBA_frag},shadow:{uniforms:D9([b0.lights,b0.fog,{color:{value:new d0(0)},opacity:{value:1}}]),vertexShader:F8.shadow_vert,fragmentShader:F8.shadow_frag}};s9.physical={uniforms:D9([s9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new D8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new D8},clearcoatNormalScale:{value:new l0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new D8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new D8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new D8},sheen:{value:0},sheenColor:{value:new d0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new D8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new D8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new D8},transmissionSamplerSize:{value:new l0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new D8},attenuationDistance:{value:0},attenuationColor:{value:new d0(0)},specularColor:{value:new d0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new D8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new D8},anisotropyVector:{value:new l0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new D8}}]),vertexShader:F8.meshphysical_vert,fragmentShader:F8.meshphysical_frag};var fQ={r:0,b:0,g:0},s6=new p9,jH=new w8;function vH(J,Q,K,Z,$,W,Y){let U=new d0(0),X=W===!0?0:1,q,N,H=null,E=0,V=null;function O(F){let A=F.isScene===!0?F.background:null;if(A&&A.isTexture)A=(F.backgroundBlurriness>0?K:Q).get(A);return A}function R(F){let A=!1,_=O(F);if(_===null)D(U,X);else if(_&&_.isColor)D(_,1),A=!0;let C=J.xr.getEnvironmentBlendMode();if(C==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(C==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||A)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function G(F,A){let _=O(A);if(_&&(_.isCubeTexture||_.mapping===tJ)){if(N===void 0)N=new z(new h0(1,1,1),new S9({name:"BackgroundCubeMaterial",uniforms:u6(s9.backgroundCube.uniforms),vertexShader:s9.backgroundCube.vertexShader,fragmentShader:s9.backgroundCube.fragmentShader,side:G9,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(C,P,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(N);if(s6.copy(A.backgroundRotation),s6.x*=-1,s6.y*=-1,s6.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1)s6.y*=-1,s6.z*=-1;if(N.material.uniforms.envMap.value=_,N.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(jH.makeRotationFromEuler(s6)),N.material.toneMapped=C8.getTransfer(_.colorSpace)!==b8,H!==_||E!==_.version||V!==J.toneMapping)N.material.needsUpdate=!0,H=_,E=_.version,V=J.toneMapping;N.layers.enableAll(),F.unshift(N,N.geometry,N.material,0,0,null)}else if(_&&_.isTexture){if(q===void 0)q=new z(new u9(2,2),new S9({name:"BackgroundMaterial",uniforms:u6(s9.background.uniforms),vertexShader:s9.background.vertexShader,fragmentShader:s9.background.fragmentShader,side:VJ,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(q);if(q.material.uniforms.t2D.value=_,q.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,q.material.toneMapped=C8.getTransfer(_.colorSpace)!==b8,_.matrixAutoUpdate===!0)_.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(_.matrix),H!==_||E!==_.version||V!==J.toneMapping)q.material.needsUpdate=!0,H=_,E=_.version,V=J.toneMapping;q.layers.enableAll(),F.unshift(q,q.geometry,q.material,0,0,null)}}function D(F,A){F.getRGB(fQ,EZ(J)),Z.buffers.color.setClear(fQ.r,fQ.g,fQ.b,A,Y)}function L(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(q!==void 0)q.geometry.dispose(),q.material.dispose()}return{getClearColor:function(){return U},setClearColor:function(F,A=1){U.set(F),X=A,D(U,X)},getClearAlpha:function(){return X},setClearAlpha:function(F){X=F,D(U,X)},render:R,addToRenderList:G,dispose:L}}function fH(J,Q){let K=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},$=E(null),W=$,Y=!1;function U(M,y,c,b,u){let n=!1,e=H(b,c,y);if(W!==e)W=e,q(W.object);if(n=V(M,b,c,u),n)O(M,b,c,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(n||Y){if(Y=!1,A(M,y,c,b),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function X(){return J.createVertexArray()}function q(M){return J.bindVertexArray(M)}function N(M){return J.deleteVertexArray(M)}function H(M,y,c){let b=c.wireframe===!0,u=Z[M.id];if(u===void 0)u={},Z[M.id]=u;let n=u[y.id];if(n===void 0)n={},u[y.id]=n;let e=n[b];if(e===void 0)e=E(X()),n[b]=e;return e}function E(M){let y=[],c=[],b=[];for(let u=0;u<K;u++)y[u]=0,c[u]=0,b[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:c,attributeDivisors:b,object:M,attributes:{},index:null}}function V(M,y,c,b){let u=W.attributes,n=y.attributes,e=0,S=c.getAttributes();for(let p in S)if(S[p].location>=0){let C0=u[p],i0=n[p];if(i0===void 0){if(p==="instanceMatrix"&&M.instanceMatrix)i0=M.instanceMatrix;if(p==="instanceColor"&&M.instanceColor)i0=M.instanceColor}if(C0===void 0)return!0;if(C0.attribute!==i0)return!0;if(i0&&C0.data!==i0.data)return!0;e++}if(W.attributesNum!==e)return!0;if(W.index!==b)return!0;return!1}function O(M,y,c,b){let u={},n=y.attributes,e=0,S=c.getAttributes();for(let p in S)if(S[p].location>=0){let C0=n[p];if(C0===void 0){if(p==="instanceMatrix"&&M.instanceMatrix)C0=M.instanceMatrix;if(p==="instanceColor"&&M.instanceColor)C0=M.instanceColor}let i0={};if(i0.attribute=C0,C0&&C0.data)i0.data=C0.data;u[p]=i0,e++}W.attributes=u,W.attributesNum=e,W.index=b}function R(){let M=W.newAttributes;for(let y=0,c=M.length;y<c;y++)M[y]=0}function G(M){D(M,0)}function D(M,y){let{newAttributes:c,enabledAttributes:b,attributeDivisors:u}=W;if(c[M]=1,b[M]===0)J.enableVertexAttribArray(M),b[M]=1;if(u[M]!==y)J.vertexAttribDivisor(M,y),u[M]=y}function L(){let{newAttributes:M,enabledAttributes:y}=W;for(let c=0,b=y.length;c<b;c++)if(y[c]!==M[c])J.disableVertexAttribArray(c),y[c]=0}function F(M,y,c,b,u,n,e){if(e===!0)J.vertexAttribIPointer(M,y,c,u,n);else J.vertexAttribPointer(M,y,c,b,u,n)}function A(M,y,c,b){R();let u=b.attributes,n=c.getAttributes(),e=y.defaultAttributeValues;for(let S in n){let p=n[S];if(p.location>=0){let L0=u[S];if(L0===void 0){if(S==="instanceMatrix"&&M.instanceMatrix)L0=M.instanceMatrix;if(S==="instanceColor"&&M.instanceColor)L0=M.instanceColor}if(L0!==void 0){let{normalized:C0,itemSize:i0}=L0,a0=Q.get(L0);if(a0===void 0)continue;let{buffer:Y0,type:_0,bytesPerElement:S0}=a0,g0=_0===J.INT||_0===J.UNSIGNED_INT||L0.gpuType===kK;if(L0.isInterleavedBufferAttribute){let k0=L0.data,s0=k0.stride,t0=L0.offset;if(k0.isInstancedInterleavedBuffer){for(let K8=0;K8<p.locationSize;K8++)D(p.location+K8,k0.meshPerAttribute);if(M.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=k0.meshPerAttribute*k0.count}else for(let K8=0;K8<p.locationSize;K8++)G(p.location+K8);J.bindBuffer(J.ARRAY_BUFFER,Y0);for(let K8=0;K8<p.locationSize;K8++)F(p.location+K8,i0/p.locationSize,_0,C0,s0*S0,(t0+i0/p.locationSize*K8)*S0,g0)}else{if(L0.isInstancedBufferAttribute){for(let k0=0;k0<p.locationSize;k0++)D(p.location+k0,L0.meshPerAttribute);if(M.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=L0.meshPerAttribute*L0.count}else for(let k0=0;k0<p.locationSize;k0++)G(p.location+k0);J.bindBuffer(J.ARRAY_BUFFER,Y0);for(let k0=0;k0<p.locationSize;k0++)F(p.location+k0,i0/p.locationSize,_0,C0,i0*S0,i0/p.locationSize*k0*S0,g0)}}else if(e!==void 0){let C0=e[S];if(C0!==void 0)switch(C0.length){case 2:J.vertexAttrib2fv(p.location,C0);break;case 3:J.vertexAttrib3fv(p.location,C0);break;case 4:J.vertexAttrib4fv(p.location,C0);break;default:J.vertexAttrib1fv(p.location,C0)}}}}L()}function _(){v();for(let M in Z){let y=Z[M];for(let c in y){let b=y[c];for(let u in b)N(b[u].object),delete b[u];delete y[c]}delete Z[M]}}function C(M){if(Z[M.id]===void 0)return;let y=Z[M.id];for(let c in y){let b=y[c];for(let u in b)N(b[u].object),delete b[u];delete y[c]}delete Z[M.id]}function P(M){for(let y in Z){let c=Z[y];if(c[M.id]===void 0)continue;let b=c[M.id];for(let u in b)N(b[u].object),delete b[u];delete c[M.id]}}function v(){if(B(),Y=!0,W===$)return;W=$,q(W.object)}function B(){$.geometry=null,$.program=null,$.wireframe=!1}return{setup:U,reset:v,resetDefaultState:B,dispose:_,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:G,disableUnusedAttributes:L}}function yH(J,Q,K){let Z;function $(q){Z=q}function W(q,N){J.drawArrays(Z,q,N),K.update(N,Z,1)}function Y(q,N,H){if(H===0)return;J.drawArraysInstanced(Z,q,N,H),K.update(N,Z,H)}function U(q,N,H){if(H===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,q,0,N,0,H);let V=0;for(let O=0;O<H;O++)V+=N[O];K.update(V,Z,1)}function X(q,N,H,E){if(H===0)return;let V=Q.get("WEBGL_multi_draw");if(V===null)for(let O=0;O<q.length;O++)Y(q[O],N[O],E[O]);else{V.multiDrawArraysInstancedWEBGL(Z,q,0,N,0,E,0,H);let O=0;for(let R=0;R<H;R++)O+=N[R]*E[R];K.update(O,Z,1)}}this.setMode=$,this.render=W,this.renderInstances=Y,this.renderMultiDraw=U,this.renderMultiDrawInstances=X}function bH(J,Q,K,Z){let $;function W(){if($!==void 0)return $;if(Q.has("EXT_texture_filter_anisotropic")===!0){let P=Q.get("EXT_texture_filter_anisotropic");$=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else $=0;return $}function Y(P){if(P!==n9&&Z.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(P){let v=P===Q7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(P!==P6&&Z.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==T6&&!v)return!1;return!0}function X(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=K.precision!==void 0?K.precision:"highp",N=X(q);if(N!==q)console.warn("THREE.WebGLRenderer:",q,"not supported, using",N,"instead."),q=N;let H=K.logarithmicDepthBuffer===!0,E=K.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),V=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),G=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),F=J.getParameter(J.MAX_VARYING_VECTORS),A=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=O>0,C=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:U,precision:q,logarithmicDepthBuffer:H,reverseDepthBuffer:E,maxTextures:V,maxVertexTextures:O,maxTextureSize:R,maxCubemapSize:G,maxAttributes:D,maxVertexUniforms:L,maxVaryings:F,maxFragmentUniforms:A,vertexTextures:_,maxSamples:C}}function hH(J){let Q=this,K=null,Z=0,$=!1,W=!1,Y=new $6,U=new D8,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(H,E){let V=H.length!==0||E||Z!==0||$;return $=E,Z=H.length,V},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(H,E){K=N(H,E,0)},this.setState=function(H,E,V){let{clippingPlanes:O,clipIntersection:R,clipShadows:G}=H,D=J.get(H);if(!$||O===null||O.length===0||W&&!G)if(W)N(null);else q();else{let L=W?0:Z,F=L*4,A=D.clippingState||null;X.value=A,A=N(O,E,F,V);for(let _=0;_!==F;++_)A[_]=K[_];D.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function q(){if(X.value!==K)X.value=K,X.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(H,E,V,O){let R=H!==null?H.length:0,G=null;if(R!==0){if(G=X.value,O!==!0||G===null){let D=V+R*4,L=E.matrixWorldInverse;if(U.getNormalMatrix(L),G===null||G.length<D)G=new Float32Array(D);for(let F=0,A=V;F!==R;++F,A+=4)Y.copy(H[F]).applyMatrix4(L,U),Y.normal.toArray(G,A),G[A+3]=Y.constant}X.value=G,X.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,G}}function xH(J){let Q=new WeakMap;function K(Y,U){if(U===ZQ)Y.mapping=FJ;else if(U===$Q)Y.mapping=x6;return Y}function Z(Y){if(Y&&Y.isTexture){let U=Y.mapping;if(U===ZQ||U===$Q)if(Q.has(Y)){let X=Q.get(Y).texture;return K(X,Y.mapping)}else{let X=Y.image;if(X&&X.height>0){let q=new DZ(X.height);return q.fromEquirectangularTexture(J,Y),Q.set(Y,q),Y.addEventListener("dispose",$),K(q.texture,Y.mapping)}else return null}}return Y}function $(Y){let U=Y.target;U.removeEventListener("dispose",$);let X=Q.get(U);if(X!==void 0)Q.delete(U),X.dispose()}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var wJ=4,cW=[0.125,0.215,0.35,0.446,0.526,0.582],a6=20,pZ=new zQ,nW=new d0,mZ=null,uZ=0,lZ=0,dZ=!1,o6=(1+Math.sqrt(5))/2,TJ=1/o6,sW=[new w(-o6,TJ,0),new w(o6,TJ,0),new w(-TJ,0,o6),new w(TJ,0,o6),new w(0,o6,-TJ),new w(0,o6,TJ),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class nZ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,K=0.1,Z=100){mZ=this._renderer.getRenderTarget(),uZ=this._renderer.getActiveCubeFace(),lZ=this._renderer.getActiveMipmapLevel(),dZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let $=this._allocateTargets();if($.depthBuffer=!0,this._sceneToCubeUV(J,K,Z,$),Q>0)this._blur($,0,0,Q);return this._applyPMREM($),this._cleanup($),$}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=aW(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=oW(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(mZ,uZ,lZ),this._renderer.xr.enabled=dZ,J.scissorTest=!1,yQ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===FJ||J.mapping===x6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);mZ=this._renderer.getRenderTarget(),uZ=this._renderer.getActiveCubeFace(),lZ=this._renderer.getActiveMipmapLevel(),dZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let K=Q||this._allocateTargets();return this._textureToCubeUV(J,K),this._applyPMREM(K),this._cleanup(K),K}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,K={magFilter:g6,minFilter:g6,generateMipmaps:!1,type:Q7,format:n9,colorSpace:Z7,depthBuffer:!1},Z=iW(J,Q,K);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=iW(J,Q,K);let{_lodMax:$}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gH($)),this._blurMaterial=pH($,J,Q)}return Z}_compileMaterial(J){let Q=new z(this._lodPlanes[0],J);this._renderer.compile(Q,pZ)}_sceneToCubeUV(J,Q,K,Z){let Y=new E9(90,1,Q,K),U=[1,-1,1,1,1,1],X=[1,1,1,-1,-1,-1],q=this._renderer,N=q.autoClear,H=q.toneMapping;q.getClearColor(nW),q.toneMapping=U6,q.autoClear=!1;let E=new O8({name:"PMREM.Background",side:G9,depthWrite:!1,depthTest:!1}),V=new z(new h0,E),O=!1,R=J.background;if(R){if(R.isColor)E.color.copy(R),J.background=null,O=!0}else E.color.copy(nW),O=!0;for(let G=0;G<6;G++){let D=G%3;if(D===0)Y.up.set(0,U[G],0),Y.lookAt(X[G],0,0);else if(D===1)Y.up.set(0,0,U[G]),Y.lookAt(0,X[G],0);else Y.up.set(0,U[G],0),Y.lookAt(0,0,X[G]);let L=this._cubeSize;if(yQ(Z,D*L,G>2?L:0,L,L),q.setRenderTarget(Z),O)q.render(V,Y);q.render(J,Y)}V.geometry.dispose(),V.material.dispose(),q.toneMapping=H,q.autoClear=N,J.background=R}_textureToCubeUV(J,Q){let K=this._renderer,Z=J.mapping===FJ||J.mapping===x6;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=aW();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=oW();let $=Z?this._cubemapMaterial:this._equirectMaterial,W=new z(this._lodPlanes[0],$),Y=$.uniforms;Y.envMap.value=J;let U=this._cubeSize;yQ(Q,0,0,3*U,2*U),K.setRenderTarget(Q),K.render(W,pZ)}_applyPMREM(J){let Q=this._renderer,K=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let $=1;$<Z;$++){let W=Math.sqrt(this._sigmas[$]*this._sigmas[$]-this._sigmas[$-1]*this._sigmas[$-1]),Y=sW[(Z-$-1)%sW.length];this._blur(J,$-1,$,W,Y)}Q.autoClear=K}_blur(J,Q,K,Z,$){let W=this._pingPongRenderTarget;this._halfBlur(J,W,Q,K,Z,"latitudinal",$),this._halfBlur(W,J,K,K,Z,"longitudinal",$)}_halfBlur(J,Q,K,Z,$,W,Y){let U=this._renderer,X=this._blurMaterial;if(W!=="latitudinal"&&W!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let q=3,N=new z(this._lodPlanes[Z],X),H=X.uniforms,E=this._sizeLods[K]-1,V=isFinite($)?Math.PI/(2*E):2*Math.PI/(2*a6-1),O=$/V,R=isFinite($)?1+Math.floor(q*O):a6;if(R>a6)console.warn(`sigmaRadians, ${$}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${a6}`);let G=[],D=0;for(let C=0;C<a6;++C){let P=C/O,v=Math.exp(-P*P/2);if(G.push(v),C===0)D+=v;else if(C<R)D+=2*v}for(let C=0;C<G.length;C++)G[C]=G[C]/D;if(H.envMap.value=J.texture,H.samples.value=R,H.weights.value=G,H.latitudinal.value=W==="latitudinal",Y)H.poleAxis.value=Y;let{_lodMax:L}=this;H.dTheta.value=V,H.mipInt.value=L-K;let F=this._sizeLods[Z],A=3*F*(Z>L-wJ?Z-L+wJ:0),_=4*(this._cubeSize-F);yQ(Q,A,_,3*F,2*F),U.setRenderTarget(Q),U.render(N,pZ)}}function gH(J){let Q=[],K=[],Z=[],$=J,W=J-wJ+1+cW.length;for(let Y=0;Y<W;Y++){let U=Math.pow(2,$);K.push(U);let X=1/U;if(Y>J-wJ)X=cW[Y-J+wJ-1];else if(Y===0)X=0;Z.push(X);let q=1/(U-2),N=-q,H=1+q,E=[N,N,H,N,H,H,N,N,H,H,N,H],V=6,O=6,R=3,G=2,D=1,L=new Float32Array(R*O*V),F=new Float32Array(G*O*V),A=new Float32Array(D*O*V);for(let C=0;C<V;C++){let P=C%3*2/3-1,v=C>2?0:-1,B=[P,v,0,P+0.6666666666666666,v,0,P+0.6666666666666666,v+1,0,P,v,0,P+0.6666666666666666,v+1,0,P,v+1,0];L.set(B,R*O*C),F.set(E,G*O*C);let M=[C,C,C,C,C,C];A.set(M,D*O*C)}let _=new c8;if(_.setAttribute("position",new Z9(L,R)),_.setAttribute("uv",new Z9(F,G)),_.setAttribute("faceIndex",new Z9(A,D)),Q.push(_),$>wJ)$--}return{lodPlanes:Q,sizeLods:K,sigmas:Z}}function iW(J,Q,K){let Z=new Y6(J,Q,K);return Z.texture.mapping=tJ,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function yQ(J,Q,K,Z,$){J.viewport.set(Q,K,Z,$),J.scissor.set(Q,K,Z,$)}function pH(J,Q,K){let Z=new Float32Array(a6),$=new w(0,1,0);return new S9({name:"SphericalGaussianBlur",defines:{n:a6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/K,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:$}},vertexShader:iZ(),fragmentShader:`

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
		`,blending:k6,depthTest:!1,depthWrite:!1})}function oW(){return new S9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iZ(),fragmentShader:`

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
		`,blending:k6,depthTest:!1,depthWrite:!1})}function aW(){return new S9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:k6,depthTest:!1,depthWrite:!1})}function iZ(){return`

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
	`}function mH(J){let Q=new WeakMap,K=null;function Z(U){if(U&&U.isTexture){let X=U.mapping,q=X===ZQ||X===$Q,N=X===FJ||X===x6;if(q||N){let H=Q.get(U),E=H!==void 0?H.texture.pmremVersion:0;if(U.isRenderTargetTexture&&U.pmremVersion!==E){if(K===null)K=new nZ(J);return H=q?K.fromEquirectangular(U,H):K.fromCubemap(U,H),H.texture.pmremVersion=U.pmremVersion,Q.set(U,H),H.texture}else if(H!==void 0)return H.texture;else{let V=U.image;if(q&&V&&V.height>0||N&&V&&$(V)){if(K===null)K=new nZ(J);return H=q?K.fromEquirectangular(U):K.fromCubemap(U),H.texture.pmremVersion=U.pmremVersion,Q.set(U,H),U.addEventListener("dispose",W),H.texture}else return null}}}return U}function $(U){let X=0,q=6;for(let N=0;N<q;N++)if(U[N]!==void 0)X++;return X===q}function W(U){let X=U.target;X.removeEventListener("dispose",W);let q=Q.get(X);if(q!==void 0)Q.delete(X),q.dispose()}function Y(){if(Q=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:Y}}function uH(J){let Q={};function K(Z){if(Q[Z]!==void 0)return Q[Z];let $;switch(Z){case"WEBGL_depth_texture":$=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":$=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":$=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":$=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:$=J.getExtension(Z)}return Q[Z]=$,$}return{has:function(Z){return K(Z)!==null},init:function(){K("EXT_color_buffer_float"),K("WEBGL_clip_cull_distance"),K("OES_texture_float_linear"),K("EXT_color_buffer_half_float"),K("WEBGL_multisampled_render_to_texture"),K("WEBGL_render_shared_exponent")},get:function(Z){let $=K(Z);if($===null)m6("THREE.WebGLRenderer: "+Z+" extension not supported.");return $}}}function lH(J,Q,K,Z){let $={},W=new WeakMap;function Y(H){let E=H.target;if(E.index!==null)Q.remove(E.index);for(let O in E.attributes)Q.remove(E.attributes[O]);E.removeEventListener("dispose",Y),delete $[E.id];let V=W.get(E);if(V)Q.remove(V),W.delete(E);if(Z.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;K.memory.geometries--}function U(H,E){if($[E.id]===!0)return E;return E.addEventListener("dispose",Y),$[E.id]=!0,K.memory.geometries++,E}function X(H){let E=H.attributes;for(let V in E)Q.update(E[V],J.ARRAY_BUFFER)}function q(H){let E=[],V=H.index,O=H.attributes.position,R=0;if(V!==null){let L=V.array;R=V.version;for(let F=0,A=L.length;F<A;F+=3){let _=L[F+0],C=L[F+1],P=L[F+2];E.push(_,C,C,P,P,_)}}else if(O!==void 0){let L=O.array;R=O.version;for(let F=0,A=L.length/3-1;F<A;F+=3){let _=F+0,C=F+1,P=F+2;E.push(_,C,C,P,P,_)}}else return;let G=new((XZ(E))?OQ:VQ)(E,1);G.version=R;let D=W.get(H);if(D)Q.remove(D);W.set(H,G)}function N(H){let E=W.get(H);if(E){let V=H.index;if(V!==null){if(E.version<V.version)q(H)}}else q(H);return W.get(H)}return{get:U,update:X,getWireframeAttribute:N}}function dH(J,Q,K){let Z;function $(E){Z=E}let W,Y;function U(E){W=E.type,Y=E.bytesPerElement}function X(E,V){J.drawElements(Z,V,W,E*Y),K.update(V,Z,1)}function q(E,V,O){if(O===0)return;J.drawElementsInstanced(Z,V,W,E*Y,O),K.update(V,Z,O)}function N(E,V,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,V,0,W,E,0,O);let G=0;for(let D=0;D<O;D++)G+=V[D];K.update(G,Z,1)}function H(E,V,O,R){if(O===0)return;let G=Q.get("WEBGL_multi_draw");if(G===null)for(let D=0;D<E.length;D++)q(E[D]/Y,V[D],R[D]);else{G.multiDrawElementsInstancedWEBGL(Z,V,0,W,E,0,R,0,O);let D=0;for(let L=0;L<O;L++)D+=V[L]*R[L];K.update(D,Z,1)}}this.setMode=$,this.setIndex=U,this.render=X,this.renderInstances=q,this.renderMultiDraw=N,this.renderMultiDrawInstances=H}function cH(J){let Q={geometries:0,textures:0},K={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,Y,U){switch(K.calls++,Y){case J.TRIANGLES:K.triangles+=U*(W/3);break;case J.LINES:K.lines+=U*(W/2);break;case J.LINE_STRIP:K.lines+=U*(W-1);break;case J.LINE_LOOP:K.lines+=U*W;break;case J.POINTS:K.points+=U*W;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function $(){K.calls=0,K.triangles=0,K.points=0,K.lines=0}return{memory:Q,render:K,programs:null,autoReset:!0,reset:$,update:Z}}function nH(J,Q,K){let Z=new WeakMap,$=new S8;function W(Y,U,X){let q=Y.morphTargetInfluences,N=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=N!==void 0?N.length:0,E=Z.get(U);if(E===void 0||E.count!==H){let B=function(){P.dispose(),Z.delete(U),U.removeEventListener("dispose",B)};if(E!==void 0)E.texture.dispose();let V=U.morphAttributes.position!==void 0,O=U.morphAttributes.normal!==void 0,R=U.morphAttributes.color!==void 0,G=U.morphAttributes.position||[],D=U.morphAttributes.normal||[],L=U.morphAttributes.color||[],F=0;if(V===!0)F=1;if(O===!0)F=2;if(R===!0)F=3;let A=U.attributes.position.count*F,_=1;if(A>Q.maxTextureSize)_=Math.ceil(A/Q.maxTextureSize),A=Q.maxTextureSize;let C=new Float32Array(A*_*4*H),P=new GQ(C,A,_,H);P.type=T6,P.needsUpdate=!0;let v=F*4;for(let M=0;M<H;M++){let y=G[M],c=D[M],b=L[M],u=A*_*4*M;for(let n=0;n<y.count;n++){let e=n*v;if(V===!0)$.fromBufferAttribute(y,n),C[u+e+0]=$.x,C[u+e+1]=$.y,C[u+e+2]=$.z,C[u+e+3]=0;if(O===!0)$.fromBufferAttribute(c,n),C[u+e+4]=$.x,C[u+e+5]=$.y,C[u+e+6]=$.z,C[u+e+7]=0;if(R===!0)$.fromBufferAttribute(b,n),C[u+e+8]=$.x,C[u+e+9]=$.y,C[u+e+10]=$.z,C[u+e+11]=b.itemSize===4?$.w:1}}E={count:H,texture:P,size:new l0(A,_)},Z.set(U,E),U.addEventListener("dispose",B)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,K);else{let V=0;for(let R=0;R<q.length;R++)V+=q[R];let O=U.morphTargetsRelative?1:1-V;X.getUniforms().setValue(J,"morphTargetBaseInfluence",O),X.getUniforms().setValue(J,"morphTargetInfluences",q)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,K),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:W}}function sH(J,Q,K,Z){let $=new WeakMap;function W(X){let q=Z.render.frame,N=X.geometry,H=Q.get(X,N);if($.get(H)!==q)Q.update(H),$.set(H,q);if(X.isInstancedMesh){if(X.hasEventListener("dispose",U)===!1)X.addEventListener("dispose",U);if($.get(X)!==q){if(K.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)K.update(X.instanceColor,J.ARRAY_BUFFER);$.set(X,q)}}if(X.isSkinnedMesh){let E=X.skeleton;if($.get(E)!==q)E.update(),$.set(E,q)}return H}function Y(){$=new WeakMap}function U(X){let q=X.target;if(q.removeEventListener("dispose",U),K.remove(q.instanceMatrix),q.instanceColor!==null)K.remove(q.instanceColor)}return{update:W,dispose:Y}}var VU=new U9,rW=new BQ(1,1),OU=new GQ,FU=new NZ,RU=new RQ,tW=[],eW=[],JU=new Float32Array(16),QU=new Float32Array(9),KU=new Float32Array(4);function zJ(J,Q,K){let Z=J[0];if(Z<=0||Z>0)return J;let $=Q*K,W=tW[$];if(W===void 0)W=new Float32Array($),tW[$]=W;if(Q!==0){Z.toArray(W,0);for(let Y=1,U=0;Y!==Q;++Y)U+=K,J[Y].toArray(W,U)}return W}function t8(J,Q){if(J.length!==Q.length)return!1;for(let K=0,Z=J.length;K<Z;K++)if(J[K]!==Q[K])return!1;return!0}function e8(J,Q){for(let K=0,Z=Q.length;K<Z;K++)J[K]=Q[K]}function xQ(J,Q){let K=eW[Q];if(K===void 0)K=new Int32Array(Q),eW[Q]=K;for(let Z=0;Z!==Q;++Z)K[Z]=J.allocateTextureUnit();return K}function iH(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1f(this.addr,Q),K[0]=Q}function oH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(t8(K,Q))return;J.uniform2fv(this.addr,Q),e8(K,Q)}}function aH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else if(Q.r!==void 0){if(K[0]!==Q.r||K[1]!==Q.g||K[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),K[0]=Q.r,K[1]=Q.g,K[2]=Q.b}else{if(t8(K,Q))return;J.uniform3fv(this.addr,Q),e8(K,Q)}}function rH(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(t8(K,Q))return;J.uniform4fv(this.addr,Q),e8(K,Q)}}function tH(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(t8(K,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),e8(K,Q)}else{if(t8(K,Z))return;KU.set(Z),J.uniformMatrix2fv(this.addr,!1,KU),e8(K,Z)}}function eH(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(t8(K,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),e8(K,Q)}else{if(t8(K,Z))return;QU.set(Z),J.uniformMatrix3fv(this.addr,!1,QU),e8(K,Z)}}function J5(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(t8(K,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),e8(K,Q)}else{if(t8(K,Z))return;JU.set(Z),J.uniformMatrix4fv(this.addr,!1,JU),e8(K,Z)}}function Q5(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1i(this.addr,Q),K[0]=Q}function K5(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(t8(K,Q))return;J.uniform2iv(this.addr,Q),e8(K,Q)}}function Z5(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(t8(K,Q))return;J.uniform3iv(this.addr,Q),e8(K,Q)}}function $5(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(t8(K,Q))return;J.uniform4iv(this.addr,Q),e8(K,Q)}}function W5(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1ui(this.addr,Q),K[0]=Q}function U5(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(t8(K,Q))return;J.uniform2uiv(this.addr,Q),e8(K,Q)}}function Y5(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(t8(K,Q))return;J.uniform3uiv(this.addr,Q),e8(K,Q)}}function X5(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(t8(K,Q))return;J.uniform4uiv(this.addr,Q),e8(K,Q)}}function H5(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;let W;if(this.type===J.SAMPLER_2D_SHADOW)rW.compareFunction=WZ,W=rW;else W=VU;K.setTexture2D(Q||W,$)}function q5(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTexture3D(Q||FU,$)}function N5(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTextureCube(Q||RU,$)}function E5(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTexture2DArray(Q||OU,$)}function G5(J){switch(J){case 5126:return iH;case 35664:return oH;case 35665:return aH;case 35666:return rH;case 35674:return tH;case 35675:return eH;case 35676:return J5;case 5124:case 35670:return Q5;case 35667:case 35671:return K5;case 35668:case 35672:return Z5;case 35669:case 35673:return $5;case 5125:return W5;case 36294:return U5;case 36295:return Y5;case 36296:return X5;case 35678:case 36198:case 36298:case 36306:case 35682:return H5;case 35679:case 36299:case 36307:return q5;case 35680:case 36300:case 36308:case 36293:return N5;case 36289:case 36303:case 36311:case 36292:return E5}}function D5(J,Q){J.uniform1fv(this.addr,Q)}function V5(J,Q){let K=zJ(Q,this.size,2);J.uniform2fv(this.addr,K)}function O5(J,Q){let K=zJ(Q,this.size,3);J.uniform3fv(this.addr,K)}function F5(J,Q){let K=zJ(Q,this.size,4);J.uniform4fv(this.addr,K)}function R5(J,Q){let K=zJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,K)}function L5(J,Q){let K=zJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,K)}function _5(J,Q){let K=zJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,K)}function B5(J,Q){J.uniform1iv(this.addr,Q)}function I5(J,Q){J.uniform2iv(this.addr,Q)}function A5(J,Q){J.uniform3iv(this.addr,Q)}function M5(J,Q){J.uniform4iv(this.addr,Q)}function C5(J,Q){J.uniform1uiv(this.addr,Q)}function k5(J,Q){J.uniform2uiv(this.addr,Q)}function P5(J,Q){J.uniform3uiv(this.addr,Q)}function T5(J,Q){J.uniform4uiv(this.addr,Q)}function w5(J,Q,K){let Z=this.cache,$=Q.length,W=xQ(K,$);if(!t8(Z,W))J.uniform1iv(this.addr,W),e8(Z,W);for(let Y=0;Y!==$;++Y)K.setTexture2D(Q[Y]||VU,W[Y])}function z5(J,Q,K){let Z=this.cache,$=Q.length,W=xQ(K,$);if(!t8(Z,W))J.uniform1iv(this.addr,W),e8(Z,W);for(let Y=0;Y!==$;++Y)K.setTexture3D(Q[Y]||FU,W[Y])}function S5(J,Q,K){let Z=this.cache,$=Q.length,W=xQ(K,$);if(!t8(Z,W))J.uniform1iv(this.addr,W),e8(Z,W);for(let Y=0;Y!==$;++Y)K.setTextureCube(Q[Y]||RU,W[Y])}function j5(J,Q,K){let Z=this.cache,$=Q.length,W=xQ(K,$);if(!t8(Z,W))J.uniform1iv(this.addr,W),e8(Z,W);for(let Y=0;Y!==$;++Y)K.setTexture2DArray(Q[Y]||OU,W[Y])}function v5(J){switch(J){case 5126:return D5;case 35664:return V5;case 35665:return O5;case 35666:return F5;case 35674:return R5;case 35675:return L5;case 35676:return _5;case 5124:case 35670:return B5;case 35667:case 35671:return I5;case 35668:case 35672:return A5;case 35669:case 35673:return M5;case 5125:return C5;case 36294:return k5;case 36295:return P5;case 36296:return T5;case 35678:case 36198:case 36298:case 36306:case 35682:return w5;case 35679:case 36299:case 36307:return z5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return j5}}class LU{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.setValue=G5(Q.type)}}class _U{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=v5(Q.type)}}class BU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,K){let Z=this.seq;for(let $=0,W=Z.length;$!==W;++$){let Y=Z[$];Y.setValue(J,Q[Y.id],K)}}}var cZ=/(\w+)(\])?(\[|\.)?/g;function ZU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function f5(J,Q,K){let Z=J.name,$=Z.length;cZ.lastIndex=0;while(!0){let W=cZ.exec(Z),Y=cZ.lastIndex,U=W[1],X=W[2]==="]",q=W[3];if(X)U=U|0;if(q===void 0||q==="["&&Y+2===$){ZU(K,q===void 0?new LU(U,J,Q):new _U(U,J,Q));break}else{let H=K.map[U];if(H===void 0)H=new BU(U),ZU(K,H);K=H}}}class E7{constructor(J,Q){this.seq=[],this.map={};let K=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<K;++Z){let $=J.getActiveUniform(Q,Z),W=J.getUniformLocation(Q,$.name);f5($,W,this)}}setValue(J,Q,K,Z){let $=this.map[Q];if($!==void 0)$.setValue(J,K,Z)}setOptional(J,Q,K){let Z=Q[K];if(Z!==void 0)this.setValue(J,K,Z)}static upload(J,Q,K,Z){for(let $=0,W=Q.length;$!==W;++$){let Y=Q[$],U=K[Y.id];if(U.needsUpdate!==!1)Y.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let K=[];for(let Z=0,$=J.length;Z!==$;++Z){let W=J[Z];if(W.id in Q)K.push(W)}return K}}function $U(J,Q,K){let Z=J.createShader(Q);return J.shaderSource(Z,K),J.compileShader(Z),Z}var y5=37297,b5=0;function h5(J,Q){let K=J.split(`
`),Z=[],$=Math.max(Q-6,0),W=Math.min(Q+6,K.length);for(let Y=$;Y<W;Y++){let U=Y+1;Z.push(`${U===Q?">":" "} ${U}: ${K[Y]}`)}return Z.join(`
`)}var WU=new D8;function x5(J){C8._getMatrix(WU,C8.workingColorSpace,J);let Q=`mat3( ${WU.elements.map((K)=>K.toFixed(4))} )`;switch(C8.getTransfer(J)){case $Z:return[Q,"LinearTransferOETF"];case b8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function UU(J,Q,K){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),$=J.getShaderInfoLog(Q).trim();if(Z&&$==="")return"";let W=/ERROR: 0:(\d+)/.exec($);if(W){let Y=parseInt(W[1]);return K.toUpperCase()+`

`+$+`

`+h5(J.getShaderSource(Q),Y)}else return $}function g5(J,Q){let K=x5(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${K[1]}( vec4( value.rgb * ${K[0]}, value.a ) );`,"}"].join(`
`)}function p5(J,Q){let K;switch(Q){case WW:K="Linear";break;case UW:K="Reinhard";break;case YW:K="Cineon";break;case KQ:K="ACESFilmic";break;case HW:K="AgX";break;case qW:K="Neutral";break;case XW:K="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),K="Linear"}return"vec3 "+J+"( vec3 color ) { return "+K+"ToneMapping( color ); }"}var bQ=new w;function m5(){C8.getLuminanceCoefficients(bQ);let J=bQ.x.toFixed(4),Q=bQ.y.toFixed(4),K=bQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${K} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function u5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(N7).join(`
`)}function l5(J){let Q=[];for(let K in J){let Z=J[K];if(Z===!1)continue;Q.push("#define "+K+" "+Z)}return Q.join(`
`)}function d5(J,Q){let K={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let $=0;$<Z;$++){let W=J.getActiveAttrib(Q,$),Y=W.name,U=1;if(W.type===J.FLOAT_MAT2)U=2;if(W.type===J.FLOAT_MAT3)U=3;if(W.type===J.FLOAT_MAT4)U=4;K[Y]={type:W.type,location:J.getAttribLocation(Q,Y),locationSize:U}}return K}function N7(J){return J!==""}function YU(J,Q){let K=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,K).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function XU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var c5=/^[ \t]*#include +<([\w\d./]+)>/gm;function sZ(J){return J.replace(c5,s5)}var n5=new Map;function s5(J,Q){let K=F8[Q];if(K===void 0){let Z=n5.get(Q);if(Z!==void 0)K=F8[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return sZ(K)}var i5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function HU(J){return J.replace(i5,o5)}function o5(J,Q,K,Z){let $="";for(let W=parseInt(Q);W<parseInt(K);W++)$+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return $}function qU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function a5(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===IK)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===i7)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===c9)Q="SHADOWMAP_TYPE_VSM";return Q}function r5(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case FJ:case x6:Q="ENVMAP_TYPE_CUBE";break;case tJ:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function t5(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case x6:Q="ENVMAP_MODE_REFRACTION";break}return Q}function e5(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case KW:Q="ENVMAP_BLENDING_MULTIPLY";break;case ZW:Q="ENVMAP_BLENDING_MIX";break;case $W:Q="ENVMAP_BLENDING_ADD";break}return Q}function Jq(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let K=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:Z,maxMip:K}}function Qq(J,Q,K,Z){let $=J.getContext(),W=K.defines,Y=K.vertexShader,U=K.fragmentShader,X=a5(K),q=r5(K),N=t5(K),H=e5(K),E=Jq(K),V=u5(K),O=l5(W),R=$.createProgram(),G,D,L=K.glslVersion?"#version "+K.glslVersion+`
`:"";if(K.isRawShaderMaterial){if(G=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,O].filter(N7).join(`
`),G.length>0)G+=`
`;if(D=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,O].filter(N7).join(`
`),D.length>0)D+=`
`}else G=[qU(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,O,K.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",K.batching?"#define USE_BATCHING":"",K.batchingColor?"#define USE_BATCHING_COLOR":"",K.instancing?"#define USE_INSTANCING":"",K.instancingColor?"#define USE_INSTANCING_COLOR":"",K.instancingMorph?"#define USE_INSTANCING_MORPH":"",K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.map?"#define USE_MAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+N:"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.displacementMap?"#define USE_DISPLACEMENTMAP":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.mapUv?"#define MAP_UV "+K.mapUv:"",K.alphaMapUv?"#define ALPHAMAP_UV "+K.alphaMapUv:"",K.lightMapUv?"#define LIGHTMAP_UV "+K.lightMapUv:"",K.aoMapUv?"#define AOMAP_UV "+K.aoMapUv:"",K.emissiveMapUv?"#define EMISSIVEMAP_UV "+K.emissiveMapUv:"",K.bumpMapUv?"#define BUMPMAP_UV "+K.bumpMapUv:"",K.normalMapUv?"#define NORMALMAP_UV "+K.normalMapUv:"",K.displacementMapUv?"#define DISPLACEMENTMAP_UV "+K.displacementMapUv:"",K.metalnessMapUv?"#define METALNESSMAP_UV "+K.metalnessMapUv:"",K.roughnessMapUv?"#define ROUGHNESSMAP_UV "+K.roughnessMapUv:"",K.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+K.anisotropyMapUv:"",K.clearcoatMapUv?"#define CLEARCOATMAP_UV "+K.clearcoatMapUv:"",K.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+K.clearcoatNormalMapUv:"",K.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+K.clearcoatRoughnessMapUv:"",K.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+K.iridescenceMapUv:"",K.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+K.iridescenceThicknessMapUv:"",K.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+K.sheenColorMapUv:"",K.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+K.sheenRoughnessMapUv:"",K.specularMapUv?"#define SPECULARMAP_UV "+K.specularMapUv:"",K.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+K.specularColorMapUv:"",K.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+K.specularIntensityMapUv:"",K.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+K.transmissionMapUv:"",K.thicknessMapUv?"#define THICKNESSMAP_UV "+K.thicknessMapUv:"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexColors?"#define USE_COLOR":"",K.vertexAlphas?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.flatShading?"#define FLAT_SHADED":"",K.skinning?"#define USE_SKINNING":"",K.morphTargets?"#define USE_MORPHTARGETS":"",K.morphNormals&&K.flatShading===!1?"#define USE_MORPHNORMALS":"",K.morphColors?"#define USE_MORPHCOLORS":"",K.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+K.morphTextureStride:"",K.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+K.morphTargetsCount:"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+X:"",K.sizeAttenuation?"#define USE_SIZEATTENUATION":"",K.numLightProbes>0?"#define USE_LIGHT_PROBES":"",K.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",K.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(N7).join(`
`),D=[qU(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,O,K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",K.map?"#define USE_MAP":"",K.matcap?"#define USE_MATCAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+q:"",K.envMap?"#define "+N:"",K.envMap?"#define "+H:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoat?"#define USE_CLEARCOAT":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.dispersion?"#define USE_DISPERSION":"",K.iridescence?"#define USE_IRIDESCENCE":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaTest?"#define USE_ALPHATEST":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.sheen?"#define USE_SHEEN":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexColors||K.instancingColor||K.batchingColor?"#define USE_COLOR":"",K.vertexAlphas?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.gradientMap?"#define USE_GRADIENTMAP":"",K.flatShading?"#define FLAT_SHADED":"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+X:"",K.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",K.numLightProbes>0?"#define USE_LIGHT_PROBES":"",K.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",K.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",K.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",K.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",K.toneMapping!==U6?"#define TONE_MAPPING":"",K.toneMapping!==U6?F8.tonemapping_pars_fragment:"",K.toneMapping!==U6?p5("toneMapping",K.toneMapping):"",K.dithering?"#define DITHERING":"",K.opaque?"#define OPAQUE":"",F8.colorspace_pars_fragment,g5("linearToOutputTexel",K.outputColorSpace),m5(),K.useDepthPacking?"#define DEPTH_PACKING "+K.depthPacking:"",`
`].filter(N7).join(`
`);if(Y=sZ(Y),Y=YU(Y,K),Y=XU(Y,K),U=sZ(U),U=YU(U,K),U=XU(U,K),Y=HU(Y),U=HU(U),K.isRawShaderMaterial!==!0)L=`#version 300 es
`,G=[V,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+G,D=["#define varying in",K.glslVersion===UZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",K.glslVersion===UZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let F=L+G+Y,A=L+D+U,_=$U($,$.VERTEX_SHADER,F),C=$U($,$.FRAGMENT_SHADER,A);if($.attachShader(R,_),$.attachShader(R,C),K.index0AttributeName!==void 0)$.bindAttribLocation(R,0,K.index0AttributeName);else if(K.morphTargets===!0)$.bindAttribLocation(R,0,"position");$.linkProgram(R);function P(y){if(J.debug.checkShaderErrors){let c=$.getProgramInfoLog(R).trim(),b=$.getShaderInfoLog(_).trim(),u=$.getShaderInfoLog(C).trim(),n=!0,e=!0;if($.getProgramParameter(R,$.LINK_STATUS)===!1)if(n=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError($,R,_,C);else{let S=UU($,_,"vertex"),p=UU($,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+$.getError()+" - VALIDATE_STATUS "+$.getProgramParameter(R,$.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+c+`
`+S+`
`+p)}else if(c!=="")console.warn("THREE.WebGLProgram: Program Info Log:",c);else if(b===""||u==="")e=!1;if(e)y.diagnostics={runnable:n,programLog:c,vertexShader:{log:b,prefix:G},fragmentShader:{log:u,prefix:D}}}$.deleteShader(_),$.deleteShader(C),v=new E7($,R),B=d5($,R)}let v;this.getUniforms=function(){if(v===void 0)P(this);return v};let B;this.getAttributes=function(){if(B===void 0)P(this);return B};let M=K.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=$.getProgramParameter(R,y5);return M},this.destroy=function(){Z.releaseStatesOfProgram(this),$.deleteProgram(R),this.program=void 0},this.type=K.shaderType,this.name=K.shaderName,this.id=b5++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=_,this.fragmentShader=C,this}var Kq=0;class IU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:K}=J,Z=this._getShaderStage(Q),$=this._getShaderStage(K),W=this._getShaderCacheForMaterial(J);if(W.has(Z)===!1)W.add(Z),Z.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let K of Q)if(K.usedTimes--,K.usedTimes===0)this.shaderCache.delete(K.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,K=Q.get(J);if(K===void 0)K=new Set,Q.set(J,K);return K}_getShaderStage(J){let Q=this.shaderCache,K=Q.get(J);if(K===void 0)K=new AU(J),Q.set(J,K);return K}}class AU{constructor(J){this.id=Kq++,this.code=J,this.usedTimes=0}}function Zq(J,Q,K,Z,$,W,Y){let U=new DQ,X=new IU,q=new Set,N=[],H=$.logarithmicDepthBuffer,E=$.vertexTextures,V=$.precision,O={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(B){if(q.add(B),B===0)return"uv";return`uv${B}`}function G(B,M,y,c,b){let u=c.fog,n=b.geometry,e=B.isMeshStandardMaterial?c.environment:null,S=(B.isMeshStandardMaterial?K:Q).get(B.envMap||e),p=!!S&&S.mapping===tJ?S.image.height:null,L0=O[B.type];if(B.precision!==null){if(V=$.getMaxPrecision(B.precision),V!==B.precision)console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",V,"instead.")}let C0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,i0=C0!==void 0?C0.length:0,a0=0;if(n.morphAttributes.position!==void 0)a0=1;if(n.morphAttributes.normal!==void 0)a0=2;if(n.morphAttributes.color!==void 0)a0=3;let Y0,_0,S0,g0;if(L0){let G8=s9[L0];Y0=G8.vertexShader,_0=G8.fragmentShader}else Y0=B.vertexShader,_0=B.fragmentShader,X.update(B),S0=X.getVertexShaderID(B),g0=X.getFragmentShaderID(B);let k0=J.getRenderTarget(),s0=J.state.buffers.depth.getReversed(),t0=b.isInstancedMesh===!0,K8=b.isBatchedMesh===!0,Q0=!!B.map,F0=!!B.matcap,j=!!S,p0=!!B.aoMap,e0=!!B.lightMap,$8=!!B.bumpMap,P0=!!B.normalMap,E8=!!B.displacementMap,f0=!!B.emissiveMap,$0=!!B.metalnessMap,f=!!B.roughnessMap,k=B.anisotropy>0,s=B.clearcoat>0,G0=B.dispersion>0,D0=B.iridescence>0,X0=B.sheen>0,m0=B.transmission>0,j0=k&&!!B.anisotropyMap,y0=s&&!!B.clearcoatMap,W8=s&&!!B.clearcoatNormalMap,g=s&&!!B.clearcoatRoughnessMap,R0=D0&&!!B.iridescenceMap,z0=D0&&!!B.iridescenceThicknessMap,B0=X0&&!!B.sheenColorMap,q0=X0&&!!B.sheenRoughnessMap,V0=!!B.specularMap,O0=!!B.specularColorMap,o0=!!B.specularIntensityMap,x=m0&&!!B.transmissionMap,H0=m0&&!!B.thicknessMap,K0=!!B.gradientMap,r=!!B.alphaMap,M0=B.alphaTest>0,T0=!!B.alphaHash,Z8=!!B.extensions,R8=U6;if(B.toneMapped){if(k0===null||k0.isXRRenderTarget===!0)R8=J.toneMapping}let T8={shaderID:L0,shaderType:B.type,shaderName:B.name,vertexShader:Y0,fragmentShader:_0,defines:B.defines,customVertexShaderID:S0,customFragmentShaderID:g0,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:V,batching:K8,batchingColor:K8&&b._colorsTexture!==null,instancing:t0,instancingColor:t0&&b.instanceColor!==null,instancingMorph:t0&&b.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:k0===null?J.outputColorSpace:k0.isXRRenderTarget===!0?k0.texture.colorSpace:Z7,alphaToCoverage:!!B.alphaToCoverage,map:Q0,matcap:F0,envMap:j,envMapMode:j&&S.mapping,envMapCubeUVHeight:p,aoMap:p0,lightMap:e0,bumpMap:$8,normalMap:P0,displacementMap:E&&E8,emissiveMap:f0,normalMapObjectSpace:P0&&B.normalMapType===kW,normalMapTangentSpace:P0&&B.normalMapType===CW,metalnessMap:$0,roughnessMap:f,anisotropy:k,anisotropyMap:j0,clearcoat:s,clearcoatMap:y0,clearcoatNormalMap:W8,clearcoatRoughnessMap:g,dispersion:G0,iridescence:D0,iridescenceMap:R0,iridescenceThicknessMap:z0,sheen:X0,sheenColorMap:B0,sheenRoughnessMap:q0,specularMap:V0,specularColorMap:O0,specularIntensityMap:o0,transmission:m0,transmissionMap:x,thicknessMap:H0,gradientMap:K0,opaque:B.transparent===!1&&B.blending===aJ&&B.alphaToCoverage===!1,alphaMap:r,alphaTest:M0,alphaHash:T0,combine:B.combine,mapUv:Q0&&R(B.map.channel),aoMapUv:p0&&R(B.aoMap.channel),lightMapUv:e0&&R(B.lightMap.channel),bumpMapUv:$8&&R(B.bumpMap.channel),normalMapUv:P0&&R(B.normalMap.channel),displacementMapUv:E8&&R(B.displacementMap.channel),emissiveMapUv:f0&&R(B.emissiveMap.channel),metalnessMapUv:$0&&R(B.metalnessMap.channel),roughnessMapUv:f&&R(B.roughnessMap.channel),anisotropyMapUv:j0&&R(B.anisotropyMap.channel),clearcoatMapUv:y0&&R(B.clearcoatMap.channel),clearcoatNormalMapUv:W8&&R(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&R(B.clearcoatRoughnessMap.channel),iridescenceMapUv:R0&&R(B.iridescenceMap.channel),iridescenceThicknessMapUv:z0&&R(B.iridescenceThicknessMap.channel),sheenColorMapUv:B0&&R(B.sheenColorMap.channel),sheenRoughnessMapUv:q0&&R(B.sheenRoughnessMap.channel),specularMapUv:V0&&R(B.specularMap.channel),specularColorMapUv:O0&&R(B.specularColorMap.channel),specularIntensityMapUv:o0&&R(B.specularIntensityMap.channel),transmissionMapUv:x&&R(B.transmissionMap.channel),thicknessMapUv:H0&&R(B.thicknessMap.channel),alphaMapUv:r&&R(B.alphaMap.channel),vertexTangents:!!n.attributes.tangent&&(P0||k),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!n.attributes.uv&&(Q0||r),fog:!!u,useFog:B.fog===!0,fogExp2:!!u&&u.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:H,reverseDepthBuffer:s0,skinning:b.isSkinnedMesh===!0,morphTargets:n.morphAttributes.position!==void 0,morphNormals:n.morphAttributes.normal!==void 0,morphColors:n.morphAttributes.color!==void 0,morphTargetsCount:i0,morphTextureStride:a0,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:B.dithering,shadowMapEnabled:J.shadowMap.enabled&&y.length>0,shadowMapType:J.shadowMap.type,toneMapping:R8,decodeVideoTexture:Q0&&B.map.isVideoTexture===!0&&C8.getTransfer(B.map.colorSpace)===b8,decodeVideoTextureEmissive:f0&&B.emissiveMap.isVideoTexture===!0&&C8.getTransfer(B.emissiveMap.colorSpace)===b8,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===h8,flipSided:B.side===G9,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:Z8&&B.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z8&&B.extensions.multiDraw===!0||K8)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return T8.vertexUv1s=q.has(1),T8.vertexUv2s=q.has(2),T8.vertexUv3s=q.has(3),q.clear(),T8}function D(B){let M=[];if(B.shaderID)M.push(B.shaderID);else M.push(B.customVertexShaderID),M.push(B.customFragmentShaderID);if(B.defines!==void 0)for(let y in B.defines)M.push(y),M.push(B.defines[y]);if(B.isRawShaderMaterial===!1)L(M,B),F(M,B),M.push(J.outputColorSpace);return M.push(B.customProgramCacheKey),M.join()}function L(B,M){B.push(M.precision),B.push(M.outputColorSpace),B.push(M.envMapMode),B.push(M.envMapCubeUVHeight),B.push(M.mapUv),B.push(M.alphaMapUv),B.push(M.lightMapUv),B.push(M.aoMapUv),B.push(M.bumpMapUv),B.push(M.normalMapUv),B.push(M.displacementMapUv),B.push(M.emissiveMapUv),B.push(M.metalnessMapUv),B.push(M.roughnessMapUv),B.push(M.anisotropyMapUv),B.push(M.clearcoatMapUv),B.push(M.clearcoatNormalMapUv),B.push(M.clearcoatRoughnessMapUv),B.push(M.iridescenceMapUv),B.push(M.iridescenceThicknessMapUv),B.push(M.sheenColorMapUv),B.push(M.sheenRoughnessMapUv),B.push(M.specularMapUv),B.push(M.specularColorMapUv),B.push(M.specularIntensityMapUv),B.push(M.transmissionMapUv),B.push(M.thicknessMapUv),B.push(M.combine),B.push(M.fogExp2),B.push(M.sizeAttenuation),B.push(M.morphTargetsCount),B.push(M.morphAttributeCount),B.push(M.numDirLights),B.push(M.numPointLights),B.push(M.numSpotLights),B.push(M.numSpotLightMaps),B.push(M.numHemiLights),B.push(M.numRectAreaLights),B.push(M.numDirLightShadows),B.push(M.numPointLightShadows),B.push(M.numSpotLightShadows),B.push(M.numSpotLightShadowsWithMaps),B.push(M.numLightProbes),B.push(M.shadowMapType),B.push(M.toneMapping),B.push(M.numClippingPlanes),B.push(M.numClipIntersection),B.push(M.depthPacking)}function F(B,M){if(U.disableAll(),M.supportsVertexTextures)U.enable(0);if(M.instancing)U.enable(1);if(M.instancingColor)U.enable(2);if(M.instancingMorph)U.enable(3);if(M.matcap)U.enable(4);if(M.envMap)U.enable(5);if(M.normalMapObjectSpace)U.enable(6);if(M.normalMapTangentSpace)U.enable(7);if(M.clearcoat)U.enable(8);if(M.iridescence)U.enable(9);if(M.alphaTest)U.enable(10);if(M.vertexColors)U.enable(11);if(M.vertexAlphas)U.enable(12);if(M.vertexUv1s)U.enable(13);if(M.vertexUv2s)U.enable(14);if(M.vertexUv3s)U.enable(15);if(M.vertexTangents)U.enable(16);if(M.anisotropy)U.enable(17);if(M.alphaHash)U.enable(18);if(M.batching)U.enable(19);if(M.dispersion)U.enable(20);if(M.batchingColor)U.enable(21);if(B.push(U.mask),U.disableAll(),M.fog)U.enable(0);if(M.useFog)U.enable(1);if(M.flatShading)U.enable(2);if(M.logarithmicDepthBuffer)U.enable(3);if(M.reverseDepthBuffer)U.enable(4);if(M.skinning)U.enable(5);if(M.morphTargets)U.enable(6);if(M.morphNormals)U.enable(7);if(M.morphColors)U.enable(8);if(M.premultipliedAlpha)U.enable(9);if(M.shadowMapEnabled)U.enable(10);if(M.doubleSided)U.enable(11);if(M.flipSided)U.enable(12);if(M.useDepthPacking)U.enable(13);if(M.dithering)U.enable(14);if(M.transmission)U.enable(15);if(M.sheen)U.enable(16);if(M.opaque)U.enable(17);if(M.pointsUvs)U.enable(18);if(M.decodeVideoTexture)U.enable(19);if(M.decodeVideoTextureEmissive)U.enable(20);if(M.alphaToCoverage)U.enable(21);B.push(U.mask)}function A(B){let M=O[B.type],y;if(M){let c=s9[M];y=pW.clone(c.uniforms)}else y=B.uniforms;return y}function _(B,M){let y;for(let c=0,b=N.length;c<b;c++){let u=N[c];if(u.cacheKey===M){y=u,++y.usedTimes;break}}if(y===void 0)y=new Qq(J,M,B,W),N.push(y);return y}function C(B){if(--B.usedTimes===0){let M=N.indexOf(B);N[M]=N[N.length-1],N.pop(),B.destroy()}}function P(B){X.remove(B)}function v(){X.dispose()}return{getParameters:G,getProgramCacheKey:D,getUniforms:A,acquireProgram:_,releaseProgram:C,releaseShaderCache:P,programs:N,dispose:v}}function $q(){let J=new WeakMap;function Q(Y){return J.has(Y)}function K(Y){let U=J.get(Y);if(U===void 0)U={},J.set(Y,U);return U}function Z(Y){J.delete(Y)}function $(Y,U,X){J.get(Y)[U]=X}function W(){J=new WeakMap}return{has:Q,get:K,remove:Z,update:$,dispose:W}}function Wq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function NU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function EU(){let J=[],Q=0,K=[],Z=[],$=[];function W(){Q=0,K.length=0,Z.length=0,$.length=0}function Y(H,E,V,O,R,G){let D=J[Q];if(D===void 0)D={id:H.id,object:H,geometry:E,material:V,groupOrder:O,renderOrder:H.renderOrder,z:R,group:G},J[Q]=D;else D.id=H.id,D.object=H,D.geometry=E,D.material=V,D.groupOrder=O,D.renderOrder=H.renderOrder,D.z=R,D.group=G;return Q++,D}function U(H,E,V,O,R,G){let D=Y(H,E,V,O,R,G);if(V.transmission>0)Z.push(D);else if(V.transparent===!0)$.push(D);else K.push(D)}function X(H,E,V,O,R,G){let D=Y(H,E,V,O,R,G);if(V.transmission>0)Z.unshift(D);else if(V.transparent===!0)$.unshift(D);else K.unshift(D)}function q(H,E){if(K.length>1)K.sort(H||Wq);if(Z.length>1)Z.sort(E||NU);if($.length>1)$.sort(E||NU)}function N(){for(let H=Q,E=J.length;H<E;H++){let V=J[H];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:K,transmissive:Z,transparent:$,init:W,push:U,unshift:X,finish:N,sort:q}}function Uq(){let J=new WeakMap;function Q(Z,$){let W=J.get(Z),Y;if(W===void 0)Y=new EU,J.set(Z,[Y]);else if($>=W.length)Y=new EU,W.push(Y);else Y=W[$];return Y}function K(){J=new WeakMap}return{get:Q,dispose:K}}function Yq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"DirectionalLight":K={direction:new w,color:new d0};break;case"SpotLight":K={position:new w,direction:new w,color:new d0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":K={position:new w,color:new d0,distance:0,decay:0};break;case"HemisphereLight":K={direction:new w,skyColor:new d0,groundColor:new d0};break;case"RectAreaLight":K={color:new d0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=K,K}}}function Xq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"DirectionalLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"SpotLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"PointLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=K,K}}}var Hq=0;function qq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function Nq(J){let Q=new Yq,K=Xq(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)Z.probe.push(new w);let $=new w,W=new w8,Y=new w8;function U(q){let N=0,H=0,E=0;for(let B=0;B<9;B++)Z.probe[B].set(0,0,0);let V=0,O=0,R=0,G=0,D=0,L=0,F=0,A=0,_=0,C=0,P=0;q.sort(qq);for(let B=0,M=q.length;B<M;B++){let y=q[B],c=y.color,b=y.intensity,u=y.distance,n=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)N+=c.r*b,H+=c.g*b,E+=c.b*b;else if(y.isLightProbe){for(let e=0;e<9;e++)Z.probe[e].addScaledVector(y.sh.coefficients[e],b);P++}else if(y.isDirectionalLight){let e=Q.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let S=y.shadow,p=K.get(y);p.shadowIntensity=S.intensity,p.shadowBias=S.bias,p.shadowNormalBias=S.normalBias,p.shadowRadius=S.radius,p.shadowMapSize=S.mapSize,Z.directionalShadow[V]=p,Z.directionalShadowMap[V]=n,Z.directionalShadowMatrix[V]=y.shadow.matrix,L++}Z.directional[V]=e,V++}else if(y.isSpotLight){let e=Q.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(c).multiplyScalar(b),e.distance=u,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,Z.spot[R]=e;let S=y.shadow;if(y.map){if(Z.spotLightMap[_]=y.map,_++,S.updateMatrices(y),y.castShadow)C++}if(Z.spotLightMatrix[R]=S.matrix,y.castShadow){let p=K.get(y);p.shadowIntensity=S.intensity,p.shadowBias=S.bias,p.shadowNormalBias=S.normalBias,p.shadowRadius=S.radius,p.shadowMapSize=S.mapSize,Z.spotShadow[R]=p,Z.spotShadowMap[R]=n,A++}R++}else if(y.isRectAreaLight){let e=Q.get(y);e.color.copy(c).multiplyScalar(b),e.halfWidth.set(y.width*0.5,0,0),e.halfHeight.set(0,y.height*0.5,0),Z.rectArea[G]=e,G++}else if(y.isPointLight){let e=Q.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let S=y.shadow,p=K.get(y);p.shadowIntensity=S.intensity,p.shadowBias=S.bias,p.shadowNormalBias=S.normalBias,p.shadowRadius=S.radius,p.shadowMapSize=S.mapSize,p.shadowCameraNear=S.camera.near,p.shadowCameraFar=S.camera.far,Z.pointShadow[O]=p,Z.pointShadowMap[O]=n,Z.pointShadowMatrix[O]=y.shadow.matrix,F++}Z.point[O]=e,O++}else if(y.isHemisphereLight){let e=Q.get(y);e.skyColor.copy(y.color).multiplyScalar(b),e.groundColor.copy(y.groundColor).multiplyScalar(b),Z.hemi[D]=e,D++}}if(G>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=b0.LTC_FLOAT_1,Z.rectAreaLTC2=b0.LTC_FLOAT_2;else Z.rectAreaLTC1=b0.LTC_HALF_1,Z.rectAreaLTC2=b0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=H,Z.ambient[2]=E;let v=Z.hash;if(v.directionalLength!==V||v.pointLength!==O||v.spotLength!==R||v.rectAreaLength!==G||v.hemiLength!==D||v.numDirectionalShadows!==L||v.numPointShadows!==F||v.numSpotShadows!==A||v.numSpotMaps!==_||v.numLightProbes!==P)Z.directional.length=V,Z.spot.length=R,Z.rectArea.length=G,Z.point.length=O,Z.hemi.length=D,Z.directionalShadow.length=L,Z.directionalShadowMap.length=L,Z.pointShadow.length=F,Z.pointShadowMap.length=F,Z.spotShadow.length=A,Z.spotShadowMap.length=A,Z.directionalShadowMatrix.length=L,Z.pointShadowMatrix.length=F,Z.spotLightMatrix.length=A+_-C,Z.spotLightMap.length=_,Z.numSpotLightShadowsWithMaps=C,Z.numLightProbes=P,v.directionalLength=V,v.pointLength=O,v.spotLength=R,v.rectAreaLength=G,v.hemiLength=D,v.numDirectionalShadows=L,v.numPointShadows=F,v.numSpotShadows=A,v.numSpotMaps=_,v.numLightProbes=P,Z.version=Hq++}function X(q,N){let H=0,E=0,V=0,O=0,R=0,G=N.matrixWorldInverse;for(let D=0,L=q.length;D<L;D++){let F=q[D];if(F.isDirectionalLight){let A=Z.directional[H];A.direction.setFromMatrixPosition(F.matrixWorld),$.setFromMatrixPosition(F.target.matrixWorld),A.direction.sub($),A.direction.transformDirection(G),H++}else if(F.isSpotLight){let A=Z.spot[V];A.position.setFromMatrixPosition(F.matrixWorld),A.position.applyMatrix4(G),A.direction.setFromMatrixPosition(F.matrixWorld),$.setFromMatrixPosition(F.target.matrixWorld),A.direction.sub($),A.direction.transformDirection(G),V++}else if(F.isRectAreaLight){let A=Z.rectArea[O];A.position.setFromMatrixPosition(F.matrixWorld),A.position.applyMatrix4(G),Y.identity(),W.copy(F.matrixWorld),W.premultiply(G),Y.extractRotation(W),A.halfWidth.set(F.width*0.5,0,0),A.halfHeight.set(0,F.height*0.5,0),A.halfWidth.applyMatrix4(Y),A.halfHeight.applyMatrix4(Y),O++}else if(F.isPointLight){let A=Z.point[E];A.position.setFromMatrixPosition(F.matrixWorld),A.position.applyMatrix4(G),E++}else if(F.isHemisphereLight){let A=Z.hemi[R];A.direction.setFromMatrixPosition(F.matrixWorld),A.direction.transformDirection(G),R++}}}return{setup:U,setupView:X,state:Z}}function GU(J){let Q=new Nq(J),K=[],Z=[];function $(N){q.camera=N,K.length=0,Z.length=0}function W(N){K.push(N)}function Y(N){Z.push(N)}function U(){Q.setup(K)}function X(N){Q.setupView(K,N)}let q={lightsArray:K,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:$,state:q,setupLights:U,setupLightsView:X,pushLight:W,pushShadow:Y}}function Eq(J){let Q=new WeakMap;function K($,W=0){let Y=Q.get($),U;if(Y===void 0)U=new GU(J),Q.set($,[U]);else if(W>=Y.length)U=new GU(J),Y.push(U);else U=Y[W];return U}function Z(){Q=new WeakMap}return{get:K,dispose:Z}}var Gq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dq=`uniform sampler2D shadow_pass;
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
}`;function Vq(J,Q,K){let Z=new U7,$=new l0,W=new l0,Y=new S8,U=new MZ({depthPacking:MW}),X=new CZ,q={},N=K.maxTextureSize,H={[VJ]:G9,[G9]:VJ,[h8]:h8},E=new S9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new l0},radius:{value:4}},vertexShader:Gq,fragmentShader:Dq}),V=E.clone();V.defines.HORIZONTAL_PASS=1;let O=new c8;O.setAttribute("position",new Z9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new z(O,E),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=IK;let D=this.type;this.render=function(C,P,v){if(G.enabled===!1)return;if(G.autoUpdate===!1&&G.needsUpdate===!1)return;if(C.length===0)return;let B=J.getRenderTarget(),M=J.getActiveCubeFace(),y=J.getActiveMipmapLevel(),c=J.state;c.setBlending(k6),c.buffers.color.setClear(1,1,1,1),c.buffers.depth.setTest(!0),c.setScissorTest(!1);let b=D!==c9&&this.type===c9,u=D===c9&&this.type!==c9;for(let n=0,e=C.length;n<e;n++){let S=C[n],p=S.shadow;if(p===void 0){console.warn("THREE.WebGLShadowMap:",S,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;$.copy(p.mapSize);let L0=p.getFrameExtents();if($.multiply(L0),W.copy(p.mapSize),$.x>N||$.y>N){if($.x>N)W.x=Math.floor(N/L0.x),$.x=W.x*L0.x,p.mapSize.x=W.x;if($.y>N)W.y=Math.floor(N/L0.y),$.y=W.y*L0.y,p.mapSize.y=W.y}if(p.map===null||b===!0||u===!0){let i0=this.type!==c9?{minFilter:LJ,magFilter:LJ}:{};if(p.map!==null)p.map.dispose();p.map=new Y6($.x,$.y,i0),p.map.texture.name=S.name+".shadowMap",p.camera.updateProjectionMatrix()}J.setRenderTarget(p.map),J.clear();let C0=p.getViewportCount();for(let i0=0;i0<C0;i0++){let a0=p.getViewport(i0);Y.set(W.x*a0.x,W.y*a0.y,W.x*a0.z,W.y*a0.w),c.viewport(Y),p.updateMatrices(S,i0),Z=p.getFrustum(),A(P,v,p.camera,S,this.type)}if(p.isPointLightShadow!==!0&&this.type===c9)L(p,v);p.needsUpdate=!1}D=this.type,G.needsUpdate=!1,J.setRenderTarget(B,M,y)};function L(C,P){let v=Q.update(R);if(E.defines.VSM_SAMPLES!==C.blurSamples)E.defines.VSM_SAMPLES=C.blurSamples,V.defines.VSM_SAMPLES=C.blurSamples,E.needsUpdate=!0,V.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new Y6($.x,$.y);E.uniforms.shadow_pass.value=C.map.texture,E.uniforms.resolution.value=C.mapSize,E.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(P,null,v,E,R,null),V.uniforms.shadow_pass.value=C.mapPass.texture,V.uniforms.resolution.value=C.mapSize,V.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(P,null,v,V,R,null)}function F(C,P,v,B){let M=null,y=v.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(y!==void 0)M=y;else if(M=v.isPointLight===!0?X:U,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let c=M.uuid,b=P.uuid,u=q[c];if(u===void 0)u={},q[c]=u;let n=u[b];if(n===void 0)n=M.clone(),u[b]=n,P.addEventListener("dispose",_);M=n}if(M.visible=P.visible,M.wireframe=P.wireframe,B===c9)M.side=P.shadowSide!==null?P.shadowSide:P.side;else M.side=P.shadowSide!==null?P.shadowSide:H[P.side];if(M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let c=J.properties.get(M);c.light=v}return M}function A(C,P,v,B,M){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&M===c9)&&(!C.frustumCulled||Z.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,C.matrixWorld);let b=Q.update(C),u=C.material;if(Array.isArray(u)){let n=b.groups;for(let e=0,S=n.length;e<S;e++){let p=n[e],L0=u[p.materialIndex];if(L0&&L0.visible){let C0=F(C,L0,B,M);C.onBeforeShadow(J,C,P,v,b,C0,p),J.renderBufferDirect(v,null,b,C0,C,p),C.onAfterShadow(J,C,P,v,b,C0,p)}}}else if(u.visible){let n=F(C,u,B,M);C.onBeforeShadow(J,C,P,v,b,n,null),J.renderBufferDirect(v,null,b,n,C,null),C.onAfterShadow(J,C,P,v,b,n,null)}}}let c=C.children;for(let b=0,u=c.length;b<u;b++)A(c[b],P,v,B,M)}function _(C){C.target.removeEventListener("dispose",_);for(let v in q){let B=q[v],M=C.target.uuid;if(M in B)B[M].dispose(),delete B[M]}}}var Oq={[o7]:a7,[r7]:JQ,[t7]:QQ,[rJ]:e7,[a7]:o7,[JQ]:r7,[QQ]:t7,[e7]:rJ};function Fq(J,Q){function K(){let x=!1,H0=new S8,K0=null,r=new S8(0,0,0,0);return{setMask:function(M0){if(K0!==M0&&!x)J.colorMask(M0,M0,M0,M0),K0=M0},setLocked:function(M0){x=M0},setClear:function(M0,T0,Z8,R8,T8){if(T8===!0)M0*=R8,T0*=R8,Z8*=R8;if(H0.set(M0,T0,Z8,R8),r.equals(H0)===!1)J.clearColor(M0,T0,Z8,R8),r.copy(H0)},reset:function(){x=!1,K0=null,r.set(-1,0,0,0)}}}function Z(){let x=!1,H0=!1,K0=null,r=null,M0=null;return{setReversed:function(T0){if(H0!==T0){let Z8=Q.get("EXT_clip_control");if(H0)Z8.clipControlEXT(Z8.LOWER_LEFT_EXT,Z8.ZERO_TO_ONE_EXT);else Z8.clipControlEXT(Z8.LOWER_LEFT_EXT,Z8.NEGATIVE_ONE_TO_ONE_EXT);let R8=M0;M0=null,this.setClear(R8)}H0=T0},getReversed:function(){return H0},setTest:function(T0){if(T0)k0(J.DEPTH_TEST);else s0(J.DEPTH_TEST)},setMask:function(T0){if(K0!==T0&&!x)J.depthMask(T0),K0=T0},setFunc:function(T0){if(H0)T0=Oq[T0];if(r!==T0){switch(T0){case o7:J.depthFunc(J.NEVER);break;case a7:J.depthFunc(J.ALWAYS);break;case r7:J.depthFunc(J.LESS);break;case rJ:J.depthFunc(J.LEQUAL);break;case t7:J.depthFunc(J.EQUAL);break;case e7:J.depthFunc(J.GEQUAL);break;case JQ:J.depthFunc(J.GREATER);break;case QQ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}r=T0}},setLocked:function(T0){x=T0},setClear:function(T0){if(M0!==T0){if(H0)T0=1-T0;J.clearDepth(T0),M0=T0}},reset:function(){x=!1,K0=null,r=null,M0=null,H0=!1}}}function $(){let x=!1,H0=null,K0=null,r=null,M0=null,T0=null,Z8=null,R8=null,T8=null;return{setTest:function(G8){if(!x)if(G8)k0(J.STENCIL_TEST);else s0(J.STENCIL_TEST)},setMask:function(G8){if(H0!==G8&&!x)J.stencilMask(G8),H0=G8},setFunc:function(G8,O9,a){if(K0!==G8||r!==O9||M0!==a)J.stencilFunc(G8,O9,a),K0=G8,r=O9,M0=a},setOp:function(G8,O9,a){if(T0!==G8||Z8!==O9||R8!==a)J.stencilOp(G8,O9,a),T0=G8,Z8=O9,R8=a},setLocked:function(G8){x=G8},setClear:function(G8){if(T8!==G8)J.clearStencil(G8),T8=G8},reset:function(){x=!1,H0=null,K0=null,r=null,M0=null,T0=null,Z8=null,R8=null,T8=null}}}let W=new K,Y=new Z,U=new $,X=new WeakMap,q=new WeakMap,N={},H={},E=new WeakMap,V=[],O=null,R=!1,G=null,D=null,L=null,F=null,A=null,_=null,C=null,P=new d0(0,0,0),v=0,B=!1,M=null,y=null,c=null,b=null,u=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),e=!1,S=0,p=J.getParameter(J.VERSION);if(p.indexOf("WebGL")!==-1)S=parseFloat(/^WebGL (\d)/.exec(p)[1]),e=S>=1;else if(p.indexOf("OpenGL ES")!==-1)S=parseFloat(/^OpenGL ES (\d)/.exec(p)[1]),e=S>=2;let L0=null,C0={},i0=J.getParameter(J.SCISSOR_BOX),a0=J.getParameter(J.VIEWPORT),Y0=new S8().fromArray(i0),_0=new S8().fromArray(a0);function S0(x,H0,K0,r){let M0=new Uint8Array(4),T0=J.createTexture();J.bindTexture(x,T0),J.texParameteri(x,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(x,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Z8=0;Z8<K0;Z8++)if(x===J.TEXTURE_3D||x===J.TEXTURE_2D_ARRAY)J.texImage3D(H0,0,J.RGBA,1,1,r,0,J.RGBA,J.UNSIGNED_BYTE,M0);else J.texImage2D(H0+Z8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,M0);return T0}let g0={};g0[J.TEXTURE_2D]=S0(J.TEXTURE_2D,J.TEXTURE_2D,1),g0[J.TEXTURE_CUBE_MAP]=S0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),g0[J.TEXTURE_2D_ARRAY]=S0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),g0[J.TEXTURE_3D]=S0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),Y.setClear(1),U.setClear(0),k0(J.DEPTH_TEST),Y.setFunc(rJ),$8(!1),P0(BK),k0(J.CULL_FACE),p0(k6);function k0(x){if(N[x]!==!0)J.enable(x),N[x]=!0}function s0(x){if(N[x]!==!1)J.disable(x),N[x]=!1}function t0(x,H0){if(H[x]!==H0){if(J.bindFramebuffer(x,H0),H[x]=H0,x===J.DRAW_FRAMEBUFFER)H[J.FRAMEBUFFER]=H0;if(x===J.FRAMEBUFFER)H[J.DRAW_FRAMEBUFFER]=H0;return!0}return!1}function K8(x,H0){let K0=V,r=!1;if(x){if(K0=E.get(H0),K0===void 0)K0=[],E.set(H0,K0);let M0=x.textures;if(K0.length!==M0.length||K0[0]!==J.COLOR_ATTACHMENT0){for(let T0=0,Z8=M0.length;T0<Z8;T0++)K0[T0]=J.COLOR_ATTACHMENT0+T0;K0.length=M0.length,r=!0}}else if(K0[0]!==J.BACK)K0[0]=J.BACK,r=!0;if(r)J.drawBuffers(K0)}function Q0(x){if(O!==x)return J.useProgram(x),O=x,!0;return!1}let F0={[OJ]:J.FUNC_ADD,[h$]:J.FUNC_SUBTRACT,[x$]:J.FUNC_REVERSE_SUBTRACT};F0[g$]=J.MIN,F0[p$]=J.MAX;let j={[m$]:J.ZERO,[u$]:J.ONE,[l$]:J.SRC_COLOR,[c$]:J.SRC_ALPHA,[r$]:J.SRC_ALPHA_SATURATE,[o$]:J.DST_COLOR,[s$]:J.DST_ALPHA,[d$]:J.ONE_MINUS_SRC_COLOR,[n$]:J.ONE_MINUS_SRC_ALPHA,[a$]:J.ONE_MINUS_DST_COLOR,[i$]:J.ONE_MINUS_DST_ALPHA,[t$]:J.CONSTANT_COLOR,[e$]:J.ONE_MINUS_CONSTANT_COLOR,[JW]:J.CONSTANT_ALPHA,[QW]:J.ONE_MINUS_CONSTANT_ALPHA};function p0(x,H0,K0,r,M0,T0,Z8,R8,T8,G8){if(x===k6){if(R===!0)s0(J.BLEND),R=!1;return}if(R===!1)k0(J.BLEND),R=!0;if(x!==b$){if(x!==G||G8!==B){if(D!==OJ||A!==OJ)J.blendEquation(J.FUNC_ADD),D=OJ,A=OJ;if(G8)switch(x){case aJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case AK:J.blendFunc(J.ONE,J.ONE);break;case MK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case CK:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case aJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case AK:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case MK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case CK:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}L=null,F=null,_=null,C=null,P.set(0,0,0),v=0,G=x,B=G8}return}if(M0=M0||H0,T0=T0||K0,Z8=Z8||r,H0!==D||M0!==A)J.blendEquationSeparate(F0[H0],F0[M0]),D=H0,A=M0;if(K0!==L||r!==F||T0!==_||Z8!==C)J.blendFuncSeparate(j[K0],j[r],j[T0],j[Z8]),L=K0,F=r,_=T0,C=Z8;if(R8.equals(P)===!1||T8!==v)J.blendColor(R8.r,R8.g,R8.b,T8),P.copy(R8),v=T8;G=x,B=!1}function e0(x,H0){x.side===h8?s0(J.CULL_FACE):k0(J.CULL_FACE);let K0=x.side===G9;if(H0)K0=!K0;$8(K0),x.blending===aJ&&x.transparent===!1?p0(k6):p0(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),Y.setFunc(x.depthFunc),Y.setTest(x.depthTest),Y.setMask(x.depthWrite),W.setMask(x.colorWrite);let r=x.stencilWrite;if(U.setTest(r),r)U.setMask(x.stencilWriteMask),U.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),U.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass);f0(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?k0(J.SAMPLE_ALPHA_TO_COVERAGE):s0(J.SAMPLE_ALPHA_TO_COVERAGE)}function $8(x){if(M!==x){if(x)J.frontFace(J.CW);else J.frontFace(J.CCW);M=x}}function P0(x){if(x!==f$){if(k0(J.CULL_FACE),x!==y)if(x===BK)J.cullFace(J.BACK);else if(x===y$)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else s0(J.CULL_FACE);y=x}function E8(x){if(x!==c){if(e)J.lineWidth(x);c=x}}function f0(x,H0,K0){if(x){if(k0(J.POLYGON_OFFSET_FILL),b!==H0||u!==K0)J.polygonOffset(H0,K0),b=H0,u=K0}else s0(J.POLYGON_OFFSET_FILL)}function $0(x){if(x)k0(J.SCISSOR_TEST);else s0(J.SCISSOR_TEST)}function f(x){if(x===void 0)x=J.TEXTURE0+n-1;if(L0!==x)J.activeTexture(x),L0=x}function k(x,H0,K0){if(K0===void 0)if(L0===null)K0=J.TEXTURE0+n-1;else K0=L0;let r=C0[K0];if(r===void 0)r={type:void 0,texture:void 0},C0[K0]=r;if(r.type!==x||r.texture!==H0){if(L0!==K0)J.activeTexture(K0),L0=K0;J.bindTexture(x,H0||g0[x]),r.type=x,r.texture=H0}}function s(){let x=C0[L0];if(x!==void 0&&x.type!==void 0)J.bindTexture(x.type,null),x.type=void 0,x.texture=void 0}function G0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function D0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function X0(){try{J.texSubImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function m0(){try{J.texSubImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function j0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function y0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function W8(){try{J.texStorage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function g(){try{J.texStorage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function R0(){try{J.texImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function z0(){try{J.texImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function B0(x){if(Y0.equals(x)===!1)J.scissor(x.x,x.y,x.z,x.w),Y0.copy(x)}function q0(x){if(_0.equals(x)===!1)J.viewport(x.x,x.y,x.z,x.w),_0.copy(x)}function V0(x,H0){let K0=q.get(H0);if(K0===void 0)K0=new WeakMap,q.set(H0,K0);let r=K0.get(x);if(r===void 0)r=J.getUniformBlockIndex(H0,x.name),K0.set(x,r)}function O0(x,H0){let r=q.get(H0).get(x);if(X.get(H0)!==r)J.uniformBlockBinding(H0,r,x.__bindingPointIndex),X.set(H0,r)}function o0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},L0=null,C0={},H={},E=new WeakMap,V=[],O=null,R=!1,G=null,D=null,L=null,F=null,A=null,_=null,C=null,P=new d0(0,0,0),v=0,B=!1,M=null,y=null,c=null,b=null,u=null,Y0.set(0,0,J.canvas.width,J.canvas.height),_0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),Y.reset(),U.reset()}return{buffers:{color:W,depth:Y,stencil:U},enable:k0,disable:s0,bindFramebuffer:t0,drawBuffers:K8,useProgram:Q0,setBlending:p0,setMaterial:e0,setFlipSided:$8,setCullFace:P0,setLineWidth:E8,setPolygonOffset:f0,setScissorTest:$0,activeTexture:f,bindTexture:k,unbindTexture:s,compressedTexImage2D:G0,compressedTexImage3D:D0,texImage2D:R0,texImage3D:z0,updateUBOMapping:V0,uniformBlockBinding:O0,texStorage2D:W8,texStorage3D:g,texSubImage2D:X0,texSubImage3D:m0,compressedTexSubImage2D:j0,compressedTexSubImage3D:y0,scissor:B0,viewport:q0,reset:o0}}function Rq(J,Q,K,Z,$,W,Y){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new l0,N=new WeakMap,H,E=new WeakMap,V=!1;try{V=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(f){}function O(f,k){return V?new OffscreenCanvas(f,k):oJ("canvas")}function R(f,k,s){let G0=1,D0=$0(f);if(D0.width>s||D0.height>s)G0=s/Math.max(D0.width,D0.height);if(G0<1)if(typeof HTMLImageElement!=="undefined"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&f instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&f instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&f instanceof VideoFrame){let X0=Math.floor(G0*D0.width),m0=Math.floor(G0*D0.height);if(H===void 0)H=O(X0,m0);let j0=k?O(X0,m0):H;return j0.width=X0,j0.height=m0,j0.getContext("2d").drawImage(f,0,0,X0,m0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D0.width+"x"+D0.height+") to ("+X0+"x"+m0+")."),j0}else{if("data"in f)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D0.width+"x"+D0.height+").");return f}return f}function G(f){return f.generateMipmaps}function D(f){J.generateMipmap(f)}function L(f){if(f.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(f.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(f.isWebGLArrayRenderTarget||f.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function F(f,k,s,G0,D0=!1){if(f!==null){if(J[f]!==void 0)return J[f];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+f+"'")}let X0=k;if(k===J.RED){if(s===J.FLOAT)X0=J.R32F;if(s===J.HALF_FLOAT)X0=J.R16F;if(s===J.UNSIGNED_BYTE)X0=J.R8}if(k===J.RED_INTEGER){if(s===J.UNSIGNED_BYTE)X0=J.R8UI;if(s===J.UNSIGNED_SHORT)X0=J.R16UI;if(s===J.UNSIGNED_INT)X0=J.R32UI;if(s===J.BYTE)X0=J.R8I;if(s===J.SHORT)X0=J.R16I;if(s===J.INT)X0=J.R32I}if(k===J.RG){if(s===J.FLOAT)X0=J.RG32F;if(s===J.HALF_FLOAT)X0=J.RG16F;if(s===J.UNSIGNED_BYTE)X0=J.RG8}if(k===J.RG_INTEGER){if(s===J.UNSIGNED_BYTE)X0=J.RG8UI;if(s===J.UNSIGNED_SHORT)X0=J.RG16UI;if(s===J.UNSIGNED_INT)X0=J.RG32UI;if(s===J.BYTE)X0=J.RG8I;if(s===J.SHORT)X0=J.RG16I;if(s===J.INT)X0=J.RG32I}if(k===J.RGB_INTEGER){if(s===J.UNSIGNED_BYTE)X0=J.RGB8UI;if(s===J.UNSIGNED_SHORT)X0=J.RGB16UI;if(s===J.UNSIGNED_INT)X0=J.RGB32UI;if(s===J.BYTE)X0=J.RGB8I;if(s===J.SHORT)X0=J.RGB16I;if(s===J.INT)X0=J.RGB32I}if(k===J.RGBA_INTEGER){if(s===J.UNSIGNED_BYTE)X0=J.RGBA8UI;if(s===J.UNSIGNED_SHORT)X0=J.RGBA16UI;if(s===J.UNSIGNED_INT)X0=J.RGBA32UI;if(s===J.BYTE)X0=J.RGBA8I;if(s===J.SHORT)X0=J.RGBA16I;if(s===J.INT)X0=J.RGBA32I}if(k===J.RGB){if(s===J.UNSIGNED_INT_5_9_9_9_REV)X0=J.RGB9_E5}if(k===J.RGBA){let m0=D0?$Z:C8.getTransfer(G0);if(s===J.FLOAT)X0=J.RGBA32F;if(s===J.HALF_FLOAT)X0=J.RGBA16F;if(s===J.UNSIGNED_BYTE)X0=m0===b8?J.SRGB8_ALPHA8:J.RGBA8;if(s===J.UNSIGNED_SHORT_4_4_4_4)X0=J.RGBA4;if(s===J.UNSIGNED_SHORT_5_5_5_1)X0=J.RGB5_A1}if(X0===J.R16F||X0===J.R32F||X0===J.RG16F||X0===J.RG32F||X0===J.RGBA16F||X0===J.RGBA32F)Q.get("EXT_color_buffer_float");return X0}function A(f,k){let s;if(f){if(k===null||k===BJ||k===IJ)s=J.DEPTH24_STENCIL8;else if(k===T6)s=J.DEPTH32F_STENCIL8;else if(k===J7)s=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===BJ||k===IJ)s=J.DEPTH_COMPONENT24;else if(k===T6)s=J.DEPTH_COMPONENT32F;else if(k===J7)s=J.DEPTH_COMPONENT16;return s}function _(f,k){if(G(f)===!0||f.isFramebufferTexture&&f.minFilter!==LJ&&f.minFilter!==g6)return Math.log2(Math.max(k.width,k.height))+1;else if(f.mipmaps!==void 0&&f.mipmaps.length>0)return f.mipmaps.length;else if(f.isCompressedTexture&&Array.isArray(f.image))return k.mipmaps.length;else return 1}function C(f){let k=f.target;if(k.removeEventListener("dispose",C),v(k),k.isVideoTexture)N.delete(k)}function P(f){let k=f.target;k.removeEventListener("dispose",P),M(k)}function v(f){let k=Z.get(f);if(k.__webglInit===void 0)return;let s=f.source,G0=E.get(s);if(G0){let D0=G0[k.__cacheKey];if(D0.usedTimes--,D0.usedTimes===0)B(f);if(Object.keys(G0).length===0)E.delete(s)}Z.remove(f)}function B(f){let k=Z.get(f);J.deleteTexture(k.__webglTexture);let s=f.source,G0=E.get(s);delete G0[k.__cacheKey],Y.memory.textures--}function M(f){let k=Z.get(f);if(f.depthTexture)f.depthTexture.dispose(),Z.remove(f.depthTexture);if(f.isWebGLCubeRenderTarget)for(let G0=0;G0<6;G0++){if(Array.isArray(k.__webglFramebuffer[G0]))for(let D0=0;D0<k.__webglFramebuffer[G0].length;D0++)J.deleteFramebuffer(k.__webglFramebuffer[G0][D0]);else J.deleteFramebuffer(k.__webglFramebuffer[G0]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[G0])}else{if(Array.isArray(k.__webglFramebuffer))for(let G0=0;G0<k.__webglFramebuffer.length;G0++)J.deleteFramebuffer(k.__webglFramebuffer[G0]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let G0=0;G0<k.__webglColorRenderbuffer.length;G0++)if(k.__webglColorRenderbuffer[G0])J.deleteRenderbuffer(k.__webglColorRenderbuffer[G0])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let s=f.textures;for(let G0=0,D0=s.length;G0<D0;G0++){let X0=Z.get(s[G0]);if(X0.__webglTexture)J.deleteTexture(X0.__webglTexture),Y.memory.textures--;Z.remove(s[G0])}Z.remove(f)}let y=0;function c(){y=0}function b(){let f=y;if(f>=$.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+f+" texture units while this GPU supports only "+$.maxTextures);return y+=1,f}function u(f){let k=[];return k.push(f.wrapS),k.push(f.wrapT),k.push(f.wrapR||0),k.push(f.magFilter),k.push(f.minFilter),k.push(f.anisotropy),k.push(f.internalFormat),k.push(f.format),k.push(f.type),k.push(f.generateMipmaps),k.push(f.premultiplyAlpha),k.push(f.flipY),k.push(f.unpackAlignment),k.push(f.colorSpace),k.join()}function n(f,k){let s=Z.get(f);if(f.isVideoTexture)E8(f);if(f.isRenderTargetTexture===!1&&f.version>0&&s.__version!==f.version){let G0=f.image;if(G0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_0(s,f,k);return}}K.bindTexture(J.TEXTURE_2D,s.__webglTexture,J.TEXTURE0+k)}function e(f,k){let s=Z.get(f);if(f.version>0&&s.__version!==f.version){_0(s,f,k);return}K.bindTexture(J.TEXTURE_2D_ARRAY,s.__webglTexture,J.TEXTURE0+k)}function S(f,k){let s=Z.get(f);if(f.version>0&&s.__version!==f.version){_0(s,f,k);return}K.bindTexture(J.TEXTURE_3D,s.__webglTexture,J.TEXTURE0+k)}function p(f,k){let s=Z.get(f);if(f.version>0&&s.__version!==f.version){S0(s,f,k);return}K.bindTexture(J.TEXTURE_CUBE_MAP,s.__webglTexture,J.TEXTURE0+k)}let L0={[RJ]:J.REPEAT,[NW]:J.CLAMP_TO_EDGE,[EW]:J.MIRRORED_REPEAT},C0={[LJ]:J.NEAREST,[GW]:J.NEAREST_MIPMAP_NEAREST,[eJ]:J.NEAREST_MIPMAP_LINEAR,[g6]:J.LINEAR,[WQ]:J.LINEAR_MIPMAP_NEAREST,[_J]:J.LINEAR_MIPMAP_LINEAR},i0={[PW]:J.NEVER,[vW]:J.ALWAYS,[TW]:J.LESS,[WZ]:J.LEQUAL,[wW]:J.EQUAL,[jW]:J.GEQUAL,[zW]:J.GREATER,[SW]:J.NOTEQUAL};function a0(f,k){if(k.type===T6&&Q.has("OES_texture_float_linear")===!1&&(k.magFilter===g6||k.magFilter===WQ||k.magFilter===eJ||k.magFilter===_J||k.minFilter===g6||k.minFilter===WQ||k.minFilter===eJ||k.minFilter===_J))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(f,J.TEXTURE_WRAP_S,L0[k.wrapS]),J.texParameteri(f,J.TEXTURE_WRAP_T,L0[k.wrapT]),f===J.TEXTURE_3D||f===J.TEXTURE_2D_ARRAY)J.texParameteri(f,J.TEXTURE_WRAP_R,L0[k.wrapR]);if(J.texParameteri(f,J.TEXTURE_MAG_FILTER,C0[k.magFilter]),J.texParameteri(f,J.TEXTURE_MIN_FILTER,C0[k.minFilter]),k.compareFunction)J.texParameteri(f,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(f,J.TEXTURE_COMPARE_FUNC,i0[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===LJ)return;if(k.minFilter!==eJ&&k.minFilter!==_J)return;if(k.type===T6&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||Z.get(k).__currentAnisotropy){let s=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(f,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,$.getMaxAnisotropy())),Z.get(k).__currentAnisotropy=k.anisotropy}}}function Y0(f,k){let s=!1;if(f.__webglInit===void 0)f.__webglInit=!0,k.addEventListener("dispose",C);let G0=k.source,D0=E.get(G0);if(D0===void 0)D0={},E.set(G0,D0);let X0=u(k);if(X0!==f.__cacheKey){if(D0[X0]===void 0)D0[X0]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,s=!0;D0[X0].usedTimes++;let m0=D0[f.__cacheKey];if(m0!==void 0){if(D0[f.__cacheKey].usedTimes--,m0.usedTimes===0)B(k)}f.__cacheKey=X0,f.__webglTexture=D0[X0].texture}return s}function _0(f,k,s){let G0=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)G0=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)G0=J.TEXTURE_3D;let D0=Y0(f,k),X0=k.source;K.bindTexture(G0,f.__webglTexture,J.TEXTURE0+s);let m0=Z.get(X0);if(X0.version!==m0.__version||D0===!0){K.activeTexture(J.TEXTURE0+s);let j0=C8.getPrimaries(C8.workingColorSpace),y0=k.colorSpace===p6?null:C8.getPrimaries(k.colorSpace),W8=k.colorSpace===p6||j0===y0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,W8);let g=R(k.image,!1,$.maxTextureSize);g=f0(k,g);let R0=W.convert(k.format,k.colorSpace),z0=W.convert(k.type),B0=F(k.internalFormat,R0,z0,k.colorSpace,k.isVideoTexture);a0(G0,k);let q0,V0=k.mipmaps,O0=k.isVideoTexture!==!0,o0=m0.__version===void 0||D0===!0,x=X0.dataReady,H0=_(k,g);if(k.isDepthTexture){if(B0=A(k.format===K7,k.type),o0)if(O0)K.texStorage2D(J.TEXTURE_2D,1,B0,g.width,g.height);else K.texImage2D(J.TEXTURE_2D,0,B0,g.width,g.height,0,R0,z0,null)}else if(k.isDataTexture)if(V0.length>0){if(O0&&o0)K.texStorage2D(J.TEXTURE_2D,H0,B0,V0[0].width,V0[0].height);for(let K0=0,r=V0.length;K0<r;K0++)if(q0=V0[K0],O0){if(x)K.texSubImage2D(J.TEXTURE_2D,K0,0,0,q0.width,q0.height,R0,z0,q0.data)}else K.texImage2D(J.TEXTURE_2D,K0,B0,q0.width,q0.height,0,R0,z0,q0.data);k.generateMipmaps=!1}else if(O0){if(o0)K.texStorage2D(J.TEXTURE_2D,H0,B0,g.width,g.height);if(x)K.texSubImage2D(J.TEXTURE_2D,0,0,0,g.width,g.height,R0,z0,g.data)}else K.texImage2D(J.TEXTURE_2D,0,B0,g.width,g.height,0,R0,z0,g.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(O0&&o0)K.texStorage3D(J.TEXTURE_2D_ARRAY,H0,B0,V0[0].width,V0[0].height,g.depth);for(let K0=0,r=V0.length;K0<r;K0++)if(q0=V0[K0],k.format!==n9)if(R0!==null)if(O0){if(x)if(k.layerUpdates.size>0){let M0=gZ(q0.width,q0.height,k.format,k.type);for(let T0 of k.layerUpdates){let Z8=q0.data.subarray(T0*M0/q0.data.BYTES_PER_ELEMENT,(T0+1)*M0/q0.data.BYTES_PER_ELEMENT);K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,T0,q0.width,q0.height,1,R0,Z8)}k.clearLayerUpdates()}else K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,q0.width,q0.height,g.depth,R0,q0.data)}else K.compressedTexImage3D(J.TEXTURE_2D_ARRAY,K0,B0,q0.width,q0.height,g.depth,0,q0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(O0){if(x)K.texSubImage3D(J.TEXTURE_2D_ARRAY,K0,0,0,0,q0.width,q0.height,g.depth,R0,z0,q0.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,K0,B0,q0.width,q0.height,g.depth,0,R0,z0,q0.data)}else{if(O0&&o0)K.texStorage2D(J.TEXTURE_2D,H0,B0,V0[0].width,V0[0].height);for(let K0=0,r=V0.length;K0<r;K0++)if(q0=V0[K0],k.format!==n9)if(R0!==null)if(O0){if(x)K.compressedTexSubImage2D(J.TEXTURE_2D,K0,0,0,q0.width,q0.height,R0,q0.data)}else K.compressedTexImage2D(J.TEXTURE_2D,K0,B0,q0.width,q0.height,0,q0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(O0){if(x)K.texSubImage2D(J.TEXTURE_2D,K0,0,0,q0.width,q0.height,R0,z0,q0.data)}else K.texImage2D(J.TEXTURE_2D,K0,B0,q0.width,q0.height,0,R0,z0,q0.data)}else if(k.isDataArrayTexture)if(O0){if(o0)K.texStorage3D(J.TEXTURE_2D_ARRAY,H0,B0,g.width,g.height,g.depth);if(x)if(k.layerUpdates.size>0){let K0=gZ(g.width,g.height,k.format,k.type);for(let r of k.layerUpdates){let M0=g.data.subarray(r*K0/g.data.BYTES_PER_ELEMENT,(r+1)*K0/g.data.BYTES_PER_ELEMENT);K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,r,g.width,g.height,1,R0,z0,M0)}k.clearLayerUpdates()}else K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,g.width,g.height,g.depth,R0,z0,g.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,0,B0,g.width,g.height,g.depth,0,R0,z0,g.data);else if(k.isData3DTexture)if(O0){if(o0)K.texStorage3D(J.TEXTURE_3D,H0,B0,g.width,g.height,g.depth);if(x)K.texSubImage3D(J.TEXTURE_3D,0,0,0,0,g.width,g.height,g.depth,R0,z0,g.data)}else K.texImage3D(J.TEXTURE_3D,0,B0,g.width,g.height,g.depth,0,R0,z0,g.data);else if(k.isFramebufferTexture){if(o0)if(O0)K.texStorage2D(J.TEXTURE_2D,H0,B0,g.width,g.height);else{let{width:K0,height:r}=g;for(let M0=0;M0<H0;M0++)K.texImage2D(J.TEXTURE_2D,M0,B0,K0,r,0,R0,z0,null),K0>>=1,r>>=1}}else if(V0.length>0){if(O0&&o0){let K0=$0(V0[0]);K.texStorage2D(J.TEXTURE_2D,H0,B0,K0.width,K0.height)}for(let K0=0,r=V0.length;K0<r;K0++)if(q0=V0[K0],O0){if(x)K.texSubImage2D(J.TEXTURE_2D,K0,0,0,R0,z0,q0)}else K.texImage2D(J.TEXTURE_2D,K0,B0,R0,z0,q0);k.generateMipmaps=!1}else if(O0){if(o0){let K0=$0(g);K.texStorage2D(J.TEXTURE_2D,H0,B0,K0.width,K0.height)}if(x)K.texSubImage2D(J.TEXTURE_2D,0,0,0,R0,z0,g)}else K.texImage2D(J.TEXTURE_2D,0,B0,R0,z0,g);if(G(k))D(G0);if(m0.__version=X0.version,k.onUpdate)k.onUpdate(k)}f.__version=k.version}function S0(f,k,s){if(k.image.length!==6)return;let G0=Y0(f,k),D0=k.source;K.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+s);let X0=Z.get(D0);if(D0.version!==X0.__version||G0===!0){K.activeTexture(J.TEXTURE0+s);let m0=C8.getPrimaries(C8.workingColorSpace),j0=k.colorSpace===p6?null:C8.getPrimaries(k.colorSpace),y0=k.colorSpace===p6||m0===j0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,y0);let W8=k.isCompressedTexture||k.image[0].isCompressedTexture,g=k.image[0]&&k.image[0].isDataTexture,R0=[];for(let r=0;r<6;r++){if(!W8&&!g)R0[r]=R(k.image[r],!0,$.maxCubemapSize);else R0[r]=g?k.image[r].image:k.image[r];R0[r]=f0(k,R0[r])}let z0=R0[0],B0=W.convert(k.format,k.colorSpace),q0=W.convert(k.type),V0=F(k.internalFormat,B0,q0,k.colorSpace),O0=k.isVideoTexture!==!0,o0=X0.__version===void 0||G0===!0,x=D0.dataReady,H0=_(k,z0);a0(J.TEXTURE_CUBE_MAP,k);let K0;if(W8){if(O0&&o0)K.texStorage2D(J.TEXTURE_CUBE_MAP,H0,V0,z0.width,z0.height);for(let r=0;r<6;r++){K0=R0[r].mipmaps;for(let M0=0;M0<K0.length;M0++){let T0=K0[M0];if(k.format!==n9)if(B0!==null)if(O0){if(x)K.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0,0,0,T0.width,T0.height,B0,T0.data)}else K.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0,V0,T0.width,T0.height,0,T0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(O0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0,0,0,T0.width,T0.height,B0,q0,T0.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0,V0,T0.width,T0.height,0,B0,q0,T0.data)}}}else{if(K0=k.mipmaps,O0&&o0){if(K0.length>0)H0++;let r=$0(R0[0]);K.texStorage2D(J.TEXTURE_CUBE_MAP,H0,V0,r.width,r.height)}for(let r=0;r<6;r++)if(g){if(O0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,0,0,R0[r].width,R0[r].height,B0,q0,R0[r].data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,V0,R0[r].width,R0[r].height,0,B0,q0,R0[r].data);for(let M0=0;M0<K0.length;M0++){let Z8=K0[M0].image[r].image;if(O0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0+1,0,0,Z8.width,Z8.height,B0,q0,Z8.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0+1,V0,Z8.width,Z8.height,0,B0,q0,Z8.data)}}else{if(O0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,0,0,B0,q0,R0[r])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,V0,B0,q0,R0[r]);for(let M0=0;M0<K0.length;M0++){let T0=K0[M0];if(O0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0+1,0,0,B0,q0,T0.image[r])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+r,M0+1,V0,B0,q0,T0.image[r])}}}if(G(k))D(J.TEXTURE_CUBE_MAP);if(X0.__version=D0.version,k.onUpdate)k.onUpdate(k)}f.__version=k.version}function g0(f,k,s,G0,D0,X0){let m0=W.convert(s.format,s.colorSpace),j0=W.convert(s.type),y0=F(s.internalFormat,m0,j0,s.colorSpace),W8=Z.get(k),g=Z.get(s);if(g.__renderTarget=k,!W8.__hasExternalTextures){let R0=Math.max(1,k.width>>X0),z0=Math.max(1,k.height>>X0);if(D0===J.TEXTURE_3D||D0===J.TEXTURE_2D_ARRAY)K.texImage3D(D0,X0,y0,R0,z0,k.depth,0,m0,j0,null);else K.texImage2D(D0,X0,y0,R0,z0,0,m0,j0,null)}if(K.bindFramebuffer(J.FRAMEBUFFER,f),P0(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,D0,g.__webglTexture,0,$8(k));else if(D0===J.TEXTURE_2D||D0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&D0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,G0,D0,g.__webglTexture,X0);K.bindFramebuffer(J.FRAMEBUFFER,null)}function k0(f,k,s){if(J.bindRenderbuffer(J.RENDERBUFFER,f),k.depthBuffer){let G0=k.depthTexture,D0=G0&&G0.isDepthTexture?G0.type:null,X0=A(k.stencilBuffer,D0),m0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,j0=$8(k);if(P0(k))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,j0,X0,k.width,k.height);else if(s)J.renderbufferStorageMultisample(J.RENDERBUFFER,j0,X0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,m0,J.RENDERBUFFER,f)}else{let G0=k.textures;for(let D0=0;D0<G0.length;D0++){let X0=G0[D0],m0=W.convert(X0.format,X0.colorSpace),j0=W.convert(X0.type),y0=F(X0.internalFormat,m0,j0,X0.colorSpace),W8=$8(k);if(s&&P0(k)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,W8,y0,k.width,k.height);else if(P0(k))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,W8,y0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,y0,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function s0(f,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(K.bindFramebuffer(J.FRAMEBUFFER,f),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G0=Z.get(k.depthTexture);if(G0.__renderTarget=k,!G0.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0;n(k.depthTexture,0);let D0=G0.__webglTexture,X0=$8(k);if(k.depthTexture.format===UQ)if(P0(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,D0,0,X0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,D0,0);else if(k.depthTexture.format===K7)if(P0(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,D0,0,X0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,D0,0);else throw new Error("Unknown depthTexture format")}function t0(f){let k=Z.get(f),s=f.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==f.depthTexture){let G0=f.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(G0){let D0=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,G0.removeEventListener("dispose",D0)};G0.addEventListener("dispose",D0),k.__depthDisposeCallback=D0}k.__boundDepthTexture=G0}if(f.depthTexture&&!k.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");s0(k.__webglFramebuffer,f)}else if(s){k.__webglDepthbuffer=[];for(let G0=0;G0<6;G0++)if(K.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[G0]),k.__webglDepthbuffer[G0]===void 0)k.__webglDepthbuffer[G0]=J.createRenderbuffer(),k0(k.__webglDepthbuffer[G0],f,!1);else{let D0=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=k.__webglDepthbuffer[G0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,X0)}}else if(K.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),k0(k.__webglDepthbuffer,f,!1);else{let G0=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,D0),J.framebufferRenderbuffer(J.FRAMEBUFFER,G0,J.RENDERBUFFER,D0)}K.bindFramebuffer(J.FRAMEBUFFER,null)}function K8(f,k,s){let G0=Z.get(f);if(k!==void 0)g0(G0.__webglFramebuffer,f,f.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(s!==void 0)t0(f)}function Q0(f){let k=f.texture,s=Z.get(f),G0=Z.get(k);f.addEventListener("dispose",P);let D0=f.textures,X0=f.isWebGLCubeRenderTarget===!0,m0=D0.length>1;if(!m0){if(G0.__webglTexture===void 0)G0.__webglTexture=J.createTexture();G0.__version=k.version,Y.memory.textures++}if(X0){s.__webglFramebuffer=[];for(let j0=0;j0<6;j0++)if(k.mipmaps&&k.mipmaps.length>0){s.__webglFramebuffer[j0]=[];for(let y0=0;y0<k.mipmaps.length;y0++)s.__webglFramebuffer[j0][y0]=J.createFramebuffer()}else s.__webglFramebuffer[j0]=J.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){s.__webglFramebuffer=[];for(let j0=0;j0<k.mipmaps.length;j0++)s.__webglFramebuffer[j0]=J.createFramebuffer()}else s.__webglFramebuffer=J.createFramebuffer();if(m0)for(let j0=0,y0=D0.length;j0<y0;j0++){let W8=Z.get(D0[j0]);if(W8.__webglTexture===void 0)W8.__webglTexture=J.createTexture(),Y.memory.textures++}if(f.samples>0&&P0(f)===!1){s.__webglMultisampledFramebuffer=J.createFramebuffer(),s.__webglColorRenderbuffer=[],K.bindFramebuffer(J.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let j0=0;j0<D0.length;j0++){let y0=D0[j0];s.__webglColorRenderbuffer[j0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,s.__webglColorRenderbuffer[j0]);let W8=W.convert(y0.format,y0.colorSpace),g=W.convert(y0.type),R0=F(y0.internalFormat,W8,g,y0.colorSpace,f.isXRRenderTarget===!0),z0=$8(f);J.renderbufferStorageMultisample(J.RENDERBUFFER,z0,R0,f.width,f.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+j0,J.RENDERBUFFER,s.__webglColorRenderbuffer[j0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),f.depthBuffer)s.__webglDepthRenderbuffer=J.createRenderbuffer(),k0(s.__webglDepthRenderbuffer,f,!0);K.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){K.bindTexture(J.TEXTURE_CUBE_MAP,G0.__webglTexture),a0(J.TEXTURE_CUBE_MAP,k);for(let j0=0;j0<6;j0++)if(k.mipmaps&&k.mipmaps.length>0)for(let y0=0;y0<k.mipmaps.length;y0++)g0(s.__webglFramebuffer[j0][y0],f,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,y0);else g0(s.__webglFramebuffer[j0],f,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,0);if(G(k))D(J.TEXTURE_CUBE_MAP);K.unbindTexture()}else if(m0){for(let j0=0,y0=D0.length;j0<y0;j0++){let W8=D0[j0],g=Z.get(W8);if(K.bindTexture(J.TEXTURE_2D,g.__webglTexture),a0(J.TEXTURE_2D,W8),g0(s.__webglFramebuffer,f,W8,J.COLOR_ATTACHMENT0+j0,J.TEXTURE_2D,0),G(W8))D(J.TEXTURE_2D)}K.unbindTexture()}else{let j0=J.TEXTURE_2D;if(f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)j0=f.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(K.bindTexture(j0,G0.__webglTexture),a0(j0,k),k.mipmaps&&k.mipmaps.length>0)for(let y0=0;y0<k.mipmaps.length;y0++)g0(s.__webglFramebuffer[y0],f,k,J.COLOR_ATTACHMENT0,j0,y0);else g0(s.__webglFramebuffer,f,k,J.COLOR_ATTACHMENT0,j0,0);if(G(k))D(j0);K.unbindTexture()}if(f.depthBuffer)t0(f)}function F0(f){let k=f.textures;for(let s=0,G0=k.length;s<G0;s++){let D0=k[s];if(G(D0)){let X0=L(f),m0=Z.get(D0).__webglTexture;K.bindTexture(X0,m0),D(X0),K.unbindTexture()}}}let j=[],p0=[];function e0(f){if(f.samples>0){if(P0(f)===!1){let{textures:k,width:s,height:G0}=f,D0=J.COLOR_BUFFER_BIT,X0=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,m0=Z.get(f),j0=k.length>1;if(j0)for(let y0=0;y0<k.length;y0++)K.bindFramebuffer(J.FRAMEBUFFER,m0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+y0,J.RENDERBUFFER,null),K.bindFramebuffer(J.FRAMEBUFFER,m0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+y0,J.TEXTURE_2D,null,0);K.bindFramebuffer(J.READ_FRAMEBUFFER,m0.__webglMultisampledFramebuffer),K.bindFramebuffer(J.DRAW_FRAMEBUFFER,m0.__webglFramebuffer);for(let y0=0;y0<k.length;y0++){if(f.resolveDepthBuffer){if(f.depthBuffer)D0|=J.DEPTH_BUFFER_BIT;if(f.stencilBuffer&&f.resolveStencilBuffer)D0|=J.STENCIL_BUFFER_BIT}if(j0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,m0.__webglColorRenderbuffer[y0]);let W8=Z.get(k[y0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,W8,0)}if(J.blitFramebuffer(0,0,s,G0,0,0,s,G0,D0,J.NEAREST),X===!0){if(j.length=0,p0.length=0,j.push(J.COLOR_ATTACHMENT0+y0),f.depthBuffer&&f.resolveDepthBuffer===!1)j.push(X0),p0.push(X0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,p0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,j)}}if(K.bindFramebuffer(J.READ_FRAMEBUFFER,null),K.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),j0)for(let y0=0;y0<k.length;y0++){K.bindFramebuffer(J.FRAMEBUFFER,m0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+y0,J.RENDERBUFFER,m0.__webglColorRenderbuffer[y0]);let W8=Z.get(k[y0]).__webglTexture;K.bindFramebuffer(J.FRAMEBUFFER,m0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+y0,J.TEXTURE_2D,W8,0)}K.bindFramebuffer(J.DRAW_FRAMEBUFFER,m0.__webglMultisampledFramebuffer)}else if(f.depthBuffer&&f.resolveDepthBuffer===!1&&X){let k=f.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function $8(f){return Math.min($.maxSamples,f.samples)}function P0(f){let k=Z.get(f);return f.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function E8(f){let k=Y.render.frame;if(N.get(f)!==k)N.set(f,k),f.update()}function f0(f,k){let{colorSpace:s,format:G0,type:D0}=f;if(f.isCompressedTexture===!0||f.isVideoTexture===!0)return k;if(s!==Z7&&s!==p6)if(C8.getTransfer(s)===b8){if(G0!==n9||D0!==P6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",s);return k}function $0(f){if(typeof HTMLImageElement!=="undefined"&&f instanceof HTMLImageElement)q.width=f.naturalWidth||f.width,q.height=f.naturalHeight||f.height;else if(typeof VideoFrame!=="undefined"&&f instanceof VideoFrame)q.width=f.displayWidth,q.height=f.displayHeight;else q.width=f.width,q.height=f.height;return q}this.allocateTextureUnit=b,this.resetTextureUnits=c,this.setTexture2D=n,this.setTexture2DArray=e,this.setTexture3D=S,this.setTextureCube=p,this.rebindTextures=K8,this.setupRenderTarget=Q0,this.updateRenderTargetMipmap=F0,this.updateMultisampleRenderTarget=e0,this.setupDepthRenderbuffer=t0,this.setupFrameBufferTexture=g0,this.useMultisampledRTT=P0}function Lq(J,Q){function K(Z,$=p6){let W,Y=C8.getTransfer($);if(Z===P6)return J.UNSIGNED_BYTE;if(Z===PK)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===TK)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===OW)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===DW)return J.BYTE;if(Z===VW)return J.SHORT;if(Z===J7)return J.UNSIGNED_SHORT;if(Z===kK)return J.INT;if(Z===BJ)return J.UNSIGNED_INT;if(Z===T6)return J.FLOAT;if(Z===Q7)return J.HALF_FLOAT;if(Z===FW)return J.ALPHA;if(Z===RW)return J.RGB;if(Z===n9)return J.RGBA;if(Z===LW)return J.LUMINANCE;if(Z===_W)return J.LUMINANCE_ALPHA;if(Z===UQ)return J.DEPTH_COMPONENT;if(Z===K7)return J.DEPTH_STENCIL;if(Z===BW)return J.RED;if(Z===wK)return J.RED_INTEGER;if(Z===IW)return J.RG;if(Z===zK)return J.RG_INTEGER;if(Z===SK)return J.RGBA_INTEGER;if(Z===YQ||Z===XQ||Z===HQ||Z===qQ)if(Y===b8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===YQ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===XQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===HQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===qQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===YQ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===XQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===HQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===qQ)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===jK||Z===vK||Z===fK||Z===yK)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===jK)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===vK)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===fK)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===yK)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===bK||Z===hK||Z===xK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===bK||Z===hK)return Y===b8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===xK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===gK||Z===pK||Z===mK||Z===uK||Z===lK||Z===dK||Z===cK||Z===nK||Z===sK||Z===iK||Z===oK||Z===aK||Z===rK||Z===tK)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===gK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===pK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===mK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===uK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===lK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===dK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===cK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===nK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===sK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===iK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===oK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===aK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===rK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===tK)return Y===b8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===NQ||Z===eK||Z===JZ)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===NQ)return Y===b8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===eK)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===JZ)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===AW||Z===QZ||Z===KZ||Z===ZZ)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===NQ)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===QZ)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===KZ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===ZZ)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===IJ)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:K}}var _q={type:"move"};class hQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new U0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new U0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new U0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let K of J.hand.values())this._getHandJoint(Q,K)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,K){let Z=null,$=null,W=null,Y=this._targetRay,U=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){W=!0;for(let O of J.hand.values()){let R=Q.getJointPose(O,K),G=this._getHandJoint(X,O);if(R!==null)G.matrix.fromArray(R.transform.matrix),G.matrix.decompose(G.position,G.rotation,G.scale),G.matrixWorldNeedsUpdate=!0,G.jointRadius=R.radius;G.visible=R!==null}let q=X.joints["index-finger-tip"],N=X.joints["thumb-tip"],H=q.position.distanceTo(N.position),E=0.02,V=0.005;if(X.inputState.pinching&&H>E+V)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&H<=E-V)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if($=Q.getPose(J.gripSpace,K),$!==null){if(U.matrix.fromArray($.transform.matrix),U.matrix.decompose(U.position,U.rotation,U.scale),U.matrixWorldNeedsUpdate=!0,$.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy($.linearVelocity);else U.hasLinearVelocity=!1;if($.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy($.angularVelocity);else U.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,K),Z===null&&$!==null)Z=$;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(_q)}}}if(Y!==null)Y.visible=Z!==null;if(U!==null)U.visible=$!==null;if(X!==null)X.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let K=new U0;K.matrixAutoUpdate=!1,K.visible=!1,J.joints[Q.jointName]=K,J.add(K)}return J.joints[Q.jointName]}}var Bq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iq=`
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

}`;class MU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,K){if(this.texture===null){let Z=new U9,$=J.properties.get(Z);if($.__webglTexture=Q.texture,Q.depthNear!==K.depthNear||Q.depthFar!==K.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,K=new S9({vertexShader:Bq,fragmentShader:Iq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new z(new u9(20,20),K)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class CU extends w6{constructor(J,Q){super();let K=this,Z=null,$=1,W=null,Y="local-floor",U=1,X=null,q=null,N=null,H=null,E=null,V=null,O=new MU,R=Q.getContextAttributes(),G=null,D=null,L=[],F=[],A=new l0,_=null,C=new E9;C.viewport=new S8;let P=new E9;P.viewport=new S8;let v=[C,P],B=new bZ,M=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y0){let _0=L[Y0];if(_0===void 0)_0=new hQ,L[Y0]=_0;return _0.getTargetRaySpace()},this.getControllerGrip=function(Y0){let _0=L[Y0];if(_0===void 0)_0=new hQ,L[Y0]=_0;return _0.getGripSpace()},this.getHand=function(Y0){let _0=L[Y0];if(_0===void 0)_0=new hQ,L[Y0]=_0;return _0.getHandSpace()};function c(Y0){let _0=F.indexOf(Y0.inputSource);if(_0===-1)return;let S0=L[_0];if(S0!==void 0)S0.update(Y0.inputSource,Y0.frame,X||W),S0.dispatchEvent({type:Y0.type,data:Y0.inputSource})}function b(){Z.removeEventListener("select",c),Z.removeEventListener("selectstart",c),Z.removeEventListener("selectend",c),Z.removeEventListener("squeeze",c),Z.removeEventListener("squeezestart",c),Z.removeEventListener("squeezeend",c),Z.removeEventListener("end",b),Z.removeEventListener("inputsourceschange",u);for(let Y0=0;Y0<L.length;Y0++){let _0=F[Y0];if(_0===null)continue;F[Y0]=null,L[Y0].disconnect(_0)}M=null,y=null,O.reset(),J.setRenderTarget(G),E=null,H=null,N=null,Z=null,D=null,a0.stop(),K.isPresenting=!1,J.setPixelRatio(_),J.setSize(A.width,A.height,!1),K.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y0){if($=Y0,K.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y0){if(Y=Y0,K.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||W},this.setReferenceSpace=function(Y0){X=Y0},this.getBaseLayer=function(){return H!==null?H:E},this.getBinding=function(){return N},this.getFrame=function(){return V},this.getSession=function(){return Z},this.setSession=async function(Y0){if(Z=Y0,Z!==null){if(G=J.getRenderTarget(),Z.addEventListener("select",c),Z.addEventListener("selectstart",c),Z.addEventListener("selectend",c),Z.addEventListener("squeeze",c),Z.addEventListener("squeezestart",c),Z.addEventListener("squeezeend",c),Z.addEventListener("end",b),Z.addEventListener("inputsourceschange",u),R.xrCompatible!==!0)await Q.makeXRCompatible();if(_=J.getPixelRatio(),J.getSize(A),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let S0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:$};E=new XRWebGLLayer(Z,Q,S0),Z.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new Y6(E.framebufferWidth,E.framebufferHeight,{format:n9,type:P6,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let S0=null,g0=null,k0=null;if(R.depth)k0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,S0=R.stencil?K7:UQ,g0=R.stencil?IJ:BJ;let s0={colorFormat:Q.RGBA8,depthFormat:k0,scaleFactor:$};N=new XRWebGLBinding(Z,Q),H=N.createProjectionLayer(s0),Z.updateRenderState({layers:[H]}),J.setPixelRatio(1),J.setSize(H.textureWidth,H.textureHeight,!1),D=new Y6(H.textureWidth,H.textureHeight,{format:n9,type:P6,depthTexture:new BQ(H.textureWidth,H.textureHeight,g0,void 0,void 0,void 0,void 0,void 0,void 0,S0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:H.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(U),X=null,W=await Z.requestReferenceSpace(Y),a0.setContext(Z),a0.start(),K.isPresenting=!0,K.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return O.getDepthTexture()};function u(Y0){for(let _0=0;_0<Y0.removed.length;_0++){let S0=Y0.removed[_0],g0=F.indexOf(S0);if(g0>=0)F[g0]=null,L[g0].disconnect(S0)}for(let _0=0;_0<Y0.added.length;_0++){let S0=Y0.added[_0],g0=F.indexOf(S0);if(g0===-1){for(let s0=0;s0<L.length;s0++)if(s0>=F.length){F.push(S0),g0=s0;break}else if(F[s0]===null){F[s0]=S0,g0=s0;break}if(g0===-1)break}let k0=L[g0];if(k0)k0.connect(S0)}}let n=new w,e=new w;function S(Y0,_0,S0){n.setFromMatrixPosition(_0.matrixWorld),e.setFromMatrixPosition(S0.matrixWorld);let g0=n.distanceTo(e),k0=_0.projectionMatrix.elements,s0=S0.projectionMatrix.elements,t0=k0[14]/(k0[10]-1),K8=k0[14]/(k0[10]+1),Q0=(k0[9]+1)/k0[5],F0=(k0[9]-1)/k0[5],j=(k0[8]-1)/k0[0],p0=(s0[8]+1)/s0[0],e0=t0*j,$8=t0*p0,P0=g0/(-j+p0),E8=P0*-j;if(_0.matrixWorld.decompose(Y0.position,Y0.quaternion,Y0.scale),Y0.translateX(E8),Y0.translateZ(P0),Y0.matrixWorld.compose(Y0.position,Y0.quaternion,Y0.scale),Y0.matrixWorldInverse.copy(Y0.matrixWorld).invert(),k0[10]===-1)Y0.projectionMatrix.copy(_0.projectionMatrix),Y0.projectionMatrixInverse.copy(_0.projectionMatrixInverse);else{let f0=t0+P0,$0=K8+P0,f=e0-E8,k=$8+(g0-E8),s=Q0*K8/$0*f0,G0=F0*K8/$0*f0;Y0.projectionMatrix.makePerspective(f,k,s,G0,f0,$0),Y0.projectionMatrixInverse.copy(Y0.projectionMatrix).invert()}}function p(Y0,_0){if(_0===null)Y0.matrixWorld.copy(Y0.matrix);else Y0.matrixWorld.multiplyMatrices(_0.matrixWorld,Y0.matrix);Y0.matrixWorldInverse.copy(Y0.matrixWorld).invert()}this.updateCamera=function(Y0){if(Z===null)return;let{near:_0,far:S0}=Y0;if(O.texture!==null){if(O.depthNear>0)_0=O.depthNear;if(O.depthFar>0)S0=O.depthFar}if(B.near=P.near=C.near=_0,B.far=P.far=C.far=S0,M!==B.near||y!==B.far)Z.updateRenderState({depthNear:B.near,depthFar:B.far}),M=B.near,y=B.far;C.layers.mask=Y0.layers.mask|2,P.layers.mask=Y0.layers.mask|4,B.layers.mask=C.layers.mask|P.layers.mask;let g0=Y0.parent,k0=B.cameras;p(B,g0);for(let s0=0;s0<k0.length;s0++)p(k0[s0],g0);if(k0.length===2)S(B,C,P);else B.projectionMatrix.copy(C.projectionMatrix);L0(Y0,B,g0)};function L0(Y0,_0,S0){if(S0===null)Y0.matrix.copy(_0.matrixWorld);else Y0.matrix.copy(S0.matrixWorld),Y0.matrix.invert(),Y0.matrix.multiply(_0.matrixWorld);if(Y0.matrix.decompose(Y0.position,Y0.quaternion,Y0.scale),Y0.updateMatrixWorld(!0),Y0.projectionMatrix.copy(_0.projectionMatrix),Y0.projectionMatrixInverse.copy(_0.projectionMatrixInverse),Y0.isPerspectiveCamera)Y0.fov=DJ*2*Math.atan(1/Y0.projectionMatrix.elements[5]),Y0.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(H===null&&E===null)return;return U},this.setFoveation=function(Y0){if(U=Y0,H!==null)H.fixedFoveation=Y0;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=Y0},this.hasDepthSensing=function(){return O.texture!==null},this.getDepthSensingMesh=function(){return O.getMesh(B)};let C0=null;function i0(Y0,_0){if(q=_0.getViewerPose(X||W),V=_0,q!==null){let S0=q.views;if(E!==null)J.setRenderTargetFramebuffer(D,E.framebuffer),J.setRenderTarget(D);let g0=!1;if(S0.length!==B.cameras.length)B.cameras.length=0,g0=!0;for(let s0=0;s0<S0.length;s0++){let t0=S0[s0],K8=null;if(E!==null)K8=E.getViewport(t0);else{let F0=N.getViewSubImage(H,t0);if(K8=F0.viewport,s0===0)J.setRenderTargetTextures(D,F0.colorTexture,H.ignoreDepthValues?void 0:F0.depthStencilTexture),J.setRenderTarget(D)}let Q0=v[s0];if(Q0===void 0)Q0=new E9,Q0.layers.enable(s0),Q0.viewport=new S8,v[s0]=Q0;if(Q0.matrix.fromArray(t0.transform.matrix),Q0.matrix.decompose(Q0.position,Q0.quaternion,Q0.scale),Q0.projectionMatrix.fromArray(t0.projectionMatrix),Q0.projectionMatrixInverse.copy(Q0.projectionMatrix).invert(),Q0.viewport.set(K8.x,K8.y,K8.width,K8.height),s0===0)B.matrix.copy(Q0.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(g0===!0)B.cameras.push(Q0)}let k0=Z.enabledFeatures;if(k0&&k0.includes("depth-sensing")){let s0=N.getDepthInformation(S0[0]);if(s0&&s0.isValid&&s0.texture)O.init(J,s0,Z.renderState)}}for(let S0=0;S0<L.length;S0++){let g0=F[S0],k0=L[S0];if(g0!==null&&k0!==void 0)k0.update(g0,_0,X||W)}if(C0)C0(Y0,_0);if(_0.detectedPlanes)K.dispatchEvent({type:"planesdetected",data:_0});V=null}let a0=new DU;a0.setAnimationLoop(i0),this.setAnimationLoop=function(Y0){C0=Y0},this.dispose=function(){}}}var i6=new p9,Aq=new w8;function Mq(J,Q){function K(G,D){if(G.matrixAutoUpdate===!0)G.updateMatrix();D.value.copy(G.matrix)}function Z(G,D){if(D.color.getRGB(G.fogColor.value,EZ(J)),D.isFog)G.fogNear.value=D.near,G.fogFar.value=D.far;else if(D.isFogExp2)G.fogDensity.value=D.density}function $(G,D,L,F,A){if(D.isMeshBasicMaterial)W(G,D);else if(D.isMeshLambertMaterial)W(G,D);else if(D.isMeshToonMaterial)W(G,D),H(G,D);else if(D.isMeshPhongMaterial)W(G,D),N(G,D);else if(D.isMeshStandardMaterial){if(W(G,D),E(G,D),D.isMeshPhysicalMaterial)V(G,D,A)}else if(D.isMeshMatcapMaterial)W(G,D),O(G,D);else if(D.isMeshDepthMaterial)W(G,D);else if(D.isMeshDistanceMaterial)W(G,D),R(G,D);else if(D.isMeshNormalMaterial)W(G,D);else if(D.isLineBasicMaterial){if(Y(G,D),D.isLineDashedMaterial)U(G,D)}else if(D.isPointsMaterial)X(G,D,L,F);else if(D.isSpriteMaterial)q(G,D);else if(D.isShadowMaterial)G.color.value.copy(D.color),G.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(G,D){if(G.opacity.value=D.opacity,D.color)G.diffuse.value.copy(D.color);if(D.emissive)G.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)G.map.value=D.map,K(D.map,G.mapTransform);if(D.alphaMap)G.alphaMap.value=D.alphaMap,K(D.alphaMap,G.alphaMapTransform);if(D.bumpMap){if(G.bumpMap.value=D.bumpMap,K(D.bumpMap,G.bumpMapTransform),G.bumpScale.value=D.bumpScale,D.side===G9)G.bumpScale.value*=-1}if(D.normalMap){if(G.normalMap.value=D.normalMap,K(D.normalMap,G.normalMapTransform),G.normalScale.value.copy(D.normalScale),D.side===G9)G.normalScale.value.negate()}if(D.displacementMap)G.displacementMap.value=D.displacementMap,K(D.displacementMap,G.displacementMapTransform),G.displacementScale.value=D.displacementScale,G.displacementBias.value=D.displacementBias;if(D.emissiveMap)G.emissiveMap.value=D.emissiveMap,K(D.emissiveMap,G.emissiveMapTransform);if(D.specularMap)G.specularMap.value=D.specularMap,K(D.specularMap,G.specularMapTransform);if(D.alphaTest>0)G.alphaTest.value=D.alphaTest;let L=Q.get(D),F=L.envMap,A=L.envMapRotation;if(F){if(G.envMap.value=F,i6.copy(A),i6.x*=-1,i6.y*=-1,i6.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1)i6.y*=-1,i6.z*=-1;G.envMapRotation.value.setFromMatrix4(Aq.makeRotationFromEuler(i6)),G.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,G.reflectivity.value=D.reflectivity,G.ior.value=D.ior,G.refractionRatio.value=D.refractionRatio}if(D.lightMap)G.lightMap.value=D.lightMap,G.lightMapIntensity.value=D.lightMapIntensity,K(D.lightMap,G.lightMapTransform);if(D.aoMap)G.aoMap.value=D.aoMap,G.aoMapIntensity.value=D.aoMapIntensity,K(D.aoMap,G.aoMapTransform)}function Y(G,D){if(G.diffuse.value.copy(D.color),G.opacity.value=D.opacity,D.map)G.map.value=D.map,K(D.map,G.mapTransform)}function U(G,D){G.dashSize.value=D.dashSize,G.totalSize.value=D.dashSize+D.gapSize,G.scale.value=D.scale}function X(G,D,L,F){if(G.diffuse.value.copy(D.color),G.opacity.value=D.opacity,G.size.value=D.size*L,G.scale.value=F*0.5,D.map)G.map.value=D.map,K(D.map,G.uvTransform);if(D.alphaMap)G.alphaMap.value=D.alphaMap,K(D.alphaMap,G.alphaMapTransform);if(D.alphaTest>0)G.alphaTest.value=D.alphaTest}function q(G,D){if(G.diffuse.value.copy(D.color),G.opacity.value=D.opacity,G.rotation.value=D.rotation,D.map)G.map.value=D.map,K(D.map,G.mapTransform);if(D.alphaMap)G.alphaMap.value=D.alphaMap,K(D.alphaMap,G.alphaMapTransform);if(D.alphaTest>0)G.alphaTest.value=D.alphaTest}function N(G,D){G.specular.value.copy(D.specular),G.shininess.value=Math.max(D.shininess,0.0001)}function H(G,D){if(D.gradientMap)G.gradientMap.value=D.gradientMap}function E(G,D){if(G.metalness.value=D.metalness,D.metalnessMap)G.metalnessMap.value=D.metalnessMap,K(D.metalnessMap,G.metalnessMapTransform);if(G.roughness.value=D.roughness,D.roughnessMap)G.roughnessMap.value=D.roughnessMap,K(D.roughnessMap,G.roughnessMapTransform);if(D.envMap)G.envMapIntensity.value=D.envMapIntensity}function V(G,D,L){if(G.ior.value=D.ior,D.sheen>0){if(G.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),G.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)G.sheenColorMap.value=D.sheenColorMap,K(D.sheenColorMap,G.sheenColorMapTransform);if(D.sheenRoughnessMap)G.sheenRoughnessMap.value=D.sheenRoughnessMap,K(D.sheenRoughnessMap,G.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(G.clearcoat.value=D.clearcoat,G.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)G.clearcoatMap.value=D.clearcoatMap,K(D.clearcoatMap,G.clearcoatMapTransform);if(D.clearcoatRoughnessMap)G.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,K(D.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(G.clearcoatNormalMap.value=D.clearcoatNormalMap,K(D.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===G9)G.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)G.dispersion.value=D.dispersion;if(D.iridescence>0){if(G.iridescence.value=D.iridescence,G.iridescenceIOR.value=D.iridescenceIOR,G.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],G.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)G.iridescenceMap.value=D.iridescenceMap,K(D.iridescenceMap,G.iridescenceMapTransform);if(D.iridescenceThicknessMap)G.iridescenceThicknessMap.value=D.iridescenceThicknessMap,K(D.iridescenceThicknessMap,G.iridescenceThicknessMapTransform)}if(D.transmission>0){if(G.transmission.value=D.transmission,G.transmissionSamplerMap.value=L.texture,G.transmissionSamplerSize.value.set(L.width,L.height),D.transmissionMap)G.transmissionMap.value=D.transmissionMap,K(D.transmissionMap,G.transmissionMapTransform);if(G.thickness.value=D.thickness,D.thicknessMap)G.thicknessMap.value=D.thicknessMap,K(D.thicknessMap,G.thicknessMapTransform);G.attenuationDistance.value=D.attenuationDistance,G.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(G.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)G.anisotropyMap.value=D.anisotropyMap,K(D.anisotropyMap,G.anisotropyMapTransform)}if(G.specularIntensity.value=D.specularIntensity,G.specularColor.value.copy(D.specularColor),D.specularColorMap)G.specularColorMap.value=D.specularColorMap,K(D.specularColorMap,G.specularColorMapTransform);if(D.specularIntensityMap)G.specularIntensityMap.value=D.specularIntensityMap,K(D.specularIntensityMap,G.specularIntensityMapTransform)}function O(G,D){if(D.matcap)G.matcap.value=D.matcap}function R(G,D){let L=Q.get(D).light;G.referencePosition.value.setFromMatrixPosition(L.matrixWorld),G.nearDistance.value=L.shadow.camera.near,G.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:$}}function Cq(J,Q,K,Z){let $={},W={},Y=[],U=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(L,F){let A=F.program;Z.uniformBlockBinding(L,A)}function q(L,F){let A=$[L.id];if(A===void 0)O(L),A=N(L),$[L.id]=A,L.addEventListener("dispose",G);let _=F.program;Z.updateUBOMapping(L,_);let C=Q.render.frame;if(W[L.id]!==C)E(L),W[L.id]=C}function N(L){let F=H();L.__bindingPointIndex=F;let A=J.createBuffer(),_=L.__size,C=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,A),J.bufferData(J.UNIFORM_BUFFER,_,C),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,F,A),A}function H(){for(let L=0;L<U;L++)if(Y.indexOf(L)===-1)return Y.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(L){let F=$[L.id],A=L.uniforms,_=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,F);for(let C=0,P=A.length;C<P;C++){let v=Array.isArray(A[C])?A[C]:[A[C]];for(let B=0,M=v.length;B<M;B++){let y=v[B];if(V(y,C,B,_)===!0){let c=y.__offset,b=Array.isArray(y.value)?y.value:[y.value],u=0;for(let n=0;n<b.length;n++){let e=b[n],S=R(e);if(typeof e==="number"||typeof e==="boolean")y.__data[0]=e,J.bufferSubData(J.UNIFORM_BUFFER,c+u,y.__data);else if(e.isMatrix3)y.__data[0]=e.elements[0],y.__data[1]=e.elements[1],y.__data[2]=e.elements[2],y.__data[3]=0,y.__data[4]=e.elements[3],y.__data[5]=e.elements[4],y.__data[6]=e.elements[5],y.__data[7]=0,y.__data[8]=e.elements[6],y.__data[9]=e.elements[7],y.__data[10]=e.elements[8],y.__data[11]=0;else e.toArray(y.__data,u),u+=S.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,c,y.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function V(L,F,A,_){let C=L.value,P=F+"_"+A;if(_[P]===void 0){if(typeof C==="number"||typeof C==="boolean")_[P]=C;else _[P]=C.clone();return!0}else{let v=_[P];if(typeof C==="number"||typeof C==="boolean"){if(v!==C)return _[P]=C,!0}else if(v.equals(C)===!1)return v.copy(C),!0}return!1}function O(L){let F=L.uniforms,A=0,_=16;for(let P=0,v=F.length;P<v;P++){let B=Array.isArray(F[P])?F[P]:[F[P]];for(let M=0,y=B.length;M<y;M++){let c=B[M],b=Array.isArray(c.value)?c.value:[c.value];for(let u=0,n=b.length;u<n;u++){let e=b[u],S=R(e),p=A%_,L0=p%S.boundary,C0=p+L0;if(A+=L0,C0!==0&&_-C0<S.storage)A+=_-C0;c.__data=new Float32Array(S.storage/Float32Array.BYTES_PER_ELEMENT),c.__offset=A,A+=S.storage}}}let C=A%_;if(C>0)A+=_-C;return L.__size=A,L.__cache={},this}function R(L){let F={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")F.boundary=4,F.storage=4;else if(L.isVector2)F.boundary=8,F.storage=8;else if(L.isVector3||L.isColor)F.boundary=16,F.storage=12;else if(L.isVector4)F.boundary=16,F.storage=16;else if(L.isMatrix3)F.boundary=48,F.storage=48;else if(L.isMatrix4)F.boundary=64,F.storage=64;else if(L.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L);return F}function G(L){let F=L.target;F.removeEventListener("dispose",G);let A=Y.indexOf(F.__bindingPointIndex);Y.splice(A,1),J.deleteBuffer($[F.id]),delete $[F.id],delete W[F.id]}function D(){for(let L in $)J.deleteBuffer($[L]);Y=[],$={},W={}}return{bind:X,update:q,dispose:D}}class oZ{constructor(J={}){let{canvas:Q=yW(),context:K=null,depth:Z=!0,stencil:$=!1,alpha:W=!1,antialias:Y=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:H=!1}=J;this.isWebGLRenderer=!0;let E;if(K!==null){if(typeof WebGLRenderingContext!=="undefined"&&K instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=K.getContextAttributes().alpha}else E=W;let V=new Uint32Array(4),O=new Int32Array(4),R=null,G=null,D=[],L=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=AJ,this.toneMapping=U6,this.toneMappingExposure=1;let F=this,A=!1,_=0,C=0,P=null,v=-1,B=null,M=new S8,y=new S8,c=null,b=new d0(0),u=0,n=Q.width,e=Q.height,S=1,p=null,L0=null,C0=new S8(0,0,n,e),i0=new S8(0,0,n,e),a0=!1,Y0=new U7,_0=!1,S0=!1;this.transmissionResolutionScale=1;let g0=new w8,k0=new w8,s0=new w,t0=new S8,K8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q0=!1;function F0(){return P===null?S:1}let j=K;function p0(T,l){return Q.getContext(T,l)}try{let T={alpha:!0,depth:Z,stencil:$,antialias:Y,premultipliedAlpha:U,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${v$}`);if(Q.addEventListener("webglcontextlost",K0,!1),Q.addEventListener("webglcontextrestored",r,!1),Q.addEventListener("webglcontextcreationerror",M0,!1),j===null){if(j=p0("webgl2",T),j===null)if(p0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let e0,$8,P0,E8,f0,$0,f,k,s,G0,D0,X0,m0,j0,y0,W8,g,R0,z0,B0,q0,V0,O0,o0;function x(){if(e0=new uH(j),e0.init(),V0=new Lq(j,e0),$8=new bH(j,e0,J,V0),P0=new Fq(j,e0),$8.reverseDepthBuffer&&H)P0.buffers.depth.setReversed(!0);E8=new cH(j),f0=new $q,$0=new Rq(j,e0,P0,f0,$8,V0,E8),f=new xH(F),k=new mH(F),s=new tY(j),O0=new fH(j,s),G0=new lH(j,s,E8,O0),D0=new sH(j,G0,s,E8),z0=new nH(j,$8,$0),W8=new hH(f0),X0=new Zq(F,f,k,e0,$8,O0,W8),m0=new Mq(F,f0),j0=new Uq,y0=new Eq(e0),R0=new vH(F,f,k,P0,D0,E,U),g=new Vq(F,D0,$8),o0=new Cq(j,E8,$8,P0),B0=new yH(j,e0,E8),q0=new dH(j,e0,E8),E8.programs=X0.programs,F.capabilities=$8,F.extensions=e0,F.properties=f0,F.renderLists=j0,F.shadowMap=g,F.state=P0,F.info=E8}x();let H0=new CU(F,j);this.xr=H0,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let T=e0.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=e0.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return S},this.setPixelRatio=function(T){if(T===void 0)return;S=T,this.setSize(n,e,!1)},this.getSize=function(T){return T.set(n,e)},this.setSize=function(T,l,t=!0){if(H0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(n=T,e=l,Q.width=Math.floor(T*S),Q.height=Math.floor(l*S),t===!0)Q.style.width=T+"px",Q.style.height=l+"px";this.setViewport(0,0,T,l)},this.getDrawingBufferSize=function(T){return T.set(n*S,e*S).floor()},this.setDrawingBufferSize=function(T,l,t){n=T,e=l,S=t,Q.width=Math.floor(T*t),Q.height=Math.floor(l*t),this.setViewport(0,0,T,l)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(C0)},this.setViewport=function(T,l,t,J0){if(T.isVector4)C0.set(T.x,T.y,T.z,T.w);else C0.set(T,l,t,J0);P0.viewport(M.copy(C0).multiplyScalar(S).round())},this.getScissor=function(T){return T.copy(i0)},this.setScissor=function(T,l,t,J0){if(T.isVector4)i0.set(T.x,T.y,T.z,T.w);else i0.set(T,l,t,J0);P0.scissor(y.copy(i0).multiplyScalar(S).round())},this.getScissorTest=function(){return a0},this.setScissorTest=function(T){P0.setScissorTest(a0=T)},this.setOpaqueSort=function(T){p=T},this.setTransparentSort=function(T){L0=T},this.getClearColor=function(T){return T.copy(R0.getClearColor())},this.setClearColor=function(){R0.setClearColor.apply(R0,arguments)},this.getClearAlpha=function(){return R0.getClearAlpha()},this.setClearAlpha=function(){R0.setClearAlpha.apply(R0,arguments)},this.clear=function(T=!0,l=!0,t=!0){let J0=0;if(T){let d=!1;if(P!==null){let A0=P.texture.format;d=A0===SK||A0===zK||A0===wK}if(d){let A0=P.texture.type,v0=A0===P6||A0===BJ||A0===J7||A0===IJ||A0===PK||A0===TK,u0=R0.getClearColor(),n0=R0.getClearAlpha(),Y8=u0.r,H8=u0.g,J8=u0.b;if(v0)V[0]=Y8,V[1]=H8,V[2]=J8,V[3]=n0,j.clearBufferuiv(j.COLOR,0,V);else O[0]=Y8,O[1]=H8,O[2]=J8,O[3]=n0,j.clearBufferiv(j.COLOR,0,O)}else J0|=j.COLOR_BUFFER_BIT}if(l)J0|=j.DEPTH_BUFFER_BIT;if(t)J0|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);j.clear(J0)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",K0,!1),Q.removeEventListener("webglcontextrestored",r,!1),Q.removeEventListener("webglcontextcreationerror",M0,!1),R0.dispose(),j0.dispose(),y0.dispose(),f0.dispose(),f.dispose(),k.dispose(),D0.dispose(),O0.dispose(),o0.dispose(),X0.dispose(),H0.dispose(),H0.removeEventListener("sessionstart",a),H0.removeEventListener("sessionend",g8),u8.stop()};function K0(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function r(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=E8.autoReset,l=g.enabled,t=g.autoUpdate,J0=g.needsUpdate,d=g.type;x(),E8.autoReset=T,g.enabled=l,g.autoUpdate=t,g.needsUpdate=J0,g.type=d}function M0(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function T0(T){let l=T.target;l.removeEventListener("dispose",T0),Z8(l)}function Z8(T){R8(T),f0.remove(T)}function R8(T){let l=f0.get(T).programs;if(l!==void 0){if(l.forEach(function(t){X0.releaseProgram(t)}),T.isShaderMaterial)X0.releaseShaderCache(T)}}this.renderBufferDirect=function(T,l,t,J0,d,A0){if(l===null)l=K8;let v0=d.isMesh&&d.matrixWorld.determinant()<0,u0=mQ(T,l,t,J0,d);P0.setMaterial(J0,v0);let n0=t.index,Y8=1;if(J0.wireframe===!0){if(n0=G0.getWireframeAttribute(t),n0===void 0)return;Y8=2}let H8=t.drawRange,J8=t.attributes.position,L8=H8.start*Y8,A8=(H8.start+H8.count)*Y8;if(A0!==null)L8=Math.max(L8,A0.start*Y8),A8=Math.min(A8,(A0.start+A0.count)*Y8);if(n0!==null)L8=Math.max(L8,0),A8=Math.min(A8,n0.count);else if(J8!==void 0&&J8!==null)L8=Math.max(L8,0),A8=Math.min(A8,J8.count);let n8=A8-L8;if(n8<0||n8===1/0)return;O0.setup(d,J0,u0,t,n0);let l8,I8=B0;if(n0!==null)l8=s.get(n0),I8=q0,I8.setIndex(l8);if(d.isMesh)if(J0.wireframe===!0)P0.setLineWidth(J0.wireframeLinewidth*F0()),I8.setMode(j.LINES);else I8.setMode(j.TRIANGLES);else if(d.isLine){let Q8=J0.linewidth;if(Q8===void 0)Q8=1;if(P0.setLineWidth(Q8*F0()),d.isLineSegments)I8.setMode(j.LINES);else if(d.isLineLoop)I8.setMode(j.LINE_LOOP);else I8.setMode(j.LINE_STRIP)}else if(d.isPoints)I8.setMode(j.POINTS);else if(d.isSprite)I8.setMode(j.TRIANGLES);if(d.isBatchedMesh)if(d._multiDrawInstances!==null)I8.renderMultiDrawInstances(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount,d._multiDrawInstances);else if(!e0.get("WEBGL_multi_draw")){let{_multiDrawStarts:Q8,_multiDrawCounts:p8,_multiDrawCount:M8}=d,F9=n0?s.get(n0).bytesPerElement:1,a9=f0.get(J0).currentProgram.getUniforms();for(let H9=0;H9<M8;H9++)a9.setValue(j,"_gl_DrawID",H9),I8.render(Q8[H9]/F9,p8[H9])}else I8.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)I8.renderInstances(L8,n8,d.count);else if(t.isInstancedBufferGeometry){let Q8=t._maxInstanceCount!==void 0?t._maxInstanceCount:1/0,p8=Math.min(t.instanceCount,Q8);I8.renderInstances(L8,n8,p8)}else I8.render(L8,n8)};function T8(T,l,t){if(T.transparent===!0&&T.side===h8&&T.forceSinglePass===!1)T.side=G9,T.needsUpdate=!0,d9(T,l,t),T.side=VJ,T.needsUpdate=!0,d9(T,l,t),T.side=h8;else d9(T,l,t)}this.compile=function(T,l,t=null){if(t===null)t=T;if(G=y0.get(t),G.init(l),L.push(G),t.traverseVisible(function(d){if(d.isLight&&d.layers.test(l.layers)){if(G.pushLight(d),d.castShadow)G.pushShadow(d)}}),T!==t)T.traverseVisible(function(d){if(d.isLight&&d.layers.test(l.layers)){if(G.pushLight(d),d.castShadow)G.pushShadow(d)}});G.setupLights();let J0=new Set;return T.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let A0=d.material;if(A0)if(Array.isArray(A0))for(let v0=0;v0<A0.length;v0++){let u0=A0[v0];T8(u0,t,d),J0.add(u0)}else T8(A0,t,d),J0.add(A0)}),L.pop(),G=null,J0},this.compileAsync=function(T,l,t=null){let J0=this.compile(T,l,t);return new Promise((d)=>{function A0(){if(J0.forEach(function(v0){if(f0.get(v0).currentProgram.isReady())J0.delete(v0)}),J0.size===0){d(T);return}setTimeout(A0,10)}if(e0.get("KHR_parallel_shader_compile")!==null)A0();else setTimeout(A0,10)})};let G8=null;function O9(T){if(G8)G8(T)}function a(){u8.stop()}function g8(){u8.start()}let u8=new DU;if(u8.setAnimationLoop(O9),typeof self!=="undefined")u8.setContext(self);this.setAnimationLoop=function(T){G8=T,H0.setAnimationLoop(T),T===null?u8.stop():u8.start()},H0.addEventListener("sessionstart",a),H0.addEventListener("sessionend",g8),this.render=function(T,l){if(l!==void 0&&l.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(l.parent===null&&l.matrixWorldAutoUpdate===!0)l.updateMatrixWorld();if(H0.enabled===!0&&H0.isPresenting===!0){if(H0.cameraAutoUpdate===!0)H0.updateCamera(l);l=H0.getCamera()}if(T.isScene===!0)T.onBeforeRender(F,T,l,P);if(G=y0.get(T,L.length),G.init(l),L.push(G),k0.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),Y0.setFromProjectionMatrix(k0),S0=this.localClippingEnabled,_0=W8.init(this.clippingPlanes,S0),R=j0.get(T,D.length),R.init(),D.push(R),H0.enabled===!0&&H0.isPresenting===!0){let A0=F.xr.getDepthSensingMesh();if(A0!==null)B9(A0,l,-1/0,F.sortObjects)}if(B9(T,l,0,F.sortObjects),R.finish(),F.sortObjects===!0)R.sort(p,L0);if(Q0=H0.enabled===!1||H0.isPresenting===!1||H0.hasDepthSensing()===!1,Q0)R0.addToRenderList(R,T);if(this.info.render.frame++,_0===!0)W8.beginShadows();let t=G.state.shadowsArray;if(g.render(t,T,l),_0===!0)W8.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:J0,transmissive:d}=R;if(G.setupLights(),l.isArrayCamera){let A0=l.cameras;if(d.length>0)for(let v0=0,u0=A0.length;v0<u0;v0++){let n0=A0[v0];y9(J0,d,T,n0)}if(Q0)R0.render(T);for(let v0=0,u0=A0.length;v0<u0;v0++){let n0=A0[v0];f9(R,T,n0,n0.viewport)}}else{if(d.length>0)y9(J0,d,T,l);if(Q0)R0.render(T);f9(R,T,l)}if(P!==null&&C===0)$0.updateMultisampleRenderTarget(P),$0.updateRenderTargetMipmap(P);if(T.isScene===!0)T.onAfterRender(F,T,l);if(O0.resetDefaultState(),v=-1,B=null,L.pop(),L.length>0){if(G=L[L.length-1],_0===!0)W8.setGlobalState(F.clippingPlanes,G.state.camera)}else G=null;if(D.pop(),D.length>0)R=D[D.length-1];else R=null};function B9(T,l,t,J0){if(T.visible===!1)return;if(T.layers.test(l.layers)){if(T.isGroup)t=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(l)}else if(T.isLight){if(G.pushLight(T),T.castShadow)G.pushShadow(T)}else if(T.isSprite){if(!T.frustumCulled||Y0.intersectsSprite(T)){if(J0)t0.setFromMatrixPosition(T.matrixWorld).applyMatrix4(k0);let v0=D0.update(T),u0=T.material;if(u0.visible)R.push(T,v0,u0,t,t0.z,null)}}else if(T.isMesh||T.isLine||T.isPoints){if(!T.frustumCulled||Y0.intersectsObject(T)){let v0=D0.update(T),u0=T.material;if(J0){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();t0.copy(T.boundingSphere.center)}else{if(v0.boundingSphere===null)v0.computeBoundingSphere();t0.copy(v0.boundingSphere.center)}t0.applyMatrix4(T.matrixWorld).applyMatrix4(k0)}if(Array.isArray(u0)){let n0=v0.groups;for(let Y8=0,H8=n0.length;Y8<H8;Y8++){let J8=n0[Y8],L8=u0[J8.materialIndex];if(L8&&L8.visible)R.push(T,v0,L8,t,t0.z,J8)}}else if(u0.visible)R.push(T,v0,u0,t,t0.z,null)}}}let A0=T.children;for(let v0=0,u0=A0.length;v0<u0;v0++)B9(A0[v0],l,t,J0)}function f9(T,l,t,J0){let{opaque:d,transmissive:A0,transparent:v0}=T;if(G.setupLightsView(t),_0===!0)W8.setGlobalState(F.clippingPlanes,t);if(J0)P0.viewport(M.copy(J0));if(d.length>0)C9(d,l,t);if(A0.length>0)C9(A0,l,t);if(v0.length>0)C9(v0,l,t);P0.buffers.depth.setTest(!0),P0.buffers.depth.setMask(!0),P0.buffers.color.setMask(!0),P0.setPolygonOffset(!1)}function y9(T,l,t,J0){if((t.isScene===!0?t.overrideMaterial:null)!==null)return;if(G.state.transmissionRenderTarget[J0.id]===void 0)G.state.transmissionRenderTarget[J0.id]=new Y6(1,1,{generateMipmaps:!0,type:e0.has("EXT_color_buffer_half_float")||e0.has("EXT_color_buffer_float")?Q7:P6,minFilter:_J,samples:4,stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:C8.workingColorSpace});let A0=G.state.transmissionRenderTarget[J0.id],v0=J0.viewport||M;A0.setSize(v0.z*F.transmissionResolutionScale,v0.w*F.transmissionResolutionScale);let u0=F.getRenderTarget();if(F.setRenderTarget(A0),F.getClearColor(b),u=F.getClearAlpha(),u<1)F.setClearColor(16777215,0.5);if(F.clear(),Q0)R0.render(t);let n0=F.toneMapping;F.toneMapping=U6;let Y8=J0.viewport;if(J0.viewport!==void 0)J0.viewport=void 0;if(G.setupLightsView(J0),_0===!0)W8.setGlobalState(F.clippingPlanes,J0);if(C9(T,t,J0),$0.updateMultisampleRenderTarget(A0),$0.updateRenderTargetMipmap(A0),e0.has("WEBGL_multisampled_render_to_texture")===!1){let H8=!1;for(let J8=0,L8=l.length;J8<L8;J8++){let A8=l[J8],n8=A8.object,l8=A8.geometry,I8=A8.material,Q8=A8.group;if(I8.side===h8&&n8.layers.test(J0.layers)){let p8=I8.side;I8.side=G9,I8.needsUpdate=!0,k9(n8,t,J0,l8,I8,Q8),I8.side=p8,I8.needsUpdate=!0,H8=!0}}if(H8===!0)$0.updateMultisampleRenderTarget(A0),$0.updateRenderTargetMipmap(A0)}if(F.setRenderTarget(u0),F.setClearColor(b,u),Y8!==void 0)J0.viewport=Y8;F.toneMapping=n0}function C9(T,l,t){let J0=l.isScene===!0?l.overrideMaterial:null;for(let d=0,A0=T.length;d<A0;d++){let v0=T[d],u0=v0.object,n0=v0.geometry,Y8=J0===null?v0.material:J0,H8=v0.group;if(u0.layers.test(t.layers))k9(u0,l,t,n0,Y8,H8)}}function k9(T,l,t,J0,d,A0){if(T.onBeforeRender(F,l,t,J0,d,A0),T.modelViewMatrix.multiplyMatrices(t.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),d.onBeforeRender(F,l,t,J0,T,A0),d.transparent===!0&&d.side===h8&&d.forceSinglePass===!1)d.side=G9,d.needsUpdate=!0,F.renderBufferDirect(t,l,J0,d,T,A0),d.side=VJ,d.needsUpdate=!0,F.renderBufferDirect(t,l,J0,d,T,A0),d.side=h8;else F.renderBufferDirect(t,l,J0,d,T,A0);T.onAfterRender(F,l,t,J0,d,A0)}function d9(T,l,t){if(l.isScene!==!0)l=K8;let J0=f0.get(T),d=G.state.lights,A0=G.state.shadowsArray,v0=d.state.version,u0=X0.getParameters(T,d.state,A0,l,t),n0=X0.getProgramCacheKey(u0),Y8=J0.programs;if(J0.environment=T.isMeshStandardMaterial?l.environment:null,J0.fog=l.fog,J0.envMap=(T.isMeshStandardMaterial?k:f).get(T.envMap||J0.environment),J0.envMapRotation=J0.environment!==null&&T.envMap===null?l.environmentRotation:T.envMapRotation,Y8===void 0)T.addEventListener("dispose",T0),Y8=new Map,J0.programs=Y8;let H8=Y8.get(n0);if(H8!==void 0){if(J0.currentProgram===H8&&J0.lightsStateVersion===v0)return O6(T,u0),H8}else u0.uniforms=X0.getUniforms(T),T.onBeforeCompile(u0,F),H8=X0.acquireProgram(u0,n0),Y8.set(n0,H8),J0.uniforms=u0.uniforms;let J8=J0.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)J8.clippingPlanes=W8.uniform;if(O6(T,u0),J0.needsLights=O7(T),J0.lightsStateVersion=v0,J0.needsLights)J8.ambientLightColor.value=d.state.ambient,J8.lightProbe.value=d.state.probe,J8.directionalLights.value=d.state.directional,J8.directionalLightShadows.value=d.state.directionalShadow,J8.spotLights.value=d.state.spot,J8.spotLightShadows.value=d.state.spotShadow,J8.rectAreaLights.value=d.state.rectArea,J8.ltc_1.value=d.state.rectAreaLTC1,J8.ltc_2.value=d.state.rectAreaLTC2,J8.pointLights.value=d.state.point,J8.pointLightShadows.value=d.state.pointShadow,J8.hemisphereLights.value=d.state.hemi,J8.directionalShadowMap.value=d.state.directionalShadowMap,J8.directionalShadowMatrix.value=d.state.directionalShadowMatrix,J8.spotShadowMap.value=d.state.spotShadowMap,J8.spotLightMatrix.value=d.state.spotLightMatrix,J8.spotLightMap.value=d.state.spotLightMap,J8.pointShadowMap.value=d.state.pointShadowMap,J8.pointShadowMatrix.value=d.state.pointShadowMatrix;return J0.currentProgram=H8,J0.uniformsList=null,H8}function o9(T){if(T.uniformsList===null){let l=T.currentProgram.getUniforms();T.uniformsList=E7.seqWithValue(l.seq,T.uniforms)}return T.uniformsList}function O6(T,l){let t=f0.get(T);t.outputColorSpace=l.outputColorSpace,t.batching=l.batching,t.batchingColor=l.batchingColor,t.instancing=l.instancing,t.instancingColor=l.instancingColor,t.instancingMorph=l.instancingMorph,t.skinning=l.skinning,t.morphTargets=l.morphTargets,t.morphNormals=l.morphNormals,t.morphColors=l.morphColors,t.morphTargetsCount=l.morphTargetsCount,t.numClippingPlanes=l.numClippingPlanes,t.numIntersection=l.numClipIntersection,t.vertexAlphas=l.vertexAlphas,t.vertexTangents=l.vertexTangents,t.toneMapping=l.toneMapping}function mQ(T,l,t,J0,d){if(l.isScene!==!0)l=K8;$0.resetTextureUnits();let A0=l.fog,v0=J0.isMeshStandardMaterial?l.environment:null,u0=P===null?F.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Z7,n0=(J0.isMeshStandardMaterial?k:f).get(J0.envMap||v0),Y8=J0.vertexColors===!0&&!!t.attributes.color&&t.attributes.color.itemSize===4,H8=!!t.attributes.tangent&&(!!J0.normalMap||J0.anisotropy>0),J8=!!t.morphAttributes.position,L8=!!t.morphAttributes.normal,A8=!!t.morphAttributes.color,n8=U6;if(J0.toneMapped){if(P===null||P.isXRRenderTarget===!0)n8=F.toneMapping}let l8=t.morphAttributes.position||t.morphAttributes.normal||t.morphAttributes.color,I8=l8!==void 0?l8.length:0,Q8=f0.get(J0),p8=G.state.lights;if(_0===!0){if(S0===!0||T!==B){let $9=T===B&&J0.id===v;W8.setState(J0,T,$9)}}let M8=!1;if(J0.version===Q8.__version){if(Q8.needsLights&&Q8.lightsStateVersion!==p8.state.version)M8=!0;else if(Q8.outputColorSpace!==u0)M8=!0;else if(d.isBatchedMesh&&Q8.batching===!1)M8=!0;else if(!d.isBatchedMesh&&Q8.batching===!0)M8=!0;else if(d.isBatchedMesh&&Q8.batchingColor===!0&&d.colorTexture===null)M8=!0;else if(d.isBatchedMesh&&Q8.batchingColor===!1&&d.colorTexture!==null)M8=!0;else if(d.isInstancedMesh&&Q8.instancing===!1)M8=!0;else if(!d.isInstancedMesh&&Q8.instancing===!0)M8=!0;else if(d.isSkinnedMesh&&Q8.skinning===!1)M8=!0;else if(!d.isSkinnedMesh&&Q8.skinning===!0)M8=!0;else if(d.isInstancedMesh&&Q8.instancingColor===!0&&d.instanceColor===null)M8=!0;else if(d.isInstancedMesh&&Q8.instancingColor===!1&&d.instanceColor!==null)M8=!0;else if(d.isInstancedMesh&&Q8.instancingMorph===!0&&d.morphTexture===null)M8=!0;else if(d.isInstancedMesh&&Q8.instancingMorph===!1&&d.morphTexture!==null)M8=!0;else if(Q8.envMap!==n0)M8=!0;else if(J0.fog===!0&&Q8.fog!==A0)M8=!0;else if(Q8.numClippingPlanes!==void 0&&(Q8.numClippingPlanes!==W8.numPlanes||Q8.numIntersection!==W8.numIntersection))M8=!0;else if(Q8.vertexAlphas!==Y8)M8=!0;else if(Q8.vertexTangents!==H8)M8=!0;else if(Q8.morphTargets!==J8)M8=!0;else if(Q8.morphNormals!==L8)M8=!0;else if(Q8.morphColors!==A8)M8=!0;else if(Q8.toneMapping!==n8)M8=!0;else if(Q8.morphTargetsCount!==I8)M8=!0}else M8=!0,Q8.__version=J0.version;let F9=Q8.currentProgram;if(M8===!0)F9=d9(J0,l,d);let a9=!1,H9=!1,r9=!1,y8=F9.getUniforms(),R9=Q8.uniforms;if(P0.useProgram(F9.program))a9=!0,H9=!0,r9=!0;if(J0.id!==v)v=J0.id,H9=!0;if(a9||B!==T){if(P0.buffers.depth.getReversed())g0.copy(T.projectionMatrix),hW(g0),xW(g0),y8.setValue(j,"projectionMatrix",g0);else y8.setValue(j,"projectionMatrix",T.projectionMatrix);y8.setValue(j,"viewMatrix",T.matrixWorldInverse);let d8=y8.map.cameraPosition;if(d8!==void 0)d8.setValue(j,s0.setFromMatrixPosition(T.matrixWorld));if($8.logarithmicDepthBuffer)y8.setValue(j,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(J0.isMeshPhongMaterial||J0.isMeshToonMaterial||J0.isMeshLambertMaterial||J0.isMeshBasicMaterial||J0.isMeshStandardMaterial||J0.isShaderMaterial)y8.setValue(j,"isOrthographic",T.isOrthographicCamera===!0);if(B!==T)B=T,H9=!0,r9=!0}if(d.isSkinnedMesh){y8.setOptional(j,d,"bindMatrix"),y8.setOptional(j,d,"bindMatrixInverse");let $9=d.skeleton;if($9){if($9.boneTexture===null)$9.computeBoneTexture();y8.setValue(j,"boneTexture",$9.boneTexture,$0)}}if(d.isBatchedMesh){if(y8.setOptional(j,d,"batchingTexture"),y8.setValue(j,"batchingTexture",d._matricesTexture,$0),y8.setOptional(j,d,"batchingIdTexture"),y8.setValue(j,"batchingIdTexture",d._indirectTexture,$0),y8.setOptional(j,d,"batchingColorTexture"),d._colorsTexture!==null)y8.setValue(j,"batchingColorTexture",d._colorsTexture,$0)}let L9=t.morphAttributes;if(L9.position!==void 0||L9.normal!==void 0||L9.color!==void 0)z0.update(d,t,F9);if(H9||Q8.receiveShadow!==d.receiveShadow)Q8.receiveShadow=d.receiveShadow,y8.setValue(j,"receiveShadow",d.receiveShadow);if(J0.isMeshGouraudMaterial&&J0.envMap!==null)R9.envMap.value=n0,R9.flipEnvMap.value=n0.isCubeTexture&&n0.isRenderTargetTexture===!1?-1:1;if(J0.isMeshStandardMaterial&&J0.envMap===null&&l.environment!==null)R9.envMapIntensity.value=l.environmentIntensity;if(H9){if(y8.setValue(j,"toneMappingExposure",F.toneMappingExposure),Q8.needsLights)J$(R9,r9);if(A0&&J0.fog===!0)m0.refreshFogUniforms(R9,A0);m0.refreshMaterialUniforms(R9,J0,S,e,G.state.transmissionRenderTarget[T.id]),E7.upload(j,o9(Q8),R9,$0)}if(J0.isShaderMaterial&&J0.uniformsNeedUpdate===!0)E7.upload(j,o9(Q8),R9,$0),J0.uniformsNeedUpdate=!1;if(J0.isSpriteMaterial)y8.setValue(j,"center",d.center);if(y8.setValue(j,"modelViewMatrix",d.modelViewMatrix),y8.setValue(j,"normalMatrix",d.normalMatrix),y8.setValue(j,"modelMatrix",d.matrixWorld),J0.isShaderMaterial||J0.isRawShaderMaterial){let $9=J0.uniformsGroups;for(let d8=0,F6=$9.length;d8<F6;d8++){let t9=$9[d8];o0.update(t9,F9),o0.bind(t9,F9)}}return F9}function J$(T,l){T.ambientLightColor.needsUpdate=l,T.lightProbe.needsUpdate=l,T.directionalLights.needsUpdate=l,T.directionalLightShadows.needsUpdate=l,T.pointLights.needsUpdate=l,T.pointLightShadows.needsUpdate=l,T.spotLights.needsUpdate=l,T.spotLightShadows.needsUpdate=l,T.rectAreaLights.needsUpdate=l,T.hemisphereLights.needsUpdate=l}function O7(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,l,t){f0.get(T.texture).__webglTexture=l,f0.get(T.depthTexture).__webglTexture=t;let J0=f0.get(T);if(J0.__hasExternalTextures=!0,J0.__autoAllocateDepthBuffer=t===void 0,!J0.__autoAllocateDepthBuffer){if(e0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J0.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(T,l){let t=f0.get(T);t.__webglFramebuffer=l,t.__useDefaultFramebuffer=l===void 0};let F7=j.createFramebuffer();this.setRenderTarget=function(T,l=0,t=0){P=T,_=l,C=t;let J0=!0,d=null,A0=!1,v0=!1;if(T){let n0=f0.get(T);if(n0.__useDefaultFramebuffer!==void 0)P0.bindFramebuffer(j.FRAMEBUFFER,null),J0=!1;else if(n0.__webglFramebuffer===void 0)$0.setupRenderTarget(T);else if(n0.__hasExternalTextures)$0.rebindTextures(T,f0.get(T.texture).__webglTexture,f0.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let J8=T.depthTexture;if(n0.__boundDepthTexture!==J8){if(J8!==null&&f0.has(J8)&&(T.width!==J8.image.width||T.height!==J8.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$0.setupDepthRenderbuffer(T)}}let Y8=T.texture;if(Y8.isData3DTexture||Y8.isDataArrayTexture||Y8.isCompressedArrayTexture)v0=!0;let H8=f0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(H8[l]))d=H8[l][t];else d=H8[l];A0=!0}else if(T.samples>0&&$0.useMultisampledRTT(T)===!1)d=f0.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(H8))d=H8[t];else d=H8;M.copy(T.viewport),y.copy(T.scissor),c=T.scissorTest}else M.copy(C0).multiplyScalar(S).floor(),y.copy(i0).multiplyScalar(S).floor(),c=a0;if(t!==0)d=F7;if(P0.bindFramebuffer(j.FRAMEBUFFER,d)&&J0)P0.drawBuffers(T,d);if(P0.viewport(M),P0.scissor(y),P0.setScissorTest(c),A0){let n0=f0.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+l,n0.__webglTexture,t)}else if(v0){let n0=f0.get(T.texture),Y8=l;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,n0.__webglTexture,t,Y8)}else if(T!==null&&t!==0){let n0=f0.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n0.__webglTexture,t)}v=-1},this.readRenderTargetPixels=function(T,l,t,J0,d,A0,v0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let u0=f0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&v0!==void 0)u0=u0[v0];if(u0){P0.bindFramebuffer(j.FRAMEBUFFER,u0);try{let n0=T.texture,Y8=n0.format,H8=n0.type;if(!$8.textureFormatReadable(Y8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$8.textureTypeReadable(H8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(l>=0&&l<=T.width-J0&&(t>=0&&t<=T.height-d))j.readPixels(l,t,J0,d,V0.convert(Y8),V0.convert(H8),A0)}finally{let n0=P!==null?f0.get(P).__webglFramebuffer:null;P0.bindFramebuffer(j.FRAMEBUFFER,n0)}}},this.readRenderTargetPixelsAsync=async function(T,l,t,J0,d,A0,v0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let u0=f0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&v0!==void 0)u0=u0[v0];if(u0){let n0=T.texture,Y8=n0.format,H8=n0.type;if(!$8.textureFormatReadable(Y8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$8.textureTypeReadable(H8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(l>=0&&l<=T.width-J0&&(t>=0&&t<=T.height-d)){P0.bindFramebuffer(j.FRAMEBUFFER,u0);let J8=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,J8),j.bufferData(j.PIXEL_PACK_BUFFER,A0.byteLength,j.STREAM_READ),j.readPixels(l,t,J0,d,V0.convert(Y8),V0.convert(H8),0);let L8=P!==null?f0.get(P).__webglFramebuffer:null;P0.bindFramebuffer(j.FRAMEBUFFER,L8);let A8=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await bW(j,A8,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,J8),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,A0),j.deleteBuffer(J8),j.deleteSync(A8),A0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,l=null,t=0){if(T.isTexture!==!0)m6("WebGLRenderer: copyFramebufferToTexture function signature has changed."),l=arguments[0]||null,T=arguments[1];let J0=Math.pow(2,-t),d=Math.floor(T.image.width*J0),A0=Math.floor(T.image.height*J0),v0=l!==null?l.x:0,u0=l!==null?l.y:0;$0.setTexture2D(T,0),j.copyTexSubImage2D(j.TEXTURE_2D,t,0,0,v0,u0,d,A0),P0.unbindTexture()};let uQ=j.createFramebuffer(),lQ=j.createFramebuffer();if(this.copyTextureToTexture=function(T,l,t=null,J0=null,d=0,A0=null){if(T.isTexture!==!0)m6("WebGLRenderer: copyTextureToTexture function signature has changed."),J0=arguments[0]||null,T=arguments[1],l=arguments[2],A0=arguments[3]||0,t=null;if(A0===null)if(d!==0)m6("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),A0=d,d=0;else A0=0;let v0,u0,n0,Y8,H8,J8,L8,A8,n8,l8=T.isCompressedTexture?T.mipmaps[A0]:T.image;if(t!==null)v0=t.max.x-t.min.x,u0=t.max.y-t.min.y,n0=t.isBox3?t.max.z-t.min.z:1,Y8=t.min.x,H8=t.min.y,J8=t.isBox3?t.min.z:0;else{let L9=Math.pow(2,-d);if(v0=Math.floor(l8.width*L9),u0=Math.floor(l8.height*L9),T.isDataArrayTexture)n0=l8.depth;else if(T.isData3DTexture)n0=Math.floor(l8.depth*L9);else n0=1;Y8=0,H8=0,J8=0}if(J0!==null)L8=J0.x,A8=J0.y,n8=J0.z;else L8=0,A8=0,n8=0;let I8=V0.convert(l.format),Q8=V0.convert(l.type),p8;if(l.isData3DTexture)$0.setTexture3D(l,0),p8=j.TEXTURE_3D;else if(l.isDataArrayTexture||l.isCompressedArrayTexture)$0.setTexture2DArray(l,0),p8=j.TEXTURE_2D_ARRAY;else $0.setTexture2D(l,0),p8=j.TEXTURE_2D;j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,l.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,l.unpackAlignment);let M8=j.getParameter(j.UNPACK_ROW_LENGTH),F9=j.getParameter(j.UNPACK_IMAGE_HEIGHT),a9=j.getParameter(j.UNPACK_SKIP_PIXELS),H9=j.getParameter(j.UNPACK_SKIP_ROWS),r9=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,l8.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,l8.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Y8),j.pixelStorei(j.UNPACK_SKIP_ROWS,H8),j.pixelStorei(j.UNPACK_SKIP_IMAGES,J8);let y8=T.isDataArrayTexture||T.isData3DTexture,R9=l.isDataArrayTexture||l.isData3DTexture;if(T.isDepthTexture){let L9=f0.get(T),$9=f0.get(l),d8=f0.get(L9.__renderTarget),F6=f0.get($9.__renderTarget);P0.bindFramebuffer(j.READ_FRAMEBUFFER,d8.__webglFramebuffer),P0.bindFramebuffer(j.DRAW_FRAMEBUFFER,F6.__webglFramebuffer);for(let t9=0;t9<n0;t9++){if(y8)j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,f0.get(T).__webglTexture,d,J8+t9),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,f0.get(l).__webglTexture,A0,n8+t9);j.blitFramebuffer(Y8,H8,v0,u0,L8,A8,v0,u0,j.DEPTH_BUFFER_BIT,j.NEAREST)}P0.bindFramebuffer(j.READ_FRAMEBUFFER,null),P0.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(d!==0||T.isRenderTargetTexture||f0.has(T)){let L9=f0.get(T),$9=f0.get(l);P0.bindFramebuffer(j.READ_FRAMEBUFFER,uQ),P0.bindFramebuffer(j.DRAW_FRAMEBUFFER,lQ);for(let d8=0;d8<n0;d8++){if(y8)j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,L9.__webglTexture,d,J8+d8);else j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,L9.__webglTexture,d);if(R9)j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,$9.__webglTexture,A0,n8+d8);else j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,$9.__webglTexture,A0);if(d!==0)j.blitFramebuffer(Y8,H8,v0,u0,L8,A8,v0,u0,j.COLOR_BUFFER_BIT,j.NEAREST);else if(R9)j.copyTexSubImage3D(p8,A0,L8,A8,n8+d8,Y8,H8,v0,u0);else j.copyTexSubImage2D(p8,A0,L8,A8,Y8,H8,v0,u0)}P0.bindFramebuffer(j.READ_FRAMEBUFFER,null),P0.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(R9)if(T.isDataTexture||T.isData3DTexture)j.texSubImage3D(p8,A0,L8,A8,n8,v0,u0,n0,I8,Q8,l8.data);else if(l.isCompressedArrayTexture)j.compressedTexSubImage3D(p8,A0,L8,A8,n8,v0,u0,n0,I8,l8.data);else j.texSubImage3D(p8,A0,L8,A8,n8,v0,u0,n0,I8,Q8,l8);else if(T.isDataTexture)j.texSubImage2D(j.TEXTURE_2D,A0,L8,A8,v0,u0,I8,Q8,l8.data);else if(T.isCompressedTexture)j.compressedTexSubImage2D(j.TEXTURE_2D,A0,L8,A8,l8.width,l8.height,I8,l8.data);else j.texSubImage2D(j.TEXTURE_2D,A0,L8,A8,v0,u0,I8,Q8,l8);if(j.pixelStorei(j.UNPACK_ROW_LENGTH,M8),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,F9),j.pixelStorei(j.UNPACK_SKIP_PIXELS,a9),j.pixelStorei(j.UNPACK_SKIP_ROWS,H9),j.pixelStorei(j.UNPACK_SKIP_IMAGES,r9),A0===0&&l.generateMipmaps)j.generateMipmap(p8);P0.unbindTexture()},this.copyTextureToTexture3D=function(T,l,t=null,J0=null,d=0){if(T.isTexture!==!0)m6("WebGLRenderer: copyTextureToTexture3D function signature has changed."),t=arguments[0]||null,J0=arguments[1]||null,T=arguments[2],l=arguments[3],d=arguments[4]||0;return m6('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,l,t,J0,d)},this.initRenderTarget=function(T){if(f0.get(T).__webglFramebuffer===void 0)$0.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)$0.setTextureCube(T,0);else if(T.isData3DTexture)$0.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)$0.setTexture2DArray(T,0);else $0.setTexture2D(T,0);P0.unbindTexture()},this.resetState=function(){_=0,C=0,P=null,P0.reset(),O0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=C8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=C8._getUnpackColorSpace()}}var E6=new Map;function kU(J){let Q=J%2147483647;if(Q<=0)Q+=2147483646;return()=>{return Q=Q*16807%2147483647,(Q-1)/2147483646}}function gQ(J,Q){let K=document.createElement("canvas");return K.width=J,K.height=Q,K}function PU({id:J,baseColor:Q,undercoatColor:K,highlightColor:Z,pattern:$="solid",patternColor:W="#222222",seed:Y=42,size:U=256}){let X=`fur_${J}`;if(E6.has(X))return E6.get(X);let q=kU(Y),N=gQ(U,U),H=N.getContext("2d"),E=gQ(U,U),V=E.getContext("2d");H.fillStyle=Q,H.fillRect(0,0,U,U),V.fillStyle="#808080",V.fillRect(0,0,U,U);for(let F=0;F<180;F++){let A=q()*U,_=q()*U,C=8+q()*28,P=H.createRadialGradient(A,_,0,A,_,C);P.addColorStop(0,F%2===0?K:Z),P.addColorStop(1,"rgba(0,0,0,0)"),H.globalAlpha=0.14,H.fillStyle=P,H.beginPath(),H.arc(A,_,C,0,Math.PI*2),H.fill()}if(H.globalAlpha=1,$==="tabby"){H.strokeStyle=W,H.lineCap="round";for(let F=0;F<9;F++){let A=F/9*U;H.globalAlpha=0.55,H.lineWidth=6+q()*7,H.beginPath();for(let _=0;_<=U;_+=16){let C=A+Math.sin(_*0.05+F)*8;if(_===0)H.moveTo(_,C);else H.lineTo(_,C)}H.stroke()}H.globalAlpha=1}else if($==="spotted"){for(let F=0;F<95;F++){let A=q()*U,_=q()*U,C=3+q()*9,P=2.5+q()*7,v=q()*Math.PI;H.save(),H.translate(A,_),H.rotate(v),H.globalAlpha=0.35+q()*0.3,H.fillStyle=F%3===0?Z:W,H.beginPath(),H.ellipse(0,0,C,P,0,0,Math.PI*2),H.fill(),H.restore()}H.globalAlpha=1}else if($==="ringed"){let A=U/7;for(let _=0;_<7;_++)H.fillStyle=_%2===0?W:Q,H.globalAlpha=0.72,H.fillRect(0,_*A,U,A*0.55);H.globalAlpha=1}else if($==="feathers"||$==="owl"){let F=$==="owl"?14:16,A=$==="owl"?10:12,_=U/F,C=U/A;for(let P=0;P<F+1;P++)for(let v=-1;v<A+1;v++){let B=(v+P%2*0.5)*C,M=P*_;if(H.fillStyle=(P+v)%3===0?K:Q,H.beginPath(),H.ellipse(B,M,C*0.58,_*0.75,0,0,Math.PI*2),H.fill(),H.strokeStyle=W,H.globalAlpha=$==="owl"?0.35:0.48,H.lineWidth=1.4,H.stroke(),H.beginPath(),H.moveTo(B,M-_*0.55),H.lineTo(B,M+_*0.55),H.stroke(),$==="owl"&&q()>0.45)H.fillStyle=Z,H.globalAlpha=0.6,H.beginPath(),H.arc(B,M+_*0.25,1.8,0,Math.PI*2),H.fill();H.globalAlpha=1,V.fillStyle="#a8a8a8",V.beginPath(),V.ellipse(B,M,C*0.52,_*0.65,0,0,Math.PI*2),V.fill(),V.strokeStyle="#404040",V.lineWidth=1.5,V.stroke()}}else if($==="scales"){let _=U/16,C=U/14;for(let P=-1;P<18;P++)for(let v=-1;v<16;v++){let B=(v+P%2*0.5)*C,M=P*_,y=(P%5===0||P%5===1)&&v%3===0;H.fillStyle=y?W:(P+v)%2===0?Q:K,H.beginPath(),H.moveTo(B,M-_*0.65),H.lineTo(B+C*0.55,M),H.lineTo(B,M+_*0.65),H.lineTo(B-C*0.55,M),H.closePath(),H.fill(),H.strokeStyle="rgba(15,30,12,0.55)",H.lineWidth=1.2,H.stroke(),V.fillStyle="#c2c2c2",V.beginPath(),V.moveTo(B,M-_*0.55),V.lineTo(B+C*0.48,M),V.lineTo(B,M+_*0.55),V.lineTo(B-C*0.48,M),V.closePath(),V.fill(),V.strokeStyle="#363636",V.lineWidth=1.5,V.stroke()}}let O=$==="sleek"?2400:3800,R=$==="sleek"?8:11;for(let F=0;F<O;F++){let A=q()*U,_=q()*U,C=(q()-0.5)*2.2,P=R*(0.6+q()*0.6),v=q();H.strokeStyle=v<0.38?K:v<0.72?Z:Q,H.globalAlpha=$==="sleek"?0.26:0.42,H.lineWidth=$==="sleek"?0.9:1.15,H.beginPath(),H.moveTo(A,_),H.lineTo(A+C,_+P),H.stroke(),V.strokeStyle=v<0.5?"#c8c8c8":"#585858",V.globalAlpha=0.35,V.lineWidth=1,V.beginPath(),V.moveTo(A,_),V.lineTo(A+C,_+P),V.stroke()}H.globalAlpha=1,V.globalAlpha=1;let G=new d6(N);G.colorSpace=AJ,G.wrapS=G.wrapT=RJ;let D=new d6(E);D.wrapS=D.wrapT=RJ;let L={map:G,bumpMap:D};return E6.set(X,L),L}function TU(J="#c8832a",Q=!1){let K=`eye_${J}_${Q}`;if(E6.has(K))return E6.get(K);let Z=128,$=gQ(Z,Z),W=$.getContext("2d"),Y=Z/2,U=Z/2;W.fillStyle="#151210",W.fillRect(0,0,Z,Z);let X=W.createRadialGradient(Y,U,8,Y,U,52);X.addColorStop(0,J),X.addColorStop(0.75,J),X.addColorStop(1,"#11100e"),W.fillStyle=X,W.beginPath(),W.arc(Y,U,52,0,Math.PI*2),W.fill(),W.strokeStyle="rgba(255,245,215,0.22)",W.lineWidth=1.5;for(let N=0;N<40;N++){let H=N/40*Math.PI*2;W.beginPath(),W.moveTo(Y+Math.cos(H)*18,U+Math.sin(H)*18),W.lineTo(Y+Math.cos(H)*48,U+Math.sin(H)*48),W.stroke()}if(W.fillStyle="#060606",W.beginPath(),Q)W.ellipse(Y,U,11,34,0,0,Math.PI*2);else W.arc(Y,U,26,0,Math.PI*2);W.fill(),W.fillStyle="rgba(255,255,255,0.92)",W.beginPath(),W.ellipse(Y-14,U-16,10,7,-0.4,0,Math.PI*2),W.fill(),W.fillStyle="rgba(255,255,255,0.55)",W.beginPath(),W.arc(Y+15,U+14,4.5,0,Math.PI*2),W.fill();let q=new d6($);return q.colorSpace=AJ,E6.set(K,q),q}function A9(J){let Q=`env_${J}`;if(E6.has(Q))return E6.get(Q);let K=256,Z=gQ(K,K),$=Z.getContext("2d"),W=kU(J.split("").reduce((U,X)=>U+X.charCodeAt(0)*31,7));if(J==="wood"){$.fillStyle="#9c6e44",$.fillRect(0,0,K,K);for(let U=0;U<K;U+=3)$.fillStyle=W()>0.5?"rgba(65,40,18,0.16)":"rgba(215,175,130,0.12)",$.fillRect(0,U,K,2+W()*2);$.strokeStyle="rgba(45,25,10,0.35)",$.lineWidth=2;for(let U=0;U<K;U+=64)$.beginPath(),$.moveTo(U,0),$.lineTo(U,K),$.stroke()}else if(J==="bark"){$.fillStyle="#533b28",$.fillRect(0,0,K,K);for(let U=0;U<420;U++){let X=W()*K,q=W()*K;$.fillStyle=W()>0.45?"#3b281a":"#6c503a",$.fillRect(X,q,2+W()*5,14+W()*34)}}else if(J==="asphalt"){$.fillStyle="#3c4048",$.fillRect(0,0,K,K);for(let U=0;U<3500;U++){let X=42+Math.floor(W()*48);$.fillStyle=`rgb(${X},${X+2},${X+5})`,$.fillRect(W()*K,W()*K,2,2)}}else if(J==="floor"){$.fillStyle="#c89b6e",$.fillRect(0,0,K,K);let U=32;for(let X=0;X<K/U;X++){let q=Math.floor((W()-0.5)*18);$.fillStyle=`rgb(${198+q},${150+q},${104+q})`,$.fillRect(0,X*U,K,U-1),$.fillStyle="rgba(70,42,20,0.22)",$.fillRect(0,X*U+U-1,K,1.5)}}else if(J==="soil"){$.fillStyle="#4e3522",$.fillRect(0,0,K,K);for(let U=0;U<2400;U++){let X=W()*K,q=W()*K,N=1+W()*3.5;$.fillStyle=W()<0.4?"#382315":W()<0.78?"#65462e":"#80644a",$.beginPath(),$.arc(X,q,N,0,Math.PI*2),$.fill()}}else if(J==="water"){$.fillStyle="#1b85a8",$.fillRect(0,0,K,K);for(let U=0;U<140;U++){let X=W()*K,q=W()*K,N=10+W()*24,H=4+W()*10;$.strokeStyle="rgba(195,245,255,0.22)",$.lineWidth=1.5,$.beginPath(),$.ellipse(X,q,N,H,W()*0.5,0,Math.PI*2),$.stroke()}}else if(J==="brick"){$.fillStyle="#b45a44",$.fillRect(0,0,K,K);let U=24,X=48;for(let q=0;q<K/U;q++){let N=q%2*(X/2);for(let H=-1;H<K/X+1;H++){let E=Math.floor((W()-0.5)*24);$.fillStyle=`rgb(${176+E},${88+E},${66+E})`,$.fillRect(H*X+N+2,q*U+2,X-4,U-4)}}}else $.fillStyle="#888888",$.fillRect(0,0,K,K);let Y=new d6(Z);return Y.colorSpace=AJ,Y.wrapS=Y.wrapT=RJ,E6.set(Q,Y),Y}var jJ=[{id:"otter",name:"River Otter",tag:"Aquatic & Land",icon:"\uD83E\uDDA6",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:12.2,jumpForce:9.2,scale:1.05,attackName:"Splash Tail Whip",attackDesc:"Spins and whips its muscular tail to knock back & stun owners and zookeepers.",attackCooldown:1.4,specialName:"Deep Dive",specialDesc:"Aquatic swimmer! Dive deep underwater to explore coral reefs, fish & sunken pearls.",specialCooldown:0.8,summary:"Sleek amphibious escape artist — dives underwater and burrows on land.",accent:"#2ea8c9"},{id:"seal",name:"Harbor Seal",tag:"Aquatic Swimmer",icon:"\uD83E\uDDAD",canFly:!1,canDiveUnderwater:!0,canBurrow:!1,speed:10.6,jumpForce:7.4,scale:1.15,attackName:"Flipper Slam",attackDesc:"Heavy rolling belly-flop & flipper smash that creates a stun shockwave.",attackCooldown:1.8,specialName:"Belly Hydro-Slide",specialDesc:"Aquatic diver + rockets forward on a super-slick belly slide that bowls over pursuers!",specialCooldown:5.5,summary:"Spotted coastal marine swimmer — dives deep underwater and hydro-slides across land & snow.",accent:"#7aa5b8"},{id:"snake",name:"Emerald Water Snake",tag:"Aquatic & Burrower",icon:"\uD83D\uDC0D",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:13,jumpForce:8.2,scale:1.05,attackName:"Venom Fang Strike",attackDesc:"Coils and lunges forward with a lightning bite that stuns pursuers longer!",attackCooldown:1.3,specialName:"Coiled Viper Dash",specialDesc:"Slithers at blinding speed across land & underwater! Can both dive underwater and burrow underground.",specialCooldown:5,summary:"Iridescent emerald serpent — glides silently through water, tunnels underground, and strikes fast.",accent:"#34a853"},{id:"red_panda",name:"Red Panda",tag:"Land Climber",icon:"\uD83E\uDD9D",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:12,jumpForce:11.2,scale:1,attackName:"Standing Claw Swipe",attackDesc:"Rears up onto hind legs in threat stance and unleashes a fierce double swipe!",attackCooldown:1.5,specialName:"Canopy Vault",specialDesc:"Acrobatic spring-vault high over fences, zoo enclosures, cars, and chasing guards.",specialCooldown:4.5,summary:"Lush rust-red coat & ringed tail with fearless standing swipes and springy high leaps.",accent:"#d95b2b"},{id:"cat",name:"Tabby Cat",tag:"Land Stealth",icon:"\uD83D\uDC08",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.4,jumpForce:11.8,scale:0.96,attackName:"Feral Pounce",attackDesc:"Lightning forward lunge & multi-claw strike that stuns the nearest pursuer.",attackCooldown:1.3,specialName:"Shadow Prowl",specialDesc:"Enters near-silent feline stealth for 6s: owners & zookeepers barely notice you!",specialCooldown:8.5,summary:"Striped ginger ninja — ultra-agile, quiet on streets and rooftops, with stealth vision.",accent:"#e39a3b"},{id:"dog",name:"Golden Retriever",tag:"Land Sprinter",icon:"\uD83D\uDC15",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.8,jumpForce:9.8,scale:1.15,attackName:"Thunder Bark",attackDesc:"Unleashes a booming 360° sonic bark wave that pushes back & disorients nearby guards!",attackCooldown:1.9,specialName:"Scent Sprint",specialDesc:"Blazing adrenaline sprint for 5s while illuminating golden trails toward Escape Tokens!",specialCooldown:7.5,summary:"Loyal, athletic golden hound with a booming bark wave and super-speed scent tracking.",accent:"#d89b42"},{id:"hamster",name:"Syrian Hamster",tag:"COSMIC ALL-POWER",icon:"\uD83D\uDC39",canFly:!0,canDiveUnderwater:!0,canBurrow:!0,isCosmicHamster:!0,speed:13.8,jumpForce:10.2,scale:0.82,attackName:"Seed Spit Barrage",attackDesc:"Fires rapid-fire sunflower seeds + unlocks Stop Time, Fire Breath, Water Breath & Ice Freeze!",attackCooldown:1,specialName:"Turbo Fur-Ball",specialDesc:"Can FLY, breathe underwater, burrow, STOP TIME, breathe FIRE & WATER, and FREEZE enemies in ice!",specialCooldown:5,summary:"Unstoppable cosmic hamster — flies for some reason, breathes underwater, stops time, breathes fire & water, and freezes stuff!",accent:"#f5b841"},{id:"falcon",name:"Peregrine Falcon",tag:"Flying Bird",icon:"\uD83E\uDD85",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15,jumpForce:10.5,scale:1,attackName:"Talon Dive-Strike",attackDesc:"Razor-sharp swooping talon strike that deals heavy stun impact!",attackCooldown:1.4,specialName:"Skyward Jet-Gust",specialDesc:"Hold Space to FLY high over the house, zoo, forest, snow & desert! Special launches a jet-boost!",specialCooldown:5,summary:"True flying raptor — soar high above spotlights and fences across every biome.",accent:"#4d7ea8"},{id:"owl",name:"Barn Owl",tag:"Night Flying Bird",icon:"\uD83E\uDD89",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:13.6,jumpForce:10.2,scale:1.04,attackName:"Phantom Screech",attackDesc:"Haunting 360° sonic ring that freezes all nearby owners & zookeepers!",attackCooldown:1.9,specialName:"Silent Night Glide",specialDesc:"Hold Space to FLY silently! Press Special for 6s of ghostly flight that slows pursuers.",specialCooldown:8,summary:"Heart-faced snowy barn owl — silent master of the night sky with a freezing screech.",accent:"#c9b38c"},{id:"fox",name:"Red Fox",tag:"Land Trickster",icon:"\uD83E\uDD8A",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:14,jumpForce:10.6,scale:1.05,attackName:"Snap & Sidestep",attackDesc:"Swift lunging snap followed by an agile evasive hop!",attackCooldown:1.4,specialName:"Phantom Decoy",specialDesc:"Drops a shimmering fox decoy that lures owners & zookeepers away while you dash free!",specialCooldown:8,summary:"Fiery forest trickster with a snowy brush tail and clever decoy illusions.",accent:"#de6024"},{id:"rabbit",name:"Arctic Rabbit",tag:"Land Hopper",icon:"\uD83D\uDC07",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.2,jumpForce:13.4,scale:0.92,attackName:"Thump Quake",attackDesc:"Slams muscular hind feet down, sending an earth-shaking ring that trips pursuers!",attackCooldown:1.6,specialName:"Super Zig-Zag Hop",specialDesc:"Launches an explosive triple-power spring leap with rapid speed burst!",specialCooldown:4.5,summary:"Velvety snow hare with booming earth-thumps and massive springy bounds.",accent:"#e2e6ef"},{id:"dragon",name:"Crimson Dragon",tag:"Main Flying Legend",icon:"\uD83D\uDC09",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15.8,jumpForce:11.5,scale:1.28,attackName:"Dragonfire Breath",attackDesc:"Blasts blazing 3D fireballs that stun owners & zookeepers at long range!",attackCooldown:1.5,specialName:"Inferno Sky Roar",specialDesc:"Hold Space to FLY! Launches skyward in a fiery shockwave with supersonic wing boost!",specialCooldown:5.5,summary:"Armored winged crimson dragon with glowing golden horns, blazing fireballs, and true flight.",accent:"#e03c28"},{id:"bat",name:"Midnight Bat",tag:"Main Night Flyer",icon:"\uD83E\uDD87",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:14.4,jumpForce:10.6,scale:0.96,attackName:"Sonar Screech",attackDesc:"Emits a 360° ultrasonic echolocation ring that disorients & freezes nearby guards!",attackCooldown:1.6,specialName:"Midnight Swoop",specialDesc:"Hold Space to FLY! Activates silent night-cloak stealth & rapid gliding dash!",specialCooldown:6.5,summary:"Velvety dark night-flyer with wide veined wings, sonar screech, and shadow stealth.",accent:"#7a52c7"},{id:"hummingbird",name:"Ruby Hummingbird",tag:"Flying Bird",icon:"\uD83D\uDC26",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15.6,jumpForce:11,scale:0.72,attackName:"Needle Beak Dart",attackDesc:"Ultra-fast humming dart-strike that zips forward and stuns pursuers!",attackCooldown:1,specialName:"Hyper-Hover Zip",specialDesc:"Hold Space to FLY & HOVER! Triggers an instant blur-speed aerial zip burst!",specialCooldown:4,summary:"Iridescent emerald & ruby-throated bird with blur-fast humming wings and pinpoint agility.",accent:"#1ec48b"},{id:"crow",name:"Raven Crow",tag:"Flying Bird",icon:"\uD83D\uDC26‍⬛",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:14.6,jumpForce:10.6,scale:0.95,attackName:"Murder Caw & Swoop",attackDesc:"Piercing caw shockwave + talon slash that startles owners and zookeepers!",attackCooldown:1.4,specialName:"Shadow Flock Dive",specialDesc:"Hold Space to FLY! Rockets forward in a dark wing-burst that confuses guards!",specialCooldown:5,summary:"Glossy midnight-black corvid with keen intelligence, swift wings, and startling caws.",accent:"#4a5568"},{id:"cougar",name:"Mountain Cougar",tag:"Land Apex Cat",icon:"\uD83D\uDC06",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:15.2,jumpForce:13,scale:1.22,attackName:"Apex Pounce",attackDesc:"Explosive forward claw lunge that slams and stuns owners & zookeepers!",attackCooldown:1.35,specialName:"Mountain Ambush Leap",specialDesc:"Powerhouse feline super-leap that clears fences, cars, and Zoo walls in one bound!",specialCooldown:4.8,summary:"Muscular tawny mountain lion built for blazing sprints and colossal leaps.",accent:"#c9935b"},{id:"lion",name:"African Lion",tag:"Land King",icon:"\uD83E\uDD81",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:14.2,jumpForce:11.4,scale:1.32,attackName:"King's Mighty Roar",attackDesc:"Colossal 360° golden roar shockwave that stuns every nearby owner & zookeeper!",attackCooldown:1.9,specialName:"Savanna Charge",specialDesc:"Unstoppable royal sprint burst that knocks guards back & shreds through danger!",specialCooldown:6,summary:"Majestic golden-maned king of the wild with an earth-shaking roar and fearless charge.",accent:"#d99a2b"},{id:"python",name:"Giant Python",tag:"Aquatic & Burrower",icon:"\uD83D\uDC0D",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:12.8,jumpForce:8,scale:1.24,attackName:"Constrictor Coil Slam",attackDesc:"Heavy whipping constrictor slam that stuns pursuers for extra-long duration!",attackCooldown:1.5,specialName:"Silent Slither Surge",specialDesc:"Aquatic & burrower! Blazing ambush slither speed on land AND deep underwater!",specialCooldown:5,summary:"Massive reticulated golden-brown constrictor that swims underwater and tunnels underground.",accent:"#b8893a"},{id:"hedgehog",name:"Spiky Hedgehog",tag:"⭐ MOD ANIMAL",icon:"\uD83E\uDD94",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,isModAnimal:!0,speed:13.5,jumpForce:10.4,scale:0.9,attackName:"Quill Spine Burst",attackDesc:"Launches a 360° ring of razor-sharp 3D quills that stun every nearby owner, zookeeper & hunter!",attackCooldown:1.35,specialName:"Supersonic Spin-Dash",specialDesc:"Curls into a blazing spiny 3D hedgehog ball that rockets across the map bowling over pursuers!",specialCooldown:4.5,summary:"Special Mod Character — adorable spiky woodland hedgehog with 3D layered quills and supersonic spin-dash!",accent:"#8c694a"}];function D6(J){return jJ.find((Q)=>Q.id===J)||jJ[0]}function j8(J,Q=0.86,K=0){let{map:Z,bumpMap:$}=PU(J);if(K>0)return new r8({map:Z,bumpMap:$,bumpScale:0.035,roughness:Q,metalness:0.04,clearcoat:K,clearcoatRoughness:0.22});return new i({map:Z,bumpMap:$,bumpScale:0.04,roughness:Q,metalness:0.02})}function s8(J,Q=0.78,K=0.04){return new i({color:J,roughness:Q,metalness:K})}function wU(J=1446676){return new r8({color:J,roughness:0.14,metalness:0.06,clearcoat:0.85,clearcoatRoughness:0.1})}function Y9(J,{x:Q=0.14,y:K=0.06,z:Z=0.24,radius:$=0.055,iris:W="#9c6220",slit:Y=!1}){let U=TU(W,Y),X=new r8({map:U,roughness:0.06,metalness:0.05,clearcoat:1,clearcoatRoughness:0.04}),q=s8(1774866,0.75),N=new c0($,18,16),H=new c0($*1.12,14,12),E=[];for(let V of[-1,1]){let O=new U0;O.position.set(V*Q,K,Z);let R=new z(H,q);R.scale.set(1,0.94,0.72),R.position.z=-$*0.18,O.add(R);let G=new z(N,X);G.rotation.y=-Math.PI/2,O.add(G),J.add(O),E.push(O)}return E}function SJ(J,{x:Q=0.12,y:K=-0.02,z:Z=0.28,len:$=0.26,count:W=3,color:Y=15657180}){let U=new O8({color:Y}),X=new x0(0.004,0.0015,$,5);X.rotateZ(Math.PI/2);for(let q of[-1,1])for(let N=0;N<W;N++){let H=new z(X,U);H.position.set(q*(Q+$*0.35),K+(N-1)*0.025,Z-N*0.012),H.rotation.y=q*(-0.25+N*0.1),H.rotation.z=q*(-0.12+N*0.09),J.add(H)}}function a8(J,Q,K){let Z=new z(new o8(J,Q,10,18),K);return Z.castShadow=!0,Z.receiveShadow=!0,Z}function I0(J,Q,K=1,Z=1,$=1){let W=new z(new c0(J,22,18),Q);return W.scale.set(K,Z,$),W.castShadow=!0,W.receiveShadow=!0,W}function M9(J,Q,K,Z,$,W,Y=[1.1,0.65,1.4]){let U=new U0,X=a8(K,J,$);X.position.y=-J*0.5,U.add(X);let q=new U0;q.position.y=-J,U.add(q);let N=a8(Z,Q,W||$);N.position.y=-Q*0.5,q.add(N);let H=I0(Z*1.15,W||$,Y[0],Y[1],Y[2]);return H.position.set(0,-Q-Z*0.3,Z*0.45),q.add(H),{hip:U,knee:q,paw:H}}function G6(J,Q,K,Z,$){let W=new U0,Y=[],U=W;for(let X=0;X<J;X++){let q=X/Math.max(1,J-1),N=X8.lerp(Q,K,q),H=new U0;if(X>0)H.position.z=-Z*0.88;let E=a8(N,Z,$);E.rotation.x=Math.PI/2,E.position.z=-Z*0.45,H.add(E),U.add(H),Y.push(H),U=H}return{root:W,segments:Y}}function V6(J){let Q=new U0,K=new U0;Q.add(K);let Z={root:Q,bodyPivot:K,torso:null,head:null,ears:[],legs:[],flippers:[],wings:[],tail:null,cheeks:[],style:"quadruped",baseHeight:0.65},$=wU(1577748),W=wU(14256790);if(J==="otter"){Z.style="otter",Z.baseHeight=0.42;let U=j8({id:"otter",baseColor:"#563c28",undercoatColor:"#372417",highlightColor:"#7a593f",pattern:"sleek",seed:11},0.52,0.32),X=j8({id:"otter_belly",baseColor:"#c7b093",undercoatColor:"#9e8468",highlightColor:"#dfd0ba",pattern:"sleek",seed:12},0.62,0.18),q=s8(2956820,0.55),N=new U0;K.add(N),Z.torso=N;let H=a8(0.28,0.92,U);H.rotation.x=Math.PI/2,H.scale.set(1.02,1,0.88),N.add(H);let E=I0(0.25,X,0.88,0.72,1.45);E.position.set(0,-0.09,0.14),N.add(E);let V=I0(0.27,U,1.02,0.92,1.15);V.position.set(0,0,-0.44),N.add(V);let O=new U0;O.position.set(0,0.13,0.64),N.add(O),Z.head=O;let R=a8(0.2,0.24,U);R.rotation.x=Math.PI/2.6,R.position.set(0,-0.06,-0.14),O.add(R);let G=I0(0.22,U,1.08,0.84,1.12);O.add(G);let D=I0(0.145,X,1.12,0.78,1.05);D.position.set(0,-0.04,0.18),O.add(D);let L=I0(0.055,$,1.25,0.85,0.8);L.position.set(0,0.005,0.31),O.add(L),Y9(O,{x:0.125,y:0.06,z:0.16,radius:0.044,iris:"#3d2514"}),SJ(O,{x:0.11,y:-0.03,z:0.23,len:0.26,count:4});for(let _ of[-1,1]){let C=I0(0.055,U,0.7,0.9,0.55);C.position.set(_*0.19,0.08,-0.04),O.add(C),Z.ears.push(C)}let F=[[-0.22,-0.12,0.36],[0.22,-0.12,0.36],[-0.23,-0.12,-0.38],[0.23,-0.12,-0.38]];for(let[_,C,P]of F){let v=M9(0.16,0.14,0.085,0.068,U,q,[1.55,0.45,1.8]);v.hip.position.set(_,C,P),N.add(v.hip),Z.legs.push(v)}let A=G6(5,0.15,0.045,0.23,U);A.root.position.set(0,-0.02,-0.58),N.add(A.root),Z.tail=A}else if(J==="seal"){Z.style="seal",Z.baseHeight=0.36;let U=j8({id:"seal",baseColor:"#8d969c",undercoatColor:"#5c666d",highlightColor:"#c3ccd1",pattern:"spotted",patternColor:"#3a4147",seed:21},0.42,0.45),X=j8({id:"seal_belly",baseColor:"#bfc6ca",undercoatColor:"#98a1a8",highlightColor:"#dde3e6",pattern:"sleek",seed:22},0.48,0.35),q=s8(4936537,0.45),N=new U0;K.add(N),Z.torso=N;let H=I0(0.42,U,1,0.85,2.05);N.add(H);let E=I0(0.36,X,0.92,0.65,1.85);E.position.set(0,-0.14,0.05),N.add(E);let V=new U0;V.position.set(0,0.18,0.82),N.add(V),Z.head=V;let O=I0(0.28,U,0.95,0.88,1.25);O.position.set(0,-0.07,-0.18),V.add(O);let R=I0(0.24,U,1,0.92,1.15);V.add(R);let G=I0(0.14,X,1.08,0.78,1.12);G.position.set(0,-0.05,0.21),V.add(G);let D=I0(0.055,$,1.15,0.75,0.75);D.position.set(0,0,0.34),V.add(D),Y9(V,{x:0.13,y:0.06,z:0.17,radius:0.062,iris:"#1f1610"}),SJ(V,{x:0.1,y:-0.04,z:0.25,len:0.28,count:4,color:15132907});for(let F of[-1,1]){let A=new U0;A.position.set(F*0.35,-0.16,0.34);let _=I0(0.18,q,1.85,0.26,0.95);_.position.set(F*0.22,-0.03,-0.06),_.rotation.y=F*-0.45,A.add(_),N.add(A),Z.flippers.push(A)}let L=new U0;L.position.set(0,-0.06,-0.82),N.add(L);for(let F of[-1,1]){let A=I0(0.17,q,0.9,0.24,1.9);A.position.set(F*0.16,-0.02,-0.22),A.rotation.y=F*0.28,L.add(A)}Z.tail={root:L,segments:[L]}}else if(J==="red_panda"){Z.style="quadruped",Z.baseHeight=0.56;let U=j8({id:"rp_red",baseColor:"#c44b1d",undercoatColor:"#8d2d0d",highlightColor:"#e6743c",seed:31},0.92),X=j8({id:"rp_dark",baseColor:"#251914",undercoatColor:"#140c09",highlightColor:"#402c24",seed:32},0.9),q=j8({id:"rp_cream",baseColor:"#f2e8dc",undercoatColor:"#d8c8b6",highlightColor:"#ffffff",seed:33},0.92),N=j8({id:"rp_tail",baseColor:"#cb5020",undercoatColor:"#8e2d0d",highlightColor:"#e97e46",pattern:"ringed",patternColor:"#291710",seed:34},0.94),H=new U0;K.add(H),Z.torso=H;let E=a8(0.28,0.62,U);E.rotation.x=Math.PI/2,H.add(E);let V=I0(0.26,X,0.94,0.72,1.48);V.position.set(0,-0.1,0),H.add(V);let O=new U0;O.position.set(0,0.16,0.52),H.add(O),Z.head=O,O.add(I0(0.24,U,1.12,0.94,1));let R=I0(0.12,q,1.15,0.85,1.05);R.position.set(0,-0.05,0.2),O.add(R);for(let F of[-1,1]){let A=I0(0.095,q,1,0.75,0.7);A.position.set(F*0.15,-0.05,0.12),O.add(A);let _=I0(0.042,q,1.1,0.7,0.6);_.position.set(F*0.1,0.12,0.19),O.add(_);let C=I0(0.036,U,0.7,1.35,0.5);C.position.set(F*0.085,-0.01,0.21),O.add(C);let P=new U0;P.position.set(F*0.17,0.21,0);let v=I0(0.09,q,0.85,1.15,0.45),B=I0(0.06,X,0.75,1.05,0.45);B.position.z=0.015,P.add(v,B),P.rotation.z=F*-0.25,O.add(P),Z.ears.push(P)}let G=I0(0.042,$,1.15,0.85,0.8);G.position.set(0,-0.02,0.31),O.add(G),Y9(O,{x:0.11,y:0.045,z:0.195,radius:0.045,iris:"#301d12"});let D=[[-0.19,-0.1,0.28],[0.19,-0.1,0.28],[-0.2,-0.1,-0.28],[0.2,-0.1,-0.28]];for(let[F,A,_]of D){let C=M9(0.22,0.19,0.088,0.072,X,X,[1.25,0.58,1.45]);C.hip.position.set(F,A,_),H.add(C.hip),Z.legs.push(C)}let L=G6(5,0.145,0.11,0.23,N);L.root.position.set(0,0.02,-0.44),H.add(L.root),Z.tail=L}else if(J==="cat"){Z.style="quadruped",Z.baseHeight=0.62;let U=j8({id:"cat_tabby",baseColor:"#d9883a",undercoatColor:"#ad5e1d",highlightColor:"#f2b872",pattern:"tabby",patternColor:"#69340e",seed:41},0.85),X=j8({id:"cat_cream",baseColor:"#f4e6d2",undercoatColor:"#dfd0bc",highlightColor:"#ffffff",seed:42},0.88),q=new U0;K.add(q),Z.torso=q;let N=a8(0.21,0.68,U);N.rotation.x=Math.PI/2,N.scale.set(0.92,1,1.02),q.add(N);let H=I0(0.19,X,0.85,0.9,1.1);H.position.set(0,-0.05,0.3),q.add(H);let E=new U0;E.position.set(0,0.22,0.54),q.add(E),Z.head=E;let V=a8(0.13,0.22,U);V.rotation.x=0.65,V.position.set(0,-0.1,-0.12),E.add(V),E.add(I0(0.2,U,1.05,0.94,1.02));let O=I0(0.095,X,1.15,0.8,1);O.position.set(0,-0.055,0.17),E.add(O);let R=I0(0.032,W,1.1,0.8,0.7);R.position.set(0,-0.025,0.255),E.add(R),Y9(E,{x:0.095,y:0.04,z:0.165,radius:0.046,iris:"#7db538",slit:!0}),SJ(E,{x:0.09,y:-0.045,z:0.21,len:0.28,count:3,color:16777215});let G=new U8(0.075,0.16,12),D=s8(14393502,0.8);for(let A of[-1,1]){let _=new U0;_.position.set(A*0.12,0.19,0.01),_.rotation.z=A*-0.22;let C=new z(G,U);C.castShadow=!0;let P=new z(new U8(0.045,0.11,10),D);P.position.set(0,-0.01,0.024),_.add(C,P),E.add(_),Z.ears.push(_)}let L=[[-0.14,-0.08,0.3],[0.14,-0.08,0.3],[-0.15,-0.08,-0.32],[0.15,-0.08,-0.32]];for(let[A,_,C]of L){let P=M9(0.26,0.24,0.062,0.048,U,X,[1.15,0.55,1.35]);P.hip.position.set(A,_,C),q.add(P.hip),Z.legs.push(P)}let F=G6(6,0.055,0.036,0.17,U);F.root.position.set(0,0.1,-0.42),F.root.rotation.x=0.55,q.add(F.root),Z.tail=F}else if(J==="dog"){Z.style="quadruped",Z.baseHeight=0.78;let U=j8({id:"dog_gold",baseColor:"#d9a455",undercoatColor:"#b07b32",highlightColor:"#f3d296",seed:51},0.88),X=j8({id:"dog_cream",baseColor:"#eed6a8",undercoatColor:"#cfb17c",highlightColor:"#fff0cf",seed:52},0.9),q=new U0;K.add(q),Z.torso=q;let N=I0(0.32,U,0.92,1.02,1.2);N.position.set(0,0.02,0.24),q.add(N);let H=a8(0.25,0.62,U);H.rotation.x=Math.PI/2,H.position.set(0,0.02,-0.14),q.add(H);let E=I0(0.26,X,0.95,1,0.85);E.position.set(0,-0.02,0.44),q.add(E);let V=new U0;V.position.set(0,0.34,0.64),q.add(V),Z.head=V;let O=a8(0.18,0.28,U);O.rotation.x=0.58,O.position.set(0,-0.15,-0.14),V.add(O),V.add(I0(0.22,U,1.02,0.95,1.08));let R=a8(0.105,0.2,X);R.rotation.x=Math.PI/2,R.position.set(0,-0.04,0.23),V.add(R);let G=I0(0.056,$,1.15,0.85,0.85);G.position.set(0,0.005,0.36),V.add(G);let D=I0(0.045,s8(14708090,0.4),0.85,0.35,1.4);D.position.set(0,-0.11,0.27),D.rotation.x=0.35,V.add(D),Y9(V,{x:0.115,y:0.05,z:0.175,radius:0.046,iris:"#5c3818"});for(let A of[-1,1]){let _=new U0;_.position.set(A*0.2,0.08,0.01);let C=I0(0.1,U,0.42,1.65,0.95);C.position.set(A*0.02,-0.13,0),_.add(C),_.rotation.z=A*0.18,V.add(_),Z.ears.push(_)}let L=[[-0.19,-0.1,0.36],[0.19,-0.1,0.36],[-0.2,-0.1,-0.38],[0.2,-0.1,-0.38]];for(let[A,_,C]of L){let P=M9(0.32,0.31,0.085,0.064,U,X,[1.2,0.6,1.4]);P.hip.position.set(A,_,C),q.add(P.hip),Z.legs.push(P)}let F=G6(5,0.085,0.045,0.18,X);F.root.position.set(0,0.1,-0.5),F.root.rotation.x=0.35,q.add(F.root),Z.tail=F}else if(J==="hamster"){Z.style="hamster",Z.baseHeight=0.34;let U=j8({id:"ham_gold",baseColor:"#dfa15a",undercoatColor:"#b37534",highlightColor:"#f8cfa0",seed:61},0.95),X=j8({id:"ham_cream",baseColor:"#faf2e6",undercoatColor:"#e2d4c2",highlightColor:"#ffffff",seed:62},0.95),q=s8(15246765,0.65),N=new U0;K.add(N),Z.torso=N;let H=I0(0.34,U,1.06,0.92,1.28);N.add(H);let E=I0(0.3,X,0.98,0.72,1.15);E.position.set(0,-0.1,0.04),N.add(E);let V=new U0;V.position.set(0,0.08,0.38),N.add(V),Z.head=V,V.add(I0(0.24,U,1.12,0.95,0.98));for(let D of[-1,1]){let L=I0(0.135,X,1.08,0.95,0.95);L.position.set(D*0.16,-0.05,0.11),V.add(L),Z.cheeks.push(L);let F=new U0;F.position.set(D*0.17,0.19,-0.02);let A=I0(0.075,q,0.95,1,0.38);F.add(A),F.rotation.z=D*-0.3,V.add(F),Z.ears.push(F)}let O=I0(0.038,W,1.1,0.85,0.8);O.position.set(0,-0.015,0.245),V.add(O),Y9(V,{x:0.115,y:0.06,z:0.19,radius:0.048,iris:"#16110e"}),SJ(V,{x:0.1,y:-0.03,z:0.21,len:0.22,count:3,color:16777215});let R=[[-0.2,-0.18,0.2],[0.2,-0.18,0.2],[-0.22,-0.18,-0.22],[0.22,-0.18,-0.22]];for(let[D,L,F]of R){let A=M9(0.08,0.07,0.058,0.044,X,q,[1.3,0.5,1.5]);A.hip.position.set(D,L,F),N.add(A.hip),Z.legs.push(A)}let G=new U0;G.position.set(0,-0.04,-0.42),G.add(I0(0.055,q,0.9,0.9,1.2)),N.add(G),Z.tail={root:G,segments:[G]}}else if(J==="falcon"||J==="owl"){Z.style="bird",Z.baseHeight=0.56;let U=J==="owl",X=j8(U?{id:"owl_plume",baseColor:"#c89b62",undercoatColor:"#916738",highlightColor:"#f5e4c8",pattern:"owl",patternColor:"#5c3f20",seed:71}:{id:"falcon_plume",baseColor:"#485b6e",undercoatColor:"#2c3947",highlightColor:"#8ba2b8",pattern:"feathers",patternColor:"#1f2933",seed:72},0.86),q=j8(U?{id:"owl_breast",baseColor:"#f7f1e6",undercoatColor:"#dfd3c1",highlightColor:"#ffffff",pattern:"owl",patternColor:"#b59b7c",seed:73}:{id:"falcon_breast",baseColor:"#ece4d5",undercoatColor:"#cfc3ae",highlightColor:"#ffffff",pattern:"feathers",patternColor:"#4d463c",seed:74},0.88),N=s8(U?14271116:14922029,0.35,0.12),H=s8(U?7035981:14460712,0.48),E=new U0;K.add(E),Z.torso=E;let V=I0(0.28,X,0.92,0.95,1.48);V.rotation.x=-0.22,E.add(V);let O=I0(0.25,q,0.88,0.88,1.15);O.position.set(0,-0.04,0.16),E.add(O);let R=new U0;if(R.position.set(0,0.28,0.36),E.add(R),Z.head=R,R.add(I0(U?0.23:0.175,U?q:X,U?1.12:0.95,1,U?0.95:1.08)),U){let L=I0(0.22,X,1.18,1.04,0.55);L.position.set(0,0,-0.04),R.add(L),Y9(R,{x:0.095,y:0.04,z:0.17,radius:0.056,iris:"#1e120a"})}else{let L=I0(0.176,s8(2239542,0.8),0.98,0.82,1.02);L.position.set(0,0.05,0.01),R.add(L),Y9(R,{x:0.1,y:0.035,z:0.125,radius:0.042,iris:"#d99e26"})}let G=new z(new U8(0.055,0.18,10),N);G.rotation.x=Math.PI/2+0.38,G.position.set(0,-0.03,U?0.21:0.22),R.add(G);for(let L of[-1,1]){let F=new U0;F.position.set(L*0.24,0.1,0.06);let A=I0(0.22,X,2.2,0.22,1.15);A.position.set(L*0.42,0,-0.05),F.add(A);let _=new U0;_.position.set(L*0.84,0,-0.06),F.add(_);for(let C=0;C<5;C++){let P=I0(0.08,X,3.2-C*0.32,0.16,0.58);P.position.set(L*(0.28-C*0.03),0,-0.08-C*0.075),P.rotation.y=L*(-0.12-C*0.11),_.add(P)}E.add(F),Z.wings.push({root:F,outer:_,side:L})}let D=new U0;D.position.set(0,-0.04,-0.44);for(let L=-2;L<=2;L++){let F=I0(0.075,X,0.72,0.16,2.6);F.position.set(L*0.055,0,-0.2),F.rotation.y=-L*0.13,D.add(F)}E.add(D),Z.tail={root:D,segments:[D]};for(let L of[-1,1]){let F=M9(0.18,0.2,0.055,0.034,q,H,[1.5,0.45,1.8]);F.hip.position.set(L*0.12,-0.2,-0.02),E.add(F.hip),Z.legs.push(F)}}else if(J==="fox"){Z.style="quadruped",Z.baseHeight=0.68;let U=j8({id:"fox_orange",baseColor:"#d9571e",undercoatColor:"#9e330c",highlightColor:"#f58442",seed:81},0.86),X=j8({id:"fox_white",baseColor:"#f7f4ee",undercoatColor:"#dcd6cc",highlightColor:"#ffffff",seed:82},0.88),q=s8(1775381,0.85),N=new U0;K.add(N),Z.torso=N;let H=a8(0.22,0.74,U);H.rotation.x=Math.PI/2,N.add(H);let E=I0(0.2,X,0.9,0.95,1.15);E.position.set(0,-0.05,0.34),N.add(E);let V=new U0;V.position.set(0,0.26,0.58),N.add(V),Z.head=V,V.add(I0(0.19,U,1.05,0.92,1.08));let O=new z(new U8(0.1,0.28,14),U);O.rotation.x=Math.PI/2,O.position.set(0,-0.04,0.25),V.add(O);let R=I0(0.085,X,1.05,0.55,1.25);R.position.set(0,-0.09,0.16),V.add(R);let G=I0(0.036,$,1,0.85,0.85);G.position.set(0,-0.03,0.39),V.add(G),Y9(V,{x:0.095,y:0.045,z:0.15,radius:0.043,iris:"#d98824",slit:!0});for(let A of[-1,1]){let _=new U0;_.position.set(A*0.125,0.22,-0.01),_.rotation.z=A*-0.18;let C=new z(new U8(0.075,0.22,12),U),P=new z(new U8(0.04,0.09,10),q);P.position.y=0.075,_.add(C,P),V.add(_),Z.ears.push(_)}let D=[[-0.15,-0.1,0.32],[0.15,-0.1,0.32],[-0.16,-0.1,-0.34],[0.16,-0.1,-0.34]];for(let[A,_,C]of D){let P=M9(0.28,0.27,0.065,0.046,U,q,[1.1,0.55,1.35]);P.hip.position.set(A,_,C),N.add(P.hip),Z.legs.push(P)}let L=G6(5,0.135,0.08,0.21,U),F=I0(0.11,X,0.95,0.95,1.45);F.position.z=-0.18,L.segments[L.segments.length-1].add(F),L.root.position.set(0,0.04,-0.46),N.add(L.root),Z.tail=L}else{Z.style="rabbit",Z.baseHeight=0.44;let U=j8({id:"rabbit_snow",baseColor:"#f3f2ee",undercoatColor:"#d9d8d2",highlightColor:"#ffffff",seed:91},0.95),X=s8(15446714,0.7),q=new U0;K.add(q),Z.torso=q;let N=I0(0.32,U,0.96,0.96,1.25);N.position.set(0,0.02,-0.08),q.add(N);let H=I0(0.24,U,0.9,0.92,1);H.position.set(0,0.05,0.22),q.add(H);let E=new U0;E.position.set(0,0.24,0.42),q.add(E),Z.head=E,E.add(I0(0.2,U,0.95,0.94,1.15));let V=I0(0.036,W,1,0.75,0.8);V.position.set(0,-0.02,0.235),E.add(V),Y9(E,{x:0.115,y:0.045,z:0.135,radius:0.048,iris:"#543222"}),SJ(E,{x:0.09,y:-0.03,z:0.19,len:0.22,count:3,color:16777215});for(let R of[-1,1]){let G=new U0;G.position.set(R*0.085,0.18,-0.04),G.rotation.z=R*-0.14,G.rotation.x=-0.12;let D=I0(0.075,U,0.72,3.1,0.45);D.position.y=0.22;let L=I0(0.048,X,0.62,2.5,0.35);L.position.set(0,0.21,0.022),G.add(D,L),E.add(G),Z.ears.push(G)}for(let R of[-1,1]){let G=M9(0.15,0.14,0.056,0.042,U,U,[1.15,0.55,1.3]);G.hip.position.set(R*0.14,-0.1,0.26),q.add(G.hip),Z.legs.push(G)}for(let R of[-1,1]){let G=M9(0.22,0.2,0.095,0.065,U,U,[1.25,0.55,2.3]);G.hip.position.set(R*0.2,-0.08,-0.22),q.add(G.hip),Z.legs.push(G)}let O=new U0;O.position.set(0,0.04,-0.44),O.add(I0(0.12,U,1,1,1)),q.add(O),Z.tail={root:O,segments:[O]}}if(J==="snake"){K.clear(),Z.style="snake",Z.baseHeight=0.16,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=j8({id:"snake_scales",baseColor:"#2c7d42",undercoatColor:"#1b542b",highlightColor:"#67b863",pattern:"scales",patternColor:"#14331d",seed:105},0.34,0.55),X=s8(13358750,0.45),q=new O8({color:15086148}),N=new U0;K.add(N),Z.torso=N;let H=new U0;H.position.set(0,0.08,0.52),N.add(H),Z.head=H;let E=I0(0.16,U,1.05,0.62,1.48);H.add(E);let V=I0(0.13,X,0.92,0.35,1.32);V.position.set(0,-0.05,0.02),H.add(V),Y9(H,{x:0.1,y:0.04,z:0.08,radius:0.042,iris:"#e8a825",slit:!0});let O=new U0;O.position.set(0,-0.02,0.22);let R=new z(new x0(0.008,0.008,0.18,5),q);R.rotation.x=Math.PI/2,R.position.z=0.09,O.add(R);for(let D of[-1,1]){let L=new z(new x0(0.006,0.004,0.09,5),q);L.rotation.x=Math.PI/2,L.rotation.z=D*0.45,L.position.set(D*0.025,0,0.2),O.add(L)}H.add(O),Z.tongue=O;let G=G6(10,0.135,0.028,0.24,U);G.root.position.set(0,0.02,0.36),N.add(G.root),Z.tail=G}if(J==="python"){K.clear(),Z.style="snake",Z.baseHeight=0.2,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=j8({id:"python_scales",baseColor:"#a88442",undercoatColor:"#694d22",highlightColor:"#e0c27b",pattern:"scales",patternColor:"#2e2011",seed:109},0.32,0.58),X=s8(15129011,0.48),q=new O8({color:15086148}),N=new U0;K.add(N),Z.torso=N;let H=new U0;H.position.set(0,0.1,0.62),N.add(H),Z.head=H,H.add(I0(0.2,U,1.08,0.66,1.52));let E=I0(0.16,X,0.94,0.38,1.38);E.position.set(0,-0.06,0.03),H.add(E),Y9(H,{x:0.125,y:0.045,z:0.1,radius:0.045,iris:"#d9981e",slit:!0});let V=new U0;V.position.set(0,-0.02,0.28);let O=new z(new x0(0.009,0.009,0.22,5),q);O.rotation.x=Math.PI/2,O.position.z=0.11,V.add(O);for(let G of[-1,1]){let D=new z(new x0(0.007,0.004,0.11,5),q);D.rotation.x=Math.PI/2,D.rotation.z=G*0.45,D.position.set(G*0.028,0,0.24),V.add(D)}H.add(V),Z.tongue=V;let R=G6(12,0.185,0.036,0.28,U);R.root.position.set(0,0.02,0.42),N.add(R.root),Z.tail=R}if(J==="hummingbird"||J==="crow"){K.clear(),Z.style="bird",Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=J==="hummingbird";Z.baseHeight=U?0.48:0.54;let X=U?j8({id:"hum_green",baseColor:"#179c68",undercoatColor:"#0c6b48",highlightColor:"#48f2a8",pattern:"feathers",patternColor:"#0a4a33",seed:112},0.35,0.6):j8({id:"crow_black",baseColor:"#1f242c",undercoatColor:"#11141a",highlightColor:"#435166",pattern:"feathers",patternColor:"#0a0c10",seed:113},0.42,0.35),q=U?new r8({color:15080523,roughness:0.22,metalness:0.25,clearcoat:0.85}):X,N=s8(1447964,0.3,0.15),H=new U0;K.add(H),Z.torso=H;let E=I0(U?0.2:0.26,X,0.86,0.9,1.45);E.rotation.x=-0.22,H.add(E);let V=I0(U?0.17:0.22,q,0.84,0.82,1);V.position.set(0,-0.02,0.14),H.add(V);let O=new U0;if(O.position.set(0,U?0.2:0.26,U?0.24:0.34),H.add(O),Z.head=O,O.add(I0(U?0.14:0.17,X,0.96,0.96,1.1)),U){let D=I0(0.11,q,1.02,0.72,0.85);D.position.set(0,-0.06,0.08),O.add(D)}Y9(O,{x:U?0.08:0.095,y:0.03,z:0.1,radius:0.034,iris:"#1a1612"});let R=new z(new U8(U?0.022:0.052,U?0.44:0.24,10),N);R.rotation.x=Math.PI/2,R.position.set(0,-0.01,U?0.34:0.24),O.add(R);for(let D of[-1,1]){let L=new U0;L.position.set(D*(U?0.15:0.22),0.08,0.04);let F=I0(U?0.14:0.2,X,U?2.4:2.2,0.18,U?0.75:1.1);F.position.set(D*(U?0.32:0.4),0,-0.04),L.add(F);let A=new U0;A.position.set(D*(U?0.6:0.8),0,-0.05),L.add(A);for(let _=0;_<4;_++){let C=I0(U?0.05:0.075,X,3-_*0.35,0.14,0.52);C.position.set(D*(0.22-_*0.025),0,-0.05-_*0.06),C.rotation.y=D*(-0.1-_*0.11),A.add(C)}H.add(L),Z.wings.push({root:L,outer:A,side:D})}let G=new U0;G.position.set(0,-0.03,U?-0.28:-0.4);for(let D=-2;D<=2;D++){let L=I0(U?0.048:0.07,X,0.68,0.15,2.5);L.position.set(D*0.04,0,-0.16),L.rotation.y=-D*0.14,G.add(L)}H.add(G),Z.tail={root:G,segments:[G]};for(let D of[-1,1]){let L=M9(0.14,0.16,0.04,0.026,N,N,[1.4,0.45,1.7]);L.hip.position.set(D*0.09,-0.16,-0.02),H.add(L.hip),Z.legs.push(L)}}if(J==="bat"){K.clear(),Z.style="bird",Z.baseHeight=0.52,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=j8({id:"bat_fur",baseColor:"#2f242c",undercoatColor:"#1b1419",highlightColor:"#54434f",seed:118},0.92),X=new i({color:2497828,roughness:0.65,side:h8}),q=s8(4141627,0.7),N=new U0;K.add(N),Z.torso=N,N.add(I0(0.24,U,0.9,0.95,1.32));let H=new U0;H.position.set(0,0.18,0.34),N.add(H),Z.head=H,H.add(I0(0.175,U,1,0.92,1.08));let E=I0(0.042,W,1.1,1.1,0.75);E.position.set(0,-0.01,0.19),H.add(E),Y9(H,{x:0.085,y:0.035,z:0.135,radius:0.042,iris:"#b83b2c"});for(let V of[-1,1]){let O=new U0;O.position.set(V*0.11,0.19,0),O.rotation.z=V*-0.22;let R=new z(new U8(0.07,0.24,10),U);O.add(R),H.add(O),Z.ears.push(O)}for(let V of[-1,1]){let O=new U0;O.position.set(V*0.2,0.06,0.06);let R=a8(0.032,0.62,q);R.rotation.z=Math.PI/2,R.position.set(V*0.32,0.04,0.05),O.add(R);let G=I0(0.24,X,1.9,0.08,1.45);G.position.set(V*0.36,0,-0.14),O.add(G);let D=new U0;D.position.set(V*0.68,0.03,0.02),O.add(D);for(let L=0;L<4;L++){let F=a8(0.02,0.58-L*0.06,q);F.rotation.z=Math.PI/2,F.rotation.y=V*(-0.15-L*0.28),F.position.set(V*(0.28-L*0.05),0,-0.06-L*0.11),D.add(F);let A=I0(0.16,X,2.2-L*0.2,0.06,0.88);A.position.set(V*(0.3-L*0.05),0,-0.12-L*0.11),D.add(A)}N.add(O),Z.wings.push({root:O,outer:D,side:V})}for(let V of[-1,1]){let O=M9(0.14,0.14,0.04,0.03,U,q,[1.2,0.5,1.5]);O.hip.position.set(V*0.1,-0.18,-0.2),N.add(O.hip),Z.legs.push(O)}}if(J==="dragon"){K.clear(),Z.style="dragon",Z.baseHeight=0.78,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=j8({id:"dragon_scales",baseColor:"#a82218",undercoatColor:"#69100b",highlightColor:"#e65432",pattern:"scales",patternColor:"#3d0906",seed:121},0.38,0.52),X=s8(14264402,0.48,0.18),q=s8(15259048,0.35,0.12),N=new i({color:7017486,roughness:0.58,side:h8}),H=new U0;K.add(H),Z.torso=H;let E=I0(0.38,U,0.96,1,1.38);E.position.set(0,0.04,0.18),H.add(E);let V=I0(0.32,X,0.85,0.65,1.55);V.position.set(0,-0.12,0.08),H.add(V);for(let A=0;A<5;A++){let _=new z(new U8(0.06,0.22,6),q);_.position.set(0,0.38-A*0.02,0.38-A*0.22),_.rotation.x=-0.3,H.add(_)}let O=new U0;O.position.set(0,0.54,0.88),H.add(O),Z.head=O;let R=a8(0.18,0.54,U);R.rotation.x=0.68,R.position.set(0,-0.24,-0.24),O.add(R),O.add(I0(0.24,U,0.96,0.84,1.28));let G=a8(0.13,0.32,U);G.rotation.x=Math.PI/2,G.position.set(0,-0.04,0.32),O.add(G),Y9(O,{x:0.145,y:0.055,z:0.16,radius:0.05,iris:"#ffae19",slit:!0});for(let A of[-1,1]){let _=new z(new U8(0.055,0.48,8),q);_.position.set(A*0.14,0.22,-0.18),_.rotation.x=-0.85,_.rotation.z=A*-0.28,O.add(_)}for(let A of[-1,1]){let _=new U0;_.position.set(A*0.32,0.26,0.16);let C=a8(0.055,0.95,U);C.rotation.z=Math.PI/2,C.position.set(A*0.48,0.12,0.04),_.add(C);let P=I0(0.36,N,1.9,0.08,1.35);P.position.set(A*0.52,0.02,-0.22),_.add(P);let v=new U0;v.position.set(A*0.98,0.1,0.02),_.add(v);for(let B=0;B<4;B++){let M=a8(0.032,0.85-B*0.1,U);M.rotation.z=Math.PI/2,M.rotation.y=A*(-0.12-B*0.26),M.position.set(A*(0.42-B*0.07),0,-0.1-B*0.15),v.add(M);let y=I0(0.24,N,2.2-B*0.18,0.06,0.95);y.position.set(A*(0.44-B*0.07),0,-0.18-B*0.16),v.add(y)}H.add(_),Z.wings.push({root:_,outer:v,side:A})}let D=[[-0.25,-0.14,0.36],[0.25,-0.14,0.36],[-0.26,-0.14,-0.38],[0.26,-0.14,-0.38]];for(let[A,_,C]of D){let P=M9(0.32,0.3,0.11,0.08,U,q,[1.3,0.55,1.5]);P.hip.position.set(A,_,C),H.add(P.hip),Z.legs.push(P)}let L=G6(6,0.16,0.045,0.28,U),F=new z(new U8(0.14,0.32,4),q);F.rotation.x=-Math.PI/2,F.position.z=-0.25,L.segments[L.segments.length-1].add(F),L.root.position.set(0,0.02,-0.48),H.add(L.root),Z.tail=L}if(J==="cougar"||J==="lion"){K.clear(),Z.style="quadruped";let U=J==="lion";Z.baseHeight=U?0.84:0.76,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let X=j8(U?{id:"lion_coat",baseColor:"#cfa052",undercoatColor:"#a67932",highlightColor:"#edd08e",seed:131}:{id:"cougar_coat",baseColor:"#b88c5c",undercoatColor:"#8c643b",highlightColor:"#dfc096",seed:132},0.86),q=j8({id:"bigcat_belly",baseColor:"#efe1c8",undercoatColor:"#d1be9f",highlightColor:"#ffffff",seed:133},0.9),N=j8({id:"lion_mane",baseColor:"#693c18",undercoatColor:"#3b1e0a",highlightColor:"#9c622b",seed:134},0.95),H=s8(2497815,0.85),E=new U0;K.add(E),Z.torso=E;let V=I0(U?0.36:0.31,X,0.94,1.04,1.24);V.position.set(0,0.04,0.28),E.add(V);let O=a8(U?0.28:0.24,0.74,X);O.rotation.x=Math.PI/2,O.position.set(0,0.03,-0.14),E.add(O);let R=I0(0.24,q,0.88,0.68,1.55);R.position.set(0,-0.12,0.04),E.add(R);let G=new U0;G.position.set(0,U?0.36:0.3,U?0.72:0.68),E.add(G),Z.head=G;let D=a8(0.2,0.28,X);if(D.rotation.x=0.62,D.position.set(0,-0.14,-0.16),G.add(D),U){let P=I0(0.42,N,1.08,1.12,0.92);P.position.set(0,-0.02,-0.08),G.add(P);for(let v=0;v<10;v++){let B=v/10*Math.PI*2,M=I0(0.18,N,1,1.25,0.85);M.position.set(Math.cos(B)*0.32,Math.sin(B)*0.32-0.02,-0.05),G.add(M)}}G.add(I0(0.24,X,1.04,0.94,1.1));let L=I0(0.13,q,1.15,0.85,1.18);L.position.set(0,-0.06,0.22),G.add(L);let F=I0(0.055,$,1.25,0.82,0.75);F.position.set(0,-0.015,0.35),G.add(F),Y9(G,{x:0.115,y:0.05,z:0.185,radius:0.048,iris:"#d99a26",slit:!0}),SJ(G,{x:0.11,y:-0.05,z:0.26,len:0.32,count:3,color:16249576});for(let P of[-1,1]){let v=new U0;v.position.set(P*0.18,0.22,-0.02);let B=I0(0.082,U?X:H,0.85,1.05,0.45);v.add(B),G.add(v),Z.ears.push(v)}let A=[[-0.21,-0.1,0.4],[0.21,-0.1,0.4],[-0.22,-0.1,-0.42],[0.22,-0.1,-0.42]];for(let[P,v,B]of A){let M=M9(0.35,0.33,0.095,0.072,X,q,[1.28,0.58,1.45]);M.hip.position.set(P,v,B),E.add(M.hip),Z.legs.push(M)}let _=G6(6,0.075,0.042,0.21,X),C=I0(U?0.12:0.068,U?N:H,0.9,0.9,1.5);C.position.z=-0.18,_.segments[_.segments.length-1].add(C),_.root.position.set(0,0.08,-0.54),E.add(_.root),Z.tail=_}if(J==="hedgehog"){K.clear(),Z.style="hamster",Z.baseHeight=0.34,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=j8({id:"hedge_face",baseColor:"#c9b399",undercoatColor:"#9c8369",highlightColor:"#ebe0d2",seed:141},0.92),X=s8(4863269,0.78),q=s8(14602686,0.75),N=s8(14393510,0.7),H=new U0;K.add(H),Z.torso=H,H.add(I0(0.36,U,1.05,0.88,1.32));let E=new U8(0.042,0.28,6);for(let D=0;D<5;D++){let L=0.16-D*0.14,F=D===0||D===4?7:12;for(let A=0;A<F;A++){let _=(A/(F-1)-0.5)*Math.PI*1.05,C=new z(E,(A+D)%2===0?X:q),P=0.33-Math.abs(D-2)*0.025;C.position.set(Math.sin(_)*P,Math.cos(_)*P*0.85+0.05,L),C.rotation.z=-_,C.rotation.x=-0.58,C.castShadow=!0,H.add(C)}}let V=new U0;V.position.set(0,0.02,0.44),H.add(V),Z.head=V;let O=new z(new U8(0.18,0.38,14),U);O.rotation.x=Math.PI/2,O.position.set(0,-0.02,0.08),V.add(O);let R=I0(0.046,$,1,0.9,0.9);R.position.set(0,-0.01,0.27),V.add(R),Y9(V,{x:0.115,y:0.06,z:0.06,radius:0.046,iris:"#16110e"});for(let D of[-1,1]){let L=I0(0.072,U,0.9,1,0.38);L.position.set(D*0.16,0.14,-0.06),V.add(L),Z.ears.push(L)}let G=[[-0.2,-0.18,0.2],[0.2,-0.18,0.2],[-0.22,-0.18,-0.22],[0.22,-0.18,-0.22]];for(let[D,L,F]of G){let A=M9(0.09,0.08,0.056,0.042,U,N,[1.25,0.5,1.45]);A.hip.position.set(D,L,F),H.add(A.hip),Z.legs.push(A)}}if(J==="hamster"){let U=new z(new x8(0.46,0.035,8,22),new O8({color:16769126,transparent:!0,opacity:0.85}));U.rotation.x=Math.PI/2,U.position.y=-0.12,U.visible=!1,K.add(U),Z.flightHalo=U}let Y=D6(J);return Q.scale.setScalar(Y.scale),K.position.y=Z.baseHeight,Z}function i9(J,{time:Q,speedRatio:K,isGrounded:Z,isFlying:$,isUnderwater:W,isBurrowed:Y,attackTimer:U,specialTimer:X,ragdollTimer:q=0,isCrouching:N=!1,animalId:H}){let{bodyPivot:E,torso:V,head:O,legs:R,flippers:G,wings:D,tail:L,ears:F,cheeks:A,tongue:_,flightHalo:C,style:P,baseHeight:v}=J,B=Math.sin(Q*3.1)*0.022;if(V)V.scale.set(1+B,1+B*0.8,1);if(E.rotation.set(0,0,0),E.scale.set(1,1,1),E.position.y=v,O)O.rotation.z=0,O.rotation.x=0;if(C)C.visible=$||W,C.rotation.z=Q*4,C.material.color.setHex(W?7272447:16769126);if(q>0){let b=Math.min(1,q);if(E.position.y=v*0.52+Math.abs(Math.sin(Q*8.5))*0.12*b,E.rotation.z=Math.PI/2*0.92+Math.sin(Q*11)*0.38*b,E.rotation.x=Math.cos(Q*9.2)*0.45*b,R.forEach((u,n)=>{u.hip.rotation.x=Math.sin(Q*13+n*1.7)*1.15,u.hip.rotation.z=Math.cos(Q*11+n)*0.65,u.knee.rotation.x=0.6+Math.sin(Q*15+n)*0.5}),D.forEach((u)=>{u.root.rotation.z=u.side*Math.sin(Q*10)*0.9}),L&&L.segments)L.segments.forEach((u,n)=>{u.rotation.y=Math.sin(Q*10+n)*0.55,u.rotation.x=Math.cos(Q*9+n)*0.35});if(O)O.rotation.z=Math.sin(Q*12)*0.5,O.rotation.x=0.35;return}if(R.forEach((b)=>{b.hip.rotation.z=0}),N&&!$&&!W&&!Y)E.position.y=v*0.56,E.scale.set(1.06,0.72,1.06),E.rotation.x=0.08;let M=K>0.06,c=Q*(P==="hamster"?18:P==="rabbit"?11:10.5);if(X>0){if(H==="hamster"||H==="hedgehog"){E.rotation.x=Q*19,E.position.y=v+Math.abs(Math.sin(Q*19))*0.14;return}if(H==="seal"){if(E.position.y=v*0.65,E.rotation.x=0.08,O)O.rotation.x=-0.25;G.forEach((b,u)=>{b.rotation.y=(u===0?1:-1)*0.55});return}if(H==="cat")E.position.y=v*0.72}if(H==="hamster"&&$){E.position.y=v+Math.sin(Q*6)*0.12,E.rotation.x=0.25,R.forEach((b)=>{b.hip.rotation.x=1.1});return}if(U>0){let b=Math.sin(U/0.45*Math.PI);if(H==="otter")E.rotation.y=(1-U/0.45)*Math.PI*2;else if(H==="red_panda"){if(E.rotation.x=-0.82*b,E.position.y=v+0.25*b,R[0]&&R[1])R[0].hip.rotation.x=-1.2*b+Math.sin(Q*32)*0.5,R[1].hip.rotation.x=-1.2*b-Math.sin(Q*32)*0.5}else if(H==="seal")E.position.y=v+0.35*b,E.rotation.z=Math.sin(U*24)*0.45;else if(H==="hamster")A.forEach((u)=>u.scale.setScalar(1+0.48*b));else if(H==="snake"||H==="python"){if(E.position.y=v+0.25*b,E.position.z=0.48*b,O)O.rotation.x=-0.28*b}else if(H==="dragon"||H==="lion"){if(O)O.rotation.x=-0.35*b;E.position.y=v+0.16*b}else E.rotation.x=0.25*b,E.position.z=0.22*b}else E.position.z=0,A.forEach((b)=>b.scale.setScalar(1));if(P==="snake"){let b=M?W?11.5:10.5:2.6,u=M?0.42:0.14;if(O)O.rotation.y=Math.sin(Q*b)*(M?0.25:0.1),O.position.y=W?0.08+Math.sin(Q*5)*0.06:0.14;if(_){let n=Math.sin(Q*7.5)>0.55;_.visible=n,_.rotation.x=Math.sin(Q*34)*0.25}if(L&&L.segments)L.segments.forEach((n,e)=>{n.rotation.y=Math.sin(Q*b-e*0.62)*u,n.rotation.x=W?Math.cos(Q*6-e*0.5)*0.1:0});return}if(W&&(P==="otter"||P==="seal")){if(E.rotation.x=Math.sin(Q*6.5)*0.14,E.rotation.y+=Math.sin(Q*5.2)*0.12,O)O.rotation.y=-Math.sin(Q*5.2)*0.15;if(R.forEach((b,u)=>{b.hip.rotation.x=0.75+Math.sin(Q*7+u)*0.25,b.knee.rotation.x=0.3}),G.forEach((b,u)=>{b.rotation.z=(u===0?1:-1)*Math.sin(Q*6.5)*0.55,b.rotation.y=(u===0?-1:1)*0.35}),L)L.segments.forEach((b,u)=>{b.rotation.x=Math.sin(Q*8-u*0.7)*0.26,b.rotation.y=Math.cos(Q*5-u*0.6)*0.16});return}if(P==="dragon"){let b=$||!Z,u=b?7.8:2.2;if(D.forEach((n)=>{if(b)n.root.rotation.z=n.side*(Math.sin(Q*u)*0.88+0.25),n.root.rotation.y=0,n.outer.rotation.z=n.side*Math.sin(Q*u-0.65)*0.45;else n.root.rotation.z=n.side*0.55,n.root.rotation.y=n.side*-0.45,n.outer.rotation.z=n.side*-0.5}),b)E.position.y=v+Math.sin(Q*u)*0.16,E.rotation.x=0.14,R.forEach((n)=>{n.hip.rotation.x=0.75});else if(M){let n=[0,Math.PI,Math.PI*0.85,Math.PI*1.85];R.forEach((e,S)=>{e.hip.rotation.x=Math.sin(c+n[S])*0.68*Math.min(1,K)})}else R.forEach((n)=>{n.hip.rotation.x*=0.85});if(L&&L.segments)L.segments.forEach((n,e)=>{n.rotation.y=Math.sin(Q*3.8-e*0.5)*0.18});return}if(P==="bird"){let b=H==="hummingbird",u=$||!Z||b,n=b?36:u?11.5:2.2,e=b?0.72:u?0.95:0.06;if(D.forEach((S)=>{if(u){let p=Math.sin(Q*n)*e+0.18;S.root.rotation.z=S.side*p,S.root.rotation.y=0,S.outer.rotation.z=S.side*Math.sin(Q*n-0.7)*0.48}else S.root.rotation.z=S.side*-1.05,S.root.rotation.y=S.side*-0.42,S.outer.rotation.z=S.side*-0.35}),u)E.position.y=v+Math.sin(Q*n)*0.12,E.rotation.x=0.16,R.forEach((S)=>{S.hip.rotation.x=0.85});else if(M)E.position.y=v+Math.abs(Math.sin(c))*0.07,R.forEach((S,p)=>{let L0=Math.sin(c+p*Math.PI);S.hip.rotation.x=L0*0.65*Math.min(1,K),S.knee.rotation.x=Math.max(0,-L0*0.5)});else R.forEach((S)=>{S.hip.rotation.x=0,S.knee.rotation.x=0});if(O)O.rotation.y=Math.sin(Q*1.9)*0.2;return}if(P==="seal"){if(M){let b=Math.sin(Q*9.5);if(E.position.y=v+Math.max(0,b)*0.16,E.rotation.x=Math.cos(Q*9.5)*0.18,G.forEach((u,n)=>{u.rotation.z=(n===0?1:-1)*(0.2+b*0.35),u.rotation.y=(n===0?-1:1)*(0.25+Math.cos(Q*9.5)*0.3)}),L)L.root.rotation.x=-b*0.22}else G.forEach((b,u)=>{b.rotation.z=(u===0?1:-1)*0.12,b.rotation.y=0});if(O)O.rotation.y=Math.sin(Q*1.6)*0.16,O.rotation.x=Math.sin(Q*2.2)*0.05;return}if(P==="rabbit"){if(M||!Z){let b=Math.sin(c);if(E.position.y=v+(Z?Math.max(0,b)*0.28*Math.min(1,K):0),E.rotation.x=-Math.cos(c)*0.25*Math.min(1,K),R.length===4)R[0].hip.rotation.x=b*0.7,R[1].hip.rotation.x=b*0.7,R[2].hip.rotation.x=-b*0.9,R[3].hip.rotation.x=-b*0.9}else R.forEach((b)=>{b.hip.rotation.x=0,b.knee.rotation.x=0});F.forEach((b,u)=>{b.rotation.x=-0.14+Math.sin(Q*3.5+u)*0.12-(M?0.35:0)});return}if(M){let b=Math.min(1.15,K)*(P==="hamster"?0.55:0.78),u=Math.abs(Math.sin(c))*(Y?0.04:0.1)*Math.min(1,K);E.position.y+=u,E.rotation.x+=Math.sin(c)*0.07*Math.min(1,K);let n=[0,Math.PI,Math.PI*0.85,Math.PI*1.85];R.forEach((e,S)=>{let p=Math.sin(c+n[S]);e.hip.rotation.x=p*b,e.knee.rotation.x=Math.max(0,-Math.cos(c+n[S])*0.55*Math.min(1,K))})}else R.forEach((b)=>{b.hip.rotation.x*=0.8,b.knee.rotation.x*=0.8});if(L&&L.segments){let b=H==="dog"?9:3.2,u=H==="dog"?0.32:0.14;L.segments.forEach((n,e)=>{n.rotation.y=Math.sin(Q*b-e*0.55)*u,n.rotation.x=Math.cos(Q*2.4-e*0.4)*0.06})}if(O)O.rotation.y=Math.sin(Q*1.5)*0.1;F.forEach((b,u)=>{b.rotation.x=Math.sin(Q*4.2+u*2.1)*0.05})}var vJ=205,X9=-0.35;function SU(J){return typeof J==="string"&&J.startsWith("ocean")}function zU(J,Q){if(J>=-14.5&&J<=14.5&&Q>=-10.5&&Q<=8.5)return"house";let K=k8(Q);if(J>K+2){let Z=J-K;if(Q<-62)return"ocean_arctic";if(Q>=130)return"ocean_shipwreck";if(Z>=64)return"ocean_abyss";if(Q<45)return"ocean_reef";return"ocean_kelp"}if(J>K-10)return"beach";if(J>=-58&&J<=56&&Q>=-24&&Q<=42)return"neighborhood";if(Q<-18&&J>=10)return"snow";if(Q<-18&&J<10)return"forest";if(Q>38&&J<54)return"desert";if(J<-58&&Q<=38&&Q>=-18)return"forest";return"neighborhood"}function jU(J){switch(J){case"house":return"Owner's House";case"neighborhood":return"Little Streets";case"forest":return"Big Forest";case"snow":return"Snow Places";case"desert":return"Golden Desert";case"beach":return"Sandy Coast";case"ocean_arctic":return"\uD83E\uDDCA Frozen Arctic Sea";case"ocean_reef":return"\uD83E\uDEB8 Vibrant Coral Reef";case"ocean_kelp":return"\uD83C\uDF3F Giant Kelp Forest";case"ocean_shipwreck":return"\uD83C\uDFF4‍☠️ Shipwreck Lagoon";case"ocean_abyss":return"\uD83C\uDF0C Bioluminescent Abyss";case"ocean":return"\uD83C\uDF0A Deep Ocean";default:return"Wildlands"}}function k8(J){return 72+Math.sin(J*0.024)*14+Math.cos(J*0.055)*6}function _8(J,Q){let K=Math.max(Math.abs(J)-46,Math.abs(Q-8)-28),Z=X8.clamp(K/24,0,1),$=k8(Q);if(J>$-10){let Y=J-$;if(Y>=0){let U=Math.min(6.4,Y*0.17+Math.sin(J*0.12)*0.35+Math.cos(Q*0.1)*0.35);if(Y>52&&Q>-70&&Q<138){let X=X8.clamp((Y-52)/22,0,1),q=X8.clamp((Q+70)/18,0,1)*X8.clamp((138-Q)/18,0,1);U+=X*q*5.4}return-0.35-U}else{let U=(Y+10)/10;return X8.lerp(0.35*Z,-0.3,U)}}let W=0;if(J<18&&Q<-12){let Y=X8.clamp((-12-Q)/26,0,1)*X8.clamp((18-J)/24,0,1);W+=Y*(Math.sin(J*0.045)*Math.cos(Q*0.045)*3.2+Math.sin(J*0.11+Q*0.09)*0.9+1.2)}if(J>4&&Q<-14){let Y=X8.clamp((-14-Q)/28,0,1)*X8.clamp((J-4)/26,0,1),U=X8.clamp(($-14-J)/20,0,1);W+=Y*U*(3.5+Math.sin(J*0.05)*2.8+Math.cos(Q*0.06)*2.4+Math.sin((J+Q)*0.08)*1.1)}if(Q>34&&J<$-12){let Y=Math.max(Math.abs(J-22)-36,Math.abs(Q-88)-38),U=X8.clamp(Y/14,0,1),X=X8.clamp((Q-34)/26,0,1),q=X8.clamp(($-14-J)/22,0,1),N=Math.hypot(J+92,Q-118),H=N<18?-(1-N/18)*2.2:0;W+=U*(X*q*(1.8+Math.sin(J*0.055+Math.sin(Q*0.03)*2)*2.2+Math.cos(Q*0.04)*1.2)+H)}return W*Z}function kq(J,Q){let K=_8(J,Q),Z=k8(Q),$=J>Z-2,W=Math.hypot(J+92,Q-118)<12.5;if(($||W)&&K<X9)return X9-K;return 0}function v9(J,Q,K,Z,$,W=4.5,Y="wall"){J.push({minX:Q,maxX:K,minZ:Z,maxZ:$,height:W,tag:Y})}function vU(J,Q=J){let K=[],Z=new U0,$=[],W=[],Y=[],U=[],X=[],q=[],N=new c0(420,32,20),H=new S9({side:G9,depthWrite:!1,uniforms:{topColor:{value:new d0(2980040)},horizonColor:{value:new d0(13428727)},bottomColor:{value:new d0(9157332)}},vertexShader:`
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
    `}),E=new z(N,H);Q.add(E);let V=new U0,O=new i({color:16777215,roughness:0.96,metalness:0}),R=new c0(1,12,10);for(let I=0;I<28;I++){let h=new U0,m=I/28*Math.PI*2,o=50+I%5*38;h.position.set(Math.cos(m)*o,58+I%4*9,Math.sin(m)*o);for(let W0=0;W0<4;W0++){let Z0=new z(R,O);Z0.position.set((W0-1.5)*4.5,W0%2*1.4,(W0%3-1)*2.2),Z0.scale.set(6.5+W0%2*2.5,3.2,4.8),h.add(Z0)}V.add(h)}Q.add(V);let G=440,D=112,L=new u9(G,G,D,D);L.rotateX(-Math.PI/2);let F=L.attributes.position,A=new Float32Array(F.count*3),_=new d0;for(let I=0;I<F.count;I++){let h=F.getX(I),m=F.getZ(I),o=_8(h,m);F.setY(I,o);let W0=k8(m),Z0=(Math.sin(h*0.17)*Math.cos(m*0.19)+1)*0.5;if(h>W0+2){let w0=h-W0;if(m<-62)_.setHex(8960207).lerp(new d0(5406873),Z0*0.45);else if(m>=130)_.setHex(13215080).lerp(new d0(8156244),Z0*0.45);else if(w0>=64)_.setHex(1582392).lerp(new d0(989739),Z0*0.5);else if(m<45)_.setHex(14732182).lerp(new d0(7586494),Z0*0.4);else _.setHex(4883040).lerp(new d0(2907209),Z0*0.5)}else if(h>W0-11)_.setHex(15060372).lerp(new d0(14269566),Z0*0.35);else if(m>36&&h<W0-11)if(Math.hypot(h+92,m-118)<14)_.setHex(6921806);else _.setHex(14923885).lerp(new d0(13603658),Z0*0.45);else if(m<-18&&h>10){let w0=X8.clamp((h-10)/14,0,1)*X8.clamp((-18-m)/14,0,1);if(_.setHex(5606468).lerp(new d0(15660539),w0),w0>0.6)_.lerp(new d0(13886706),Z0*0.25)}else if(m<-18||h<-55)_.setHex(3829298).lerp(new d0(5473342),Z0*0.5);else _.setHex(6202184).lerp(new d0(7648598),Z0*0.35);A[I*3]=_.r,A[I*3+1]=_.g,A[I*3+2]=_.b}L.setAttribute("color",new Z9(A,3)),L.computeVertexNormals();let C=new i({vertexColors:!0,roughness:0.92,metalness:0.02}),P=new z(L,C);P.receiveShadow=!0,J.add(P);let v=A9("water");v.repeat.set(22,26);let B=new r8({map:v,color:2006212,roughness:0.14,metalness:0.08,transmission:0.25,transparent:!0,opacity:0.78,side:h8}),M=new u9(190,440,40,60);M.rotateX(-Math.PI/2);let y=new z(M,B);y.position.set(148,X9,0),y.receiveShadow=!0,J.add(y);let c=new z(new m9(12.5,28),B);c.rotation.x=-Math.PI/2,c.position.set(-92,X9,118),J.add(c);let b=new U0;J.add(b);let u=A9("floor");u.repeat.set(7,5);let n=A9("wood"),e=A9("brick");e.repeat.set(4,2);let S=new z(new h0(28.4,0.24,18.4),new i({map:u,roughness:0.72}));S.position.set(0,0.08,-1),S.receiveShadow=!0,b.add(S);let p=new i({color:16051424,roughness:0.82}),L0=new i({color:15656408,roughness:0.88}),C0=new i({color:7030571,roughness:0.7}),i0=new i({map:e,color:9388853,roughness:0.85});function a0(I,h,m,o,W0=5.2,Z0=0.48,w0=p){let r0=m-I,N0=o-h,q8=Math.hypot(r0,N0),f8=(I+m)/2,W9=(h+o)/2,Q9=new z(new h0(q8,W0,Z0),w0);Q9.position.set(f8,W0/2+0.12,W9),Q9.rotation.y=-Math.atan2(N0,r0),Q9.castShadow=!0,Q9.receiveShadow=!0,b.add(Q9);let b9=Math.min(I,m)-Z0*0.65,R6=Math.max(I,m)+Z0*0.65,yJ=Math.min(h,o)-Z0*0.65,bJ=Math.max(h,o)+Z0*0.65;v9(K,b9,R6,yJ,bJ,W0,"house")}a0(-14,8,-2.2,8),a0(2.2,8,14,8),a0(-14,-10,4.5,-10),a0(9.5,-10,14,-10),a0(-14,-10,-14,1.5),a0(-14,4.5,-14,8),a0(14,-10,14,8),a0(-14,-1,-7.5,-1,4.6,0.32,L0),a0(-3.5,-1,4.5,-1,4.6,0.32,L0),a0(8.5,-1,14,-1,4.6,0.32,L0),a0(0,-10,0,-5.5,4.6,0.32,L0),a0(0,-2,0,2.2,4.6,0.32,L0),a0(0,5.5,0,8,4.6,0.32,L0);let Y0=new i({map:n,roughness:0.78}),_0=new z(new h0(8,0.24,3.6),Y0);_0.position.set(0,0.08,9.8),_0.receiveShadow=!0,b.add(_0);let S0=new z(new h0(8,0.24,3.4),Y0);S0.position.set(7,0.08,-11.7),S0.receiveShadow=!0,b.add(S0);let g0=new z(new h0(30.6,0.45,12.2),i0);g0.position.set(0,7.2,-5.8),g0.rotation.x=0.42,g0.castShadow=!0,Z.add(g0);let k0=new z(new h0(30.6,0.45,12.2),i0);k0.position.set(0,7.2,3.8),k0.rotation.x=-0.42,k0.castShadow=!0,Z.add(k0);let s0=new z(new h0(2,4.2,2),new i({map:e,roughness:0.9}));s0.position.set(-8.5,8.6,-4.5),s0.castShadow=!0,Z.add(s0),J.add(Z);function t0(I,h,m,o,W0,Z0,w0,r0=!1){let N0=new z(new h0(o,W0,Z0),new i({color:w0,roughness:0.72}));if(N0.position.set(I,h+W0/2,m),N0.castShadow=!0,N0.receiveShadow=!0,b.add(N0),r0)v9(K,I-o/2,I+o/2,m-Z0/2,m+Z0/2,W0,"furniture");return N0}let K8=new z(new h0(6.8,0.04,4.8),new i({color:11751997,roughness:0.95}));K8.position.set(-7.2,0.22,3.4),K8.receiveShadow=!0,b.add(K8),t0(-10.8,0.2,3.4,1.9,0.85,4.8,4154749,!0),t0(-11.5,0.8,3.4,0.55,1.1,4.8,3561581,!1),t0(-7.4,0.2,3.4,1.8,0.65,2.8,8147762,!0),t0(-2,0.2,3.4,1.1,0.9,3.4,5060390,!0),t0(-1.9,1.1,3.4,0.16,1.4,2.5,1448223,!1);let Q0=new z(new x8(1.15,0.28,12,24),new i({color:14256714,roughness:0.92}));Q0.rotation.x=Math.PI/2,Q0.position.set(-5.8,0.36,6.2),b.add(Q0);let F0=new z(new x0(1.05,1.05,0.18,22),new i({color:16047809,roughness:0.95}));F0.position.set(-5.8,0.28,6.2),b.add(F0),t0(12.8,0.2,3.5,1.6,1.4,7.6,14673128,!0),t0(12.6,0.2,0.4,1.7,3.2,1.8,13094870,!0),t0(6.8,0.2,3.8,3.6,1.15,2.2,9396797,!0);for(let I of[3.2,4.2]){let h=new z(new x0(0.32,0.38,0.2,16),new i({color:I<3.6?3901124:14046021,roughness:0.35}));h.position.set(I,0.3,6.8),b.add(h)}t0(-10.2,0.2,-5.8,4.8,0.85,3.8,6061214,!0),t0(-12.3,0.9,-5.8,0.5,1.5,3.8,7030056,!1),t0(-11.4,1.05,-6.7,0.8,0.32,1.2,16250094,!1),t0(-11.4,1.05,-4.9,0.8,0.32,1.2,16250094,!1),t0(-2.2,0.2,-8.8,3,1.6,1.3,7556143,!0),t0(12.2,0.2,-8.2,2,1,1.5,9265985,!0);for(let[I,h]of[[2.2,-8.4],[11.8,-2.5]]){let m=new z(new x0(0.45,0.34,0.7,12),new i({color:12082493,roughness:0.85}));m.position.set(I,0.55,h);let o=new z(new c0(0.85,12,10),new i({color:4164155,roughness:0.85}));o.position.set(I,1.35,h),b.add(m,o)}let j=new i({map:n,roughness:0.82});function p0(I,h,m,o){let W0=Math.hypot(m-I,o-h),Z0=new z(new h0(W0,1.85,0.26),j);Z0.position.set((I+m)/2,0.92,(h+o)/2),Z0.rotation.y=-Math.atan2(o-h,m-I),Z0.castShadow=!0,Z0.receiveShadow=!0,J.add(Z0),v9(K,Math.min(I,m)-0.3,Math.max(I,m)+0.3,Math.min(h,o)-0.3,Math.max(h,o)+0.3,1.85,"fence")}p0(-24,-22,4,-22),p0(10,-22,24,-22),p0(-24,-22,-24,14),p0(24,-22,24,14),p0(-24,14,-5,14),p0(5,14,24,14);let e0=A9("asphalt");e0.repeat.set(22,2);let $8=new i({map:e0,roughness:0.88}),P0=new i({color:13223614,roughness:0.86}),E8=new i({color:16043078,roughness:0.6}),f0=new i({color:16119280,roughness:0.7});function $0(I,h,m,o,W0=!0){let Z0=new z(new h0(W0?m:m+3.6,0.14,W0?o+3.6:o),P0);Z0.position.set(I,0.05,h),Z0.receiveShadow=!0,J.add(Z0);let w0=new z(new h0(m,0.18,o),$8);w0.position.set(I,0.07,h),w0.receiveShadow=!0,J.add(w0);let r0=W0?m:o,N0=Math.floor(r0/7);for(let q8=0;q8<N0;q8++){let f8=-r0/2+3.5+q8*7,W9=new z(new h0(W0?3.2:0.35,0.03,W0?0.35:3.2),E8);W9.position.set(W0?I+f8:I,0.17,W0?h:h+f8),J.add(W9)}}$0(4,26,128,9.2,!0),$0(-44,2,8.6,76,!1),$0(44,2,8.6,76,!1);for(let I=-3;I<=3;I++){let h=new z(new h0(0.65,0.04,7.6),f0);h.position.set(I*1.15,0.18,26),J.add(h)}let f=new i({color:3093819,roughness:0.45,metalness:0.65}),k=new i({color:16773572,emissive:16765557,emissiveIntensity:1.1});for(let I of[-34,-14,14,34,56]){let h=new z(new x0(0.14,0.18,6.2,8),f);h.position.set(I,3.1,19.6),h.castShadow=!0;let m=new z(new c0(0.42,10,8),k);m.position.set(I,6.3,19.6),J.add(h,m)}let s=[{x:-34,z:4,w:11,d:9,color:15127992,roof:4942466},{x:34,z:4,w:11,d:9,color:14279637,roof:8145466},{x:-18,z:39,w:12,d:9,color:15785937,roof:6050664},{x:18,z:39,w:12,d:9,color:15001811,roof:3894876}];for(let I of s){let h=new U0;h.position.set(I.x,0,I.z);let m=new z(new h0(I.w,5.2,I.d),new i({color:I.color,roughness:0.85}));m.position.y=2.6,m.castShadow=!0,m.receiveShadow=!0;let o=new z(new U8(Math.max(I.w,I.d)*0.78,3.8,4),new i({color:I.roof,roughness:0.82}));o.position.y=7.1,o.rotation.y=Math.PI/4,o.castShadow=!0;let W0=new z(new h0(1.6,2.8,0.25),C0);W0.position.set(0,1.4,I.z>26?-I.d/2:I.d/2),h.add(m,o,W0),J.add(h),v9(K,I.x-I.w/2,I.x+I.w/2,I.z-I.d/2,I.z+I.d/2,6,"cottage")}let G0=[{x:-24,z:23.2,rot:0,color:13189690},{x:24,z:28.8,rot:Math.PI,color:3569064},{x:-41.5,z:8,rot:Math.PI/2,color:4099160},{x:46.5,z:-8,rot:-Math.PI/2,color:14393392}],D0=new i({color:1974308,roughness:0.8}),X0=new i({color:9225182,roughness:0.15,metalness:0.2});for(let I of G0){let h=new U0;h.position.set(I.x,0.2,I.z),h.rotation.y=I.rot;let m=new z(new h0(4.4,1.05,2.15),new i({color:I.color,roughness:0.35,metalness:0.25}));m.position.y=0.82,m.castShadow=!0;let o=new z(new h0(2.3,0.85,1.85),X0);o.position.set(-0.2,1.72,0),o.castShadow=!0,h.add(m,o);for(let w0 of[-1.35,1.35])for(let r0 of[-1.05,1.05]){let N0=new z(new x0(0.42,0.42,0.28,12),D0);N0.rotation.x=Math.PI/2,N0.position.set(w0,0.42,r0),h.add(N0)}J.add(h);let W0=Math.abs(Math.cos(I.rot))>0.5?2.3:1.25,Z0=Math.abs(Math.cos(I.rot))>0.5?1.25:2.3;v9(K,I.x-W0,I.x+W0,I.z-Z0,I.z+Z0,2.1,"car")}let m0=new i({map:A9("bark"),roughness:0.92}),j0=new i({color:2513963,roughness:0.88}),y0=new i({color:4160818,roughness:0.88}),W8=new i({color:14478325,roughness:0.82}),g=new i({color:3964226,roughness:0.84}),R0=new i({color:7961983,roughness:0.92}),z0=new i({color:11885884,roughness:0.9}),B0=new r8({color:10281727,roughness:0.14,metalness:0.08,clearcoat:0.9}),q0=1337,V0=()=>{return q0=q0*16807%2147483647,(q0-1)/2147483646},O0=new m8,o0=[];for(let I=0;I<340&&o0.length<220;I++){let h=-188+V0()*192,m=-188+V0()*218;if(h>-52&&m>-26)continue;if(Math.hypot(h+118,m+128)<16)continue;if(Math.hypot(h+88,m+72)<9)continue;o0.push({x:h,z:m,scale:0.85+V0()*0.95,isOak:V0()>0.58})}let x=o0.filter((I)=>!I.isOak).length,H0=o0.filter((I)=>I.isOak).length,K0=new I9(new x0(0.32,0.55,5.4,8),m0,x),r=new I9(new U8(2.6,5.8,9),j0,x),M0=new I9(new U8(1.9,4.8,9),j0,x);K0.castShadow=r.castShadow=M0.castShadow=!0;let T0=new I9(new x0(0.45,0.72,5,8),m0,H0),Z8=new I9(new N6(3.2,1),y0,H0);T0.castShadow=Z8.castShadow=!0;let R8=0,T8=0;for(let I of o0){let h=_8(I.x,I.z);if(!I.isOak)O0.position.set(I.x,h+2.5*I.scale,I.z),O0.scale.setScalar(I.scale),O0.rotation.set(0,V0()*Math.PI,0),O0.updateMatrix(),K0.setMatrixAt(R8,O0.matrix),O0.position.set(I.x,h+6*I.scale,I.z),O0.updateMatrix(),r.setMatrixAt(R8,O0.matrix),O0.position.set(I.x,h+9.2*I.scale,I.z),O0.updateMatrix(),M0.setMatrixAt(R8,O0.matrix),R8++;else O0.position.set(I.x,h+2.3*I.scale,I.z),O0.scale.setScalar(I.scale),O0.rotation.set(0,V0()*Math.PI,0),O0.updateMatrix(),T0.setMatrixAt(T8,O0.matrix),O0.position.set(I.x,h+6.2*I.scale,I.z),O0.scale.set(I.scale*1.15,I.scale*0.9,I.scale*1.15),O0.updateMatrix(),Z8.setMatrixAt(T8,O0.matrix),T8++;v9(K,I.x-0.55*I.scale,I.x+0.55*I.scale,I.z-0.55*I.scale,I.z+0.55*I.scale,8,"tree")}J.add(K0,r,M0,T0,Z8);let G8=[];for(let I=0;I<160&&G8.length<95;I++){let h=18+V0()*145,m=-188+V0()*158;if(h>k8(m)-16)continue;if(Math.hypot(h-62,m+96)<12)continue;G8.push({x:h,z:m,scale:0.8+V0()*0.95})}let O9=new I9(new x0(0.3,0.5,4.8,8),m0,G8.length),a=new I9(new U8(2.5,6.2,9),j0,G8.length),g8=new I9(new U8(2,4.2,9),W8,G8.length);O9.castShadow=a.castShadow=g8.castShadow=!0,G8.forEach((I,h)=>{let m=_8(I.x,I.z);O0.position.set(I.x,m+2.2*I.scale,I.z),O0.scale.setScalar(I.scale),O0.rotation.set(0,V0()*Math.PI,0),O0.updateMatrix(),O9.setMatrixAt(h,O0.matrix),O0.position.set(I.x,m+5.8*I.scale,I.z),O0.updateMatrix(),a.setMatrixAt(h,O0.matrix),O0.position.set(I.x,m+7.4*I.scale,I.z),O0.updateMatrix(),g8.setMatrixAt(h,O0.matrix),v9(K,I.x-0.5*I.scale,I.x+0.5*I.scale,I.z-0.5*I.scale,I.z+0.5*I.scale,7,"tree")}),J.add(O9,a,g8);for(let I=0;I<24;I++){let h=26+V0()*115,m=-170+V0()*135;if(h>k8(m)-18)continue;let o=_8(h,m),W0=new z(new V9(1.1+V0()*1.4,0),B0);W0.scale.set(0.8,1.9,0.8),W0.position.set(h,o+1.4,m),W0.rotation.set((V0()-0.5)*0.3,V0()*Math.PI,(V0()-0.5)*0.3),W0.castShadow=!0,J.add(W0)}{let m=_8(62,-96),o=new U0;o.position.set(62,m,-96);let W0=new z(new h0(9,4.6,7.5),new i({map:n,roughness:0.88}));W0.position.y=2.3,W0.castShadow=!0;let Z0=new z(new U8(7.2,3.6,4),W8);Z0.position.y=6.3,Z0.rotation.y=Math.PI/4,Z0.castShadow=!0,o.add(W0,Z0),J.add(o),v9(K,57.4,66.6,-99.8,-92.2,5.5,"cabin");let w0=54.5,r0=-90.5,N0=_8(w0,r0),q8=new U0;q8.position.set(w0,N0,r0);let f8=new z(new c0(1.05,14,12),W8);f8.position.y=0.9;let W9=new z(new c0(0.75,14,12),W8);W9.position.y=2.25;let Q9=new z(new c0(0.52,14,12),W8);Q9.position.y=3.28;let b9=new z(new U8(0.11,0.55,8),new i({color:15231770}));b9.rotation.x=Math.PI/2,b9.position.set(0,3.28,0.62),q8.add(f8,W9,Q9,b9),J.add(q8)}let u8=[];for(let I=0;I<160&&u8.length<75;I++){let h=-182+V0()*224,m=54+V0()*130;if(h>k8(m)-18)continue;if(h>-16&&h<60&&m>48&&m<128)continue;if(Math.hypot(h+92,m-118)<18)continue;u8.push({x:h,z:m,scale:0.75+V0()*0.85,rot:V0()*Math.PI*2})}let B9=new I9(new o8(0.45,3.8,6,10),g,u8.length),f9=new I9(new o8(0.3,1.35,5,8),g,u8.length),y9=new I9(new o8(0.28,1.15,5,8),g,u8.length);B9.castShadow=f9.castShadow=y9.castShadow=!0,u8.forEach((I,h)=>{let m=_8(I.x,I.z);O0.position.set(I.x,m+2.2*I.scale,I.z),O0.scale.setScalar(I.scale),O0.rotation.set(0,I.rot,0),O0.updateMatrix(),B9.setMatrixAt(h,O0.matrix);let o=Math.cos(I.rot),W0=Math.sin(I.rot);O0.position.set(I.x+o*0.75*I.scale,m+2.6*I.scale,I.z-W0*0.75*I.scale),O0.rotation.set(0,I.rot,-0.45),O0.updateMatrix(),f9.setMatrixAt(h,O0.matrix),O0.position.set(I.x-o*0.75*I.scale,m+2.1*I.scale,I.z+W0*0.75*I.scale),O0.rotation.set(0,I.rot,0.48),O0.updateMatrix(),y9.setMatrixAt(h,O0.matrix),v9(K,I.x-0.55*I.scale,I.x+0.55*I.scale,I.z-0.55*I.scale,I.z+0.55*I.scale,4.5,"cactus")}),J.add(B9,f9,y9);let C9=[{x:-138,z:92,rx:14,h:12,rz:10},{x:-56,z:148,rx:12,h:10,rz:11},{x:-152,z:158,rx:16,h:14,rz:12}];for(let I of C9){let h=_8(I.x,I.z),m=new z(new x0(I.rx*0.72,I.rx,I.h,8),z0);m.position.set(I.x,h+I.h/2-1,I.z),m.castShadow=!0,m.receiveShadow=!0,J.add(m),v9(K,I.x-I.rx*0.8,I.x+I.rx*0.8,I.z-I.rz*0.8,I.z+I.rz*0.8,I.h,"mesa")}{let m=_8(-76,114),o=new z(new x8(6.8,1.55,10,22,Math.PI),z0);o.position.set(-76,m+0.4,114),o.rotation.y=0.55,o.castShadow=!0,J.add(o)}for(let I=0;I<8;I++){let h=I/8*Math.PI*2,m=-92+Math.cos(h)*14.5,o=118+Math.sin(h)*14.5,W0=_8(m,o),Z0=new U0;Z0.position.set(m,W0,o);let w0=new z(new x0(0.28,0.45,7.2,8),m0);w0.position.y=3.5,w0.rotation.z=0.14,w0.castShadow=!0,Z0.add(w0);for(let r0=0;r0<6;r0++){let N0=new z(new c0(0.75,8,6),y0);N0.scale.set(3.2,0.22,0.85);let q8=r0/6*Math.PI*2;N0.position.set(0.45+Math.cos(q8)*1.9,6.8,Math.sin(q8)*1.9),N0.rotation.y=-q8,N0.rotation.z=-0.35,Z0.add(N0)}J.add(Z0)}{let I=k8(26)-4,h=28,m=new z(new h0(28,0.35,5.2),Y0);m.position.set(I+14,1.3,26),m.castShadow=!0,m.receiveShadow=!0,J.add(m);for(let o=0;o<6;o++){let W0=I+2+o*4.8;for(let Z0 of[23.8,28.2]){let w0=new z(new x0(0.24,0.26,6.5,8),m0);w0.position.set(W0,-1.6,Z0),J.add(w0)}}}{let I=k8(-24)-8,h=-24,m=_8(I,-24),o=new U0;o.position.set(I,m,-24);for(let w0=0;w0<5;w0++){let r0=new z(new x0(2.2-w0*0.22,2.42-w0*0.22,3.2,16),new i({color:w0%2===0?16119282:13187890,roughness:0.75}));r0.position.y=1.6+w0*3.2,r0.castShadow=!0,o.add(r0)}let W0=new z(new x0(1.15,1.15,2.2,14),k);W0.position.y=17.1;let Z0=new z(new U8(1.6,2.1,14),new i({color:2765112}));Z0.position.y=19.2,o.add(W0,Z0),J.add(o),v9(K,I-2.6,I+2.6,-26.6,-21.4,18,"lighthouse")}let k9=[14700355,3574217,15709237,3778682];for(let I=0;I<6;I++){let h=8+I*16,m=k8(h)-6.5,o=_8(m,h),W0=new z(new x0(0.08,0.08,3.2,8),C0);W0.position.set(m,o+1.6,h);let Z0=new z(new U8(2.2,0.85,12),new i({color:k9[I%k9.length],roughness:0.8}));Z0.position.set(m,o+3.1,h),Z0.castShadow=!0,J.add(W0,Z0)}let d9=new i({color:15792124,roughness:0.8}),o9=[{x:112,z:-92,s:1.3},{x:144,z:-116,s:1.65},{x:176,z:-88,s:1.45},{x:122,z:-148,s:1.8},{x:162,z:-158,s:1.5},{x:104,z:-124,s:1.05},{x:186,z:-134,s:1.7},{x:138,z:-182,s:1.55}];for(let I of o9){let h=new U0;h.position.set(I.x,X9,I.z);let m=new z(new U8(4.2*I.s,7.5*I.s,6),B0);m.position.y=3.2*I.s,m.castShadow=!0;let o=new z(new x0(4.6*I.s,5.2*I.s,1.3,7),d9);o.position.y=0.25;let W0=new z(new U8(4.8*I.s,6.2*I.s,6),B0);W0.rotation.x=Math.PI,W0.position.y=-3.1*I.s,h.add(m,o,W0),J.add(h),v9(K,I.x-3.8*I.s,I.x+3.8*I.s,I.z-3.8*I.s,I.z+3.8*I.s,7.5*I.s,"iceberg")}for(let[I,h]of[[128,-104],[156,-138]]){let m=_8(I,h),o=new z(new x8(5.5,1.15,8,18,Math.PI),B0);o.position.set(I,m+0.3,h),o.rotation.y=I*0.1,J.add(o)}let O6=new i({color:6454420,roughness:0.4}),mQ=new i({color:16249567,roughness:0.35,metalness:0.1});for(let I=0;I<4;I++){let h=new U0,m=new z(new c0(0.62,12,10),O6);m.scale.set(0.85,0.85,2.5);let o=new z(new h0(1.4,0.14,0.65),O6);o.position.z=-1.65;let W0=new z(new U8(0.08,1.95,8),mQ);W0.rotation.x=Math.PI/2,W0.position.set(0,0.08,2.35),h.add(m,o,W0),J.add(h),W.push({kind:"narwhal",mesh:h,tail:o,centerX:128+I*18,centerZ:-94-I*22,radius:10+I*2.5,depth:-2.4-I%2*1.3,speed:0.36+I*0.05,phase:I*1.7})}let O7=[15885183,15900491,12084960,4575669,16240980,16734876].map((I)=>new i({color:I,roughness:0.68}));for(let I=0;I<68;I++){let h=-58+V0()*98,m=k8(h)+10+V0()*48,o=_8(m,h),W0=O7[I%O7.length];if(I%3===0){let Z0=new U0;Z0.position.set(m,o,h);for(let w0=0;w0<4;w0++){let r0=new z(new x0(0.12,0.24,1.5+V0()*1.1,6),W0);r0.position.set((w0-1.5)*0.28,0.8,(w0%2-0.5)*0.28),r0.rotation.z=(w0-1.5)*0.26,r0.rotation.x=(w0%2-0.5)*0.22,Z0.add(r0)}J.add(Z0)}else{let Z0=new z(new N6(0.72+V0()*1.05,0),W0);Z0.scale.set(1.15,1.3,1.05),Z0.position.set(m,o+0.5,h),J.add(Z0)}}let F7=new i({color:14271208,roughness:0.62}),uQ=new i({color:16777215,emissive:7403007,emissiveIntensity:0.7,roughness:0.12});for(let I=0;I<5;I++){let h=-42+I*19,m=k8(h)+22+I%3*12,o=_8(m,h),W0=new U0;W0.position.set(m,o+0.35,h);let Z0=new z(new c0(1.1,12,8,0,Math.PI*2,Math.PI*0.5,Math.PI*0.5),F7),w0=new z(new c0(1.1,12,8,0,Math.PI*2,0,Math.PI*0.5),F7);w0.position.set(0,0.32,-0.55),w0.rotation.x=-0.68;let r0=new z(new c0(0.36,12,10),uQ);r0.position.y=0.25,W0.add(Z0,w0,r0),J.add(W0)}{let m=_8(112,24),o=new U0;o.position.set(112,m+0.55,24);let W0=new z(new h0(2.4,1.2,1.5),Y0),Z0=new z(new c0(0.85,10,8),new i({color:16765509,emissive:10052864,emissiveIntensity:0.4,metalness:0.7,roughness:0.2}));Z0.scale.set(1.1,0.55,0.7),Z0.position.y=0.65,o.add(W0,Z0),J.add(o)}let lQ=new i({color:3897930,roughness:0.55}),T=new i({color:7252072,roughness:0.65});for(let I=0;I<5;I++){let h=new U0,m=new z(new c0(0.68,12,10),lQ);m.scale.set(1,0.48,1.28);let o=new z(new c0(0.24,10,8),T);o.position.set(0,0.02,0.92);let W0=new z(new h0(0.92,0.1,0.34),T);W0.position.set(0.68,-0.05,0.22);let Z0=new z(new h0(0.92,0.1,0.34),T);Z0.position.set(-0.68,-0.05,0.22),h.add(m,o,W0,Z0),J.add(h);let w0=-40+I*18;W.push({kind:"turtle",mesh:h,finL:W0,finR:Z0,centerX:k8(w0)+28+I%2*14,centerZ:w0,radius:8+I*1.8,depth:-1.8-I%3*0.9,speed:0.32+I*0.04,phase:I*1.3})}let l=new i({color:2001492,roughness:0.78}),t=new i({color:3715947,roughness:0.75}),J0=new i({color:3694157,roughness:0.9});for(let I=0;I<62;I++){let h=48+V0()*78,m=k8(h)+12+V0()*50,o=_8(m,h),W0=4.2+V0()*2.6,Z0=new U0;Z0.position.set(m,o,h);let w0=new z(new x0(0.08,0.15,W0,6),l);w0.position.y=W0/2,Z0.add(w0);for(let r0=0;r0<3;r0++){let N0=new z(new c0(0.32,6,5),t);N0.scale.set(2,0.3,0.7),N0.position.set((r0%2===0?1:-1)*0.42,W0*(0.35+r0*0.25),0),N0.rotation.z=r0%2===0?0.35:-0.35,Z0.add(N0)}J.add(Z0),Y.push({group:Z0,phase:m*0.15+h*0.12})}for(let[I,h]of[[108,68],[126,98],[104,116]]){let m=_8(I,h),o=new z(new x8(4.8,1.05,8,18,Math.PI),J0);o.position.set(I,m+0.25,h),o.rotation.y=h*0.05,J.add(o)}let d=new i({color:2507865,roughness:0.45}),A0=new i({color:14412272,roughness:0.55});for(let I=0;I<4;I++){let h=new U0,m=new z(new U8(0.85,1.8,4),d);m.rotation.x=Math.PI/2,m.scale.set(1.2,0.26,1);let o=new z(new h0(1.5,0.09,1.15),d);o.position.set(0.95,0,-0.05);let W0=new z(new h0(1.5,0.09,1.15),d);W0.position.set(-0.95,0,-0.05);let Z0=new z(new c0(0.55,8,6),A0);Z0.scale.set(1.2,0.16,1.3),Z0.position.y=-0.08;let w0=new z(new x0(0.03,0.07,2.2,5),d);w0.rotation.x=Math.PI/2,w0.position.z=-1.75,h.add(m,o,W0,Z0,w0),J.add(h);let r0=58+I*20;W.push({kind:"manta",mesh:h,finL:o,finR:W0,centerX:k8(r0)+32+I%2*16,centerZ:r0,radius:11+I*2,depth:-2.6-I%2*1.2,speed:0.38+I*0.04,phase:I*1.6})}{let m=_8(132,162),o=new i({color:5519394,roughness:0.92}),W0=new i({color:3876116,roughness:0.95}),Z0=new i({color:14274488,roughness:0.9,side:h8}),w0=new i({color:3093819,roughness:0.55,metalness:0.7}),r0=new i({color:16765503,emissive:10053632,emissiveIntensity:0.45,metalness:0.8,roughness:0.2}),N0=new U0;N0.position.set(132,m+0.5,162),N0.rotation.set(0.14,-0.45,0.22);let q8=new z(new h0(7.2,3.2,19.5),o);q8.position.y=1.6;let f8=new z(new U8(4.2,6.2,4),o);f8.rotation.x=Math.PI/2,f8.rotation.y=Math.PI/4,f8.position.set(0,1.8,12.2);let W9=new z(new h0(6.8,3.4,5.2),W0);W9.position.set(0,4.4,-7.2),N0.add(q8,f8,W9);for(let L6=-3;L6<=3;L6++)for(let t6 of[-1,1]){let sQ=new z(new h0(0.35,3.6,0.45),W0);sQ.position.set(t6*3.65,3.2,L6*2.4),sQ.rotation.z=t6*-0.18,N0.add(sQ)}let Q9=new z(new x0(0.32,0.48,12.5,8),W0);Q9.position.set(0,8.2,1.5),Q9.rotation.z=-0.12;let b9=new z(new x0(0.18,0.18,8.8,6),W0);b9.rotation.z=Math.PI/2+0.15,b9.position.set(0.4,9.8,1.5);let R6=new z(new u9(7.8,4.2),Z0);R6.position.set(0.5,7.8,1.7);let yJ=new z(new x0(0.28,0.4,7.2,8),W0);yJ.position.set(0,5.5,-5.2),yJ.rotation.x=0.25,N0.add(Q9,b9,R6,yJ);for(let L6=0;L6<5;L6++){let t6=new z(new x0(0.55,0.55,1.25,10),o);t6.position.set(-4.8+L6*2.2,0.65,8.5+L6%2*3.4),t6.rotation.z=0.9,N0.add(t6)}let bJ=new z(new x8(1.1,0.18,6,12,Math.PI),w0);bJ.position.set(5.4,0.9,7.2),bJ.rotation.z=Math.PI;let nQ=new z(new c0(2,12,8),r0);nQ.scale.set(1.2,0.45,1.1),nQ.position.set(0,3.3,2.5),N0.add(bJ,nQ),J.add(N0)}let v0=new i({color:4940661,roughness:0.35,metalness:0.12}),u0=new i({color:14476522,roughness:0.45});for(let I=0;I<4;I++){let h=new U0,m=new z(new c0(0.55,12,10),v0);m.scale.set(0.82,0.78,2.7);let o=new z(new c0(0.48,10,8),u0);o.scale.set(0.75,0.5,2.2),o.position.y=-0.18;let W0=new z(new U8(0.28,0.95,4),v0);W0.position.set(0,0.62,0.15),W0.rotation.x=-0.35;let Z0=new z(new U8(0.35,1.25,4),v0);Z0.position.set(0,0.12,-1.75),Z0.rotation.x=-Math.PI/2;let w0=new z(new h0(1,0.08,0.42),v0);w0.position.set(0.55,-0.15,0.35);let r0=new z(new h0(1,0.08,0.42),v0);r0.position.set(-0.55,-0.15,0.35),h.add(m,o,W0,Z0,w0,r0),J.add(h),W.push({kind:"shark",mesh:h,tail:Z0,centerX:132+(I%2===0?-10:12),centerZ:162+(I<2?-12:12),radius:13+I*3.2,depth:-2.4-I%2*1.4,speed:0.48+I*0.06,phase:I*1.57})}let n0=new i({color:1975600,roughness:0.95}),Y8=new i({color:16734751,emissive:16727040,emissiveIntensity:1.4,roughness:0.3}),H8=new O8({color:9369599,transparent:!0,opacity:0.72}),J8=[[164,-36],[182,-12],[168,12],[188,42],[170,68],[186,92],[164,112],[176,-48]];for(let[I,h]of J8){let m=_8(I,h),o=new z(new x0(0.95,2.2,4.8,8),n0);o.position.set(I,m+2.1,h);let W0=new z(new x0(0.72,0.72,0.5,8),Y8);W0.position.set(I,m+4.45,h),J.add(o,W0);for(let Z0=0;Z0<4;Z0++){let w0=new z(new c0(0.18+Z0%2*0.09,6,5),H8);w0.position.set(I+(Z0-1.5)*0.28,m+5+Z0*1.6,h),J.add(w0),U.push({mesh:w0,baseX:I,baseY:m+4.6,baseZ:h,offset:Z0*1.8,maxRise:7.5})}}let L8=[new i({color:4126719,emissive:1493224,emissiveIntensity:1.1,roughness:0.3}),new i({color:12737791,emissive:9447656,emissiveIntensity:1.1,roughness:0.3}),new i({color:16731602,emissive:14228638,emissiveIntensity:1,roughness:0.3}),new i({color:5439405,emissive:1625204,emissiveIntensity:1,roughness:0.3})];for(let I=0;I<28;I++){let h=-54+V0()*174,m=k8(h)+68+V0()*48,o=_8(m,h),W0=L8[I%L8.length],Z0=new U0;Z0.position.set(m,o,h);let w0=new z(new x0(0.16,0.26,1.8+V0()*1.6,6),n0);w0.position.y=1;let r0=new z(new c0(0.95+V0()*0.75,10,8,0,Math.PI*2,0,Math.PI*0.55),W0);r0.position.y=1.8,Z0.add(w0,r0),J.add(Z0)}{let m=_8(176,30),o=new i({color:4549501,roughness:0.7}),W0=new i({color:5437439,emissive:2152703,emissiveIntensity:1.3}),Z0=new U0;Z0.position.set(176,m,30);for(let r0 of[-1,1]){let N0=new z(new x0(0.85,1.05,7.2,10),o);N0.position.set(r0*4.2,3.6,0);let q8=new z(new x8(0.95,0.12,6,14),W0);q8.rotation.x=Math.PI/2,q8.position.set(r0*4.2,4.5,0),Z0.add(N0,q8)}let w0=new z(new x8(4.2,0.78,8,20,Math.PI),o);w0.position.set(0,6.9,0),Z0.add(w0),J.add(Z0)}for(let I=0;I<10;I++){let h=new U0,m=L8[I%L8.length].clone();m.transparent=!0,m.opacity=0.78;let o=new z(new c0(0.68,12,8,0,Math.PI*2,0,Math.PI*0.55),m);h.add(o);for(let w0=0;w0<4;w0++){let r0=w0/4*Math.PI*2,N0=new z(new x0(0.035,0.015,1.45,5),m);N0.position.set(Math.cos(r0)*0.34,-0.72,Math.sin(r0)*0.34),h.add(N0)}let W0=-46+I*18,Z0=k8(W0)+74+I%3*15;J.add(h),W.push({kind:"jellyfish",mesh:h,centerX:Z0,centerZ:W0,radius:4.5,depth:-4.8-I%3*1.4,speed:0.28+I%3*0.08,phase:I*1.2})}let A8=new i({color:2761784,roughness:0.65}),n8=new O8({color:6488063});for(let I=0;I<4;I++){let h=new U0,m=new z(new c0(0.55,10,8),A8);m.scale.set(0.95,0.9,1.35);let o=new z(new x0(0.03,0.03,0.85,5),A8);o.position.set(0,0.55,0.55),o.rotation.x=0.72;let W0=new z(new c0(0.18,8,6),n8);W0.position.set(0,0.72,0.95),h.add(m,o,W0);let Z0=-24+I*38;J.add(h),W.push({kind:"angler",mesh:h,centerX:k8(Z0)+84+I%2*14,centerZ:Z0,radius:9,depth:-7.5-I%2*1.5,speed:0.34,phase:I*1.9})}let I8=[16747576,4114152,16769090,15883384,7397512].map((I)=>new i({color:I,roughness:0.35,metalness:0.15}));for(let I=0;I<30;I++){let h=new U0,m=I8[I%I8.length],o=new z(new c0(0.32,10,8),m);o.scale.set(0.55,0.85,1.7);let W0=new z(new U8(0.28,0.45,5),m);W0.rotation.x=Math.PI/2,W0.position.z=-0.58,h.add(o,W0);let Z0=-52+I%8*26,w0=k8(Z0)+18+I%4*12,r0=5+I%5*2.5,N0=-1.9-I%4*0.9;J.add(h),$.push({mesh:h,centerX:w0,centerZ:Z0,radius:r0,depth:N0,speed:0.45+I%5*0.16,phase:I*1.1})}for(let I=0;I<45;I++){let h=-175+V0()*235,m=-175+V0()*340;if(h>-52&&h<54&&m>-24&&m<44)continue;if(h>k8(m)-4)continue;let o=_8(h,m),W0=0.8+V0()*1.7,Z0=new z(new N6(W0,0),R0);Z0.scale.set(1.2,0.72,1),Z0.position.set(h,o+W0*0.45,m),Z0.rotation.set(V0(),V0(),V0()),Z0.castShadow=!0,Z0.receiveShadow=!0,J.add(Z0)}let Q8=new w(-118,_8(-118,-128),-128),p8=new U0;p8.position.copy(Q8);let M8=new i({color:9407102,roughness:0.85});for(let I of[-1,1]){let h=new z(new x0(0.9,1.25,8.5,10),M8);h.position.set(I*4.5,4.25,0),h.castShadow=!0,p8.add(h)}let F9=new z(new x8(4.5,0.85,10,24,Math.PI),M8);F9.position.set(0,8,0),F9.castShadow=!0,p8.add(F9);let a9=new O8({color:5173936,transparent:!0,opacity:0.14,side:h8}),H9=new z(new m9(4.2,24),a9);H9.position.set(0,4.6,0),p8.add(H9);let r9=new z(new x0(0.55,2.2,70,12,1,!0),new O8({color:16769642,transparent:!0,opacity:0,side:h8,depthWrite:!1}));r9.position.set(0,35,0),p8.add(r9),J.add(p8);let y8=[{id:"street",label:"Little Street Key",biome:"Little Streets",x:30,z:26,underwater:!1},{id:"forest",label:"Big Forest Relic",biome:"Big Forest",x:-88,z:-72,underwater:!1},{id:"snow",label:"Snow Peak Crystal",biome:"Snow Places",x:64,z:-84,underwater:!1},{id:"desert",label:"Desert Oasis Emblem",biome:"Golden Desert",x:-86,z:105,underwater:!1},{id:"ocean",label:"Coral Reef Pearl (Aquatic Only!)",biome:"Vibrant Coral Reef",x:112,z:24,underwater:!0},{id:"shipwreck",label:"Sunken Pirate Crown (Shipwreck Lagoon!)",biome:"Shipwreck Lagoon",x:132,z:162,underwater:!0},{id:"abyss",label:"Abyssal Star Pearl (Bioluminescent Abyss!)",biome:"Bioluminescent Abyss",x:176,z:30,underwater:!0}],R9=new i({color:16766533,emissive:14254592,emissiveIntensity:0.55,metalness:0.78,roughness:0.2}),L9=new r8({color:10418175,emissive:2009289,emissiveIntensity:0.65,roughness:0.08,clearcoat:1}),$9=y8.map((I)=>{let h=new U0,m=_8(I.x,I.z)+(I.underwater?1.8:1.65);h.position.set(I.x,m,I.z);let o=new z(I.underwater?new c0(0.68,18,14):new V9(0.75,0),I.underwater?L9:R9),W0=new z(new x8(1.12,0.09,8,24),I.underwater?L9:R9),Z0=new z(new x0(0.16,0.55,16,10,1,!0),new O8({color:I.underwater?6483711:16768870,transparent:!0,opacity:0.24,side:h8,depthWrite:!1}));Z0.position.y=8,h.add(o,W0,Z0),J.add(h);let w0={...I,mesh:h,core:o,ring:W0,baseY:m,collected:!1};return X.push(w0),w0}),d8=new U0,F6=A9("soil");F6.repeat.set(5,3);let t9=new i({map:F6,color:7228208,roughness:0.96,side:G9}),Q$=new z(new c0(6.8,20,14),t9);Q$.scale.set(1.1,0.72,1.1),d8.add(Q$);let dQ=new z(new m9(6.8,20),new i({map:F6,color:4927774,roughness:0.98}));dQ.rotation.x=-Math.PI/2,dQ.position.y=-0.05,d8.add(dQ);let iU=new i({color:8871740,roughness:0.9});for(let I=0;I<12;I++){let h=I/12*Math.PI*2,m=new z(new x0(0.06,0.14,2.8,6),iU);m.position.set(Math.cos(h)*4.5,2.4,Math.sin(h)*4.5),m.rotation.z=Math.cos(h)*0.45,d8.add(m)}let K$=new wQ(16764808,2.2,15);K$.position.set(0,2.2,0),d8.add(K$),d8.visible=!1,Q.add(d8);let oU=new i({map:F6,color:6045222,roughness:0.98}),aU=new O8({color:1708040});function rU(I,h){let m=_8(I,h),o=new U0;o.position.set(I,m,h);let W0=new z(new x8(0.88,0.34,8,16),oU);W0.rotation.x=Math.PI/2,W0.position.y=0.12;let Z0=new z(new m9(0.76,14),aU);if(Z0.rotation.x=-Math.PI/2,Z0.position.y=0.08,o.add(W0,Z0),J.add(o),q.push(o),q.length>24){let w0=q.shift();J.remove(w0)}}let cQ=320,R7=new Float32Array(cQ*3);for(let I=0;I<cQ;I++)R7[I*3]=(Math.random()-0.5)*65,R7[I*3+1]=Math.random()*26,R7[I*3+2]=(Math.random()-0.5)*65;let L7=new c8;L7.setAttribute("position",new Z9(R7,3));let _7=new CJ(L7,new l6({color:16777215,size:0.32,transparent:!0,opacity:0.85}));_7.visible=!1,J.add(_7);function tU(I,h,m,o,W0){v.offset.x=h*0.035,v.offset.y=Math.sin(h*0.35)*0.08,V.rotation.y=h*0.004;let Z0=m.x>=-14.8&&m.x<=14.8&&m.z>=-10.8&&m.z<=8.8&&m.y<5.6;Z.visible=!Z0;for(let N0 of $){let q8=h*N0.speed+N0.phase,f8=N0.centerX+Math.cos(q8)*N0.radius,W9=N0.centerZ+Math.sin(q8)*N0.radius;N0.mesh.position.set(f8,N0.depth+Math.sin(h*2+N0.phase)*0.3,W9),N0.mesh.rotation.y=-q8}for(let N0 of W){let q8=h*N0.speed+N0.phase;if(N0.kind==="jellyfish"){let f8=Math.sin(h*2.6+N0.phase);N0.mesh.position.set(N0.centerX+Math.cos(q8)*N0.radius*0.6,N0.depth+f8*0.85,N0.centerZ+Math.sin(q8)*N0.radius*0.6),N0.mesh.scale.set(1+f8*0.14,1-f8*0.12,1+f8*0.14)}else{let f8=N0.centerX+Math.cos(q8)*N0.radius,W9=N0.centerZ+Math.sin(q8)*N0.radius;if(N0.mesh.position.set(f8,N0.depth+Math.sin(h*1.8+N0.phase)*0.35,W9),N0.mesh.rotation.y=-q8,N0.finL&&N0.finR){let Q9=Math.sin(h*(N0.kind==="manta"?2.8:4.2)+N0.phase)*0.38;N0.finL.rotation.z=Q9,N0.finR.rotation.z=-Q9}if(N0.tail)N0.tail.rotation.y=Math.sin(h*6.5+N0.phase)*0.35}}for(let N0 of Y)N0.group.rotation.z=Math.sin(h*1.4+N0.phase)*0.12,N0.group.rotation.x=Math.cos(h*1.1+N0.phase)*0.08;for(let N0 of U){let q8=(h*1.9+N0.offset)%N0.maxRise;N0.mesh.position.set(N0.baseX+Math.sin(h*3+N0.offset)*0.35,N0.baseY+q8,N0.baseZ+Math.cos(h*2.5+N0.offset)*0.35)}for(let N0 of X){if(N0.collected)continue;N0.mesh.position.y=N0.baseY+Math.sin(h*2.6+N0.x)*0.3,N0.core.rotation.y=h*1.8,N0.ring.rotation.x=h*1.2,N0.ring.rotation.y=h*0.9}a9.opacity=W0?0.55+Math.sin(h*4)*0.16:0.12,r9.material.opacity=W0?0.3+Math.sin(h*3)*0.08:0;let w0=zU(m.x,m.z),r0=(w0==="snow"||w0==="ocean_arctic"&&m.y>X9-0.1)&&!o;if(_7.visible=r0,r0){_7.position.set(m.x,Math.max(0,m.y-2),m.z);let N0=L7.attributes.position.array;for(let q8=0;q8<cQ;q8++)if(N0[q8*3+1]-=I*3.8,N0[q8*3]+=Math.sin(h+q8)*I*0.7,N0[q8*3+1]<0)N0[q8*3+1]=26;L7.attributes.position.needsUpdate=!0}if(d8.visible=o,o)d8.position.set(m.x,m.y,m.z)}function eU(I,h,m){I.x=X8.clamp(I.x,-vJ,vJ),I.z=X8.clamp(I.z,-vJ,vJ);for(let o of K){if(I.y>o.height+0.35)continue;if(m&&(o.tag==="fence"||o.tag==="furniture"||o.tag==="car"||o.tag==="cactus"||o.tag==="house"))continue;let W0=X8.clamp(I.x,o.minX,o.maxX),Z0=X8.clamp(I.z,o.minZ,o.maxZ),w0=I.x-W0,r0=I.z-Z0,N0=w0*w0+r0*r0;if(N0<h*h){let q8=Math.sqrt(N0);if(q8>0.0001){let f8=h-q8;I.x+=w0/q8*f8,I.z+=r0/q8*f8}else{let f8=Math.abs(I.x-o.minX),W9=Math.abs(o.maxX-I.x),Q9=Math.abs(I.z-o.minZ),b9=Math.abs(o.maxZ-I.z),R6=Math.min(f8,W9,Q9,b9);if(R6===f8)I.x=o.minX-h;else if(R6===W9)I.x=o.maxX+h;else if(R6===Q9)I.z=o.minZ-h;else I.z=o.maxZ+h}}}}return{colliders:K,tokens:$9,sanctuaryPos:Q8,cottages:s,spawnBurrowMound:rU,resolveCollisions:eU,update:tU,getTerrainHeight:_8,getWaterDepthAt:kq,getBiomeAt:zU,getCoastlineX:k8}}var v8={minX:-12,maxX:56,minZ:52,maxZ:124,enclosureMinX:15,enclosureMaxX:29,enclosureMinZ:86,enclosureMaxZ:98,dropPos:new w(22,0.5,92),exitPos:new w(22,0.5,50)},fU=[{id:"lion_savanna",name:"\uD83E\uDD81 Lion Savanna Habitat",minX:-10,maxX:12,minZ:56,maxZ:84,floorColor:13215829,mapColor:"#d4b35b",animals:[{animalId:"lion",x:-3,z:66},{animalId:"lion",x:5,z:76}]},{id:"cougar_canyon",name:"\uD83D\uDC06 Cougar Canyon Habitat",minX:32,maxX:54,minZ:56,maxZ:84,floorColor:12088916,mapColor:"#c27e5a",animals:[{animalId:"cougar",x:40,z:66},{animalId:"cougar",x:46,z:77}]},{id:"python_jungle",name:"\uD83D\uDC0D Giant Python Jungle Pit",minX:-10,maxX:12,minZ:92,maxZ:120,floorColor:3897924,mapColor:"#3f8a4b",animals:[{animalId:"python",x:-3,z:102},{animalId:"python",x:5,z:112}]},{id:"dragon_ice",name:"\uD83D\uDC09 Dragon & Arctic Sanctuary",minX:32,maxX:54,minZ:92,maxZ:120,floorColor:11917803,mapColor:"#a6d6f0",animals:[{animalId:"dragon",x:43,z:106},{animalId:"fox",x:38,z:114}]}];function r6(J,Q){return J>=v8.minX&&J<=v8.maxX&&Q>=v8.minZ&&Q<=v8.maxZ}function yU(J,Q,K,Z,$,W=J){let Y=A9("wood"),U=Q.colliders,X=new U0;J.add(X);let q=new i({color:10198684,roughness:0.88}),N=new i({color:2896440,roughness:0.42,metalness:0.72}),H=new i({color:14273464,roughness:0.85}),E=new i({color:2911817,roughness:0.78}),V=new i({color:15250732,roughness:0.6}),O=_8(22,88),R=new z(new h0(68.5,0.28,72.5),q);R.position.set(22,O+0.06,88),R.receiveShadow=!0,X.add(R);let G=new z(new h0(13.8,0.3,11.8),new i({color:6461000,roughness:0.94}));G.position.set(22,O+0.1,92),G.receiveShadow=!0,X.add(G);for(let g of[-1,1]){let R0=new z(new h0(1.7,7.2,1.7),H);R0.position.set(22+g*4.4,O+3.6,52),R0.castShadow=!0,X.add(R0)}let D=new z(new h0(11.4,1.6,1.1),E);D.position.set(22,O+7.4,52),D.castShadow=!0,X.add(D);function L(g,R0,z0,B0,q0=5.8,V0=!1,O0="zoo_wall"){let o0=Math.hypot(z0-g,B0-R0),x=(g+z0)/2,H0=(R0+B0)/2,K0=-Math.atan2(B0-R0,z0-g);if(V0){let r=new U0;r.position.set(x,O,H0),r.rotation.y=K0;let M0=new z(new h0(o0,0.18,0.18),N);M0.position.y=q0;let T0=new z(new h0(o0,0.28,0.24),q);T0.position.y=0.14,r.add(M0,T0);let Z8=Math.max(2,Math.floor(o0/0.95));for(let R8=0;R8<=Z8;R8++){let T8=-o0/2+R8/Z8*o0,G8=new z(new x0(0.055,0.055,q0,6),N);G8.position.set(T8,q0/2,0),r.add(G8)}X.add(r)}else{let r=new z(new h0(o0,q0,0.78),H);if(r.position.set(x,O+q0/2,H0),r.rotation.y=K0,r.castShadow=!0,r.receiveShadow=!0,X.add(r),q0>=5){let M0=new z(new h0(o0,0.22,0.22),N);M0.position.set(x,O+q0+0.35,H0),M0.rotation.y=K0,X.add(M0)}}U.push({minX:Math.min(g,z0)-0.42,maxX:Math.max(g,z0)+0.42,minZ:Math.min(R0,B0)-0.42,maxZ:Math.max(R0,B0)+0.42,height:q0,tag:O0})}L(-12,52,18.4,52,6.2,!1,"zoo_wall"),L(25.6,52,56,52,6.2,!1,"zoo_wall"),L(-12,124,56,124,6.2,!1,"zoo_wall"),L(-12,52,-12,124,6.2,!1,"zoo_wall"),L(56,52,56,124,6.2,!1,"zoo_wall"),L(13.5,74,24.5,74,3.8,!1,"zoo_wall"),L(19.5,63,30.5,63,3.8,!1,"zoo_wall"),L(15,86,20.1,86,3.4,!0,"fence"),L(23.9,86,29,86,3.4,!0,"fence"),L(15,98,29,98,3.4,!0,"fence"),L(15,86,15,98,3.4,!0,"fence"),L(29,86,29,98,3.4,!0,"fence");let F=new z(new h0(3.6,3.1,0.28),new i({map:Y,color:11893565,roughness:0.8}));F.position.set(22,O+1.55,86),F.castShadow=!0,X.add(F);let A={minX:20.1,maxX:23.9,minZ:85.7,maxZ:86.3,height:3.3,tag:"fence"};U.push(A);let _=new U0;_.position.set(22,O,52);let C=new z(new h0(6.8,4.6,0.36),N);C.position.y=2.3;let P=new z(new h0(6.4,0.45,0.42),V);P.position.y=2.3,_.add(C,P),X.add(_);let v={minX:18.4,maxX:25.6,minZ:51.6,maxZ:52.4,height:4.8,tag:"fence"};U.push(v);let B=!1,M=2,y=!1,c=3;function b(g){if(B=g,M=g?0:2,F.visible=!g,A.height=g?-10:3.3,!g)y=!1,c=3,_.visible=!0,v.height=4.8}function u(g,R0=4.2){if(!B&&Math.hypot(g.x-22,g.z-86)<R0){if(M--,M<=0)return B=!0,F.visible=!1,A.height=-10,{broken:!0,which:"inner",remaining:0};return{broken:!1,which:"inner",remaining:M}}if(!y&&Math.hypot(g.x-22,g.z-52)<R0+1){if(c--,c<=0)return y=!0,_.visible=!1,v.height=-10,{broken:!0,which:"outer",remaining:0};return{broken:!1,which:"outer",remaining:c}}return null}let n=[],e=new i({color:8025709,roughness:0.92}),S=new r8({color:10281727,roughness:0.16,clearcoat:0.9}),p=new i({color:3897912,roughness:0.88}),L0=new i({color:7031598,roughness:0.92});for(let g of fU){let R0=g.maxX-g.minX,z0=g.maxZ-g.minZ,B0=(g.minX+g.maxX)/2,q0=(g.minZ+g.maxZ)/2,V0=new z(new h0(R0,0.28,z0),new i({color:g.floorColor,roughness:0.93}));V0.position.set(B0,O+0.1,q0),V0.receiveShadow=!0,X.add(V0);let o0=B0<22?g.maxX:g.minX;if(L(g.minX,g.minZ,g.maxX,g.minZ,1.5,!0,"fence"),L(g.minX,g.maxZ,g.maxX,g.maxZ,1.5,!0,"fence"),L(o0,g.minZ,o0,q0-4.2,1.5,!0,"fence"),L(o0,q0+4.2,o0,g.maxZ,1.5,!0,"fence"),g.id==="lion_savanna"){let x=new z(new N6(2.8,0),e);x.scale.set(1.5,0.75,1.2),x.position.set(B0-2.5,O+1.2,q0);let H0=new z(new x0(0.28,0.42,4.4,7),L0);H0.position.set(B0+3.2,O+2.2,q0-5.5);let K0=new z(new x0(3.4,2.2,0.9,9),p);K0.position.set(B0+3.2,O+4.5,q0-5.5),X.add(x,H0,K0)}else if(g.id==="cougar_canyon")for(let[x,H0,K0]of[[B0+2,q0-4,2.2],[B0-2,q0+5,1.9]]){let r=new z(new x0(K0*0.7,K0,3.2,7),new i({color:11557691,roughness:0.9}));r.position.set(x,O+1.6,H0),X.add(r)}else if(g.id==="python_jungle"){let x=new z(new m9(4.2,18),new i({color:2255186,roughness:0.25}));x.rotation.x=-Math.PI/2,x.position.set(B0,O+0.26,q0);let H0=new z(new x0(0.42,0.48,5.2,8),L0);H0.rotation.z=Math.PI/2,H0.position.set(B0-2,O+0.55,q0-6),X.add(x,H0)}else if(g.id==="dragon_ice")for(let[x,H0]of[[B0+3,q0-5],[B0-2,q0+6],[B0+4,q0+4]]){let K0=new z(new U8(1.5,4.6,6),S);K0.position.set(x,O+2.3,H0),X.add(K0)}for(let x of g.animals){let H0=D6(x.animalId),K0=V6(x.animalId);K0.root.position.set(x.x,O+0.22,x.z);let r=new z(new U8(0.22,0.55,6),new O8({color:16726843}));r.rotation.x=Math.PI,r.position.y=2.35,r.visible=!1,K0.root.add(r),X.add(K0.root),n.push({habitat:g,animalId:x.animalId,spec:H0,rig:K0,aggroDot:r,home:new w(x.x,O+0.22,x.z),pos:new w(x.x,O+0.22,x.z),yaw:Math.random()*Math.PI*2,wanderTimer:1.5,attackCooldown:0,attackAnim:0,stunTimer:0,alerted:!1})}}function C0(g,R0,z0=4.5){let B0=0;for(let q0 of n)if(Math.hypot(q0.pos.x-g.x,q0.pos.z-g.z)<=R0)q0.stunTimer=Math.max(q0.stunTimer,z0),q0.alerted=!1,q0.aggroDot.visible=!1,B0++;return B0}let i0=[],a0=[{x:12.5,z:55.5,sweepCenterX:22,sweepCenterZ:57.5,sweepAmpX:8.5,sweepAmpZ:3.2,speed:0.95,phase:0},{x:31.5,z:55.5,sweepCenterX:22,sweepCenterZ:60.5,sweepAmpX:8.5,sweepAmpZ:3.2,speed:0.88,phase:2.6},{x:13.5,z:72,sweepCenterX:22,sweepCenterZ:68.5,sweepAmpX:9.5,sweepAmpZ:4,speed:0.92,phase:1.1},{x:30.5,z:78,sweepCenterX:22,sweepCenterZ:80.5,sweepAmpX:9,sweepAmpZ:3.6,speed:0.86,phase:3.7},{x:13,z:104,sweepCenterX:22,sweepCenterZ:106,sweepAmpX:11,sweepAmpZ:5,speed:0.82,phase:4.5},{x:31,z:118,sweepCenterX:22,sweepCenterZ:116,sweepAmpX:11,sweepAmpZ:4.5,speed:0.9,phase:1.8}],Y0=new O8({color:16773258,transparent:!0,opacity:0.22,side:h8,depthWrite:!1}),_0=new O8({color:16771430,transparent:!0,opacity:0.48,depthWrite:!1}),S0=new i({color:16777215,emissive:16770672,emissiveIntensity:1.8});for(let g of a0){let R0=new U0;R0.position.set(g.x,O,g.z);for(let o0 of[-0.9,0.9])for(let x of[-0.9,0.9]){let H0=new z(new x0(0.11,0.14,8.6,6),N);H0.position.set(o0,4.3,x),R0.add(H0)}let z0=new z(new h0(2.6,0.3,2.6),N);z0.position.y=8.6,R0.add(z0);let B0=new z(new x0(0.42,0.55,0.9,10),S0);B0.position.y=9.2,R0.add(B0),X.add(R0);let q0=new U8(4,1,16,1,!0);q0.translate(0,-0.5,0),q0.rotateX(-Math.PI/2);let V0=new z(q0,Y0.clone());V0.position.set(g.x,O+9.2,g.z),J.add(V0);let O0=new z(new m9(3.85,22),_0.clone());O0.rotation.x=-Math.PI/2,O0.position.set(g.sweepCenterX,O+0.25,g.sweepCenterZ),J.add(O0),i0.push({...g,origin:new w(g.x,O+9.2,g.z),target:new w(g.sweepCenterX,O+0.25,g.sweepCenterZ),radius:3.8,beamMesh:V0,spotDisc:O0,head:B0})}let g0=[];function k0(g){let R0=new U0,z0=new O8({color:1118481});if(g==="mouse"||g==="vole"){let q0=new i({color:g==="vole"?14541803:9404012,roughness:0.92}),V0=new i({color:15114667,roughness:0.7}),O0=new z(new c0(0.22,12,10),q0);O0.scale.set(0.85,0.78,1.35),O0.position.y=0.2,O0.castShadow=!0;let o0=new z(new c0(0.14,10,8),q0);o0.scale.set(0.9,0.85,1.25),o0.position.set(0,0.24,0.26);let x=new z(new c0(0.035,8,6),V0);x.position.set(0,0.23,0.43);for(let K0 of[-1,1]){let r=new z(new c0(0.07,8,6),V0);r.scale.set(1,1,0.35),r.position.set(K0*0.11,0.35,0.2);let M0=new z(new c0(0.025,6,6),z0);M0.position.set(K0*0.075,0.27,0.35),R0.add(r,M0)}let H0=new z(new x0(0.015,0.025,0.48,6),V0);H0.rotation.x=Math.PI/2-0.15,H0.position.set(0,0.16,-0.45),R0.add(O0,o0,x,H0)}else if(g==="lizard"){let B0=new i({color:7252047,roughness:0.6}),q0=new i({color:14264385,roughness:0.7}),V0=new z(new o8(0.12,0.42,6,10),B0);V0.rotation.x=Math.PI/2,V0.position.y=0.14,V0.castShadow=!0;let O0=new z(new U8(0.12,0.26,8),q0);O0.rotation.x=Math.PI/2,O0.position.set(0,0.16,0.4);let o0=new z(new U8(0.08,0.65,7),B0);o0.rotation.x=-Math.PI/2,o0.position.set(0,0.12,-0.55),R0.add(V0,O0,o0);for(let x of[-1,1])for(let H0 of[-0.14,0.14]){let K0=new z(new o8(0.03,0.16,4,6),B0);K0.rotation.z=x*1.1,K0.position.set(x*0.16,0.09,H0),R0.add(K0)}}else if(g==="crab"){let B0=new i({color:14240564,roughness:0.45}),q0=new z(new c0(0.24,12,10),B0);q0.scale.set(1.25,0.55,0.95),q0.position.y=0.18,q0.castShadow=!0,R0.add(q0);for(let V0 of[-1,1]){let O0=new z(new c0(0.1,8,6),B0);O0.scale.set(0.85,0.7,1.35),O0.position.set(V0*0.28,0.2,0.24);let o0=new z(new c0(0.03,6,6),z0);o0.position.set(V0*0.11,0.34,0.18),R0.add(O0,o0)}}else{let B0=new i({color:10904370,roughness:0.9}),q0=new i({color:15127740,roughness:0.92}),V0=new z(new o8(0.16,0.28,6,10),B0);V0.rotation.x=Math.PI/2,V0.position.y=0.25,V0.castShadow=!0;let O0=new z(new c0(0.13,10,8),B0);O0.position.set(0,0.34,0.28);let o0=new z(new c0(0.15,10,8),q0);o0.scale.set(0.8,1.85,0.9),o0.position.set(0,0.48,-0.28),o0.rotation.x=-0.35,R0.add(V0,O0,o0)}return R0}[{kind:"mouse",x:-16,z:-14},{kind:"mouse",x:16,z:16},{kind:"squirrel",x:-28,z:-16},{kind:"squirrel",x:-58,z:-48},{kind:"squirrel",x:-96,z:-60},{kind:"squirrel",x:-128,z:-92},{kind:"mouse",x:-72,z:-106},{kind:"squirrel",x:-45,z:-85},{kind:"vole",x:42,z:-55},{kind:"vole",x:75,z:-72},{kind:"vole",x:54,z:-115},{kind:"vole",x:92,z:-102},{kind:"lizard",x:-55,z:75},{kind:"lizard",x:-88,z:96},{kind:"lizard",x:-115,z:122},{kind:"lizard",x:-65,z:132},{kind:"crab",x:k8(10)-5,z:10},{kind:"crab",x:k8(42)-5,z:42},{kind:"crab",x:k8(-14)-5,z:-14},{kind:"crab",x:k8(68)-5,z:68}].forEach((g,R0)=>{let z0=k0(g.kind),B0=_8(g.x,g.z);z0.position.set(g.x,B0,g.z),J.add(z0),g0.push({id:R0,kind:g.kind,mesh:z0,home:new w(g.x,B0,g.z),pos:new w(g.x,B0,g.z),angle:R0*1.4,speed:g.kind==="lizard"?5.8:g.kind==="squirrel"?5.2:4.2,alive:!0,respawnTimer:0,wanderTimer:1+R0%3})});let t0=new U0;W.add(t0);let K8=new z(new c0(12,18,14),new O8({color:16773288})),Q0=new z(new c0(9.5,18,14),new O8({color:15134463}));t0.add(K8,Q0);let F0=450,j=new Float32Array(F0*3);for(let g=0;g<F0;g++){let R0=Math.random()*Math.PI*2,z0=Math.acos(0.15+Math.random()*0.85),B0=340;j[g*3]=340*Math.sin(z0)*Math.cos(R0),j[g*3+1]=340*Math.cos(z0),j[g*3+2]=340*Math.sin(z0)*Math.sin(R0)}let p0=new c8;p0.setAttribute("position",new Z9(j,3));let e0=new l6({color:16777215,size:2.2,transparent:!0,opacity:0}),$8=new CJ(p0,e0);W.add($8);let P0=null;W.traverse((g)=>{if(g.isMesh&&g.material&&g.material.uniforms&&g.material.uniforms.topColor)P0=g.material});let E8=new d0(2652361),f0=new d0(13494520),$0=new d0(3817594),f=new d0(15895890),k=new d0(593956),s=new d0(1780042),G0=new d0,D0=new d0,X0=new d0,m0=0.16,j0=95,y0=0;function W8(g,R0,z0,B0,q0,V0=!1,O0=!0,o0=!1,x=null,H0=null){if(!V0)m0=(m0+g/j0)%1,y0+=g;let K0=m0*Math.PI*2,r=Math.sin(K0),M0=Math.cos(K0);K8.position.set(M0*260,r*240,-90),Q0.position.set(-M0*260,-r*240,90),K8.visible=r>-0.15,Q0.visible=r<0.2;let T0=X8.clamp((r+0.18)/0.55,0,1),Z8=Math.exp(-Math.pow(r/0.22,2)),R8=1-T0;if(G0.copy(k).lerp(E8,T0),G0.lerp($0,Z8*0.55),D0.copy(s).lerp(f0,T0),D0.lerp(f,Z8*0.85),P0)P0.uniforms.topColor.value.copy(G0),P0.uniforms.horizonColor.value.copy(D0),P0.uniforms.bottomColor.value.copy(D0).multiplyScalar(0.75);if(e0.opacity=X8.clamp((R8-0.35)*1.4,0,0.95),$8.rotation.y=y0*0.004,r>=-0.05)K.position.set(M0*90,Math.max(18,r*110),40),K.color.setHex(16774365).lerp(new d0(16751705),Z8*0.7),K.intensity=0.5+T0*1.45;else K.position.set(-M0*85,Math.max(22,-r*100),-35),K.color.setHex(8956646),K.intensity=0.55;Z.intensity=0.32+T0*0.55,$.intensity=0.22+T0*0.16,X0.copy(D0);let T8="☀️ Day";if(r<-0.12)T8="\uD83C\uDF19 Night";else if(r<0.22&&M0>0)T8="\uD83C\uDF05 Dawn";else if(r<0.22&&M0<=0)T8="\uD83C\uDF07 Sunset";let G8=!1;if(!O0)return{dayTime:m0,daylight:T0,nightFactor:R8,phaseLabel:T8,fogColor:X0,spottedBySpotlight:!1};let O9=0.18+R8*0.22;for(let a of i0){let g8=a.sweepCenterX+Math.sin(y0*a.speed+a.phase)*a.sweepAmpX,u8=a.sweepCenterZ+Math.cos(y0*a.speed*0.75+a.phase)*a.sweepAmpZ;a.target.set(g8,O+0.24,u8),a.spotDisc.position.copy(a.target);let B9=a.origin.distanceTo(a.target);if(a.beamMesh.position.copy(a.origin),a.beamMesh.lookAt(a.target),a.beamMesh.scale.set(1,1,B9),a.beamMesh.material.opacity=O9,a.spotDisc.material.opacity=0.35+R8*0.35,a.head.lookAt(a.target),!V0&&!B0&&!q0&&r6(z0.x,z0.z)&&z0.y<O+7.5)if(Math.hypot(z0.x-g8,z0.z-u8)<a.radius)G8=!0,a.spotDisc.material.color.setHex(16726072),a.beamMesh.material.color.setHex(16732754);else a.spotDisc.material.color.setHex(16771430),a.beamMesh.material.color.setHex(16773258);else a.spotDisc.material.color.setHex(16771430),a.beamMesh.material.color.setHex(16773258)}if(V0)return{dayTime:m0,daylight:T0,nightFactor:R8,phaseLabel:T8,fogColor:X0,spottedBySpotlight:!1};for(let a of g0){if(!a.alive){if(a.respawnTimer-=g,a.respawnTimer<=0)a.alive=!0,a.pos.copy(a.home),a.mesh.visible=!0;continue}let g8=Math.hypot(z0.x-a.pos.x,z0.z-a.pos.z),u8=a.speed*0.45;if(g8<9.5&&!B0)a.angle=Math.atan2(a.pos.x-z0.x,a.pos.z-z0.z),u8=a.speed;else if(a.wanderTimer-=g,a.wanderTimer<=0){a.wanderTimer=1.4+Math.random()*2.5;let k9=Math.hypot(a.pos.x-a.home.x,a.pos.z-a.home.z)>14;a.angle=k9?Math.atan2(a.home.x-a.pos.x,a.home.z-a.pos.z):a.angle+(Math.random()-0.5)*2.2}let B9=a.pos.x+Math.sin(a.angle)*u8*g,f9=a.pos.z+Math.cos(a.angle)*u8*g;if(B9<k8(f9)-1.5)a.pos.x=B9,a.pos.z=f9;else a.angle+=Math.PI*0.8;let y9=_8(a.pos.x,a.pos.z),C9=Math.abs(Math.sin(y0*14+a.id))*(a.kind==="squirrel"||a.kind==="vole"?0.2:0.06);a.pos.y=y9,a.mesh.position.set(a.pos.x,y9+C9,a.pos.z),a.mesh.rotation.y=a.angle}for(let a of n){if(a.attackCooldown>0)a.attackCooldown-=g;if(a.attackAnim>0)a.attackAnim=Math.max(0,a.attackAnim-g);if(a.stunTimer>0){a.stunTimer-=g,a.aggroDot.visible=!1,i9(a.rig,{time:y0,speedRatio:0,isGrounded:!0,isFlying:!1,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0.6,animalId:a.animalId});continue}let g8=a.habitat,u8=!B0&&!q0&&z0.y<O+5.5&&z0.x>=g8.minX-1&&z0.x<=g8.maxX+1&&z0.z>=g8.minZ-1&&z0.z<=g8.maxZ+1,B9=Math.hypot(z0.x-a.pos.x,z0.z-a.pos.z),y9=u8&&B9<(o0?6.5:18),C9=0.45;if(y9){if(!a.alerted&&H0)H0(a);a.alerted=!0,a.aggroDot.visible=!0,a.aggroDot.position.y=2.35+Math.sin(y0*10)*0.14;let k9=z0.x-a.pos.x,d9=z0.z-a.pos.z,o9=Math.max(0.01,Math.hypot(k9,d9));a.yaw=Math.atan2(k9,d9);let O6=Math.min(9.4,a.spec.speed*0.82);if(o9>1.7)a.pos.x=X8.clamp(a.pos.x+k9/o9*O6*g,g8.minX+1.2,g8.maxX-1.2),a.pos.z=X8.clamp(a.pos.z+d9/o9*O6*g,g8.minZ+1.2,g8.maxZ-1.2),C9=1;else C9=0.2;if(o9<2.25&&a.attackCooldown<=0){if(a.attackCooldown=2.2,a.attackAnim=0.45,x)x(a)}}else{if(a.alerted=!1,a.aggroDot.visible=!1,a.wanderTimer-=g,a.wanderTimer<=0){a.wanderTimer=1.8+Math.random()*2.5;let k9=Math.hypot(a.pos.x-a.home.x,a.pos.z-a.home.z)>7;a.yaw=k9?Math.atan2(a.home.x-a.pos.x,a.home.z-a.pos.z):a.yaw+(Math.random()-0.5)*2.4}a.pos.x=X8.clamp(a.pos.x+Math.sin(a.yaw)*3.1*g,g8.minX+1.5,g8.maxX-1.5),a.pos.z=X8.clamp(a.pos.z+Math.cos(a.yaw)*3.1*g,g8.minZ+1.5,g8.maxZ-1.5),C9=0.42}a.pos.y=O+0.22,a.rig.root.position.copy(a.pos),a.rig.root.rotation.y=a.yaw,i9(a.rig,{time:y0+a.home.x,speedRatio:C9,isGrounded:!0,isFlying:!1,isUnderwater:!1,isBurrowed:!1,attackTimer:a.attackAnim,specialTimer:0,ragdollTimer:0,animalId:a.animalId})}return{dayTime:m0,daylight:T0,nightFactor:R8,phaseLabel:T8,fogColor:X0,spottedBySpotlight:G8}}return{spotlights:i0,preyList:g0,habitats:fU,zooAnimals:n,setEnclosureGateOpen:b,damageGates:u,stunZooAnimals:C0,isEnclosureGateOpen:()=>B,update:W8,setDayTime:(g)=>{m0=g%1}}}var j6=135,J9={minX:-16,maxX:16,minZ:-14,maxZ:12,kennelPos:new w(-8,0.35,-6),doorX:0,doorZ:12};function G7(J,Q){return J>=J9.minX&&J<=J9.maxX&&Q>=J9.minZ&&Q<=J9.maxZ}function bU(J){let Q=new U0;Q.visible=!1,J.add(Q);let K=[],Z=new U0;Q.add(Z);let $=A9("asphalt");$.repeat.set(36,36);let W=A9("floor");W.repeat.set(6,5),A9("brick").repeat.set(4,3);let U=new z(new u9(j6*2.4,j6*2.4),new i({map:$,color:4541010,roughness:0.9}));U.rotation.x=-Math.PI/2,U.receiveShadow=!0,Q.add(U);let X=new i({color:12501703,roughness:0.86}),q=new i({color:16108613,roughness:0.65}),N=new i({color:16119282,roughness:0.7});for(let Q0 of[22,-32,74])for(let F0=-110;F0<=110;F0+=9){let j=new z(new h0(4.2,0.04,0.42),q);j.position.set(F0,0.03,Q0),Q.add(j)}for(let Q0 of[-52,52])for(let F0=-110;F0<=110;F0+=9){let j=new z(new h0(0.42,0.04,4.2),q);j.position.set(Q0,0.03,F0),Q.add(j)}for(let Q0=-3;Q0<=3;Q0++){let F0=new z(new h0(0.75,0.05,8.2),N);F0.position.set(Q0*1.35,0.04,22),Q.add(F0)}let H=new z(new h0(36,0.2,30),X);H.position.set(0,0.1,-1),H.receiveShadow=!0,Q.add(H);let E=new z(new h0(32,0.24,26),new i({map:W,color:15130064,roughness:0.68}));E.position.set(0,0.16,-1),E.receiveShadow=!0,Q.add(E);let V=new i({color:15789027,roughness:0.82}),O=new i({color:3573432,roughness:0.65}),R=new i({color:3884111,metalness:0.72,roughness:0.35});function G(Q0,F0,j,p0,e0=5.4,$8=V,P0="wall"){let E8=Math.hypot(j-Q0,p0-F0),f0=new z(new h0(E8,e0,0.55),$8);f0.position.set((Q0+j)/2,e0/2+0.18,(F0+p0)/2),f0.rotation.y=-Math.atan2(p0-F0,j-Q0),f0.castShadow=!0,f0.receiveShadow=!0,Q.add(f0),K.push({minX:Math.min(Q0,j)-0.35,maxX:Math.max(Q0,j)+0.35,minZ:Math.min(F0,p0)-0.35,maxZ:Math.max(F0,p0)+0.35,height:e0,tag:P0})}G(-16,12,-3.2,12),G(3.2,12,16,12),G(-16,-14,6,-14),G(10,-14,16,-14),G(-16,-14,-16,12),G(16,-14,16,12);let D=new z(new h0(11,1.8,0.6),O);D.position.set(0,6.2,12.2),Q.add(D);let L=new z(new h0(33.4,0.5,27.4),new i({color:3889523,roughness:0.78}));L.position.set(0,5.75,-1),Z.add(L),G(-13,-11,-3,-11,2.5,R,"fence"),G(-13,-11,-13,-1,2.5,R,"fence"),G(-3,-11,-3,-1,2.5,R,"fence"),G(-13,-1,-9.8,-1,2.5,R,"fence"),G(-6.2,-1,-3,-1,2.5,R,"fence");let F=new z(new h0(3.6,2.4,0.25),new i({color:14261048,roughness:0.6}));F.position.set(-8,1.38,-1),Q.add(F);let A={minX:-9.9,maxX:-6.1,minZ:-1.35,maxZ:-0.65,height:2.5,tag:"fence"};K.push(A);let _=!1;function C(Q0){_=Q0,F.visible=!Q0,A.height=Q0?-10:2.5}let P=new z(new h0(6.5,1.3,1.6),new i({color:9068347,roughness:0.72}));P.position.set(8.5,0.9,5.5),P.castShadow=!0,Q.add(P),K.push({minX:5.1,maxX:11.9,minZ:4.5,maxZ:6.5,height:1.4,tag:"furniture"});let v=[],B=[],M=[6385794,4937832,8095894,9206638,5399930,7306636];[[-82,-72,22,42,20],[-82,-16,22,54,22],[-82,46,24,38,22],[-82,98,22,48,20],[-26,-72,22,48,20],[26,-72,24,58,22],[82,-72,24,52,22],[82,-16,22,46,20],[82,46,22,62,24],[82,98,24,40,20],[-26,98,24,44,20],[26,98,22,52,22],[-116,-42,20,66,20],[116,-42,20,68,20],[-116,62,20,56,20],[116,62,20,60,20]].forEach(([Q0,F0,j,p0,e0],$8)=>{let P0=M[$8%M.length],E8=new z(new h0(j,p0,e0),new i({color:P0,roughness:0.55,metalness:0.25}));E8.position.set(Q0,p0/2,F0),E8.castShadow=!0,E8.receiveShadow=!0,Q.add(E8);let f0=new z(new h0(j+6,0.22,e0+6),X);f0.position.set(Q0,0.11,F0),f0.receiveShadow=!0,Q.add(f0);let $0=new i({color:11196144,emissive:16770206,emissiveIntensity:0.25,roughness:0.2,metalness:0.3});v.push($0);let f=Math.floor(p0/6.5);for(let k=1;k<f;k++){let s=new z(new h0(j+0.25,2.2,e0+0.25),$0);s.position.set(Q0,k*6.2,F0),Q.add(s)}B.push({x:Q0,z:F0,w:j,d:e0}),K.push({minX:Q0-j/2,maxX:Q0+j/2,minZ:F0-e0/2,maxZ:F0+e0/2,height:p0,tag:"building"})});let c=new w(0,0,48),b=new z(new x0(16,16.5,0.25,28),X);b.position.set(0,0.12,48),b.receiveShadow=!0,Q.add(b);let u=new z(new x8(6.8,0.65,10,28),new i({color:14212320,roughness:0.65}));u.rotation.x=Math.PI/2,u.position.set(0,0.65,48),Q.add(u);let n=new z(new x0(6.6,6.6,0.45,24),new r8({color:2536153,roughness:0.12,transparent:!0,opacity:0.8}));n.position.set(0,0.55,48),Q.add(n);let e=new z(new x0(0.65,1.2,4.2,12),new i({color:13686492,roughness:0.55}));e.position.set(0,2.2,48),Q.add(e);let S=new i({color:2370096,metalness:0.7,roughness:0.4}),p=new i({color:16774084,emissive:16765546,emissiveIntensity:1.2});for(let Q0 of[-42,-20,20,42])for(let F0 of[17,27,-27]){let j=new z(new x0(0.14,0.18,7.2,8),S);j.position.set(Q0,3.6,F0);let p0=new z(new c0(0.45,8,8),p);p0.position.set(Q0,7.3,F0),Q.add(j,p0)}let L0=[{x:-24,z:24.5,w:4.6,h:1.6,d:2.2,color:15908388},{x:26,z:19.5,w:4.6,h:1.6,d:2.2,color:15908388},{x:-49.5,z:4,w:2.6,h:3,d:9.2,color:3044792},{x:54.5,z:42,w:2.6,h:3,d:9.2,color:13187892}];for(let Q0 of L0){let F0=new z(new h0(Q0.w,Q0.h,Q0.d),new i({color:Q0.color,roughness:0.38,metalness:0.22}));F0.position.set(Q0.x,Q0.h/2+0.45,Q0.z),F0.castShadow=!0,Q.add(F0),K.push({minX:Q0.x-Q0.w/2,maxX:Q0.x+Q0.w/2,minZ:Q0.z-Q0.d/2,maxZ:Q0.z+Q0.d/2,height:Q0.h+0.5,tag:"car"})}let C0=[];function i0(Q0){let F0=new U0,j=new i({color:15777436,roughness:0.72}),p0=new i({color:Q0,roughness:0.8}),e0=new i({color:3820131,roughness:0.85}),$8=[];for(let $0 of[-1,1]){let f=new U0;f.position.set($0*0.18,0.92,0);let k=new z(new o8(0.11,0.65,6,8),e0);k.position.y=-0.38,f.add(k),F0.add(f),$8.push(f)}let P0=new z(new o8(0.28,0.58,6,10),p0);P0.position.y=1.4,P0.castShadow=!0;let E8=new z(new c0(0.24,12,10),j);E8.position.y=2.06;let f0=new z(new V9(0.2,0),new O8({color:16740020}));return f0.position.y=2.75,F0.add(P0,E8,f0),{root:F0,legs:$8,heart:f0}}let a0=[{name:"Pet Adopter (Maya)",shirt:14904220,start:new w(4,0.2,6),patrol:[new w(4,0.2,6),new w(-2,0.2,4),new w(2,0.2,-6)]},{name:"Pet Adopter (Sam)",shirt:5417080,start:new w(-4,0.2,18),patrol:[new w(-12,0.2,18),new w(12,0.2,18),new w(0,0.2,34)]}];for(let Q0 of a0){let F0=i0(Q0.shirt);F0.root.position.copy(Q0.start),Q.add(F0.root),C0.push({...Q0,rig:F0,pos:Q0.start.clone(),wpIndex:1,stunTimer:0,iceTimer:0,iceMesh:null})}let Y0=[];[{kind:"pigeon",x:8,z:42},{kind:"pigeon",x:-10,z:54},{kind:"mouse",x:-34,z:14},{kind:"mouse",x:34,z:-18},{kind:"pigeon",x:18,z:62},{kind:"mouse",x:-42,z:-42}].forEach((Q0,F0)=>{let j=new U0,p0=new i({color:Q0.kind==="pigeon"?9280166:8023133,roughness:0.85}),e0=new z(new c0(0.22,10,8),p0);e0.scale.set(0.85,0.85,1.35),e0.position.y=0.22;let $8=new z(new c0(0.13,8,8),p0);$8.position.set(0,0.34,0.24),j.add(e0,$8),j.position.set(Q0.x,0.1,Q0.z),Q.add(j),Y0.push({id:100+F0,kind:Q0.kind,mesh:j,home:new w(Q0.x,0.1,Q0.z),pos:new w(Q0.x,0.1,Q0.z),angle:F0*1.5,speed:4.8,alive:!0,respawnTimer:0,wanderTimer:1.5})});let S0=new i({color:16766533,emissive:14254592,emissiveIntensity:0.55,metalness:0.78,roughness:0.2}),g0=[{id:"city_plaza",label:"City Plaza Key",x:0,z:62},{id:"city_alley",label:"Skyscraper Emblem",x:-52,z:-48},{id:"city_east",label:"Downtown Badge",x:52,z:32}].map((Q0)=>{let F0=new U0;F0.position.set(Q0.x,1.8,Q0.z);let j=new z(new V9(0.75,0),S0),p0=new z(new x8(1.12,0.09,8,24),S0);return F0.add(j,p0),Q.add(F0),{...Q0,mesh:F0,core:j,ring:p0,baseY:1.8,collected:!1,underwater:!1}});function k0(){return 0.15}function s0(Q0,F0){if(Math.hypot(Q0-c.x,F0-c.z)<6.4)return 1.1;return 0}function t0(Q0,F0,j){Q0.x=X8.clamp(Q0.x,-j6,j6),Q0.z=X8.clamp(Q0.z,-j6,j6);for(let p0 of K){if(Q0.y>p0.height+0.35)continue;if(j&&(p0.tag==="fence"||p0.tag==="furniture"||p0.tag==="car"))continue;let e0=X8.clamp(Q0.x,p0.minX,p0.maxX),$8=X8.clamp(Q0.z,p0.minZ,p0.maxZ),P0=Q0.x-e0,E8=Q0.z-$8,f0=P0*P0+E8*E8;if(f0<F0*F0){let $0=Math.sqrt(f0);if($0>0.0001)Q0.x+=P0/$0*(F0-$0),Q0.z+=E8/$0*(F0-$0);else Q0.z=p0.maxZ+F0}}}function K8(Q0,F0,j,p0,e0,$8,P0,E8){if(!Q.visible)return;Z.visible=!(G7(j.x,j.z)&&j.y<5.8);let f0=0.15+p0*1.1;for(let $0 of v)$0.emissiveIntensity=f0;for(let $0 of g0){if($0.collected)continue;$0.mesh.position.y=$0.baseY+Math.sin(F0*2.6+$0.x)*0.28,$0.core.rotation.y=F0*1.8,$0.ring.rotation.x=F0*1.2}if(e0)return;for(let $0 of C0){if($0.rig.heart.rotation.y=F0*3,$0.stunTimer>0){$0.stunTimer-=Q0;continue}if($0.iceTimer>0){if($0.iceTimer-=Q0,$0.iceTimer<=0&&$0.iceMesh)$0.rig.root.remove($0.iceMesh),$0.iceMesh=null;continue}let f=Math.hypot(j.x-$0.pos.x,j.z-$0.pos.z),k;if(!$8&&f<17&&j.y<5.5){if(k=j,Math.random()<0.008&&E8)E8(`\uD83D\uDC96 ${$0.name}: "Aww, what a cute animal! I'm adopting you!"`)}else if(k=$0.patrol[$0.wpIndex],Math.hypot(k.x-$0.pos.x,k.z-$0.pos.z)<1.8)$0.wpIndex=($0.wpIndex+1)%$0.patrol.length,k=$0.patrol[$0.wpIndex];let s=k.x-$0.pos.x,G0=k.z-$0.pos.z,D0=Math.hypot(s,G0);if(D0>0.6){let X0=k===j?6:4.2;$0.pos.x+=s/D0*X0*Q0,$0.pos.z+=G0/D0*X0*Q0,t0($0.pos,0.6,!1),$0.rig.root.rotation.y=Math.atan2(s,G0);let m0=Math.sin(F0*8)*0.55;$0.rig.legs[0].rotation.x=m0,$0.rig.legs[1].rotation.x=-m0}if($0.rig.root.position.copy($0.pos),!$8&&f<1.95&&j.y<2.2){if(P0)P0($0)}}for(let $0 of Y0){if(!$0.alive){if($0.respawnTimer-=Q0,$0.respawnTimer<=0)$0.alive=!0,$0.pos.copy($0.home),$0.mesh.visible=!0;continue}if(Math.hypot(j.x-$0.pos.x,j.z-$0.pos.z)<9&&!$8)$0.angle=Math.atan2($0.pos.x-j.x,$0.pos.z-j.z);else if($0.wanderTimer-=Q0,$0.wanderTimer<=0)$0.wanderTimer=1.6+Math.random()*2,$0.angle+=(Math.random()-0.5)*2.4;$0.pos.x+=Math.sin($0.angle)*$0.speed*Q0,$0.pos.z+=Math.cos($0.angle)*$0.speed*Q0,t0($0.pos,0.4,!1),$0.mesh.position.set($0.pos.x,0.16+Math.abs(Math.sin(F0*14+$0.id))*0.12,$0.pos.z),$0.mesh.rotation.y=$0.angle}}return{root:Q,colliders:K,buildings:B,adopters:C0,cityPrey:Y0,cityTokens:g0,fountainPos:c,setKennelOpen:C,isKennelOpen:()=>_,getTerrainHeight:k0,getWaterDepthAt:s0,resolveCollisions:t0,update:K8}}var Pq=["Come back inside!","Bath time!!","Hey! Get back here!","Who left the door open?!","Treats are inside!"],Tq=["Target sighted! Firing dart!","Back to the Zoo you go!","Hold still—tranq dart!","Escaped animal spotted!"];function wq({shirtColor:J,pantsColor:Q,hatColor:K,isZookeeper:Z=!1,isHunter:$=!1}){let W=new U0,Y=new i({color:15448469,roughness:0.72}),U=new i({color:J,roughness:0.8}),X=new i({color:Q,roughness:0.85}),q=new i({color:2761760,roughness:0.78}),N=new i({color:K,roughness:0.82}),H=new U0;W.add(H);let E=[];for(let B of[-1,1]){let M=new U0;M.position.set(B*0.2,0.95,0);let y=new z(new o8(0.125,0.68,6,10),X);y.position.y=-0.4,y.castShadow=!0;let c=new z(new c0(0.14,10,8),q);c.scale.set(0.95,0.55,1.45),c.position.set(0,-0.84,0.08),M.add(y,c),H.add(M),E.push(M)}let V=new z(new o8(0.32,0.62,8,14),U);V.position.y=1.42,V.scale.set(1.05,1,0.78),V.castShadow=!0,H.add(V);let O=[];for(let B of[-1,1]){let M=new U0;M.position.set(B*0.42,1.72,0);let y=new z(new o8(0.1,0.55,6,10),U);y.position.y=-0.28,y.castShadow=!0;let c=new z(new c0(0.095,8,8),Y);c.position.y=-0.62,M.add(y,c),H.add(M),O.push(M)}let R=new U0;R.position.set(0,2.1,0);let G=new z(new c0(0.26,14,12),Y);G.castShadow=!0,R.add(G);let D=new O8({color:1710102});for(let B of[-1,1]){let M=new z(new c0(0.035,8,6),D);M.position.set(B*0.095,0.03,0.235),R.add(M)}let L=new z(new x0(0.39,0.42,0.07,14),N);L.position.y=0.16;let F=new z(new c0(0.27,12,10,0,Math.PI*2,0,Math.PI/2),N);F.position.y=0.17,R.add(L,F),H.add(R);let A=null;if(Z){let B=new U0;B.position.set(0,-0.58,0.22);let M=new i({color:2765112,metalness:0.7,roughness:0.35}),y=new z(new h0(0.1,0.14,0.42),new i({color:7029795})),c=new z(new x0(0.04,0.045,0.72,8),M);c.rotation.x=Math.PI/2,c.position.set(0,0.05,0.38);let b=new z(new x0(0.035,0.035,0.28,8),M);b.rotation.x=Math.PI/2,b.position.set(0,0.13,0.18);let u=new z(new x0(0.04,0.04,0.18,8),new i({color:3794374,emissive:1481860,emissiveIntensity:0.8}));u.position.set(0,-0.06,0.28),B.add(y,c,b,u),O[1].add(B),A=new m8,A.position.set(0,0.05,0.78),B.add(A)}else{let B=new z(new x0(0.032,0.032,$?1.45:1.05,6),new i({color:$?4861464:9067314}));B.rotation.x=Math.PI/3,B.position.set(0,-0.6,0.42);let M=new z(new x8($?0.42:0.28,0.032,8,16),new i({color:$?9401428:14410472}));if(M.position.set(0,-0.26,$?1.12:0.92),O[1].add(B,M),$){let y=new z(new U8(0.42,0.72,10,1,!0),new i({color:12100482,wireframe:!0,side:h8}));y.rotation.x=-Math.PI/2,y.position.set(0,-0.26,1.45),O[1].add(y)}}let _=new U0;_.position.y=2.65;let C=new O8({color:16769090});for(let B=0;B<4;B++){let M=B/4*Math.PI*2,y=new z(new V9(0.11,0),C);y.position.set(Math.cos(M)*0.45,0,Math.sin(M)*0.45),_.add(y)}_.visible=!1,W.add(_);let P=new z(new h0(1.35,2.55,1.35),new r8({color:9237247,roughness:0.08,metalness:0.05,transparent:!0,opacity:0.52,clearcoat:1}));P.position.y=1.28,P.visible=!1,W.add(P);let v=new z(new U8(0.16,0.44,6),new O8({color:Z?3011280:$?10246692:16731195}));return v.rotation.x=Math.PI,v.position.y=2.88,v.visible=!1,W.add(v),{root:W,body:H,legs:E,arms:O,head:R,stunGroup:_,iceBlock:P,alertDot:v,gunTip:A}}var zq=["Got my capture net ready!","Into the net—off to the Pet Shelter!","You won't outrun my brown uniform!","Caught a wild one—driving to the City!"];function hU(J,Q){let K=[],Z=[],$=[{server:"wildlands",role:"owner",name:"Owner (Mom)",shirtColor:13195852,pantsColor:3494000,hatColor:15124366,speed:6.2,visionRange:14,waypoints:[new w(6,0,4),new w(6,0,-5),new w(-4,0,-5),new w(-4,0,2)]},{server:"wildlands",role:"owner",name:"Owner (Dad)",shirtColor:3962536,pantsColor:4541010,hatColor:2902894,speed:6.8,visionRange:18,waypoints:[new w(-14,0,18),new w(16,0,18),new w(16,0,30),new w(-14,0,30)]},{server:"wildlands",role:"zookeeper",name:"Zookeeper Ranger",shirtColor:12100460,pantsColor:7036219,hatColor:9403466,speed:6.5,visionRange:25,waypoints:[new w(-34,0,26),new w(34,0,26),new w(34,0,46),new w(-34,0,46)]},{server:"wildlands",role:"zookeeper",name:"Zookeeper Tracker",shirtColor:11048030,pantsColor:6049843,hatColor:8219711,speed:6.9,visionRange:26,waypoints:[new w(-46,0,-28),new w(-10,0,-45),new w(34,0,-42),new w(12,0,-24)]},{server:"wildlands",role:"zookeeper",name:"Zoo Gate Guard",shirtColor:10390616,pantsColor:5195310,hatColor:7562041,speed:6.4,visionRange:26,waypoints:[new w(6,0,48),new w(38,0,48),new w(38,0,42),new w(6,0,42)]},{server:"wildlands",role:"hunter",name:"Hunter (Brown Uniform)",shirtColor:7029286,pantsColor:4663830,hatColor:5386520,speed:7.4,visionRange:24,waypoints:[new w(-56,0,-18),new w(-82,0,-52),new w(-42,0,-68),new w(-30,0,-24)]},{server:"wildlands",role:"hunter",name:"Desert Hunter",shirtColor:7226664,pantsColor:4335124,hatColor:5518106,speed:7.3,visionRange:25,waypoints:[new w(-45,0,62),new w(-12,0,68),new w(-22,0,102),new w(-62,0,92)]},{server:"city",role:"hunter",name:"City Hunter",shirtColor:7029286,pantsColor:4532244,hatColor:5386520,speed:7.4,visionRange:25,waypoints:[new w(-38,0,22),new w(38,0,22),new w(38,0,64),new w(-38,0,64)]},{server:"city",role:"zookeeper",name:"City Zookeeper",shirtColor:12100460,pantsColor:7036219,hatColor:9403466,speed:6.6,visionRange:25,waypoints:[new w(-42,0,-32),new w(42,0,-32),new w(42,0,-10),new w(-42,0,-10)]}];for(let R of $){let G=wq({shirtColor:R.shirtColor,pantsColor:R.pantsColor,hatColor:R.hatColor,isZookeeper:R.role==="zookeeper",isHunter:R.role==="hunter"}),D=R.waypoints[0].clone();D.y=R.server==="wildlands"?_8(D.x,D.z):0.15,G.root.position.copy(D),G.root.visible=R.server==="wildlands",J.add(G.root),K.push({...R,rig:G,pos:D,wpIndex:1,yaw:0,alerted:!1,stunTimer:0,iceTimer:0,shootCooldown:0.8,grabCooldown:0,lastSpeechTime:-10})}let W=new i({color:13620958,metalness:0.8,roughness:0.2}),Y=new i({color:3339732,emissive:1484942,emissiveIntensity:1.1}),U=new i({color:16731227,emissive:11016232,emissiveIntensity:0.5});function X(R,G,D){let L=new U0,F=new z(new x0(0.045,0.045,0.44,8),Y);F.rotation.x=Math.PI/2;let A=new z(new U8(0.03,0.18,6),W);A.rotation.x=Math.PI/2,A.position.z=0.28;let _=new z(new U8(0.09,0.18,6),U);_.rotation.x=-Math.PI/2,_.position.z=-0.26,L.add(F,A,_),L.position.copy(R);let C=G.clone().sub(R);if(C.lengthSq()<0.01)C.set(0,0,1);if(C.normalize(),L.lookAt(R.clone().add(C)),J.add(L),Z.push({mesh:L,pos:R.clone(),vel:C.multiplyScalar(28),life:2.2}),D)D()}let q="wildlands";function N(R){q=R,V();for(let G of K)G.rig.root.visible=G.server===R,G.alerted=!1,G.rig.alertDot.visible=!1}function H(R,G,D=4.2){let L=0;for(let F of K){if(F.server!==q)continue;if(Math.hypot(F.pos.x-R.x,F.pos.z-R.z)<=G){F.stunTimer=Math.max(F.stunTimer,D);let _=F.pos.x-R.x,C=F.pos.z-R.z,P=Math.max(0.01,Math.hypot(_,C));F.pos.x+=_/P*2.5,F.pos.z+=C/P*2.5,L++}}return L}function E(R,G,D=8){let L=0;for(let F of K){if(F.server!==q)continue;if(Math.hypot(F.pos.x-R.x,F.pos.z-R.z)<=G)F.iceTimer=Math.max(F.iceTimer,D),F.rig.iceBlock.visible=!0,L++}return L}function V(){while(Z.length>0){let R=Z.pop();J.remove(R.mesh)}}function O(R,G,{playerPos:D,playerBurrowed:L,playerUnderwater:F,playerCrouching:A=!1,playerInZoo:_=!1,stealthFactor:C,owlSlowFactor:P,decoyPos:v,ragdollActive:B,timeFrozen:M=!1,activeWorld:y=Q,onOwnerCatch:c,onHunterCatch:b,onDartHit:u,onDartFired:n,onSpeech:e}){if(M)return;for(let S of K){if(S.server!==q)continue;if(S.grabCooldown>0)S.grabCooldown-=R;if(S.shootCooldown>0)S.shootCooldown-=R;if(S.iceTimer>0){if(S.iceTimer-=R,S.rig.iceBlock.visible=!0,S.rig.alertDot.visible=!1,S.iceTimer<=0)S.rig.iceBlock.visible=!1;continue}else S.rig.iceBlock.visible=!1;if(S.stunTimer>0){S.stunTimer-=R,S.rig.stunGroup.visible=!0,S.rig.stunGroup.rotation.y=G*5.2,S.rig.alertDot.visible=!1,S.rig.body.rotation.x=0.22,S.rig.body.rotation.z=Math.sin(G*12)*0.14;continue}S.rig.stunGroup.visible=!1,S.rig.body.rotation.x=0,S.rig.body.rotation.z=0;let p=S.role==="zookeeper"&&_,L0=L||F||A||B||p,C0=Math.hypot(D.x-S.pos.x,D.z-S.pos.z),i0=S.visionRange*C,a0=D.y>S.pos.y+13,Y0=null;if(v&&Math.hypot(v.x-S.pos.x,v.z-S.pos.z)<28)Y0=v,S.alerted=!0;else if(!L0&&!a0&&C0<i0){if(Y0=D,!S.alerted&&G-S.lastSpeechTime>6.5){S.lastSpeechTime=G;let Q0=S.role==="zookeeper"?Tq:S.role==="hunter"?zq:Pq,F0=Q0[Math.floor(Math.random()*Q0.length)];if(e)e(S.name,F0,S.role)}S.alerted=!0}else S.alerted=!1;if(S.rig.alertDot.visible=S.alerted,S.alerted)S.rig.alertDot.position.y=2.88+Math.sin(G*9)*0.12;let _0=S.speed*(S.alerted?1.08:0.62)*P,S0=Y0;if(!S0){if(S0=S.waypoints[S.wpIndex],Math.hypot(S0.x-S.pos.x,S0.z-S.pos.z)<1.8)S.wpIndex=(S.wpIndex+1)%S.waypoints.length,S0=S.waypoints[S.wpIndex]}let g0=S0.x-S.pos.x,k0=S0.z-S.pos.z,s0=Math.hypot(g0,k0);if(s0>0.2)S.yaw=Math.atan2(g0,k0),S.rig.root.rotation.y=S.yaw;let t0=!1;if(S.role==="zookeeper"&&!_&&!A&&S.alerted&&Y0===D&&C0<S.visionRange){if(t0=!0,S.rig.arms[1].rotation.x=-Math.PI/2+0.12,C0<12)_0*=0.35;if(S.shootCooldown<=0){S.shootCooldown=2.35;let Q0=new w;if(S.rig.gunTip)S.rig.gunTip.getWorldPosition(Q0);else Q0.set(S.pos.x,S.pos.y+1.65,S.pos.z);let F0=D.clone().add(new w(0,0.55,0));X(Q0,F0,n)}}else S.rig.arms[1].rotation.x*=0.85;if(s0>1.2){if(S.pos.x+=g0/s0*_0*R,S.pos.z+=k0/s0*_0*R,y.resolveCollisions(S.pos,0.65,!1),q==="wildlands"){let Q0=Q.getCoastlineX(S.pos.z);if(S.pos.x>Q0-2.5)S.pos.x=Q0-2.5}}S.pos.y=q==="wildlands"?_8(S.pos.x,S.pos.z):0.15,S.rig.root.position.copy(S.pos);let K8=Math.sin(G*(S.alerted?10:6.2))*(s0>1.2?0.6:0);if(S.rig.legs[0].rotation.x=K8,S.rig.legs[1].rotation.x=-K8,S.rig.arms[0].rotation.x=-K8*0.7,!t0)S.rig.arms[1].rotation.x=K8*0.7;if(S.role==="owner"&&!L0&&S.grabCooldown<=0&&C0<2.05&&Math.abs(D.y-S.pos.y)<1.8){if(S.grabCooldown=2.6,c)c(S)}if(S.role==="hunter"&&!L0&&S.grabCooldown<=0&&C0<2.35&&Math.abs(D.y-S.pos.y)<2){if(S.grabCooldown=5,b)b(S)}}for(let S=Z.length-1;S>=0;S--){let p=Z[S];p.life-=R,p.pos.addScaledVector(p.vel,R),p.mesh.position.copy(p.pos);let L0=q==="wildlands"?_8(p.pos.x,p.pos.z):0.15;if(p.life<=0||p.pos.y<L0){J.remove(p.mesh),Z.splice(S,1);continue}if(!L&&!F&&!B){let C0=Math.hypot(p.pos.x-D.x,p.pos.z-D.z),i0=Math.abs(p.pos.y-(D.y+0.6));if(C0<1.05&&i0<1.05){if(J.remove(p.mesh),Z.splice(S,1),u)u()}}}}return{npcs:K,darts:Z,setActiveServer:N,stunNearby:H,freezeNearby:E,clearDarts:V,update:O}}var v6=[{id:"house",name:"Owner's House",server:"wildlands",icon:"\uD83C\uDFE0"},{id:"neighborhood",name:"Little Streets",server:"wildlands",icon:"\uD83D\uDEE3️"},{id:"forest",name:"Big Forest",server:"wildlands",icon:"\uD83C\uDF32"},{id:"snow",name:"Snow Places",server:"wildlands",icon:"❄️"},{id:"desert",name:"Golden Desert",server:"wildlands",icon:"\uD83C\uDFDC️"},{id:"ocean",name:"Ocean Biomes",server:"wildlands",icon:"\uD83C\uDF0A"},{id:"city",name:"Big City Server",server:"city",icon:"\uD83C\uDFD9️"}];function xU(J,Q,K){let Z=!1,$="Wild Legends",W=[],Y=[],U=new Set,X=[],q=[{animalId:"fox",server:"wildlands",x:-18,z:18},{animalId:"dog",server:"wildlands",x:18,z:22},{animalId:"cat",server:"wildlands",x:-24,z:-12},{animalId:"red_panda",server:"wildlands",x:-58,z:-38},{animalId:"lion",server:"wildlands",x:-72,z:72},{animalId:"cougar",server:"wildlands",x:44,z:-56},{animalId:"falcon",server:"wildlands",x:-32,z:-48},{animalId:"hedgehog",server:"wildlands",x:26,z:14},{animalId:"dragon",server:"wildlands",x:56,z:-76},{animalId:"bat",server:"city",x:-20,z:26},{animalId:"crow",server:"city",x:22,z:36},{animalId:"otter",server:"wildlands",x:64,z:18},{animalId:"seal",server:"wildlands",x:76,z:-64},{animalId:"snake",server:"wildlands",x:70,z:76}],N=new O8({color:6550974});q.forEach((F,A)=>{let _=D6(F.animalId),C=V6(F.animalId),P=F.server==="wildlands"?_8(F.x,F.z):0.15;C.root.position.set(F.x,P,F.z);let v=new z(new V9(0.24,0),N);v.position.y=2,C.root.add(v),(F.server==="city"?K:Q).add(C.root),Y.push({id:`wild_${A}`,animalId:F.animalId,spec:_,rig:C,beacon:v,server:F.server,home:new w(F.x,P,F.z),pos:new w(F.x,P,F.z),yaw:A*1.1,wanderTimer:1.5+A%3,recruited:!1})});function H(F){return Z=!0,$=F&&F.trim()?F.trim().slice(0,26):"Wild Legends",$}function E(F,A,_){if(!Z)return null;if(W.length>=6)return null;let C=D6(F),P=V6(F),v=W.length/6*Math.PI*2,B=A.clone().add(new w(Math.cos(v)*2.4,0.1,Math.sin(v)*2.4));P.root.position.copy(B);let M=new z(new x8(0.32,0.045,6,16),new O8({color:16768853}));M.rotation.x=Math.PI/2,M.position.y=1.9,P.root.add(M),J.add(P.root);let y={id:`pack_${Date.now()}_${W.length}`,animalId:F,spec:C,rig:P,packRing:M,pos:B,yaw:0,attackCd:0,attackAnim:0,sparringCd:3.5+Math.random()*4,server:_};return W.push(y),y}function V(F,A,_=16){let C=null,P=_;for(let v of Y){if(v.recruited||v.server!==A)continue;let B=Math.hypot(v.pos.x-F.x,v.pos.z-F.z);if(B<P)P=B,C=v}return C}function O(F,A){if(!Z||!F||F.recruited||W.length>=6)return null;return F.recruited=!0,F.rig.root.visible=!1,E(F.animalId,F.pos,A)}function R(F,A,_){if(U.has(F))return!1;U.add(F);let C=new U0;C.position.copy(A);let P=new z(new x0(0.09,0.12,6.2,8),new i({color:16769126,metalness:0.75,roughness:0.25}));P.position.y=3.1,P.castShadow=!0;let v=new z(new h0(2.6,1.45,0.12),new i({color:3067023,emissive:1474648,emissiveIntensity:0.55}));v.position.set(1.3,5.2,0);let B=new z(new V9(0.45,0),new O8({color:16769618}));return B.position.set(0,6.45,0),C.add(P,v,B),(_==="city"?K:Q).add(C),X.push(C),!0}function G(F){W.forEach((A,_)=>{let C=_/Math.max(1,W.length)*Math.PI*2;A.pos.set(F.x+Math.cos(C)*2.4,F.y,F.z+Math.sin(C)*2.4),A.rig.root.position.copy(A.pos)})}function D(){Z=!1,$="Wild Legends",U.clear();while(W.length>0){let F=W.pop();J.remove(F.rig.root)}while(X.length>0){let F=X.pop();if(F.parent)F.parent.remove(F)}for(let F of Y)F.recruited=!1,F.rig.root.visible=!0,F.pos.copy(F.home)}function L(F,A,{playerPos:_,playerYaw:C,isFlying:P,isUnderwater:v,isBurrowed:B,activeServer:M,activeWorld:y,npcs:c,adopters:b,timeFrozen:u,onPackAttackEnemy:n,onFriendlyFireShield:e}){if(!u)for(let S of Y){if(S.recruited||S.server!==M)continue;if(S.beacon.rotation.y=A*2.4,S.beacon.position.y=2+Math.sin(A*3.2+S.home.x)*0.22,S.wanderTimer-=F,S.wanderTimer<=0){S.wanderTimer=2+Math.random()*2.6;let L0=Math.hypot(S.pos.x-S.home.x,S.pos.z-S.home.z)>12;S.yaw=L0?Math.atan2(S.home.x-S.pos.x,S.home.z-S.pos.z):S.yaw+(Math.random()-0.5)*2.2}S.pos.x+=Math.sin(S.yaw)*3.4*F,S.pos.z+=Math.cos(S.yaw)*3.4*F,y.resolveCollisions(S.pos,0.6,!1);let p=y.getTerrainHeight(S.pos.x,S.pos.z);S.pos.y=Math.max(p,X9),S.rig.root.position.copy(S.pos),S.rig.root.rotation.y=S.yaw,i9(S.rig,{time:A+S.home.x,speedRatio:0.55,isGrounded:!S.spec.canFly,isFlying:S.spec.canFly,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:S.animalId})}for(let S=0;S<W.length;S++){let p=W[S];if(p.packRing.rotation.z=A*2.5,p.attackCd>0)p.attackCd-=F;if(p.attackAnim>0)p.attackAnim=Math.max(0,p.attackAnim-F);if(p.sparringCd>0)p.sparringCd-=F;let L0=null,C0=16;if(!B){for(let F0 of c){if(F0.server!==M||F0.stunTimer>0.4||F0.iceTimer>0)continue;let j=Math.hypot(F0.pos.x-_.x,F0.pos.z-_.z);if(j<C0)C0=j,L0=F0}if(M==="city"&&b)for(let F0 of b){if(F0.stunTimer>0.4||F0.iceTimer>0)continue;let j=Math.hypot(F0.pos.x-_.x,F0.pos.z-_.z);if(j<C0)C0=j,L0=F0}}let i0,a0=2.6;if(L0)i0=L0.pos,a0=1.6;else{let F0=C+Math.PI+(S-(W.length-1)/2)*0.75;i0=new w(_.x+Math.sin(F0)*(3.2+S%2*1.4),_.y,_.z+Math.cos(F0)*(3.2+S%2*1.4)),a0=0.8}let Y0=i0.x-p.pos.x,_0=i0.z-p.pos.z,S0=Math.hypot(Y0,_0),g0=0;if(S0>a0){let F0=Math.min(S0-a0,(p.spec.speed*1.05+S0*0.35)*F);p.pos.x+=Y0/S0*F0,p.pos.z+=_0/S0*F0,y.resolveCollisions(p.pos,0.55,!1);let p0=Math.atan2(Y0,_0)-p.yaw;while(p0>Math.PI)p0-=Math.PI*2;while(p0<-Math.PI)p0+=Math.PI*2;p.yaw+=p0*Math.min(1,10*F),g0=1}if(L0&&S0<2.8&&p.attackCd<=0){if(p.attackCd=1.8,p.attackAnim=0.45,L0.stunTimer=Math.max(L0.stunTimer||0,4),n)n(p,L0)}let k0=Math.hypot(p.pos.x-_.x,p.pos.z-_.z);if(!L0&&k0<2.6&&p.sparringCd<=0&&p.attackCd<=0){if(p.sparringCd=14+Math.random()*10,p.attackAnim=0.42,e)e(p)}let s0=y.getTerrainHeight(p.pos.x,p.pos.z),t0=P&&p.spec.canFly||p.spec.canFly&&S0>6,K8=v&&p.spec.canDiveUnderwater,Q0=t0?Math.max(s0+1.5,_.y+0.5+Math.sin(A*3+S)*0.4):K8?Math.max(s0+0.5,_.y):Math.max(s0,X9);p.pos.y=X8.lerp(p.pos.y,Q0,Math.min(1,8*F)),p.rig.root.position.copy(p.pos),p.rig.root.rotation.y=p.yaw,i9(p.rig,{time:A+S*0.7,speedRatio:g0,isGrounded:!t0,isFlying:t0,isUnderwater:K8,isBurrowed:!1,attackTimer:p.attackAnim,specialTimer:0,ragdollTimer:0,animalId:p.animalId})}}return{members:W,wildNpcs:Y,conqueredZones:U,isPackStarted:()=>Z,getPackName:()=>$,startPack:H,addPackMember:E,findNearestRecruitableWildNpc:V,recruitWildNpc:O,plantConquestFlag:R,teleportPackTo:G,resetAll:D,update:L}}function aZ(J,Q,K="world"){if(!J)return;let Z=J.getContext("2d"),$=J.width,W=J.height;if(Z.clearRect(0,0,$,W),Q.activeServer==="city"&&K!=="house"){jq(Z,$,W,Q,K);return}if(K==="house"){Sq(Z,$,W,Q);return}let Y=K==="mini"?115:vJ+5,U=K==="mini"?Q.playerPos.x:0,X=K==="mini"?Q.playerPos.z:0,q=(G)=>((G-U)/(Y*2)+0.5)*$,N=(G)=>((G-X)/(Y*2)+0.5)*W,H=$/(Y*2);Z.fillStyle="#2d5c2c",Z.fillRect(0,0,$,W),Z.fillStyle="#5a9c46",Z.fillRect(q(-56),N(-24),112*H,66*H),Z.fillStyle="#dcebf7",Z.fillRect(q(10),N(-210),195*H,192*H),Z.fillStyle="#dfae60",Z.fillRect(q(-210),N(36),275*H,174*H),Z.fillStyle="#26a0c4",Z.beginPath(),Z.arc(q(-92),N(118),Math.max(4,13*H),0,Math.PI*2),Z.fill(),Z.fillStyle="#e7cf93",Z.beginPath(),Z.moveTo($,0);for(let G=-210;G<=210;G+=12)Z.lineTo(q(k8(G)-10),N(G));Z.lineTo($,W),Z.closePath(),Z.fill(),Z.save(),Z.beginPath(),Z.moveTo($,0);for(let G=-210;G<=210;G+=10)Z.lineTo(q(k8(G)+1),N(G));Z.lineTo($,W),Z.closePath(),Z.clip(),Z.fillStyle="#1fa8c4",Z.fillRect(0,N(-62),$,107*H),Z.fillStyle="#167a63",Z.fillRect(0,N(45),$,85*H),Z.fillStyle="#7ac5e0",Z.fillRect(0,N(-215),$,153*H),Z.fillStyle="#208088",Z.fillRect(0,N(130),$,85*H),Z.fillStyle="#0c2345",Z.beginPath(),Z.moveTo($,N(-62));for(let G=-62;G<=130;G+=12)Z.lineTo(q(k8(G)+64),N(G));Z.lineTo($,N(130)),Z.closePath(),Z.fill(),Z.fillStyle="#eef8ff";for(let[G,D]of[[112,-92],[144,-116],[176,-88],[122,-148],[162,-158]])Z.beginPath(),Z.arc(q(G),N(D),Math.max(2.5,4.5*H),0,Math.PI*2),Z.fill();Z.fillStyle="#7a4b26",Z.fillRect(q(127),N(154),Math.max(5,10*H),Math.max(9,17*H)),Z.fillStyle="#4ef7ff";for(let[G,D]of[[164,-36],[182,-12],[176,30],[188,42],[170,68],[186,92]])Z.beginPath(),Z.arc(q(G),N(D),Math.max(2,3.2*H),0,Math.PI*2),Z.fill();Z.restore(),Z.fillStyle="#9c6e44";let E=k8(26)-4;Z.fillRect(q(E),N(23.5),28*H,Math.max(2.5,5*H)),Z.fillStyle="#474c54",Z.fillRect(q(-60),N(21.4),128*H,Math.max(3,9.2*H)),Z.fillRect(q(-48.3),N(-36),Math.max(3,8.6*H),76*H),Z.fillRect(q(39.7),N(-36),Math.max(3,8.6*H),76*H),Z.strokeStyle="#f2ca46",Z.lineWidth=Math.max(1,H*0.6),Z.setLineDash([4,4]),Z.beginPath(),Z.moveTo(q(-58),N(26)),Z.lineTo(q(66),N(26)),Z.stroke(),Z.setLineDash([]),Z.fillStyle="#c4a682";for(let G of Q.world.cottages)Z.fillRect(q(G.x-G.w/2),N(G.z-G.d/2),G.w*H,G.d*H);if(Z.fillStyle="#f4ead8",Z.strokeStyle="#73452c",Z.lineWidth=Math.max(1.2,0.8*H),Z.fillRect(q(-14),N(-10),28*H,18*H),Z.strokeRect(q(-14),N(-10),28*H,18*H),Z.beginPath(),Z.moveTo(q(-14),N(-1)),Z.lineTo(q(14),N(-1)),Z.moveTo(q(0),N(-10)),Z.lineTo(q(0),N(8)),Z.stroke(),Z.fillStyle="rgba(130,136,134,0.88)",Z.fillRect(q(v8.minX),N(v8.minZ),(v8.maxX-v8.minX)*H,(v8.maxZ-v8.minZ)*H),Z.strokeStyle="#2c6e49",Z.lineWidth=2,Z.strokeRect(q(v8.minX),N(v8.minZ),(v8.maxX-v8.minX)*H,(v8.maxZ-v8.minZ)*H),Q.zoo.habitats)for(let G of Q.zoo.habitats)Z.fillStyle=G.mapColor,Z.fillRect(q(G.minX),N(G.minZ),(G.maxX-G.minX)*H,(G.maxZ-G.minZ)*H),Z.strokeStyle="rgba(40,40,40,0.55)",Z.lineWidth=1,Z.strokeRect(q(G.minX),N(G.minZ),(G.maxX-G.minX)*H,(G.maxZ-G.minZ)*H);if(Q.zoo.zooAnimals){Z.fillStyle="#ff6b2b";for(let G of Q.zoo.zooAnimals)Z.beginPath(),Z.arc(q(G.pos.x),N(G.pos.z),K==="mini"?2.6:3.2,0,Math.PI*2),Z.fill()}Z.fillStyle="#5e9145",Z.fillRect(q(v8.enclosureMinX),N(v8.enclosureMinZ),(v8.enclosureMaxX-v8.enclosureMinX)*H,(v8.enclosureMaxZ-v8.enclosureMinZ)*H);for(let G of Q.zoo.spotlights)Z.fillStyle="rgba(255, 232, 95, 0.55)",Z.beginPath(),Z.arc(q(G.target.x),N(G.target.z),Math.max(3,G.radius*H),0,Math.PI*2),Z.fill();let V=Q.world.sanctuaryPos;if(Z.fillStyle=Q.sanctuaryUnlocked?"#4ef2b0":"#a8b5b0",Z.beginPath(),Z.arc(q(V.x),N(V.z),K==="mini"?5:7,0,Math.PI*2),Z.fill(),Z.strokeStyle="#ffffff",Z.lineWidth=1.6,Z.stroke(),Q.nestPos)Z.fillStyle="#ff9be0",Z.beginPath(),Z.arc(q(Q.nestPos.x),N(Q.nestPos.z),K==="mini"?4.8:6.5,0,Math.PI*2),Z.fill(),Z.strokeStyle="#4a1b39",Z.lineWidth=1.6,Z.stroke();Z.fillStyle="#a8ff78";for(let G of Q.zoo.preyList){if(!G.alive)continue;Z.beginPath(),Z.arc(q(G.pos.x),N(G.pos.z),K==="mini"?2.2:2.8,0,Math.PI*2),Z.fill()}for(let G of Q.world.tokens){if(G.collected)continue;Z.fillStyle=G.underwater?"#5cf2ff":"#ffd845",Z.beginPath(),Z.arc(q(G.x),N(G.z),K==="mini"?4.2:5.5,0,Math.PI*2),Z.fill(),Z.strokeStyle="#1b1b1b",Z.lineWidth=1.2,Z.stroke()}for(let G of Q.npcs){if(G.server!=="wildlands")continue;Z.fillStyle=G.role==="zookeeper"?"#2df2d0":G.role==="hunter"?"#9c5a24":"#ff4d4d",Z.beginPath(),Z.arc(q(G.pos.x),N(G.pos.z),K==="mini"?3.8:4.6,0,Math.PI*2),Z.fill(),Z.strokeStyle="#111",Z.lineWidth=1,Z.stroke()}if(K==="world"){Z.font="700 13px system-ui, -apple-system, sans-serif",Z.textAlign="center";let G=[{text:"\uD83C\uDFE0 OWNER'S HOUSE",x:0,z:-1,col:"#2b1b10"},{text:"\uD83D\uDEE3️ LITTLE STREETS",x:-16,z:34,col:"#ffffff"},{text:"\uD83C\uDF32 BIG FOREST",x:-118,z:-72,col:"#eefbe8"},{text:"✨ FREEDOM SANCTUARY",x:-118,z:-140,col:"#7affcb"},{text:"❄️ SNOW PLACES",x:42,z:-115,col:"#eef8ff"},{text:"\uD83C\uDFDC️ GOLDEN DESERT",x:-102,z:145,col:"#ffe9b8"},{text:"\uD83E\uDD81 MAX-SEC CITY ZOO",x:22,z:131,col:"#ffe878"},{text:"\uD83E\uDDCA ARCTIC SEA",x:145,z:-125,col:"#e8fbff"},{text:"\uD83E\uDEB8 CORAL REEF",x:112,z:-8,col:"#b8fffa"},{text:"\uD83C\uDF3F KELP FOREST",x:112,z:86,col:"#a8ffcf"},{text:"\uD83C\uDFF4‍☠️ SHIPWRECK",x:145,z:172,col:"#ffe399"},{text:"\uD83C\uDF0C ABYSS TRENCH",x:172,z:34,col:"#70f7ff"}];for(let D of G){Z.fillStyle="rgba(10,16,22,0.62)";let L=Z.measureText(D.text),F=q(D.x),A=N(D.z);Z.fillRect(F-L.width/2-5,A-11,L.width+10,16),Z.fillStyle=D.col,Z.fillText(D.text,F,A+1)}}let O=q(Q.playerPos.x),R=N(Q.playerPos.z);Z.save(),Z.translate(O,R),Z.rotate(-Q.playerYaw+Math.PI),Z.fillStyle=Q.isBurrowed?"#d98a4a":Q.isUnderwater?"#4df2ff":Q.isCrouching?"#c084fc":"#ffffff",Z.strokeStyle="#111820",Z.lineWidth=2,Z.beginPath(),Z.moveTo(0,-8),Z.lineTo(6,6),Z.lineTo(0,3),Z.lineTo(-6,6),Z.closePath(),Z.fill(),Z.stroke(),Z.restore()}function Sq(J,Q,K,Z){let X=(O)=>(O- -26)/52*Q,q=(O)=>(O- -24)/56*K,N=Q/52,H=K/56;J.fillStyle="#5c9c47",J.fillRect(0,0,Q,K),J.fillStyle="#40454d",J.fillRect(0,q(21.4),Q,9.2*H),J.strokeStyle="#f2ca46",J.lineWidth=2,J.setLineDash([10,10]),J.beginPath(),J.moveTo(0,q(26)),J.lineTo(Q,q(26)),J.stroke(),J.setLineDash([]),J.strokeStyle="#7c5330",J.lineWidth=4,J.strokeRect(X(-24),q(-22),48*N,36*H),J.fillStyle="#ad7e52",J.fillRect(X(-4),q(8),8*N,3.6*H),J.fillRect(X(3),q(-13.4),8*N,3.4*H),J.fillStyle="#dcb98e",J.fillRect(X(-14),q(-10),28*N,18*H),J.fillStyle="rgba(180,82,61,0.18)",J.fillRect(X(-14),q(-1),14*N,9*H),J.fillStyle="rgba(215,230,238,0.35)",J.fillRect(X(0),q(-1),14*N,9*H),J.fillStyle="rgba(92,124,158,0.22)",J.fillRect(X(-14),q(-10),14*N,9*H),J.fillStyle="rgba(82,158,88,0.22)",J.fillRect(X(0),q(-10),14*N,9*H),J.fillStyle="#3f657d",J.fillRect(X(-11.8),q(1),2*N,4.8*H),J.fillStyle="#7c5332",J.fillRect(X(-8.3),q(2),1.8*N,2.8*H),J.fillStyle="#d98a4a",J.beginPath(),J.arc(X(-5.8),q(6.2),1.15*N,0,Math.PI*2),J.fill(),J.fillStyle="#5c7c9e",J.fillRect(X(-12.6),q(-7.7),4.8*N,3.8*H),J.fillStyle="#8f623d",J.fillRect(X(5),q(2.7),3.6*N,2.2*H),J.strokeStyle="#36261a",J.lineWidth=5;let E=[[-14,8,-2.2,8],[2.2,8,14,8],[-14,-10,4.5,-10],[9.5,-10,14,-10],[-14,-10,-14,1.5],[-14,4.5,-14,8],[14,-10,14,8],[-14,-1,-7.5,-1],[-3.5,-1,4.5,-1],[8.5,-1,14,-1],[0,-10,0,-5.5],[0,-2,0,2.2],[0,5.5,0,8]];for(let[O,R,G,D]of E)J.beginPath(),J.moveTo(X(O),q(R)),J.lineTo(X(G),q(D)),J.stroke();J.font="700 13px system-ui, -apple-system, sans-serif",J.textAlign="center";let V=[["LIVING ROOM",-7,3.2,"#2d1c10"],["\uD83D\uDECF️ PET BED",-5.8,6.6,"#5c2d0c"],["KITCHEN",7,3.6,"#1f2d38"],["BEDROOM",-7,-5.4,"#1c2a3a"],["SUNROOM",7,-5.4,"#1b3b1e"],["\uD83D\uDEAA FRONT DOOR",0,9.8,"#ffffff"],["\uD83D\uDEAA BACK PATIO",7,-11.8,"#ffffff"],["\uD83D\uDC3E PET FLAP",-16.8,3,"#ffffff"],["\uD83D\uDEE3️ LITTLE STREET",0,26.5,"#ffe066"]];for(let[O,R,G,D]of V)J.fillStyle=D,J.fillText(O,X(R),q(G));for(let O of Z.npcs){if(O.pos.x<-26||O.pos.x>26||O.pos.z<-24||O.pos.z>32)continue;J.fillStyle=O.role==="zookeeper"?"#2df2d0":"#ff4d4d",J.beginPath(),J.arc(X(O.pos.x),q(O.pos.z),6,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.lineWidth=1.5,J.stroke()}if(Z.playerPos.x>=-26&&Z.playerPos.x<=26&&Z.playerPos.z>=-24&&Z.playerPos.z<=32)J.save(),J.translate(X(Z.playerPos.x),q(Z.playerPos.z)),J.rotate(-Z.playerYaw+Math.PI),J.fillStyle="#ffffff",J.strokeStyle="#111",J.lineWidth=2,J.beginPath(),J.moveTo(0,-10),J.lineTo(7,7),J.lineTo(0,4),J.lineTo(-7,7),J.closePath(),J.fill(),J.stroke(),J.restore()}function jq(J,Q,K,Z,$){let W=$==="mini"?75:j6+5,Y=$==="mini"?Z.playerPos.x:0,U=$==="mini"?Z.playerPos.z:0,X=(H)=>((H-Y)/(W*2)+0.5)*Q,q=(H)=>((H-U)/(W*2)+0.5)*K,N=Q/(W*2);J.fillStyle="#383d45",J.fillRect(0,0,Q,K),J.strokeStyle="#f2ca46",J.lineWidth=Math.max(1,N*0.6),J.setLineDash([5,5]);for(let H of[22,-32,74])J.beginPath(),J.moveTo(X(-125),q(H)),J.lineTo(X(125),q(H)),J.stroke();for(let H of[-52,52])J.beginPath(),J.moveTo(X(H),q(-125)),J.lineTo(X(H),q(125)),J.stroke();J.setLineDash([]),J.fillStyle="#68788a",J.strokeStyle="#252c36",J.lineWidth=1.5;for(let H of Z.cityServer.buildings)J.fillRect(X(H.x-H.w/2),q(H.z-H.d/2),H.w*N,H.d*N),J.strokeRect(X(H.x-H.w/2),q(H.z-H.d/2),H.w*N,H.d*N);J.fillStyle="#aeb4ba",J.beginPath(),J.arc(X(0),q(48),16*N,0,Math.PI*2),J.fill(),J.fillStyle="#26b2d9",J.beginPath(),J.arc(X(0),q(48),6.8*N,0,Math.PI*2),J.fill(),J.fillStyle="#f0ebe3",J.strokeStyle="#3686b8",J.lineWidth=2.2,J.fillRect(X(J9.minX),q(J9.minZ),(J9.maxX-J9.minX)*N,(J9.maxZ-J9.minZ)*N),J.strokeRect(X(J9.minX),q(J9.minZ),(J9.maxX-J9.minX)*N,(J9.maxZ-J9.minZ)*N);for(let H of Z.cityServer.cityTokens){if(H.collected)continue;J.fillStyle="#ffd845",J.beginPath(),J.arc(X(H.x),q(H.z),$==="mini"?4.2:5.5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.lineWidth=1.2,J.stroke()}J.fillStyle="#a8ff78";for(let H of Z.cityServer.cityPrey){if(!H.alive)continue;J.beginPath(),J.arc(X(H.pos.x),q(H.pos.z),2.5,0,Math.PI*2),J.fill()}for(let H of Z.cityServer.adopters)J.fillStyle="#ff6eb4",J.beginPath(),J.arc(X(H.pos.x),q(H.pos.z),$==="mini"?4:5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.stroke();for(let H of Z.npcs){if(H.server!=="city")continue;J.fillStyle=H.role==="zookeeper"?"#2df2d0":"#9c5a24",J.beginPath(),J.arc(X(H.pos.x),q(H.pos.z),$==="mini"?4:5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.stroke()}if($==="world"){J.font="700 13px system-ui, -apple-system, sans-serif",J.textAlign="center";let H=[["\uD83C\uDFE5 PET SHELTER",0,-1,"#1d4d6e"],["⛲ CENTRAL PLAZA FOUNTAIN",0,56,"#dff8ff"],["\uD83C\uDFD9️ WEST SKYSCRAPERS",-82,18,"#ffffff"],["\uD83C\uDFD9️ EAST SKYSCRAPERS",82,18,"#ffffff"],["\uD83D\uDE95 DOWNTOWN AVENUE",0,24,"#ffe878"]];for(let[E,V,O,R]of H){J.fillStyle="rgba(10,16,22,0.58)";let G=J.measureText(E);J.fillRect(X(V)-G.width/2-5,q(O)-11,G.width+10,16),J.fillStyle=R,J.fillText(E,X(V),q(O)+1)}}J.save(),J.translate(X(Z.playerPos.x),q(Z.playerPos.z)),J.rotate(-Z.playerYaw+Math.PI),J.fillStyle="#ffffff",J.strokeStyle="#111",J.lineWidth=2,J.beginPath(),J.moveTo(0,-8),J.lineTo(6,6),J.lineTo(0,3),J.lineTo(-6,6),J.closePath(),J.fill(),J.stroke(),J.restore()}class gU{constructor(){this.ctx=null,this.muted=!1}ensureContext(){if(this.muted)return null;if(!this.ctx&&typeof window!=="undefined"){let J=window.AudioContext||window.webkitAudioContext;if(J)this.ctx=new J}if(this.ctx&&this.ctx.state==="suspended")this.ctx.resume().catch(()=>{});return this.ctx}tone(J,Q,K,Z="sine",$=0.14){let W=this.ensureContext();if(!W)return;let Y=W.currentTime,U=W.createOscillator(),X=W.createGain();U.type=Z,U.frequency.setValueAtTime(J,Y),U.frequency.exponentialRampToValueAtTime(Math.max(20,Q),Y+K),X.gain.setValueAtTime(0.001,Y),X.gain.linearRampToValueAtTime($,Y+0.02),X.gain.exponentialRampToValueAtTime(0.001,Y+K),U.connect(X),X.connect(W.destination),U.start(Y),U.stop(Y+K+0.02)}playAttack(){this.tone(360,110,0.22,"sawtooth",0.13),this.tone(540,220,0.14,"triangle",0.1)}playSpecial(){this.tone(280,740,0.28,"triangle",0.14),setTimeout(()=>this.tone(480,960,0.22,"sine",0.1),80)}playBurrow(J=!0){if(J)this.tone(180,62,0.34,"triangle",0.18);else this.tone(80,260,0.26,"triangle",0.16)}playSplash(){this.tone(310,130,0.3,"sine",0.16),this.tone(520,190,0.24,"triangle",0.09)}playDartShoot(){this.tone(920,280,0.12,"sawtooth",0.1)}playTranquilized(){this.tone(440,95,0.65,"sine",0.18),setTimeout(()=>this.tone(220,65,0.55,"triangle",0.14),160)}playAlarm(){this.tone(720,520,0.22,"square",0.12),setTimeout(()=>this.tone(760,540,0.24,"square",0.12),240)}playToken(){this.tone(523,659,0.18,"triangle",0.14),setTimeout(()=>this.tone(659,880,0.24,"triangle",0.14),110),setTimeout(()=>this.tone(880,1046,0.32,"sine",0.15),220)}playPreyCatch(){this.tone(420,680,0.15,"triangle",0.12)}playHurt(){this.tone(260,105,0.28,"sawtooth",0.15)}playVictory(){[523,659,784,1046].forEach((J,Q)=>{setTimeout(()=>this.tone(J,J*1.02,0.36,"triangle",0.15),Q*130)})}toggleMute(){return this.muted=!this.muted,this.muted}}var B8=new gU;class rZ{constructor(J,Q){this.canvas=J,this.ui=Q,this.mode="select",this.activeServer="wildlands",this.selectedAnimalId="otter",this.spec=D6(this.selectedAnimalId),this.renderer=new oZ({canvas:J,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=i7,this.renderer.toneMapping=KQ,this.renderer.toneMappingExposure=1.08,this.scene=new LQ,this.scene.fog=new W7(13494520,0.0042),this.camera=new E9(56,window.innerWidth/window.innerHeight,0.15,520),this.hemiLight=new TQ(14283007,6057542,0.85),this.scene.add(this.hemiLight),this.ambientLight=new jQ(16777215,0.32),this.scene.add(this.ambientLight),this.sunLight=new SQ(16774365,1.85),this.sunLight.position.set(55,85,45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;let K=95;this.sunLight.shadow.camera.left=-K,this.sunLight.shadow.camera.right=K,this.sunLight.shadow.camera.top=K,this.sunLight.shadow.camera.bottom=-K,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.wildlandsGroup=new U0,this.scene.add(this.wildlandsGroup),this.world=vU(this.wildlandsGroup,this.scene),this.zoo=yU(this.wildlandsGroup,this.world,this.sunLight,this.hemiLight,this.ambientLight,this.scene),this.cityServer=bU(this.scene),this.npcManager=hU(this.scene,this.world),this.packManager=xU(this.scene,this.wildlandsGroup,this.cityServer.root),this.packOpen=!1,this.pedestal=new U0;let Z=new z(new x0(1.75,2.05,0.45,24),new i({color:6263880,roughness:0.9}));Z.position.y=-0.22,Z.receiveShadow=!0,this.pedestal.add(Z),this.pedestal.position.set(-5.8,0.25,6.2),this.scene.add(this.pedestal),this.captureNetMesh=new z(new c0(1.25,10,8),new i({color:12757896,wireframe:!0})),this.captureNetMesh.visible=!1,this.scene.add(this.captureNetMesh),this.playerPos=new w(-5.8,0.25,6.2),this.playerVel=new w,this.playerYaw=Math.PI,this.isGrounded=!0,this.isFlying=!1,this.isUnderwater=!1,this.isBurrowed=!1,this.isCrouching=!1,this.hearts=3,this.maxHearts=3,this.tokensCollected=0,this.tokensNeeded=3,this.preyCaught=0,this.stunnedCount=0,this.escapedZooCount=0,this.wasInZoo=!1,this.wasInShelter=!1,this.freeRoamAfterWin=!1,this.attackCooldown=0,this.attackAnimTimer=0,this.specialCooldown=0,this.specialActiveTimer=0,this.invulnTimer=0,this.speedBoostTimer=0,this.ragdollTimer=0,this.zooRagdollCompleted=!1,this.blackoutTimer=0,this.blackoutAction=null,this.spotlightLockout=0,this.drownTimer=0,this.timeStopTimer=0,this.hamsterPowerCooldown=0,this.decoyMesh=null,this.decoyPos=null,this.decoyTimer=0,this.scentLine=null,this.projectiles=[],this.particles=[],this.shockwaves=[],this.nestPos=null,this.nestMesh=null,this.nestServer="wildlands",this.babies=[],this.camYaw=Math.PI,this.camPitch=0.34,this.camDist=7.4,this.isDraggingCam=!1,this.lastMouseX=0,this.lastMouseY=0,this.touchCamId=null,this.keys={},this.joyX=0,this.joyY=0,this.holdFlyUp=!1,this.holdFlyDown=!1,this.mapOpen=!1,this.mapMode="world",this.playerRig=null,this.setAnimal(this.selectedAnimalId),this.clock=new vQ,this.elapsed=0,this.hudTick=0,this.bindEvents(),this.animate=this.animate.bind(this),requestAnimationFrame(this.animate)}setAnimal(J){if(this.selectedAnimalId=J,this.spec=D6(J),this.playerRig)this.scene.remove(this.playerRig.root);if(this.playerRig=V6(J),this.playerRig.root.position.copy(this.playerPos),this.scene.add(this.playerRig.root),!this.spec.canDiveUnderwater&&this.isUnderwater)this.exitUnderwater();if(!this.spec.canBurrow&&this.isBurrowed)this.toggleBurrow(!0);if(!this.spec.canFly&&this.isFlying)this.isFlying=!1;if(this.ui.onAnimalChanged)this.ui.onAnimalChanged(this.spec)}startGame(){this.mode="playing",this.pedestal.visible=!1,this.hearts=this.maxHearts,this.tokensCollected=0,this.preyCaught=0,this.stunnedCount=0,this.freeRoamAfterWin=!1,this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.ragdollTimer=0,this.blackoutTimer=0,this.blackoutAction=null,this.drownTimer=0,this.timeStopTimer=0,this.hamsterPowerCooldown=0,this.captureNetMesh.visible=!1,this.attackCooldown=0,this.specialCooldown=0,this.specialActiveTimer=0,this.invulnTimer=1.5;for(let J of this.world.tokens)J.collected=!1,J.mesh.visible=!0;for(let J of this.cityServer.cityTokens)J.collected=!1,J.mesh.visible=!0;if(this.zoo.setEnclosureGateOpen(!1),this.cityServer.setKennelOpen(!1),this.npcManager.clearDarts(),this.nestMesh)this.scene.remove(this.nestMesh),this.nestMesh=null,this.nestPos=null;while(this.babies.length>0){let J=this.babies.pop();this.scene.remove(J.rig.root)}this.packManager.resetAll(),this.switchServer("wildlands",new w(-5.8,0.24,5.2),!0),this.playerVel.set(0,0,0),this.playerYaw=0,this.camYaw=0.25,this.camPitch=0.34,this.wasInZoo=!1,this.wasInShelter=!1,this.isCrouching=!1,this.zooRagdollCompleted=!1,this.ui.onToast("\uD83D\uDC3E You're inside your Owner's House! Watch out for Owners, Dart Zookeepers, Brown-Uniform Hunters & water (5s drown for land animals)!","info"),this.ui.onModeChanged("playing")}getActiveWorld(){return this.activeServer==="city"?this.cityServer:this.world}switchServer(J,Q=null,K=!1){if(this.activeServer=J,this.wildlandsGroup.visible=J==="wildlands",this.cityServer.root.visible=J==="city",this.npcManager.setActiveServer(J),this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.drownTimer=0,this.nestMesh)this.nestMesh.visible=this.nestServer===J;if(Q)this.playerPos.copy(Q);else if(J==="city")this.playerPos.set(0,0.2,32);else this.playerPos.set(0,0.2,26);if(this.playerVel.set(0,0,0),this.babies.forEach((Z,$)=>{Z.pos.copy(this.playerPos).add(new w(($+1)*1.1,0,1.2)),Z.rig.root.position.copy(Z.pos)}),this.packManager.teleportPackTo(this.playerPos),!K)if(J==="city")this.ui.onToast("\uD83C\uDFD9️ Connected to BIG CITY SERVER! Far from the forest — explore skyscrapers, Plaza Fountain & Pet Shelter!","info");else this.ui.onToast("\uD83C\uDF32 Connected to WILDLANDS SERVER! House, Little Streets, Big Forest, Snow, Desert, Ocean & City Zoo!","info")}returnToSelect(){this.mode="select",this.switchServer("wildlands",new w(-5.8,0.25,6.2),!0),this.pedestal.visible=!0,this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.ragdollTimer=0,this.captureNetMesh.visible=!1,this.playerRig.root.position.copy(this.playerPos),this.ui.onModeChanged("select")}continueFreeRoam(){this.freeRoamAfterWin=!0,this.mode="playing",this.ui.onModeChanged("playing"),this.ui.onToast("\uD83C\uDF0D Free Roam active! Keep exploring Wildlands & Big City Server, or switch animals anytime.","success")}triggerAttack(){if(this.mode!=="playing"||this.attackCooldown>0||this.ragdollTimer>0||this.blackoutTimer>0)return;this.attackCooldown=this.spec.attackCooldown,this.attackAnimTimer=0.45,B8.playAttack();let J=new w(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw)),Q=this.playerPos.clone().addScaledVector(J,1.8),K=this.spec.id==="lion"?11:this.spec.id==="dog"||this.spec.id==="owl"||this.spec.id==="rabbit"||this.spec.id==="bat"||this.spec.id==="crow"||this.spec.id==="hedgehog"?8.8:this.spec.id==="dragon"?7.5:4.8,Z=this.spec.id==="dragon"?16734751:this.spec.id==="bat"?10841087:this.spec.id==="lion"?16764733:this.spec.id==="hedgehog"?14267266:this.spec.id==="hummingbird"?3012008:this.spec.id==="crow"?6057858:this.spec.id==="snake"||this.spec.id==="python"?4584056:this.spec.id==="otter"?5104383:this.spec.id==="owl"?12759295:16758853;if(this.spawnShockwave(this.playerPos,K,Z),this.spawnParticles(Q,Z,14,4.8),this.spec.id==="hamster")for(let X=-1;X<=1;X++){let q=this.playerYaw+X*0.14,N=new w(Math.sin(q),0.08,Math.cos(q)).normalize(),H=new z(new U8(0.11,0.28,6),new i({color:3880238}));H.position.copy(this.playerPos).add(new w(0,0.5,0)),this.scene.add(H),this.projectiles.push({mesh:H,pos:H.position.clone(),vel:N.multiplyScalar(24),life:1.4,kind:"stun"})}else if(this.spec.id==="dragon")for(let X=-1;X<=1;X++){let q=this.playerYaw+X*0.12,N=new w(Math.sin(q),-0.04,Math.cos(q)).normalize(),H=new z(new c0(0.32,10,8),new O8({color:X===0?16768322:16734751}));H.position.copy(this.playerPos).add(new w(0,1,0)),this.scene.add(H),this.projectiles.push({mesh:H,pos:H.position.clone(),vel:N.multiplyScalar(28),life:1.8,kind:"fire"})}else if(this.spec.id==="hedgehog")for(let X=0;X<10;X++){let q=X/10*Math.PI*2,N=new w(Math.sin(q),0.06,Math.cos(q)).normalize(),H=new z(new U8(0.065,0.45,5),new i({color:X%2===0?6045222:15260358}));H.rotation.x=Math.PI/2,H.position.copy(this.playerPos).add(new w(0,0.45,0)),this.scene.add(H),this.projectiles.push({mesh:H,pos:H.position.clone(),vel:N.multiplyScalar(22),life:0.9,kind:"stun"})}if(this.spec.id==="cat"||this.spec.id==="fox"||this.spec.id==="snake"||this.spec.id==="python"||this.spec.id==="falcon"||this.spec.id==="cougar"||this.spec.id==="hummingbird"||this.spec.id==="crow"){let X=this.spec.id==="cougar"||this.spec.id==="hummingbird"?15:11;this.playerVel.x+=J.x*X,this.playerVel.z+=J.z*X}let $=this.spec.id==="lion"||this.spec.id==="python"||this.spec.id==="dragon"?6:this.spec.id==="snake"||this.spec.id==="owl"||this.spec.id==="bat"||this.spec.id==="hedgehog"?5.5:4.2,W=this.npcManager.stunNearby(Q,K,$),Y=0;if(this.activeServer==="city"){for(let X of this.cityServer.adopters)if(Math.hypot(X.pos.x-Q.x,X.pos.z-Q.z)<=K)X.stunTimer=Math.max(X.stunTimer,$),Y++}let U=this.activeServer==="wildlands"?this.zoo.stunZooAnimals(Q,K,$):0;if(W+Y+U>0)this.stunnedCount+=W+Y+U,this.ui.onToast(`\uD83D\uDCA5 ${this.spec.attackName}! Stunned ${W+Y+U} enemy${W+Y+U>1?" enemies":""}!`,"success");if(this.activeServer==="wildlands"){let X=this.zoo.damageGates(this.playerPos,5.5);if(X){let N=X.which==="inner"?86:52;if(this.spawnParticles(new w(22,1.8,N),X.which==="inner"?11893565:16769126,20,6),X.broken)if(X.which==="inner")this.ui.onToast("\uD83D\uDD13 Smashed the Inner Zoo Cage Gate! Watch out for 6 Spotlights & hostile Zoo Habitats — reach the North Exit Gate!","success");else this.ui.onToast("\uD83D\uDD13 BROKE THE HEAVY OUTER ZOO GATE!! Press Crouch (C) before walking out so Zookeepers won't shoot you!","success");else this.ui.onToast(`\uD83D\uDD28 ${X.which==="inner"?"Inner Zoo Gate":"Heavy Outer Security Gate"} cracked! (${X.remaining} more hit${X.remaining>1?"s":""} to break!)`,"info")}}if(this.activeServer==="city"&&!this.cityServer.isKennelOpen()&&Math.hypot(this.playerPos.x+8,this.playerPos.z+1)<5.5)this.cityServer.setKennelOpen(!0),this.spawnParticles(new w(-8,1.4,-1),14261048,20,6),this.ui.onToast("\uD83D\uDD13 Broke open the Pet Shelter Kennel! Sprint past the Adopters out into the Big City!","success");this.tryCatchPrey(Q,K*0.72)}triggerTimeStop(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.timeStopTimer=7,this.hamsterPowerCooldown=2,B8.playSpecial(),this.spawnShockwave(this.playerPos,28,7272447),this.ui.onToast("⏱️ HAMSTER TIME STOP (7s)!! Everything in the world is frozen solid!","success")}triggerHamsterFire(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=0.8,this.attackAnimTimer=0.45,B8.playAttack();for(let J=-2;J<=2;J++){let Q=this.playerYaw+J*0.1,K=new w(Math.sin(Q),0.02,Math.cos(Q)).normalize(),Z=new z(new c0(0.32,10,8),new O8({color:J%2===0?16731162:16765503}));Z.position.copy(this.playerPos).add(new w(0,0.55,0)),this.scene.add(Z),this.projectiles.push({mesh:Z,pos:Z.position.clone(),vel:K.multiplyScalar(28),life:1.7,kind:"fire"})}if(this.activeServer==="city"&&!this.cityServer.isKennelOpen()&&Math.hypot(this.playerPos.x+8,this.playerPos.z+1)<8)this.cityServer.setKennelOpen(!0);if(this.activeServer==="wildlands"&&!this.zoo.isEnclosureGateOpen()&&Math.hypot(this.playerPos.x-29,this.playerPos.z-64)<8)this.zoo.setEnclosureGateOpen(!0);this.spawnParticles(this.playerPos,16736799,18,5),this.ui.onToast("\uD83D\uDD25 HAMSTER FIRE BREATH! Scorching blazing fireballs!","success")}triggerHamsterWater(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=0.8,this.attackAnimTimer=0.45,B8.playSplash();for(let J=-2;J<=2;J++){let Q=this.playerYaw+J*0.09,K=new w(Math.sin(Q),0.03,Math.cos(Q)).normalize(),Z=new z(new c0(0.3,10,8),new O8({color:J%2===0?2537707:9369087}));Z.position.copy(this.playerPos).add(new w(0,0.55,0)),this.scene.add(Z),this.projectiles.push({mesh:Z,pos:Z.position.clone(),vel:K.multiplyScalar(30),life:1.5,kind:"water"})}this.spawnShockwave(this.playerPos,9.5,4580095),this.npcManager.stunNearby(this.playerPos,9.5,5),this.ui.onToast("\uD83D\uDCA7 HAMSTER WATER BREATH! High-pressure hydro torrent!","info")}triggerHamsterFreeze(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=1.2,this.attackAnimTimer=0.45,B8.playSpecial(),this.spawnShockwave(this.playerPos,16,10286847),this.spawnParticles(this.playerPos,12122623,26,6);let J=this.npcManager.freezeNearby(this.playerPos,16,8.5),Q=0;if(this.activeServer==="city"){for(let K of this.cityServer.adopters)if(Math.hypot(K.pos.x-this.playerPos.x,K.pos.z-this.playerPos.z)<=16){if(K.iceTimer=8.5,!K.iceMesh){let Z=new z(new h0(1.3,2.5,1.3),new r8({color:9237247,transparent:!0,opacity:0.55,roughness:0.1}));Z.position.y=1.25,K.rig.root.add(Z),K.iceMesh=Z}Q++}}for(let K=-1;K<=1;K++){let Z=this.playerYaw+K*0.14,$=new w(Math.sin(Z),0.02,Math.cos(Z)).normalize(),W=new z(new V9(0.32,0),new O8({color:10418431}));W.position.copy(this.playerPos).add(new w(0,0.55,0)),this.scene.add(W),this.projectiles.push({mesh:W,pos:W.position.clone(),vel:$.multiplyScalar(28),life:1.6,kind:"ice"})}this.ui.onToast(`❄️ HAMSTER ICE FREEZE! Froze ${J+Q} target${J+Q===1?"":"s"} in solid 3D ice!`,"success")}tryCatchPrey(J,Q){let K=this.activeServer==="city"?this.cityServer.cityPrey:this.zoo.preyList;for(let Z of K){if(!Z.alive)continue;if(Math.hypot(Z.pos.x-J.x,Z.pos.z-J.z)<Q){if(Z.alive=!1,Z.mesh.visible=!1,Z.respawnTimer=22,this.preyCaught++,this.speedBoostTimer=Math.max(this.speedBoostTimer,3.5),this.hearts<this.maxHearts)this.hearts++;B8.playPreyCatch(),this.spawnParticles(Z.pos,10223477,14,4),this.ui.onToast(`\uD83C\uDF56 Caught a 3D ${Z.kind}! +Speed Boost & Heart restored!`,"success");break}}}triggerSpecial(){if(this.mode!=="playing"||this.specialCooldown>0||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.spec.id==="otter"){if(this.getActiveWorld().getWaterDepthAt(this.playerPos.x,this.playerPos.z)>0.25||this.isUnderwater){this.toggleUnderwaterDive(),this.specialCooldown=this.spec.specialCooldown;return}this.specialCooldown=3.2,this.specialActiveTimer=2.5,this.speedBoostTimer=2.5,B8.playSpecial(),this.spawnParticles(this.playerPos,6022399,14,4),this.ui.onToast("\uD83E\uDDA6 Otter Aqua-Dash! Head East to the Ocean or SW Oasis to Dive Underwater!","info");return}this.specialCooldown=this.spec.specialCooldown,B8.playSpecial();let J=new w(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw));switch(this.spec.id){case"seal":this.specialActiveTimer=3.4,this.speedBoostTimer=3.4,this.playerVel.x=J.x*22,this.playerVel.z=J.z*22,this.spawnParticles(this.playerPos,13102335,18,5),this.ui.onToast("\uD83E\uDDAD Belly Hydro-Slide! Blasting forward!","info");break;case"snake":case"python":this.specialActiveTimer=3.8,this.speedBoostTimer=3.8,this.playerVel.x=J.x*22,this.playerVel.z=J.z*22,this.spawnParticles(this.playerPos,this.spec.id==="python"?14264389:4584056,16,4.5),this.ui.onToast(`\uD83D\uDC0D ${this.spec.specialName}! Blazing slither speed on land & underwater!`,"info");break;case"red_panda":this.isGrounded=!1,this.playerVel.y=16.8,this.playerVel.x+=J.x*11,this.playerVel.z+=J.z*11,this.spawnParticles(this.playerPos,15891771,16,5),this.ui.onToast("\uD83E\uDD9D Canopy Vault! Soaring right over fences & guards!","info");break;case"cat":this.specialActiveTimer=6,this.spawnParticles(this.playerPos,10089067,12,3),this.ui.onToast("\uD83D\uDC08 Shadow Prowl active (6s)! Owners, Zookeepers & Hunters barely notice you.","info");break;case"dog":this.specialActiveTimer=5.5,this.speedBoostTimer=5.5,this.updateDogScentTrail(),this.spawnParticles(this.playerPos,16765514,18,5),this.ui.onToast("\uD83D\uDC15 Scent Sprint! Follow the golden trail toward the nearest Escape Token!","info");break;case"hamster":this.specialActiveTimer=4.5,this.speedBoostTimer=4.5,this.spawnParticles(this.playerPos,16107642,16,4.5),this.ui.onToast("\uD83D\uDC39 Cosmic Turbo Fur-Ball! Try Space to FLY, V to Swim Underwater, or T/1/2/3 Super-Powers!","info");break;case"hedgehog":this.specialActiveTimer=4.2,this.speedBoostTimer=4.2,this.playerVel.x=J.x*26,this.playerVel.z=J.z*26,this.spawnShockwave(this.playerPos,6.5,14267266),this.spawnParticles(this.playerPos,15260358,20,6),this.npcManager.stunNearby(this.playerPos,6.5,4.5),this.ui.onToast("\uD83E\uDD94 SUPERSONIC SPIN-DASH! Blazing spiny hedgehog roll!","success");break;case"falcon":this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,12.5),this.playerVel.x+=J.x*22,this.playerVel.z+=J.z*22,this.speedBoostTimer=3,this.spawnParticles(this.playerPos,11066623,18,6),this.ui.onToast("\uD83E\uDD85 Skyward Jet-Gust! Hold Space to fly even higher!","info");break;case"owl":this.specialActiveTimer=6,this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,9.5),this.spawnParticles(this.playerPos,15261951,16,4),this.ui.onToast("\uD83E\uDD89 Silent Night Glide (6s)! Pursuers slowed & stealth boosted!","info");break;case"dragon":this.isFlying=!0,this.isGrounded=!1,this.specialActiveTimer=4,this.speedBoostTimer=4,this.playerVel.y=Math.max(this.playerVel.y,14.5),this.playerVel.x+=J.x*24,this.playerVel.z+=J.z*24,this.spawnShockwave(this.playerPos,10,16734751),this.spawnParticles(this.playerPos,16758832,26,7),this.npcManager.stunNearby(this.playerPos,10,5),this.ui.onToast("\uD83D\uDC09 Inferno Sky Roar! Soaring skyward in a blazing firestorm!","success");break;case"bat":this.isFlying=!0,this.isGrounded=!1,this.specialActiveTimer=6,this.speedBoostTimer=4,this.playerVel.y=Math.max(this.playerVel.y,10.5),this.playerVel.x+=J.x*16,this.playerVel.z+=J.z*16,this.spawnParticles(this.playerPos,10185727,18,5),this.ui.onToast("\uD83E\uDD87 Midnight Swoop (6s)! Silent night stealth flight active!","info");break;case"hummingbird":this.isFlying=!0,this.isGrounded=!1,this.speedBoostTimer=3,this.playerVel.y=Math.max(this.playerVel.y,9),this.playerVel.x=J.x*28,this.playerVel.z=J.z*28,this.spawnParticles(this.playerPos,3012008,18,6),this.ui.onToast("\uD83D\uDC26 Hyper-Hover Zip! Blur-speed aerial dash!","info");break;case"crow":this.isFlying=!0,this.isGrounded=!1,this.speedBoostTimer=3.5,this.playerVel.y=Math.max(this.playerVel.y,11.5),this.playerVel.x+=J.x*22,this.playerVel.z+=J.z*22,this.spawnShockwave(this.playerPos,8,6057858),this.spawnParticles(this.playerPos,2963272,18,5.5),this.npcManager.stunNearby(this.playerPos,8,3.5),this.ui.onToast("\uD83D\uDC26‍⬛ Shadow Flock Dive! Confused nearby guards & rocketed skyward!","info");break;case"cougar":this.isGrounded=!1,this.playerVel.y=18.2,this.playerVel.x+=J.x*18,this.playerVel.z+=J.z*18,this.speedBoostTimer=3.2,this.spawnParticles(this.playerPos,14262630,18,5.5),this.ui.onToast("\uD83D\uDC06 Mountain Ambush Leap! Clearing fences & zoo walls in one bound!","info");break;case"lion":this.specialActiveTimer=4.5,this.speedBoostTimer=4.5,this.playerVel.x=J.x*24,this.playerVel.z=J.z*24,this.spawnShockwave(this.playerPos,9,16764733),this.spawnParticles(this.playerPos,16764733,22,6),this.npcManager.stunNearby(this.playerPos,9,4.5),this.ui.onToast("\uD83E\uDD81 Savanna Charge! Unstoppable royal stampede!","success");break;case"fox":this.specialActiveTimer=5.5,this.speedBoostTimer=4,this.spawnFoxDecoy(),this.ui.onToast("\uD83E\uDD8A Phantom Decoy deployed! Pursuers are lured to your illusion!","info");break;case"rabbit":this.isGrounded=!1,this.playerVel.y=18.5,this.playerVel.x+=J.x*14,this.playerVel.z+=J.z*14,this.speedBoostTimer=3.2,this.spawnParticles(this.playerPos,16777215,18,5),this.ui.onToast("\uD83D\uDC07 Super Zig-Zag Hop! Massive vertical bound!","info");break}}toggleCrouch(J=!1){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.isCrouching||J){if(!this.isCrouching)return;if(this.isCrouching=!1,!J)this.ui.onToast("\uD83D\uDC3E Stood back up! Guards can spot you again.","info");return}if(this.isBurrowed||this.isUnderwater||this.isFlying){this.ui.onToast("⬇️ Crouch works on the ground — land or surface first!","info");return}this.isCrouching=!0,this.ui.onToast("\uD83E\uDD2B Crouching low! Zookeepers, Owners & Hunters won't notice you!","success")}toggleBurrow(J=!1){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;let Q=this.getActiveWorld();if(this.isBurrowed||J){if(!this.isBurrowed)return;this.isBurrowed=!1;let K=Q.getTerrainHeight(this.playerPos.x,this.playerPos.z);if(this.playerPos.y=Math.max(K,X9+0.1)+0.2,this.playerVel.y=7.5,this.activeServer==="wildlands")this.world.spawnBurrowMound(this.playerPos.x,this.playerPos.z);if(this.spawnParticles(this.playerPos,7228208,22,5.5),B8.playBurrow(!1),this.npcManager.stunNearby(this.playerPos,4.2,3)>0)this.ui.onToast("\uD83D\uDC3E Popped out of the earth & startled a nearby guard!","success");else this.ui.onToast("\uD83C\uDF3F Surfaced back above ground!","info");return}if(!this.spec.canBurrow){this.ui.onToast(`\uD83D\uDEAB Only land animals can burrow underground! (${this.spec.name} cannot burrow)`,"warn");return}if(this.isUnderwater||Q.getWaterDepthAt(this.playerPos.x,this.playerPos.z)>0.2){this.ui.onToast("\uD83C\uDF0A You need solid ground (soil/grass/sand/snow) to burrow!","warn");return}if(!this.isGrounded&&this.playerPos.y>Q.getTerrainHeight(this.playerPos.x,this.playerPos.z)+1.5){this.ui.onToast("⬇️ Land on the ground first to burrow underground!","warn");return}if(this.isBurrowed=!0,this.isFlying=!1,this.isCrouching=!1,this.activeServer==="wildlands")this.world.spawnBurrowMound(this.playerPos.x,this.playerPos.z);this.spawnParticles(this.playerPos,6044964,24,5.5),this.playerPos.y=Q.getTerrainHeight(this.playerPos.x,this.playerPos.z)-2.6,B8.playBurrow(!0),this.ui.onToast("\uD83D\uDD73️ Burrowed underground! Stay under as long as you want — invisible to owners, hunters, darts & spotlights!","success")}toggleUnderwaterDive(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;if(!this.spec.canDiveUnderwater){this.ui.onToast("\uD83D\uDEAB Only aquatic animals (Otter, Seal, Snakes, Python) & Cosmic Hamster can go underwater!","warn");return}if(this.isBurrowed){this.ui.onToast("\uD83D\uDD73️ Surface from your burrow first before swimming!","warn");return}let J=this.getActiveWorld(),Q=J.getWaterDepthAt(this.playerPos.x,this.playerPos.z);if(this.isUnderwater){this.exitUnderwater();return}if(Q<0.25){this.ui.onToast("\uD83C\uDF0A Wade into the Ocean (East), Desert Oasis (SW), or City Fountain first to dive underwater!","info");return}this.isUnderwater=!0,this.isCrouching=!1,this.playerPos.y=Math.max(J.getTerrainHeight(this.playerPos.x,this.playerPos.z)+0.4,X9-2.2),this.spawnParticles(this.playerPos,8058111,22,5),B8.playSplash(),this.ui.onToast(`\uD83C\uDF0A Breathing underwater as ${this.spec.name}! Explore 5 Ocean Biomes: Arctic Sea, Coral Reef, Kelp Forest, Shipwreck Lagoon & Bioluminescent Abyss!`,"success")}exitUnderwater(){this.isUnderwater=!1,this.playerPos.y=(this.activeServer==="city"?0.6:X9)+0.35,this.playerVel.y=6.5,B8.playSplash(),this.spawnParticles(this.playerPos,12122367,18,5)}triggerJump(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.spec.canFly){this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,9.5);return}if(this.isGrounded&&!this.isBurrowed&&!this.isUnderwater)this.playerVel.y=this.spec.jumpForce*(this.spec.id==="cat"&&this.specialActiveTimer>0?1.25:1),this.isGrounded=!1}buildOrHatchNest(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.isBurrowed||this.isUnderwater){this.ui.onToast("\uD83C\uDF3F Return to dry ground above surface to build a Nest or hatch Babies!","warn");return}if(this.activeServer==="wildlands"&&r6(this.playerPos.x,this.playerPos.z)){this.ui.onToast("\uD83E\uDD81 Escape the City Zoo first before building your Nest!","warn");return}if(this.activeServer==="city"&&G7(this.playerPos.x,this.playerPos.z)){this.ui.onToast("\uD83C\uDFE5 Escape the Pet Shelter first before building your Nest!","warn");return}let J=this.getActiveWorld(),Q=this.nestPos&&this.nestServer===this.activeServer&&Math.hypot(this.playerPos.x-this.nestPos.x,this.playerPos.z-this.nestPos.z)<7;if(!this.nestPos||!Q&&this.babies.length===0){if(this.nestMesh)this.scene.remove(this.nestMesh);let W=J.getTerrainHeight(this.playerPos.x,this.playerPos.z);this.nestPos=new w(this.playerPos.x,W,this.playerPos.z),this.nestServer=this.activeServer;let Y=new U0;Y.position.copy(this.nestPos);let U=new i({color:7030570,roughness:0.94}),X=new i({color:6067782,roughness:0.92}),q=new i({color:16248800,roughness:0.35}),N=new z(new x8(1.18,0.34,10,22),U);N.rotation.x=Math.PI/2,N.position.y=0.24,N.castShadow=!0,N.receiveShadow=!0,Y.add(N);for(let E=0;E<12;E++){let V=E/12*Math.PI*2,O=new z(new x0(0.04,0.05,0.95,5),U);O.position.set(Math.cos(V)*1.15,0.28,Math.sin(V)*1.15),O.rotation.z=Math.PI/2-0.15,O.rotation.y=V+0.5,Y.add(O)}let H=new z(new x0(0.95,1.05,0.18,18),X);H.position.y=0.12,H.receiveShadow=!0,Y.add(H);for(let[E,V]of[[-0.28,0.18],[0.28,0.12],[0,-0.26]]){let O=new z(new c0(0.18,12,10),q);O.scale.set(0.85,1.18,0.85),O.position.set(E,0.32,V),Y.add(O)}this.scene.add(Y),this.nestMesh=Y,B8.playToken(),this.spawnParticles(this.nestPos,16757734,20,4.5),this.ui.onToast('\uD83E\uDEBA Built a cozy 3D Nest! Press "Have Baby" (N) right here to hatch adorable 3D babies!',"success");return}if(!Q){let W=J.getTerrainHeight(this.playerPos.x,this.playerPos.z);this.nestPos.set(this.playerPos.x,W,this.playerPos.z),this.nestServer=this.activeServer,this.nestMesh.visible=!0,this.nestMesh.position.copy(this.nestPos),this.spawnParticles(this.nestPos,16757734,16,4),B8.playToken(),this.ui.onToast("\uD83E\uDEBA Moved your 3D Nest here! Press (N) again to hatch another baby!","info");return}if(this.babies.length>=5){this.ui.onToast("\uD83D\uDC96 Your family is full (5 adorable 3D babies)! Bring them 3D prey to make them cheer!","info"),this.spawnParticles(this.nestPos,16743096,18,5);return}let K=V6(this.spec.id);K.root.scale.multiplyScalar(0.5);let Z=this.babies.length/5*Math.PI*2,$=this.nestPos.clone().add(new w(Math.cos(Z)*1.1,0.1,Math.sin(Z)*1.1));K.root.position.copy($),this.scene.add(K.root),this.babies.push({rig:K,animalId:this.spec.id,spec:this.spec,pos:$,yaw:this.playerYaw}),B8.playVictory(),this.spawnParticles($,16745928,24,5.5),this.ui.onToast(`\uD83D\uDC23 A baby ${this.spec.name} was born! (${this.babies.length}/5) They'll follow you on your escape!`,"success")}updateBabies(J){let Q=this.getActiveWorld();for(let K=0;K<this.babies.length;K++){let Z=this.babies[K],$;if((this.isBurrowed||this.activeServer==="wildlands"&&r6(this.playerPos.x,this.playerPos.z))&&this.nestPos&&this.nestServer===this.activeServer){let O=K/Math.max(1,this.babies.length)*Math.PI*2;$=this.nestPos.clone().add(new w(Math.cos(O)*0.9,0.1,Math.sin(O)*0.9))}else if(K===0)$=this.playerPos.clone();else $=this.babies[K-1].pos.clone();let W=$.x-Z.pos.x,Y=$.z-Z.pos.z,U=Math.hypot(W,Y),X=K===0?2.1:1.5,q=0;if(U>X){let O=Math.min(U-X,(Z.spec.speed*1.05+U*0.35)*J);Z.pos.x+=W/U*O,Z.pos.z+=Y/U*O;let G=Math.atan2(W,Y)-Z.yaw;while(G>Math.PI)G-=Math.PI*2;while(G<-Math.PI)G+=Math.PI*2;Z.yaw+=G*Math.min(1,10*J),q=0.95}let N=Q.getTerrainHeight(Z.pos.x,Z.pos.z),H=this.isUnderwater&&Z.spec.canDiveUnderwater,E=this.isFlying&&Z.spec.canFly,V=E?Math.max(N+0.5,this.playerPos.y-0.3+Math.sin(this.elapsed*3+K)*0.35):H?Math.max(N+0.4,this.playerPos.y):Math.max(N,X9);Z.pos.y=X8.lerp(Z.pos.y,V,Math.min(1,8*J)),Z.rig.root.position.copy(Z.pos),Z.rig.root.rotation.y=Z.yaw,i9(Z.rig,{time:this.elapsed*1.35+K*0.8,speedRatio:q,isGrounded:!E,isFlying:E,isUnderwater:H,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:Z.animalId})}}triggerTranquilizedToZoo(J="dart"){if(this.blackoutTimer>0)return;if(this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.drownTimer=0,this.ragdollTimer=this.zooRagdollCompleted?0:2.6,this.blackoutTimer=2.6,this.blackoutAction="zoo",this.spotlightLockout=5.5,this.npcManager.clearDarts(),J==="spotlight")B8.playAlarm(),this.ui.onBlackout(!0,"\uD83D\uDEA8 SPOTTED BY ZOO SPOTLIGHT!","Guards caught you and put you right back inside the Zoo Enclosure...");else B8.playTranquilized(),this.ui.onBlackout(!0,"\uD83D\uDC89 TRANQUILIZED BY ZOOKEEPER!",this.zooRagdollCompleted?"Everything fades to black... Waking up inside the City Zoo (no more ragdoll)...":"Everything fades to black... Waking up inside the City Zoo as a ragdoll for 5 seconds...")}triggerHunterCapture(J){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.drownTimer=0,this.ragdollTimer=3.2,this.blackoutTimer=2.9,this.blackoutAction="shelter",this.npcManager.clearDarts(),this.captureNetMesh.visible=!0,this.captureNetMesh.position.copy(this.playerPos).add(new w(0,0.5,0)),B8.playAlarm(),this.ui.onBlackout(!0,"\uD83D\uDD78️ CAUGHT IN THE HUNTER'S NET!",`${J.name} (Brown Uniform) trapped you in a net and drove you far away to the Big City Pet Shelter...`)}triggerAdoptedByHuman(J){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.drownTimer=0,this.blackoutTimer=2.5,this.blackoutAction="adopted",B8.playToken(),this.ui.onBlackout(!0,`\uD83D\uDC96 ADOPTED BY ${J.name.toUpperCase()}!`,"Someone adopted you from the Pet Shelter and brought you to a house... Try to escape all over again!")}triggerDrown(){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.drownTimer=0,this.blackoutTimer=2.2,this.blackoutAction="drown",B8.playSplash(),B8.playHurt(),this.ui.onBlackout(!0,"\uD83C\uDF0A YOU DROWNED IN WATER!",`${this.spec.name} is a land animal and stayed in water for over 5 seconds! Respawning safely on dry land...`)}completeBlackoutAction(){let J=this.blackoutAction;if(this.blackoutAction=null,this.captureNetMesh.visible=!1,this.ui.onBlackout(!1,"",""),J==="zoo"){if(this.activeServer!=="wildlands")this.switchServer("wildlands",null,!0);let Q=this.world.getTerrainHeight(v8.dropPos.x,v8.dropPos.z);if(this.playerPos.set(v8.dropPos.x,Q+1.8,v8.dropPos.z),this.playerVel.set((Math.random()-0.5)*4,2.5,(Math.random()-0.5)*4),this.zoo.setEnclosureGateOpen(!1),this.wasInZoo=!0,this.zooRagdollCompleted)this.ragdollTimer=0,this.ui.onToast("\uD83E\uDD81 Woke up on your feet in the CITY ZOO (no more ragdoll)! Zookeepers won't shoot inside — Crouch (C) when you walk out!","info");else this.ragdollTimer=5,this.ui.onToast("\uD83E\uDD81 Woke up in the CITY ZOO as a ragdoll for 5s! Zookeepers won't shoot inside the zoo — Crouch (C) to sneak out!","warn")}else if(J==="shelter")this.switchServer("city",J9.kennelPos.clone(),!0),this.cityServer.setKennelOpen(!1),this.wasInShelter=!0,this.ragdollTimer=0.8,this.ui.onToast("\uD83C\uDFE5 You ended up in the BIG CITY PET SHELTER! Attack the kennel door & escape before Adopters adopt you!","warn");else if(J==="adopted")this.switchServer("wildlands",new w(-5.8,0.24,5.2),!0),this.hearts=this.maxHearts,this.invulnTimer=2.5,this.ui.onToast("\uD83C\uDFE0 You got adopted and brought back to the House! Make another daring escape!","info");else if(J==="drown"){if(this.activeServer==="city")this.playerPos.set(0,0.24,30);else if(this.nestPos&&this.nestServer==="wildlands")this.playerPos.copy(this.nestPos).add(new w(0,0.4,0));else this.playerPos.set(-5.8,0.24,5.2);this.playerVel.set(0,0,0),this.invulnTimer=2.2,this.ui.onToast("\uD83D\uDCA8 Respawned safely on dry land! Stay out of deep water (or pick an aquatic animal / Cosmic Hamster)!","info")}}spawnFoxDecoy(){if(this.decoyMesh)this.scene.remove(this.decoyMesh);let J=V6("fox");J.root.traverse((Q)=>{if(Q.isMesh&&Q.material)Q.material=Q.material.clone(),Q.material.transparent=!0,Q.material.opacity=0.65}),J.root.position.copy(this.playerPos),J.root.rotation.y=this.playerYaw,this.scene.add(J.root),this.decoyMesh=J.root,this.decoyPos=this.playerPos.clone(),this.decoyTimer=6}updateDogScentTrail(){if(this.scentLine)this.scene.remove(this.scentLine),this.scentLine=null;let J=this.activeServer==="city"?this.cityServer.cityTokens:this.world.tokens,Q=null,K=1/0;for(let U of J){if(U.collected||U.underwater&&!this.spec.canDiveUnderwater)continue;let X=Math.hypot(U.x-this.playerPos.x,U.z-this.playerPos.z);if(X<K)K=X,Q=new w(U.x,U.baseY,U.z)}if(!Q)Q=this.activeServer==="city"?new w(0,2,48):this.world.sanctuaryPos.clone().add(new w(0,2,0));let Z=this.getActiveWorld(),$=[];for(let U=0;U<=16;U++){let X=this.playerPos.clone().lerp(Q,U/16);X.y=Math.max(Z.getTerrainHeight(X.x,X.z)+1.1,X.y),$.push(X)}let W=new c8().setFromPoints($),Y=new Y7({color:16769090,transparent:!0,opacity:0.9});this.scentLine=new _Q(W,Y),this.scene.add(this.scentLine)}spawnParticles(J,Q,K=12,Z=4){let $=new c0(0.11,6,5),W=new O8({color:Q});for(let Y=0;Y<K;Y++){let U=new z($,W);U.position.copy(J).add(new w(0,0.4,0));let X=Math.random()*Math.PI*2,q=new w(Math.cos(X)*Z*(0.4+Math.random()),Z*(0.4+Math.random()*0.8),Math.sin(X)*Z*(0.4+Math.random()));this.scene.add(U),this.particles.push({mesh:U,vel:q,life:0.55+Math.random()*0.35})}}spawnShockwave(J,Q,K){let Z=new z(new q7(0.35,0.65,28),new O8({color:K,side:h8,transparent:!0,opacity:0.85}));Z.rotation.x=-Math.PI/2,Z.position.set(J.x,J.y+0.35,J.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,maxRadius:Q,life:0.42,maxLife:0.42})}handleZooHabitatAttack(J){if(this.mode!=="playing"||this.invulnTimer>0||this.ragdollTimer>0||this.blackoutTimer>0)return;this.invulnTimer=2,this.hearts=Math.max(0,this.hearts-1),B8.playHurt(),this.spawnParticles(this.playerPos,16731469,16,5);let Q=this.playerPos.x-J.pos.x,K=this.playerPos.z-J.pos.z,Z=Math.max(0.01,Math.hypot(Q,K));if(this.playerVel.x=Q/Z*15,this.playerVel.z=K/Z*15,this.playerVel.y=6.2,this.hearts<=0)this.mode="lost",this.ui.onModeChanged("lost");else this.ui.onToast(`\uD83D\uDCA2 Territorial Zoo ${J.spec.name} attacked you inside ${J.habitat.name}! (${this.hearts} hearts left — Attack back or run!)`,"warn")}animate(){requestAnimationFrame(this.animate);let J=Math.min(this.clock.getDelta(),0.05);if(this.elapsed+=J,this.timeStopTimer>0)this.timeStopTimer=Math.max(0,this.timeStopTimer-J);if(this.hamsterPowerCooldown>0)this.hamsterPowerCooldown=Math.max(0,this.hamsterPowerCooldown-J);let Q=this.timeStopTimer>0,K=this.tokensCollected>=this.tokensNeeded,Z=this.activeServer==="wildlands";if(Z)this.world.update(Q?0:J,this.elapsed,this.playerPos,this.isBurrowed,K);else this.world.update(0,this.elapsed,this.playerPos,this.isBurrowed,K);let $=this.zoo.update(J,this.elapsed,this.playerPos,this.isBurrowed,this.isUnderwater,Q,Z,this.isCrouching,(W)=>this.handleZooHabitatAttack(W),(W)=>this.ui.onSpeech(`⚠️ Territorial Zoo ${W.spec.name} spotted you in ${W.habitat.name}!`));if(!Z&&this.mode==="playing"){let W=this.isBurrowed||this.isUnderwater||this.isCrouching||this.ragdollTimer>0||this.blackoutTimer>0;this.cityServer.update(J,this.elapsed,this.playerPos,$.nightFactor,Q,W,(Y)=>this.triggerAdoptedByHuman(Y),(Y)=>this.ui.onSpeech(Y))}if(this.isUnderwater){let W=this.activeServer==="wildlands"?this.world.getBiomeAt(this.playerPos.x,this.playerPos.z):"ocean_reef";if(W==="ocean_arctic")this.scene.fog.color.setHex(2059141),this.scene.fog.density=0.028;else if(W==="ocean_kelp")this.scene.fog.color.setHex(1337688),this.scene.fog.density=0.032;else if(W==="ocean_shipwreck")this.scene.fog.color.setHex(1733240),this.scene.fog.density=0.03;else if(W==="ocean_abyss")this.scene.fog.color.setHex(597307),this.scene.fog.density=0.038;else this.scene.fog.color.setHex(1412264),this.scene.fog.density=0.026}else if(this.isBurrowed)this.scene.fog.color.setHex(3547668),this.scene.fog.density=0.065;else if(Q)this.scene.fog.color.setHex(4882088),this.scene.fog.density=0.008;else this.scene.fog.color.copy($.fogColor),this.scene.fog.density=0.0042;if(this.mode==="select"){this.playerRig.root.position.set(-5.8,0.25,6.2),this.playerRig.root.rotation.y=this.elapsed*0.72,i9(this.playerRig,{time:this.elapsed,speedRatio:0.35,isGrounded:!this.spec.canFly,isFlying:this.spec.canFly,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:this.spec.id});let W=0.45;this.camera.position.set(-5.8+Math.sin(W)*3.7,1.85,6.2+Math.cos(W)*3.7),this.camera.lookAt(-5.8,0.92,6.2),this.renderer.render(this.scene,this.camera);return}if(this.blackoutTimer>0){if(this.blackoutTimer-=J,this.blackoutTimer<=0&&this.blackoutAction)this.completeBlackoutAction()}if(this.mode==="playing")this.updatePlaying(J,$,K,Q);if(this.updateFX(J),this.sunLight.target.position.set(this.playerPos.x,0,this.playerPos.z),this.renderer.render(this.scene,this.camera),this.hudTick+=J,this.hudTick>=0.065){this.hudTick=0;let Y=this.getActiveWorld().getWaterDepthAt(this.playerPos.x,this.playerPos.z),U="";if(this.activeServer==="city")U=G7(this.playerPos.x,this.playerPos.z)?"\uD83C\uDFE5 Big City · Pet Shelter":"\uD83C\uDFD9️ Big City Server";else{let q=this.world.getBiomeAt(this.playerPos.x,this.playerPos.z);U=r6(this.playerPos.x,this.playerPos.z)?"\uD83E\uDD81 City Zoo":jU(q)}let X={spec:this.spec,activeServer:this.activeServer,hearts:this.hearts,maxHearts:this.maxHearts,tokensCollected:this.tokensCollected,tokensNeeded:this.tokensNeeded,preyCaught:this.preyCaught,babyCount:this.babies.length,packStarted:this.packManager.isPackStarted(),packName:this.packManager.getPackName(),packCount:this.packManager.members.length,conquestCount:this.packManager.conqueredZones.size,conquestTotal:v6.length,hasNest:!!this.nestPos,nearNest:!!this.nestPos&&this.nestServer===this.activeServer&&Math.hypot(this.playerPos.x-this.nestPos.x,this.playerPos.z-this.nestPos.z)<7,nestPos:this.nestServer===this.activeServer?this.nestPos:null,biomeLabel:U,dayPhase:$.phaseLabel,isBurrowed:this.isBurrowed,isUnderwater:this.isUnderwater,isFlying:this.isFlying,isCrouching:this.isCrouching,isRagdoll:this.ragdollTimer>0,ragdollTimer:this.ragdollTimer,drownTimer:this.drownTimer,timeStopTimer:this.timeStopTimer,nearWater:Y>0.25,attackCd:this.attackCooldown,specialCd:this.specialCooldown,sanctuaryUnlocked:K,playerPos:this.playerPos,playerYaw:this.playerYaw,world:this.world,zoo:this.zoo,cityServer:this.cityServer,npcs:this.npcManager.npcs};if(this.ui.onHudUpdate)this.ui.onHudUpdate(X);if(this.ui.miniMapCanvas)aZ(this.ui.miniMapCanvas,X,"mini");if(this.mapOpen&&this.ui.fullMapCanvas)aZ(this.ui.fullMapCanvas,X,this.mapMode)}}togglePackModal(J){if(this.packOpen=J!==void 0?J:!this.packOpen,this.ui.onPackToggle)this.ui.onPackToggle(this.packOpen);if(this.packOpen&&this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}getPackSummary(){let J=this.packManager.findNearestRecruitableWildNpc(this.playerPos,this.activeServer,18);return{started:this.packManager.isPackStarted(),name:this.packManager.getPackName(),members:this.packManager.members.map((Q)=>({name:Q.spec.name,icon:Q.spec.icon})),conquered:Array.from(this.packManager.conqueredZones),zones:v6,nearbyWild:J?{name:J.spec.name,icon:J.spec.icon}:null}}startPack(J){let Q=this.packManager.startPack(J);if(B8.playVictory(),this.spawnShockwave(this.playerPos,10,6550974),this.ui.onToast(`\uD83D\uDC3A Pack "${Q}" started! Invite NPC animals & conquer all 6 territories together!`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}inviteNearbyToPack(){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first before inviting animals!","warn");return}let J=this.packManager.findNearestRecruitableWildNpc(this.playerPos,this.activeServer,20);if(!J){this.ui.onToast("\uD83D\uDC3E No roaming wild NPC right next to you — pick any animal below to invite right now!","info");return}let Q=this.packManager.recruitWildNpc(J,this.activeServer);if(!Q){this.ui.onToast("\uD83D\uDC3A Your Pack is already at full strength (6/6 members)!","info");return}if(B8.playToken(),this.spawnParticles(Q.pos,6550974,20,5),this.ui.onToast(`\uD83D\uDC3A ${Q.spec.icon} ${Q.spec.name} joined "${this.packManager.getPackName()}"! (0 friendly-fire damage!)`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}inviteSpeciesToPack(J){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first!","warn");return}let Q=this.packManager.addPackMember(J,this.playerPos,this.activeServer);if(!Q){this.ui.onToast("\uD83D\uDC3A Your Pack is already full (6/6 allies)!","info");return}if(B8.playToken(),this.spawnParticles(Q.pos,16769126,20,5),this.ui.onToast(`\uD83D\uDC3A Invited ${Q.spec.icon} ${Q.spec.name} to your Pack! Ready to conquer together!`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}conquerCurrentZone(){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first to conquer territories!","warn");return}if(this.packManager.members.length===0){this.ui.onToast("\uD83D\uDC3E Invite at least 1 animal into your Pack to conquer territories together!","warn");return}let J="neighborhood";if(this.activeServer==="city")J="city";else{let Y=this.world.getBiomeAt(this.playerPos.x,this.playerPos.z);if(SU(Y)||Y==="beach")J="ocean";else if(Y==="house"||Y==="neighborhood"||Y==="forest"||Y==="snow"||Y==="desert")J=Y;else J="neighborhood"}let Q=v6.find((Y)=>Y.id===J)||v6[0],K=this.getActiveWorld(),Z=new w(this.playerPos.x,Math.max(X9,K.getTerrainHeight(this.playerPos.x,this.playerPos.z)),this.playerPos.z);if(!this.packManager.plantConquestFlag(J,Z,this.activeServer)){this.ui.onToast(`\uD83D\uDEA9 Your Pack already conquered ${Q.name}! Travel to another biome or Big City Server!`,"info");return}this.npcManager.stunNearby(this.playerPos,14,5.5),this.spawnShockwave(this.playerPos,16,16769126),this.spawnParticles(Z,6550974,30,7),B8.playVictory();let W=this.packManager.conqueredZones.size;if(W>=v6.length)this.ui.onToast(`\uD83D\uDC51 WORLD CONQUERED!! "${this.packManager.getPackName()}" rules ALL ${v6.length} territories!`,"success");else this.ui.onToast(`\uD83D\uDEA9 CONQUERED ${Q.name}! (${W}/${v6.length} Territories ruled by "${this.packManager.getPackName()}")`,"success");if(this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}updatePlaying(J,Q,K,Z){let $=this.getActiveWorld();if(this.attackCooldown>0)this.attackCooldown=Math.max(0,this.attackCooldown-J);if(this.attackAnimTimer>0)this.attackAnimTimer=Math.max(0,this.attackAnimTimer-J);if(this.specialCooldown>0)this.specialCooldown=Math.max(0,this.specialCooldown-J);if(this.specialActiveTimer>0){if(this.specialActiveTimer=Math.max(0,this.specialActiveTimer-J),this.specialActiveTimer<=0&&this.scentLine)this.scene.remove(this.scentLine),this.scentLine=null}if(this.invulnTimer>0)this.invulnTimer-=J;if(this.speedBoostTimer>0)this.speedBoostTimer-=J;if(this.spotlightLockout>0)this.spotlightLockout-=J;if(this.ragdollTimer>0){if(this.ragdollTimer=Math.max(0,this.ragdollTimer-J),this.ragdollTimer<=0&&this.wasInZoo&&!this.zooRagdollCompleted&&this.blackoutTimer<=0)this.zooRagdollCompleted=!0,this.ui.onToast("\uD83D\uDC3E Woke up after 5s of ragdoll! You will no longer become ragdoll in the zoo — press Crouch (C) to sneak past guards!","success")}if(this.decoyTimer>0){if(this.decoyTimer-=J,this.decoyTimer<=0&&this.decoyMesh)this.scene.remove(this.decoyMesh),this.decoyMesh=null,this.decoyPos=null}if(this.keys.KeyQ)this.camYaw+=2.1*J;if(this.keys.KeyR)this.camYaw-=2.1*J;let W=0,Y=0;if(this.ragdollTimer<=0&&this.blackoutTimer<=0&&!this.packOpen){if(this.keys.KeyW||this.keys.ArrowUp)Y-=1;if(this.keys.KeyS||this.keys.ArrowDown)Y+=1;if(this.keys.KeyA||this.keys.ArrowLeft)W-=1;if(this.keys.KeyD||this.keys.ArrowRight)W+=1;if(Math.abs(this.joyX)>0.08||Math.abs(this.joyY)>0.08)W+=this.joyX,Y+=this.joyY}let U=Math.hypot(W,Y),X=Math.min(1,U),q=0;if(this.isFlying||this.isBurrowed||this.isUnderwater)this.isCrouching=!1;let N=this.spec.speed*(this.speedBoostTimer>0?1.55:1)*(this.isBurrowed?0.92:1)*(this.isUnderwater?1.2:1)*(this.isFlying?1.38:1)*(this.isCrouching?0.58:1);if(U>0.05){let _=Math.sin(this.camYaw),C=Math.cos(this.camYaw),P=(W*C+Y*_)/U,v=(-W*_+Y*C)/U;this.playerVel.x=X8.lerp(this.playerVel.x,P*N*X,10*J),this.playerVel.z=X8.lerp(this.playerVel.z,v*N*X,10*J);let M=Math.atan2(P,v)-this.playerYaw;while(M>Math.PI)M-=Math.PI*2;while(M<-Math.PI)M+=Math.PI*2;this.playerYaw+=M*Math.min(1,12*J),q=Math.hypot(this.playerVel.x,this.playerVel.z)/this.spec.speed}else{let _=this.ragdollTimer>0?3.2:8.5;this.playerVel.x*=Math.max(0,1-_*J),this.playerVel.z*=Math.max(0,1-_*J),q=Math.hypot(this.playerVel.x,this.playerVel.z)/this.spec.speed}if(this.isBurrowed){if(this.drownTimer=0,this.playerPos.x+=this.playerVel.x*J,this.playerPos.z+=this.playerVel.z*J,$.resolveCollisions(this.playerPos,0.55,!0),this.activeServer==="wildlands"){let _=this.world.getCoastlineX(this.playerPos.z);if(this.playerPos.x>_-3)this.playerPos.x=_-3}if(this.playerPos.y=$.getTerrainHeight(this.playerPos.x,this.playerPos.z)-2.6,U>0.1&&Math.random()<0.25)this.spawnParticles(this.playerPos,6899499,1,2.2)}else if(this.isUnderwater){this.drownTimer=0;let _=0;if(this.keys.Space||this.holdFlyUp)_+=6.5;if(this.keys.ShiftLeft||this.keys.ShiftRight||this.keys.KeyC||this.holdFlyDown)_-=6.5;this.playerPos.x+=this.playerVel.x*J,this.playerPos.z+=this.playerVel.z*J,this.playerPos.y+=_*J,$.resolveCollisions(this.playerPos,0.55,!1);let C=$.getTerrainHeight(this.playerPos.x,this.playerPos.z);if($.getWaterDepthAt(this.playerPos.x,this.playerPos.z)<0.2)this.exitUnderwater();else this.playerPos.y=X8.clamp(this.playerPos.y,C+0.55,X9-0.55);if(Math.random()<0.22)this.spawnParticles(this.playerPos,10287103,1,1.8)}else{if(this.spec.canFly&&(this.keys.Space||this.holdFlyUp)&&this.ragdollTimer<=0&&!this.packOpen)this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=X8.lerp(this.playerVel.y,9.2,7*J);else if(this.isFlying&&this.spec.canFly)if(this.keys.ShiftLeft||this.keys.ShiftRight||this.keys.KeyC||this.holdFlyDown)this.playerVel.y=X8.lerp(this.playerVel.y,-9.5,8*J);else this.playerVel.y=X8.lerp(this.playerVel.y,-1.6,5*J);else this.playerVel.y-=28*J;this.playerPos.x+=this.playerVel.x*J,this.playerPos.y+=this.playerVel.y*J,this.playerPos.z+=this.playerVel.z*J,$.resolveCollisions(this.playerPos,0.58,!1);let _=$.getTerrainHeight(this.playerPos.x,this.playerPos.z),C=$.getWaterDepthAt(this.playerPos.x,this.playerPos.z),P=this.activeServer==="city"?0.55:X9,v=C>0.15?P-0.15:_;if(this.playerPos.y<=v)this.playerPos.y=v,this.playerVel.y=0,this.isGrounded=!0,this.isFlying=!1;else this.isGrounded=!1;if(this.playerPos.y>46)this.playerPos.y=46;if(C>0.12&&this.playerPos.y<=P+0.45&&!this.isFlying&&!this.spec.canDiveUnderwater){if(this.drownTimer+=J,Math.random()<0.28)this.spawnParticles(this.playerPos,11073279,1,2.5);if(this.drownTimer>=5)this.triggerDrown()}else this.drownTimer=Math.max(0,this.drownTimer-J*2.5);if(this.speedBoostTimer>0||this.specialActiveTimer>0)this.tryCatchPrey(this.playerPos,1.8)}if(this.updateBabies(J),this.packManager.update(J,this.elapsed,{playerPos:this.playerPos,playerYaw:this.playerYaw,isFlying:this.isFlying,isUnderwater:this.isUnderwater,isBurrowed:this.isBurrowed,activeServer:this.activeServer,activeWorld:$,npcs:this.npcManager.npcs,adopters:this.cityServer.adopters,timeFrozen:Z,onPackAttackEnemy:(_,C)=>{this.spawnParticles(C.pos,16769126,12,4.5),this.spawnShockwave(C.pos,4.5,6550974),B8.playAttack(),this.ui.onSpeech(`\uD83D\uDC3A Packmate ${_.spec.name} stunned ${C.name||"guard"}!`)},onFriendlyFireShield:(_)=>{this.spawnParticles(this.playerPos,6550974,8,3.2),this.ui.onSpeech(`\uD83D\uDEE1️ ${_.spec.name} (Pack Member) swiped nearby — 0 damage taken!`)}}),this.activeServer==="wildlands"&&this.wasInZoo&&!r6(this.playerPos.x,this.playerPos.z))this.wasInZoo=!1,this.escapedZooCount++,this.ui.onToast("\uD83C\uDF89 YOU ESCAPED THE CITY ZOO!! Run free across the biomes!","success"),B8.playToken();if(this.activeServer==="city"&&this.wasInShelter&&!G7(this.playerPos.x,this.playerPos.z))this.wasInShelter=!1,this.ui.onToast("\uD83C\uDF89 YOU ESCAPED THE PET SHELTER!! Explore the Big City or switch back to Wildlands!","success"),B8.playToken();if(this.activeServer==="wildlands"&&Q.spottedBySpotlight&&this.spotlightLockout<=0&&this.blackoutTimer<=0)this.triggerTranquilizedToZoo("spotlight");let H=this.spec.id==="cat"&&this.specialActiveTimer>0?0.24:(this.spec.id==="owl"||this.spec.id==="bat")&&this.specialActiveTimer>0?0.3:1,E=this.spec.id==="owl"&&this.specialActiveTimer>0?0.45:1,V=this.activeServer==="wildlands"&&r6(this.playerPos.x,this.playerPos.z);this.npcManager.update(J,this.elapsed,{playerPos:this.playerPos,playerBurrowed:this.isBurrowed,playerUnderwater:this.isUnderwater,playerCrouching:this.isCrouching,playerInZoo:V,stealthFactor:H,owlSlowFactor:E,decoyPos:this.decoyPos,ragdollActive:this.ragdollTimer>0||this.blackoutTimer>0,timeFrozen:Z,activeWorld:$,onDartFired:()=>B8.playDartShoot(),onDartHit:()=>{if(this.invulnTimer>0)return;this.triggerTranquilizedToZoo("dart")},onHunterCatch:(_)=>{if(this.invulnTimer>0)return;this.triggerHunterCapture(_)},onOwnerCatch:(_)=>{if(this.invulnTimer>0)return;this.invulnTimer=2.4,this.hearts=Math.max(0,this.hearts-1),B8.playHurt(),this.spawnParticles(this.playerPos,16731469,16,5);let C=this.playerPos.x-_.pos.x,P=this.playerPos.z-_.pos.z,v=Math.max(0.01,Math.hypot(C,P));if(this.playerVel.x=C/v*14,this.playerVel.z=P/v*14,this.playerVel.y=6.5,this.hearts<=0)this.mode="lost",this.ui.onModeChanged("lost");else this.ui.onToast(`\uD83D\uDC94 ${_.name} grabbed you! (${this.hearts} hearts left — Attack or Burrow to escape!)`,"warn")},onSpeech:(_,C,P)=>{let v=P==="zookeeper"?"\uD83D\uDD2B":P==="hunter"?"\uD83D\uDD78️":"\uD83C\uDFE0";this.ui.onSpeech(`${v} ${_}: "${C}"`)}});let O=this.activeServer==="city"?this.cityServer.cityTokens:this.world.tokens;for(let _ of O){if(_.collected)continue;if(_.underwater&&!this.isUnderwater)continue;let C=Math.hypot(this.playerPos.x-_.x,this.playerPos.z-_.z),P=Math.abs(this.playerPos.y-_.baseY);if(C<2.8&&P<3.4)if(_.collected=!0,_.mesh.visible=!1,this.tokensCollected++,B8.playToken(),this.spawnParticles(new w(_.x,_.baseY,_.z),16769093,24,6),this.tokensCollected===this.tokensNeeded)this.ui.onToast(`✨ Collected ${_.label}! Wild Freedom Sanctuary is UNLOCKED in the Big Forest (Wildlands NW)!`,"success");else this.ui.onToast(`⭐ Collected ${_.label}! (${this.tokensCollected}/${this.tokensNeeded} needed for Freedom)`,"success")}if(this.activeServer==="wildlands"&&K&&!this.freeRoamAfterWin){if(Math.hypot(this.playerPos.x-this.world.sanctuaryPos.x,this.playerPos.z-this.world.sanctuaryPos.z)<5.5)this.mode="won",B8.playVictory(),this.ui.onModeChanged("won")}this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,i9(this.playerRig,{time:this.elapsed,speedRatio:q,isGrounded:this.isGrounded,isFlying:this.isFlying,isUnderwater:this.isUnderwater,isBurrowed:this.isBurrowed,isCrouching:this.isCrouching,attackTimer:this.attackAnimTimer,specialTimer:this.specialActiveTimer,ragdollTimer:this.ragdollTimer,animalId:this.spec.id});let R=this.isBurrowed?4.3:this.isUnderwater?6.2:this.camDist,G=this.isBurrowed?0.25:this.camPitch,D=this.playerPos.x+Math.sin(this.camYaw)*Math.cos(G)*R,L=this.playerPos.y+1.15+Math.sin(G)*R,F=this.playerPos.z+Math.cos(this.camYaw)*Math.cos(G)*R,A=L;if(!this.isBurrowed&&!this.isUnderwater){let _=$.getTerrainHeight(D,F);A=Math.max(L,_+0.9)}this.camera.position.lerp(new w(D,A,F),Math.min(1,10*J)),this.camera.lookAt(this.playerPos.x,this.playerPos.y+0.72,this.playerPos.z)}updateFX(J){for(let Q=this.projectiles.length-1;Q>=0;Q--){let K=this.projectiles[Q];K.life-=J,K.pos.addScaledVector(K.vel,J),K.mesh.position.copy(K.pos);let Z=K.kind==="ice"?this.npcManager.freezeNearby(K.pos,2.5,8.5):this.npcManager.stunNearby(K.pos,2.2,K.kind==="fire"?5.5:4.4);if(Z>0||K.life<=0){if(Z>0)this.spawnParticles(K.pos,K.kind==="ice"?10287103:K.kind==="water"?4577791:16756272,12,4.5);this.scene.remove(K.mesh),this.projectiles.splice(Q,1)}}for(let Q=this.particles.length-1;Q>=0;Q--){let K=this.particles[Q];if(K.life-=J,K.vel.y-=11*J,K.mesh.position.addScaledVector(K.vel,J),K.mesh.scale.setScalar(Math.max(0.01,K.life*1.4)),K.life<=0)this.scene.remove(K.mesh),this.particles.splice(Q,1)}for(let Q=this.shockwaves.length-1;Q>=0;Q--){let K=this.shockwaves[Q];K.life-=J;let Z=1-K.life/K.maxLife,$=0.5+Z*K.maxRadius;if(K.mesh.scale.setScalar($),K.mesh.material.opacity=(1-Z)*0.85,K.life<=0)this.scene.remove(K.mesh),this.shockwaves.splice(Q,1)}}toggleTimeOfDay(){this.zoo.setDayTime(this.lastNightToggle?0.22:0.74),this.lastNightToggle=!this.lastNightToggle}toggleMap(J,Q){if(this.mapOpen=J!==void 0?J:!this.mapOpen,Q)this.mapMode=Q;if(this.ui.onMapToggle)this.ui.onMapToggle(this.mapOpen,this.mapMode)}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",(Q)=>{if(document.activeElement&&document.activeElement.tagName==="INPUT")return;if(this.keys[Q.code]=!0,this.mode!=="playing")return;if(Q.code==="KeyP"){this.togglePackModal();return}if(this.packOpen)return;if(Q.code==="Space"&&!this.spec.canFly)this.triggerJump();if(Q.code==="KeyF")this.triggerAttack();if(Q.code==="KeyE")this.triggerSpecial();if(Q.code==="KeyB")this.toggleBurrow();if(Q.code==="KeyC"&&!this.isFlying&&!this.isUnderwater)this.toggleCrouch();if(Q.code==="KeyV"||Q.code==="KeyU")this.toggleUnderwaterDive();if(Q.code==="KeyN")this.buildOrHatchNest();if(Q.code==="KeyM")this.toggleMap();if(Q.code==="KeyT")this.triggerTimeStop();if(Q.code==="Digit1")this.triggerHamsterFire();if(Q.code==="Digit2")this.triggerHamsterWater();if(Q.code==="Digit3")this.triggerHamsterFreeze()}),window.addEventListener("keyup",(Q)=>{this.keys[Q.code]=!1}),this.canvas.addEventListener("pointerdown",(Q)=>{if(this.mode!=="playing")return;if(Q.button===2){this.triggerSpecial();return}if(this.touchCamId===null)this.touchCamId=Q.pointerId,this.isDraggingCam=!0,this.lastMouseX=Q.clientX,this.lastMouseY=Q.clientY}),window.addEventListener("pointermove",(Q)=>{if(!this.isDraggingCam||Q.pointerId!==this.touchCamId)return;let K=Q.clientX-this.lastMouseX,Z=Q.clientY-this.lastMouseY;this.lastMouseX=Q.clientX,this.lastMouseY=Q.clientY,this.camYaw-=K*0.0068,this.camPitch=X8.clamp(this.camPitch+Z*0.0052,0.08,1.15)});let J=(Q)=>{if(Q.pointerId===this.touchCamId)this.touchCamId=null,this.isDraggingCam=!1};window.addEventListener("pointerup",J),window.addEventListener("pointercancel",J),this.canvas.addEventListener("wheel",(Q)=>{this.camDist=X8.clamp(this.camDist+Q.deltaY*0.005,3.8,14)}),this.canvas.addEventListener("contextmenu",(Q)=>Q.preventDefault())}}var E0=(J)=>document.getElementById(J),vq=E0("game-canvas"),fq=E0("minimap-canvas"),yq=E0("fullmap-canvas"),bq=E0("select-overlay"),hq=E0("hud-overlay"),xq=E0("win-overlay"),gq=E0("lose-overlay"),pU=E0("map-modal"),mU=E0("pack-modal"),pq=E0("blackout-overlay"),uU=null,lU=null;function tZ(J,Q="info"){let K=E0("toast-banner");K.textContent=J,K.className=`toast-banner visible ${Q}`,clearTimeout(uU),uU=setTimeout(()=>K.classList.remove("visible"),4600)}function mq(J){let Q=E0("speech-banner");Q.textContent=J,Q.classList.add("visible"),clearTimeout(lU),lU=setTimeout(()=>Q.classList.remove("visible"),3400)}function dU(J){E0("sel-icon").textContent=J.icon,E0("sel-name").textContent=J.name,E0("sel-tag").textContent=J.tag,E0("sel-summary").textContent=J.summary,E0("sel-attack-name").textContent=J.attackName,E0("sel-attack-desc").textContent=J.attackDesc,E0("sel-special-name").textContent=J.specialName,E0("sel-special-desc").textContent=J.specialDesc;let Q=[];if(J.canDiveUnderwater)Q.push('<span class="pill aqua">\uD83C\uDF0A Can Dive Underwater</span>');else Q.push('<span class="pill muted">\uD83D\uDEAB No Underwater Diving</span>');if(J.canBurrow)Q.push('<span class="pill earth">\uD83D\uDD73️ Can Burrow Underground</span>');else Q.push('<span class="pill muted">\uD83D\uDEAB No Burrowing</span>');if(J.canFly)Q.push('<span class="pill sky">\uD83E\uDEBD Can Fly</span>');E0("sel-traits").innerHTML=Q.join("")}var N8=new rZ(vq,{miniMapCanvas:fq,fullMapCanvas:yq,onAnimalChanged:(J)=>{dU(J),document.querySelectorAll(".animal-card").forEach((Q)=>{Q.classList.toggle("active",Q.dataset.id===J.id)}),E0("hud-animal-icon").textContent=J.icon,E0("hud-animal-name").textContent=J.name,E0("btn-attack-label").textContent=J.attackName,E0("btn-special-label").textContent=J.specialName,E0("btn-dive").classList.toggle("locked",!J.canDiveUnderwater),E0("btn-burrow").classList.toggle("locked",!J.canBurrow),E0("fly-controls").classList.toggle("hidden",!J.canFly),E0("hamster-power-bar").classList.toggle("hidden",!J.isCosmicHamster)},onModeChanged:(J)=>{if(bq.classList.toggle("hidden",J!=="select"),hq.classList.toggle("hidden",J!=="playing"),xq.classList.toggle("hidden",J!=="won"),gq.classList.toggle("hidden",J!=="lost"),J!=="playing")pU.classList.add("hidden"),mU.classList.add("hidden")},onToast:tZ,onSpeech:mq,onBlackout:(J,Q,K)=>{E0("blackout-title").textContent=Q,E0("blackout-sub").textContent=K,pq.classList.toggle("hidden",!J)},onMapToggle:(J,Q)=>{pU.classList.toggle("hidden",!J),E0("tab-world-map").classList.toggle("active",Q==="world"),E0("tab-house-map").classList.toggle("active",Q==="house")},onPackToggle:(J)=>{mU.classList.toggle("hidden",!J)},onPackRefresh:(J)=>{if(E0("pack-modal-title").textContent=J.started?`\uD83D\uDC3A Pack: ${J.name}`:"\uD83D\uDC3A Animal Pack & World Conquest",E0("pack-start-section").classList.toggle("hidden",J.started),E0("pack-active-section").classList.toggle("hidden",!J.started),!J.started)return;E0("pack-member-count").textContent=`${J.members.length}`,E0("pack-conquest-count").textContent=`${J.conquered.length}/${J.zones.length}`;let Q=E0("btn-invite-nearby");Q.textContent=J.nearbyWild?`➕ Invite Nearby ${J.nearbyWild.icon} ${J.nearbyWild.name}`:"➕ Invite Nearby Wild NPC";let K=E0("pack-member-list");K.innerHTML=J.members.length?J.members.map(($)=>`<span class="pack-member-chip">${$.icon} ${$.name}</span>`).join(""):'<span class="pack-desc" style="margin:0">No pack members yet — invite animals below!</span>';let Z=E0("conquest-zone-list");Z.innerHTML=J.zones.map(($)=>{let W=J.conquered.includes($.id);return`<div class="zone-chip${W?" conquered":""}">${W?"✅":"⬜"} ${$.icon} ${$.name}</div>`}).join("")},onHudUpdate:(J)=>{E0("hud-hearts").textContent="❤️".repeat(J.hearts)+"\uD83D\uDDA4".repeat(Math.max(0,J.maxHearts-J.hearts)),E0("hud-tokens").textContent=`${J.tokensCollected}/${J.tokensNeeded}`,E0("hud-prey").textContent=`${J.preyCaught}`,E0("hud-babies").textContent=`${J.babyCount||0}`,E0("hud-pack").textContent=`${J.packCount||0}`,E0("hud-conquest").textContent=`${J.conquestCount||0}/${J.conquestTotal||7}`,E0("btn-pack-label").textContent=J.packStarted?`Pack (${J.packCount})`:"Start Pack",E0("hud-biome").textContent=J.biomeLabel,E0("hud-dayphase").textContent=J.dayPhase,E0("btn-server-switch").textContent=J.activeServer==="city"?"\uD83C\uDF32 Wildlands Server":"\uD83C\uDFD9️ Big City Server";let Q=J.drownTimer>0.08;if(E0("drown-banner").classList.toggle("hidden",!Q),Q){let $=Math.max(0,5-J.drownTimer);E0("drown-text").textContent=`\uD83C\uDF0A DROWNING IN ${$.toFixed(1)}s! Get back to dry land!`,E0("drown-fill").style.width=`${Math.min(100,J.drownTimer/5*100)}%`}let K=J.timeStopTimer>0;if(E0("timestop-banner").classList.toggle("hidden",!K),K)E0("timestop-banner").textContent=`⏱️ TIME STOPPED (${J.timeStopTimer.toFixed(1)}s)!!`;if(!J.hasNest)E0("btn-nest-icon").textContent="\uD83E\uDEBA",E0("btn-nest-label").textContent="Build Nest";else if(J.nearNest)E0("btn-nest-icon").textContent="\uD83D\uDC23",E0("btn-nest-label").textContent=`Have Baby (${J.babyCount}/5)`;else E0("btn-nest-icon").textContent="\uD83E\uDEBA",E0("btn-nest-label").textContent="Move Nest";E0("touch-jump-icon").textContent=J.spec.canFly?"\uD83E\uDEBD":"⬆️",E0("touch-jump-label").textContent=J.spec.canFly?"Hold Fly":"Jump";let Z=E0("hud-status-pill");if(J.isRagdoll)Z.textContent=`\uD83D\uDCAB RAGDOLL (Waking up in ${Math.max(0,J.ragdollTimer||0).toFixed(1)}s)`,Z.className="status-pill danger";else if(K)Z.textContent="⏱️ TIME FROZEN (Hamster God Mode)",Z.className="status-pill aqua";else if(J.isBurrowed)Z.textContent="\uD83D\uDD73️ UNDERGROUND (Stay as long as you want)",Z.className="status-pill earth";else if(J.isUnderwater)Z.textContent="\uD83C\uDF0A UNDERWATER (Breathing Underwater)",Z.className="status-pill aqua";else if(J.isCrouching)Z.textContent="\uD83E\uDD2B CROUCHING (Hidden from Guards!)",Z.className="status-pill stealth";else if(J.isFlying)Z.textContent="\uD83E\uDEBD FLYING HIGH",Z.className="status-pill sky";else if(J.sanctuaryUnlocked)Z.textContent="✨ FREEDOM SANCTUARY OPEN (Wildlands NW)",Z.className="status-pill gold";else Z.textContent="\uD83D\uDC3E ESCAPING",Z.className="status-pill";E0("btn-attack-cd").textContent=J.attackCd>0?`${J.attackCd.toFixed(1)}s`:"F",E0("btn-special-cd").textContent=J.specialCd>0?`${J.specialCd.toFixed(1)}s`:"E",E0("btn-crouch-label").textContent=J.isCrouching?"Stand Up":"Crouch",E0("btn-crouch").classList.toggle("active-toggle",!!J.isCrouching),E0("btn-burrow-label").textContent=J.isBurrowed?"Surface Up":"Burrow",E0("btn-burrow").classList.toggle("active-toggle",J.isBurrowed),E0("btn-dive-label").textContent=J.isUnderwater?"Surface":"Dive Underwater",E0("btn-dive").classList.toggle("active-toggle",J.isUnderwater)}}),uq=E0("animal-grid"),lq=E0("pack-recruit-grid");for(let J of jJ){let Q=document.createElement("button");Q.className=`animal-card${J.id===N8.selectedAnimalId?" active":""}${J.isModAnimal?" mod-card":""}`,Q.dataset.id=J.id,Q.innerHTML=`
    <span class="card-icon">${J.icon}</span>
    <span class="card-name">${J.name}</span>
    <span class="card-tag">${J.tag}</span>
  `,Q.addEventListener("click",()=>N8.setAnimal(J.id)),uq.appendChild(Q);let K=document.createElement("button");K.className="pack-recruit-btn",K.innerHTML=`<span>${J.icon}</span><span>${J.name}</span>`,K.addEventListener("click",()=>N8.inviteSpeciesToPack(J.id)),lq.appendChild(K)}E0("btn-play").addEventListener("click",()=>N8.startGame());E0("btn-switch-animal").addEventListener("click",()=>N8.returnToSelect());E0("btn-attack").addEventListener("click",()=>N8.triggerAttack());E0("btn-special").addEventListener("click",()=>N8.triggerSpecial());E0("btn-crouch").addEventListener("click",()=>N8.toggleCrouch());E0("btn-burrow").addEventListener("click",()=>N8.toggleBurrow());E0("btn-dive").addEventListener("click",()=>N8.toggleUnderwaterDive());E0("btn-nest").addEventListener("click",()=>N8.buildOrHatchNest());E0("btn-pack").addEventListener("click",()=>N8.togglePackModal(!0));E0("btn-close-pack").addEventListener("click",()=>N8.togglePackModal(!1));E0("btn-start-pack").addEventListener("click",()=>N8.startPack(E0("pack-name-input").value));E0("btn-invite-nearby").addEventListener("click",()=>N8.inviteNearbyToPack());E0("btn-conquer-zone").addEventListener("click",()=>N8.conquerCurrentZone());E0("btn-map").addEventListener("click",()=>N8.toggleMap(!0,"world"));E0("minimap-wrap").addEventListener("click",()=>N8.toggleMap(!0,"world"));E0("btn-close-map").addEventListener("click",()=>N8.toggleMap(!1));E0("tab-world-map").addEventListener("click",()=>N8.toggleMap(!0,"world"));E0("tab-house-map").addEventListener("click",()=>N8.toggleMap(!0,"house"));E0("btn-server-switch").addEventListener("click",()=>{let J=N8.activeServer==="city"?"wildlands":"city";N8.switchServer(J)});E0("btn-ham-time").addEventListener("click",()=>N8.triggerTimeStop());E0("btn-ham-fire").addEventListener("click",()=>N8.triggerHamsterFire());E0("btn-ham-water").addEventListener("click",()=>N8.triggerHamsterWater());E0("btn-ham-freeze").addEventListener("click",()=>N8.triggerHamsterFreeze());E0("btn-time-toggle").addEventListener("click",()=>{N8.toggleTimeOfDay(),tZ("\uD83C\uDF17 Switched Day / Night phase!","info")});var D7=!0;E0("btn-touch-toggle").addEventListener("click",()=>{D7=!D7,E0("touch-joystick-wrap").classList.toggle("hidden",!D7),E0("touch-right-pad").classList.toggle("hidden",!D7),tZ(D7?"\uD83D\uDCF1 Touchscreen controls enabled!":"⌨️ Touchscreen joystick hidden.","info")});E0("btn-mute").addEventListener("click",()=>{let J=B8.toggleMute();E0("btn-mute").textContent=J?"\uD83D\uDD07":"\uD83D\uDD0A"});var eZ=(J,Q,K)=>{J.addEventListener("pointerdown",(Z)=>{Z.preventDefault(),Q()}),J.addEventListener("pointerup",K),J.addEventListener("pointercancel",K),J.addEventListener("pointerleave",K)};eZ(E0("btn-fly-up"),()=>{N8.holdFlyUp=!0},()=>{N8.holdFlyUp=!1});eZ(E0("btn-fly-down"),()=>{N8.holdFlyDown=!0},()=>{N8.holdFlyDown=!1});eZ(E0("btn-touch-jump"),()=>{if(N8.triggerJump(),N8.spec.canFly)N8.holdFlyUp=!0},()=>{N8.holdFlyUp=!1});var fJ=E0("touch-joystick-base"),cU=E0("touch-joystick-knob"),pQ=null,V7=42;function nU(J,Q){let K=fJ.getBoundingClientRect(),Z=K.left+K.width/2,$=K.top+K.height/2,W=J-Z,Y=Q-$,U=Math.hypot(W,Y);if(U>V7)W=W/U*V7,Y=Y/U*V7;cU.style.transform=`translate(${W}px, ${Y}px)`,N8.joyX=W/V7,N8.joyY=Y/V7}function sU(){pQ=null,cU.style.transform="translate(0px, 0px)",N8.joyX=0,N8.joyY=0}fJ.addEventListener("pointerdown",(J)=>{J.preventDefault(),pQ=J.pointerId,fJ.setPointerCapture(J.pointerId),nU(J.clientX,J.clientY)});fJ.addEventListener("pointermove",(J)=>{if(J.pointerId!==pQ)return;J.preventDefault(),nU(J.clientX,J.clientY)});fJ.addEventListener("pointerup",(J)=>{if(J.pointerId!==pQ)return;sU()});fJ.addEventListener("pointercancel",sU);E0("btn-freeroam").addEventListener("click",()=>N8.continueFreeRoam());E0("btn-win-restart").addEventListener("click",()=>N8.returnToSelect());E0("btn-lose-retry").addEventListener("click",()=>N8.startGame());E0("btn-lose-switch").addEventListener("click",()=>N8.returnToSelect());dU(N8.spec);
