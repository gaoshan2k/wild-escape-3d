var r$="172";var a$=0,zK=1,t$=2;var SK=1,$Q=2,i9=3,LJ=0,L9=1,l8=2,P6=0,W7=1,jK=2,vK=3,fK=4,e$=5,_J=100,JW=101,QW=102,KW=103,ZW=104,$W=200,WW=201,UW=202,YW=203,XW=204,qW=205,HW=206,NW=207,EW=208,GW=209,DW=210,VW=211,FW=212,OW=213,RW=214,WQ=0,UQ=1,YQ=2,U7=3,XQ=4,qQ=5,HQ=6,NQ=7,LW=0,_W=1,BW=2,X6=0,IW=1,AW=2,MW=3,EQ=4,CW=5,kW=6,PW=7;var BJ=301,p6=302,GQ=303,DQ=304,Y7=306,IJ=1000,TW=1001,wW=1002,AJ=1003,zW=1004;var X7=1005;var u6=1006,VQ=1007;var MJ=1008;var T6=1009,SW=1010,jW=1011,q7=1012,yK=1013,CJ=1014,w6=1015,H7=1016,bK=1017,hK=1018,kJ=1020,vW=35902,fW=1021,yW=1022,o9=1023,bW=1024,hW=1025,FQ=1026,N7=1027,xW=1028,xK=1029,gW=1030,gK=1031;var pK=1033,OQ=33776,RQ=33777,LQ=33778,_Q=33779,uK=35840,mK=35841,lK=35842,dK=35843,cK=36196,nK=37492,sK=37496,iK=37808,oK=37809,rK=37810,aK=37811,tK=37812,eK=37813,JZ=37814,QZ=37815,KZ=37816,ZZ=37817,$Z=37818,WZ=37819,UZ=37820,YZ=37821,BQ=36492,XZ=36494,qZ=36495,pW=36283,HZ=36284,NZ=36285,EZ=36286;var uW=3201;var mW=0,lW=1,m6="",PJ="srgb",E7="srgb-linear",GZ="linear",m8="srgb";var dW=512,cW=513,nW=514,DZ=515,sW=516,iW=517,oW=518,rW=519;var VZ="300 es",aW=2000;class z6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let K=this._listeners;if(K[J]===void 0)K[J]=[];if(K[J].indexOf(Q)===-1)K[J].push(Q)}hasEventListener(J,Q){if(this._listeners===void 0)return!1;let K=this._listeners;return K[J]!==void 0&&K[J].indexOf(Q)!==-1}removeEventListener(J,Q){if(this._listeners===void 0)return;let Z=this._listeners[J];if(Z!==void 0){let $=Z.indexOf(Q);if($!==-1)Z.splice($,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let K=this._listeners[J.type];if(K!==void 0){J.target=this;let Z=K.slice(0);for(let $=0,W=Z.length;$<W;$++)Z[$].call(this,J);J.target=null}}}var F9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_$=1234567,J7=Math.PI/180,RJ=180/Math.PI;function TJ(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,K=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(F9[J&255]+F9[J>>8&255]+F9[J>>16&255]+F9[J>>24&255]+"-"+F9[Q&255]+F9[Q>>8&255]+"-"+F9[Q>>16&15|64]+F9[Q>>24&255]+"-"+F9[K&63|128]+F9[K>>8&255]+"-"+F9[K>>16&255]+F9[K>>24&255]+F9[Z&255]+F9[Z>>8&255]+F9[Z>>16&255]+F9[Z>>24&255]).toLowerCase()}function I8(J,Q,K){return Math.max(Q,Math.min(K,J))}function FZ(J,Q){return(J%Q+Q)%Q}function IY(J,Q,K,Z,$){return Z+(J-Q)*($-Z)/(K-Q)}function AY(J,Q,K){if(J!==Q)return(K-J)/(Q-J);else return 0}function Q7(J,Q,K){return(1-K)*J+K*Q}function MY(J,Q,K,Z){return Q7(J,Q,1-Math.exp(-K*Z))}function CY(J,Q=1){return Q-Math.abs(FZ(J,Q*2)-Q)}function kY(J,Q,K){if(J<=Q)return 0;if(J>=K)return 1;return J=(J-Q)/(K-Q),J*J*(3-2*J)}function PY(J,Q,K){if(J<=Q)return 0;if(J>=K)return 1;return J=(J-Q)/(K-Q),J*J*J*(J*(J*6-15)+10)}function TY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function wY(J,Q){return J+Math.random()*(Q-J)}function zY(J){return J*(0.5-Math.random())}function SY(J){if(J!==void 0)_$=J;let Q=_$+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function jY(J){return J*J7}function vY(J){return J*RJ}function fY(J){return(J&J-1)===0&&J!==0}function yY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function bY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function hY(J,Q,K,Z,$){let{cos:W,sin:Y}=Math,U=W(K/2),H=Y(K/2),q=W((Q+Z)/2),N=Y((Q+Z)/2),X=W((Q-Z)/2),E=Y((Q-Z)/2),V=W((Z-Q)/2),F=Y((Z-Q)/2);switch($){case"XYX":J.set(U*N,H*X,H*E,U*q);break;case"YZY":J.set(H*E,U*N,H*X,U*q);break;case"ZXZ":J.set(H*X,H*E,U*N,U*q);break;case"XZX":J.set(U*N,H*F,H*V,U*q);break;case"YXY":J.set(H*V,U*N,H*F,U*q);break;case"ZYZ":J.set(H*F,H*V,U*N,U*q);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+$)}}function FJ(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw new Error("Invalid component type.")}}function M9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw new Error("Invalid component type.")}}var O8={DEG2RAD:J7,RAD2DEG:RJ,generateUUID:TJ,clamp:I8,euclideanModulo:FZ,mapLinear:IY,inverseLerp:AY,lerp:Q7,damp:MY,pingpong:CY,smoothstep:kY,smootherstep:PY,randInt:TY,randFloat:wY,randFloatSpread:zY,seededRandom:SY,degToRad:jY,radToDeg:vY,isPowerOfTwo:fY,ceilPowerOfTwo:yY,floorPowerOfTwo:bY,setQuaternionFromProperEuler:hY,normalize:M9,denormalize:FJ};class a0{constructor(J=0,Q=0){a0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,K=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*K+Z[6],this.y=Z[1]*Q+Z[4]*K+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=I8(this.x,J.x,Q.x),this.y=I8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=I8(this.x,J,Q),this.y=I8(this.y,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(I8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(I8(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y;return Q*Q+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let K=Math.cos(Q),Z=Math.sin(Q),$=this.x-J.x,W=this.y-J.y;return this.x=$*K-W*Z+J.x,this.y=$*Z+W*K+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class L8{constructor(J,Q,K,Z,$,W,Y,U,H){if(L8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,K,Z,$,W,Y,U,H)}set(J,Q,K,Z,$,W,Y,U,H){let q=this.elements;return q[0]=J,q[1]=Z,q[2]=Y,q[3]=Q,q[4]=$,q[5]=U,q[6]=K,q[7]=W,q[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],this}extractBasis(J,Q,K){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),K.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,Z=Q.elements,$=this.elements,W=K[0],Y=K[3],U=K[6],H=K[1],q=K[4],N=K[7],X=K[2],E=K[5],V=K[8],F=Z[0],O=Z[3],G=Z[6],D=Z[1],B=Z[4],R=Z[7],I=Z[2],L=Z[5],M=Z[8];return $[0]=W*F+Y*D+U*I,$[3]=W*O+Y*B+U*L,$[6]=W*G+Y*R+U*M,$[1]=H*F+q*D+N*I,$[4]=H*O+q*B+N*L,$[7]=H*G+q*R+N*M,$[2]=X*F+E*D+V*I,$[5]=X*O+E*B+V*L,$[8]=X*G+E*R+V*M,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],Y=J[5],U=J[6],H=J[7],q=J[8];return Q*W*q-Q*Y*H-K*$*q+K*Y*U+Z*$*H-Z*W*U}invert(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],Y=J[5],U=J[6],H=J[7],q=J[8],N=q*W-Y*H,X=Y*U-q*$,E=H*$-W*U,V=Q*N+K*X+Z*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/V;return J[0]=N*F,J[1]=(Z*H-q*K)*F,J[2]=(Y*K-Z*W)*F,J[3]=X*F,J[4]=(q*Q-Z*U)*F,J[5]=(Z*$-Y*Q)*F,J[6]=E*F,J[7]=(K*U-H*Q)*F,J[8]=(W*Q-K*$)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,K,Z,$,W,Y){let U=Math.cos($),H=Math.sin($);return this.set(K*U,K*H,-K*(U*W+H*Y)+W+J,-Z*H,Z*U,-Z*(-H*W+U*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(ZK.makeScale(J,Q)),this}rotate(J){return this.premultiply(ZK.makeRotation(-J)),this}translate(J,Q){return this.premultiply(ZK.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,K,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,K=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==K[Z])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<9;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var ZK=new L8;function OZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function $7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function tW(){let J=$7("canvas");return J.style.display="block",J}var B$={};function l6(J){if(J in B$)return;B$[J]=!0,console.warn(J)}function eW(J,Q,K){return new Promise(function(Z,$){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:$();break;case J.TIMEOUT_EXPIRED:setTimeout(W,K);break;default:Z()}}setTimeout(W,K)})}function JU(J){let Q=J.elements;Q[2]=0.5*Q[2]+0.5*Q[3],Q[6]=0.5*Q[6]+0.5*Q[7],Q[10]=0.5*Q[10]+0.5*Q[11],Q[14]=0.5*Q[14]+0.5*Q[15]}function QU(J){let Q=J.elements;if(Q[11]===-1)Q[10]=-Q[10]-1,Q[14]=-Q[14];else Q[10]=-Q[10],Q[14]=-Q[14]+1}var I$=new L8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),A$=new L8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function xY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,W,Y){if(this.enabled===!1||W===Y||!W||!Y)return $;if(this.spaces[W].transfer==="srgb")$.r=Y6($.r),$.g=Y6($.g),$.b=Y6($.b);if(this.spaces[W].primaries!==this.spaces[Y].primaries)$.applyMatrix3(this.spaces[W].toXYZ),$.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")$.r=OJ($.r),$.g=OJ($.g),$.b=OJ($.b);return $},fromWorkingColorSpace:function($,W){return this.convert($,this.workingColorSpace,W)},toWorkingColorSpace:function($,W){return this.convert($,W,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getLuminanceCoefficients:function($,W=this.workingColorSpace){return $.fromArray(this.spaces[W].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,W,Y){return $.copy(this.spaces[W].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],K=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:I$,fromXYZ:A$,luminanceCoefficients:K,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:I$,fromXYZ:A$,luminanceCoefficients:K,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var j8=xY();function Y6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function OJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var ZJ;class RZ{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement==="undefined")return J.src;let Q;if(J instanceof HTMLCanvasElement)Q=J;else{if(ZJ===void 0)ZJ=$7("canvas");ZJ.width=J.width,ZJ.height=J.height;let K=ZJ.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);Q=ZJ}if(Q.width>2048||Q.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Q.toDataURL("image/jpeg",0.6);else return Q.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap){let Q=$7("canvas");Q.width=J.width,Q.height=J.height;let K=Q.getContext("2d");K.drawImage(J,0,0,J.width,J.height);let Z=K.getImageData(0,0,J.width,J.height),$=Z.data;for(let W=0;W<$.length;W++)$[W]=Y6($[W]/255)*255;return K.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let K=0;K<Q.length;K++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[K]=Math.floor(Y6(Q[K]/255)*255);else Q[K]=Y6(Q[K]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var gY=0;class IQ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gY++}),this.uuid=TJ(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let K={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let $;if(Array.isArray(Z)){$=[];for(let W=0,Y=Z.length;W<Y;W++)if(Z[W].isDataTexture)$.push($K(Z[W].image));else $.push($K(Z[W]))}else $=$K(Z);K.url=$}if(!Q)J.images[this.uuid]=K;return K}}function $K(J){if(typeof HTMLImageElement!=="undefined"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&J instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&J instanceof ImageBitmap)return RZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var pY=0;class D9 extends z6{constructor(J=D9.DEFAULT_IMAGE,Q=D9.DEFAULT_MAPPING,K=1001,Z=1001,$=1006,W=1008,Y=1023,U=1009,H=D9.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:pY++}),this.uuid=TJ(),this.name="",this.source=new IQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=K,this.wrapT=Z,this.magFilter=$,this.minFilter=W,this.anisotropy=H,this.format=Y,this.internalFormat=null,this.type=U,this.offset=new a0(0,0),this.repeat=new a0(1,1),this.center=new a0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new L8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let K={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)K.userData=this.userData;if(!Q)J.textures[this.uuid]=K;return K}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}D9.DEFAULT_IMAGE=null;D9.DEFAULT_MAPPING=300;D9.DEFAULT_ANISOTROPY=1;class g8{constructor(J=0,Q=0,K=0,Z=1){g8.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=K,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,K,Z){return this.x=J,this.y=Q,this.z=K,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,K=this.y,Z=this.z,$=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*K+W[8]*Z+W[12]*$,this.y=W[1]*Q+W[5]*K+W[9]*Z+W[13]*$,this.z=W[2]*Q+W[6]*K+W[10]*Z+W[14]*$,this.w=W[3]*Q+W[7]*K+W[11]*Z+W[15]*$,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,K,Z,$,W=0.01,Y=0.1,U=J.elements,H=U[0],q=U[4],N=U[8],X=U[1],E=U[5],V=U[9],F=U[2],O=U[6],G=U[10];if(Math.abs(q-X)<0.01&&Math.abs(N-F)<0.01&&Math.abs(V-O)<0.01){if(Math.abs(q+X)<0.1&&Math.abs(N+F)<0.1&&Math.abs(V+O)<0.1&&Math.abs(H+E+G-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(H+1)/2,R=(E+1)/2,I=(G+1)/2,L=(q+X)/4,M=(N+F)/4,P=(V+O)/4;if(B>R&&B>I)if(B<0.01)K=0,Z=0.707106781,$=0.707106781;else K=Math.sqrt(B),Z=L/K,$=M/K;else if(R>I)if(R<0.01)K=0.707106781,Z=0,$=0.707106781;else Z=Math.sqrt(R),K=L/Z,$=P/Z;else if(I<0.01)K=0.707106781,Z=0.707106781,$=0;else $=Math.sqrt(I),K=M/$,Z=P/$;return this.set(K,Z,$,Q),this}let D=Math.sqrt((O-V)*(O-V)+(N-F)*(N-F)+(X-q)*(X-q));if(Math.abs(D)<0.001)D=1;return this.x=(O-V)/D,this.y=(N-F)/D,this.z=(X-q)/D,this.w=Math.acos((H+E+G-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=I8(this.x,J.x,Q.x),this.y=I8(this.y,J.y,Q.y),this.z=I8(this.z,J.z,Q.z),this.w=I8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=I8(this.x,J,Q),this.y=I8(this.y,J,Q),this.z=I8(this.z,J,Q),this.w=I8(this.w,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(I8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this.w=J.w+(Q.w-J.w)*K,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class LZ extends z6{constructor(J=1,Q=1,K={}){super();this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=1,this.scissor=new g8(0,0,J,Q),this.scissorTest=!1,this.viewport=new g8(0,0,J,Q);let Z={width:J,height:Q,depth:1};K=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},K);let $=new D9(Z,K.mapping,K.wrapS,K.wrapT,K.magFilter,K.minFilter,K.format,K.type,K.anisotropy,K.colorSpace);$.flipY=!1,$.generateMipmaps=K.generateMipmaps,$.internalFormat=K.internalFormat,this.textures=[];let W=K.count;for(let Y=0;Y<W;Y++)this.textures[Y]=$.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this.depthBuffer=K.depthBuffer,this.stencilBuffer=K.stencilBuffer,this.resolveDepthBuffer=K.resolveDepthBuffer,this.resolveStencilBuffer=K.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=K.depthTexture,this.samples=K.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,K=1){if(this.width!==J||this.height!==Q||this.depth!==K){this.width=J,this.height=Q,this.depth=K;for(let Z=0,$=this.textures.length;Z<$;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=K;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let K=0,Z=J.textures.length;K<Z;K++)this.textures[K]=J.textures[K].clone(),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;let Q=Object.assign({},J.texture.image);if(this.texture.source=new IQ(Q),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class q6 extends LZ{constructor(J=1,Q=1,K={}){super(J,Q,K);this.isWebGLRenderTarget=!0}}class AQ extends D9{constructor(J=null,Q=1,K=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:K,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class _Z extends D9{constructor(J=null,Q=1,K=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:K,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class S6{constructor(J=0,Q=0,K=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=K,this._w=Z}static slerpFlat(J,Q,K,Z,$,W,Y){let U=K[Z+0],H=K[Z+1],q=K[Z+2],N=K[Z+3],X=$[W+0],E=$[W+1],V=$[W+2],F=$[W+3];if(Y===0){J[Q+0]=U,J[Q+1]=H,J[Q+2]=q,J[Q+3]=N;return}if(Y===1){J[Q+0]=X,J[Q+1]=E,J[Q+2]=V,J[Q+3]=F;return}if(N!==F||U!==X||H!==E||q!==V){let O=1-Y,G=U*X+H*E+q*V+N*F,D=G>=0?1:-1,B=1-G*G;if(B>Number.EPSILON){let I=Math.sqrt(B),L=Math.atan2(I,G*D);O=Math.sin(O*L)/I,Y=Math.sin(Y*L)/I}let R=Y*D;if(U=U*O+X*R,H=H*O+E*R,q=q*O+V*R,N=N*O+F*R,O===1-Y){let I=1/Math.sqrt(U*U+H*H+q*q+N*N);U*=I,H*=I,q*=I,N*=I}}J[Q]=U,J[Q+1]=H,J[Q+2]=q,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,K,Z,$,W){let Y=K[Z],U=K[Z+1],H=K[Z+2],q=K[Z+3],N=$[W],X=$[W+1],E=$[W+2],V=$[W+3];return J[Q]=Y*V+q*N+U*E-H*X,J[Q+1]=U*V+q*X+H*N-Y*E,J[Q+2]=H*V+q*E+Y*X-U*N,J[Q+3]=q*V-Y*N-U*X-H*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,K,Z){return this._x=J,this._y=Q,this._z=K,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:K,_y:Z,_z:$,_order:W}=J,Y=Math.cos,U=Math.sin,H=Y(K/2),q=Y(Z/2),N=Y($/2),X=U(K/2),E=U(Z/2),V=U($/2);switch(W){case"XYZ":this._x=X*q*N+H*E*V,this._y=H*E*N-X*q*V,this._z=H*q*V+X*E*N,this._w=H*q*N-X*E*V;break;case"YXZ":this._x=X*q*N+H*E*V,this._y=H*E*N-X*q*V,this._z=H*q*V-X*E*N,this._w=H*q*N+X*E*V;break;case"ZXY":this._x=X*q*N-H*E*V,this._y=H*E*N+X*q*V,this._z=H*q*V+X*E*N,this._w=H*q*N-X*E*V;break;case"ZYX":this._x=X*q*N-H*E*V,this._y=H*E*N+X*q*V,this._z=H*q*V-X*E*N,this._w=H*q*N+X*E*V;break;case"YZX":this._x=X*q*N+H*E*V,this._y=H*E*N+X*q*V,this._z=H*q*V-X*E*N,this._w=H*q*N-X*E*V;break;case"XZY":this._x=X*q*N-H*E*V,this._y=H*E*N-X*q*V,this._z=H*q*V+X*E*N,this._w=H*q*N+X*E*V;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let K=Q/2,Z=Math.sin(K);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos(K),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,K=Q[0],Z=Q[4],$=Q[8],W=Q[1],Y=Q[5],U=Q[9],H=Q[2],q=Q[6],N=Q[10],X=K+Y+N;if(X>0){let E=0.5/Math.sqrt(X+1);this._w=0.25/E,this._x=(q-U)*E,this._y=($-H)*E,this._z=(W-Z)*E}else if(K>Y&&K>N){let E=2*Math.sqrt(1+K-Y-N);this._w=(q-U)/E,this._x=0.25*E,this._y=(Z+W)/E,this._z=($+H)/E}else if(Y>N){let E=2*Math.sqrt(1+Y-K-N);this._w=($-H)/E,this._x=(Z+W)/E,this._y=0.25*E,this._z=(U+q)/E}else{let E=2*Math.sqrt(1+N-K-Y);this._w=(W-Z)/E,this._x=($+H)/E,this._y=(U+q)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let K=J.dot(Q)+1;if(K<Number.EPSILON)if(K=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=K;else this._x=0,this._y=-J.z,this._z=J.y,this._w=K;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=K;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(I8(this.dot(J),-1,1)))}rotateTowards(J,Q){let K=this.angleTo(J);if(K===0)return this;let Z=Math.min(1,Q/K);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:K,_y:Z,_z:$,_w:W}=J,Y=Q._x,U=Q._y,H=Q._z,q=Q._w;return this._x=K*q+W*Y+Z*H-$*U,this._y=Z*q+W*U+$*Y-K*H,this._z=$*q+W*H+K*U-Z*Y,this._w=W*q-K*Y-Z*U-$*H,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let K=this._x,Z=this._y,$=this._z,W=this._w,Y=W*J._w+K*J._x+Z*J._y+$*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=W,this._x=K,this._y=Z,this._z=$,this;let U=1-Y*Y;if(U<=Number.EPSILON){let E=1-Q;return this._w=E*W+Q*this._w,this._x=E*K+Q*this._x,this._y=E*Z+Q*this._y,this._z=E*$+Q*this._z,this.normalize(),this}let H=Math.sqrt(U),q=Math.atan2(H,Y),N=Math.sin((1-Q)*q)/H,X=Math.sin(Q*q)/H;return this._w=W*N+this._w*X,this._x=K*N+this._x*X,this._y=Z*N+this._y*X,this._z=$*N+this._z*X,this._onChangeCallback(),this}slerpQuaternions(J,Q,K){return this.copy(J).slerp(Q,K)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),K=Math.random(),Z=Math.sqrt(1-K),$=Math.sqrt(K);return this.set(Z*Math.sin(J),Z*Math.cos(J),$*Math.sin(Q),$*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(J=0,Q=0,K=0){w.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=K}set(J,Q,K){if(K===void 0)K=this.z;return this.x=J,this.y=Q,this.z=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw new Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(M$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(M$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements;return this.x=$[0]*Q+$[3]*K+$[6]*Z,this.y=$[1]*Q+$[4]*K+$[7]*Z,this.z=$[2]*Q+$[5]*K+$[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements,W=1/($[3]*Q+$[7]*K+$[11]*Z+$[15]);return this.x=($[0]*Q+$[4]*K+$[8]*Z+$[12])*W,this.y=($[1]*Q+$[5]*K+$[9]*Z+$[13])*W,this.z=($[2]*Q+$[6]*K+$[10]*Z+$[14])*W,this}applyQuaternion(J){let Q=this.x,K=this.y,Z=this.z,$=J.x,W=J.y,Y=J.z,U=J.w,H=2*(W*Z-Y*K),q=2*(Y*Q-$*Z),N=2*($*K-W*Q);return this.x=Q+U*H+W*N-Y*q,this.y=K+U*q+Y*H-$*N,this.z=Z+U*N+$*q-W*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,K=this.y,Z=this.z,$=J.elements;return this.x=$[0]*Q+$[4]*K+$[8]*Z,this.y=$[1]*Q+$[5]*K+$[9]*Z,this.z=$[2]*Q+$[6]*K+$[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=I8(this.x,J.x,Q.x),this.y=I8(this.y,J.y,Q.y),this.z=I8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=I8(this.x,J,Q),this.y=I8(this.y,J,Q),this.z=I8(this.z,J,Q),this}clampLength(J,Q){let K=this.length();return this.divideScalar(K||1).multiplyScalar(I8(K,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,K){return this.x=J.x+(Q.x-J.x)*K,this.y=J.y+(Q.y-J.y)*K,this.z=J.z+(Q.z-J.z)*K,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:K,y:Z,z:$}=J,W=Q.x,Y=Q.y,U=Q.z;return this.x=Z*U-$*Y,this.y=$*W-K*U,this.z=K*Y-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let K=J.dot(this)/Q;return this.copy(J).multiplyScalar(K)}projectOnPlane(J){return WK.copy(this).projectOnVector(J),this.sub(WK)}reflect(J){return this.sub(WK.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let K=this.dot(J)/Q;return Math.acos(I8(K,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,K=this.y-J.y,Z=this.z-J.z;return Q*Q+K*K+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,K){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin(K),this.y=Math.cos(Q)*J,this.z=Z*Math.cos(K),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,K){return this.x=J*Math.sin(Q),this.y=K,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),K=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=K,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,K=Math.sqrt(1-Q*Q);return this.x=K*Math.cos(J),this.y=Q,this.z=K*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var WK=new w,M$=new S6;class H6{constructor(J=new w(1/0,1/0,1/0),Q=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q+=3)this.expandByPoint(m9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,K=J.count;Q<K;Q++)this.expandByPoint(m9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,K=J.length;Q<K;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let K=m9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(K),this.max.copy(J).add(K),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let K=J.geometry;if(K!==void 0){let $=K.getAttribute("position");if(Q===!0&&$!==void 0&&J.isInstancedMesh!==!0)for(let W=0,Y=$.count;W<Y;W++){if(J.isMesh===!0)J.getVertexPosition(W,m9);else m9.fromBufferAttribute($,W);m9.applyMatrix4(J.matrixWorld),this.expandByPoint(m9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();S7.copy(J.boundingBox)}else{if(K.boundingBox===null)K.computeBoundingBox();S7.copy(K.boundingBox)}S7.applyMatrix4(J.matrixWorld),this.union(S7)}}let Z=J.children;for(let $=0,W=Z.length;$<W;$++)this.expandByObject(Z[$],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,m9),m9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,K;if(J.normal.x>0)Q=J.normal.x*this.min.x,K=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,K=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,K+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,K+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,K+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,K+=J.normal.z*this.min.z;return Q<=-J.constant&&K>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(nJ),j7.subVectors(this.max,nJ),$J.subVectors(J.a,nJ),WJ.subVectors(J.b,nJ),UJ.subVectors(J.c,nJ),B6.subVectors(WJ,$J),I6.subVectors(UJ,WJ),b6.subVectors($J,UJ);let Q=[0,-B6.z,B6.y,0,-I6.z,I6.y,0,-b6.z,b6.y,B6.z,0,-B6.x,I6.z,0,-I6.x,b6.z,0,-b6.x,-B6.y,B6.x,0,-I6.y,I6.x,0,-b6.y,b6.x,0];if(!UK(Q,$J,WJ,UJ,j7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!UK(Q,$J,WJ,UJ,j7))return!1;return v7.crossVectors(B6,I6),Q=[v7.x,v7.y,v7.z],UK(Q,$J,WJ,UJ,j7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,m9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(m9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return Q6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),Q6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),Q6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),Q6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),Q6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),Q6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),Q6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),Q6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(Q6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var Q6=[new w,new w,new w,new w,new w,new w,new w,new w],m9=new w,S7=new H6,$J=new w,WJ=new w,UJ=new w,B6=new w,I6=new w,b6=new w,nJ=new w,j7=new w,v7=new w,h6=new w;function UK(J,Q,K,Z,$){for(let W=0,Y=J.length-3;W<=Y;W+=3){h6.fromArray(J,W);let U=$.x*Math.abs(h6.x)+$.y*Math.abs(h6.y)+$.z*Math.abs(h6.z),H=Q.dot(h6),q=K.dot(h6),N=Z.dot(h6);if(Math.max(-Math.max(H,q,N),Math.min(H,q,N))>U)return!1}return!0}var uY=new H6,sJ=new w,YK=new w;class N6{constructor(J=new w,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let K=this.center;if(Q!==void 0)K.copy(Q);else uY.setFromPoints(J).getCenter(K);let Z=0;for(let $=0,W=J.length;$<W;$++)Z=Math.max(Z,K.distanceToSquared(J[$]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let K=this.center.distanceToSquared(J);if(Q.copy(J),K>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;sJ.subVectors(J,this.center);let Q=sJ.lengthSq();if(Q>this.radius*this.radius){let K=Math.sqrt(Q),Z=(K-this.radius)*0.5;this.center.addScaledVector(sJ,Z/K),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else YK.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(sJ.copy(J.center).add(YK)),this.expandByPoint(sJ.copy(J.center).sub(YK));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var K6=new w,XK=new w,f7=new w,A6=new w,qK=new w,y7=new w,HK=new w;class G7{constructor(J=new w,Q=new w(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,K6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let K=Q.dot(this.direction);if(K<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,K)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=K6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return K6.copy(this.origin).addScaledVector(this.direction,Q),K6.distanceToSquared(J)}distanceSqToSegment(J,Q,K,Z){XK.copy(J).add(Q).multiplyScalar(0.5),f7.copy(Q).sub(J).normalize(),A6.copy(this.origin).sub(XK);let $=J.distanceTo(Q)*0.5,W=-this.direction.dot(f7),Y=A6.dot(this.direction),U=-A6.dot(f7),H=A6.lengthSq(),q=Math.abs(1-W*W),N,X,E,V;if(q>0)if(N=W*U-Y,X=W*Y-U,V=$*q,N>=0)if(X>=-V)if(X<=V){let F=1/q;N*=F,X*=F,E=N*(N+W*X+2*Y)+X*(W*N+X+2*U)+H}else X=$,N=Math.max(0,-(W*X+Y)),E=-N*N+X*(X+2*U)+H;else X=-$,N=Math.max(0,-(W*X+Y)),E=-N*N+X*(X+2*U)+H;else if(X<=-V)N=Math.max(0,-(-W*$+Y)),X=N>0?-$:Math.min(Math.max(-$,-U),$),E=-N*N+X*(X+2*U)+H;else if(X<=V)N=0,X=Math.min(Math.max(-$,-U),$),E=X*(X+2*U)+H;else N=Math.max(0,-(W*$+Y)),X=N>0?$:Math.min(Math.max(-$,-U),$),E=-N*N+X*(X+2*U)+H;else X=W>0?-$:$,N=Math.max(0,-(W*X+Y)),E=-N*N+X*(X+2*U)+H;if(K)K.copy(this.origin).addScaledVector(this.direction,N);if(Z)Z.copy(XK).addScaledVector(f7,X);return E}intersectSphere(J,Q){K6.subVectors(J.center,this.origin);let K=K6.dot(this.direction),Z=K6.dot(K6)-K*K,$=J.radius*J.radius;if(Z>$)return null;let W=Math.sqrt($-Z),Y=K-W,U=K+W;if(U<0)return null;if(Y<0)return this.at(U,Q);return this.at(Y,Q)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let K=-(this.origin.dot(J.normal)+J.constant)/Q;return K>=0?K:null}intersectPlane(J,Q){let K=this.distanceToPlane(J);if(K===null)return null;return this.at(K,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let K,Z,$,W,Y,U,H=1/this.direction.x,q=1/this.direction.y,N=1/this.direction.z,X=this.origin;if(H>=0)K=(J.min.x-X.x)*H,Z=(J.max.x-X.x)*H;else K=(J.max.x-X.x)*H,Z=(J.min.x-X.x)*H;if(q>=0)$=(J.min.y-X.y)*q,W=(J.max.y-X.y)*q;else $=(J.max.y-X.y)*q,W=(J.min.y-X.y)*q;if(K>W||$>Z)return null;if($>K||isNaN(K))K=$;if(W<Z||isNaN(Z))Z=W;if(N>=0)Y=(J.min.z-X.z)*N,U=(J.max.z-X.z)*N;else Y=(J.max.z-X.z)*N,U=(J.min.z-X.z)*N;if(K>U||Y>Z)return null;if(Y>K||K!==K)K=Y;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at(K>=0?K:Z,Q)}intersectsBox(J){return this.intersectBox(J,K6)!==null}intersectTriangle(J,Q,K,Z,$){qK.subVectors(Q,J),y7.subVectors(K,J),HK.crossVectors(qK,y7);let W=this.direction.dot(HK),Y;if(W>0){if(Z)return null;Y=1}else if(W<0)Y=-1,W=-W;else return null;A6.subVectors(this.origin,J);let U=Y*this.direction.dot(y7.crossVectors(A6,y7));if(U<0)return null;let H=Y*this.direction.dot(qK.cross(A6));if(H<0)return null;if(U+H>W)return null;let q=-Y*A6.dot(HK);if(q<0)return null;return this.at(q/W,$)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class b8{constructor(J,Q,K,Z,$,W,Y,U,H,q,N,X,E,V,F,O){if(b8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,K,Z,$,W,Y,U,H,q,N,X,E,V,F,O)}set(J,Q,K,Z,$,W,Y,U,H,q,N,X,E,V,F,O){let G=this.elements;return G[0]=J,G[4]=Q,G[8]=K,G[12]=Z,G[1]=$,G[5]=W,G[9]=Y,G[13]=U,G[2]=H,G[6]=q,G[10]=N,G[14]=X,G[3]=E,G[7]=V,G[11]=F,G[15]=O,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new b8().fromArray(this.elements)}copy(J){let Q=this.elements,K=J.elements;return Q[0]=K[0],Q[1]=K[1],Q[2]=K[2],Q[3]=K[3],Q[4]=K[4],Q[5]=K[5],Q[6]=K[6],Q[7]=K[7],Q[8]=K[8],Q[9]=K[9],Q[10]=K[10],Q[11]=K[11],Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],Q[15]=K[15],this}copyPosition(J){let Q=this.elements,K=J.elements;return Q[12]=K[12],Q[13]=K[13],Q[14]=K[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,K){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),K.setFromMatrixColumn(this,2),this}makeBasis(J,Q,K){return this.set(J.x,Q.x,K.x,0,J.y,Q.y,K.y,0,J.z,Q.z,K.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,K=J.elements,Z=1/YJ.setFromMatrixColumn(J,0).length(),$=1/YJ.setFromMatrixColumn(J,1).length(),W=1/YJ.setFromMatrixColumn(J,2).length();return Q[0]=K[0]*Z,Q[1]=K[1]*Z,Q[2]=K[2]*Z,Q[3]=0,Q[4]=K[4]*$,Q[5]=K[5]*$,Q[6]=K[6]*$,Q[7]=0,Q[8]=K[8]*W,Q[9]=K[9]*W,Q[10]=K[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,K=J.x,Z=J.y,$=J.z,W=Math.cos(K),Y=Math.sin(K),U=Math.cos(Z),H=Math.sin(Z),q=Math.cos($),N=Math.sin($);if(J.order==="XYZ"){let X=W*q,E=W*N,V=Y*q,F=Y*N;Q[0]=U*q,Q[4]=-U*N,Q[8]=H,Q[1]=E+V*H,Q[5]=X-F*H,Q[9]=-Y*U,Q[2]=F-X*H,Q[6]=V+E*H,Q[10]=W*U}else if(J.order==="YXZ"){let X=U*q,E=U*N,V=H*q,F=H*N;Q[0]=X+F*Y,Q[4]=V*Y-E,Q[8]=W*H,Q[1]=W*N,Q[5]=W*q,Q[9]=-Y,Q[2]=E*Y-V,Q[6]=F+X*Y,Q[10]=W*U}else if(J.order==="ZXY"){let X=U*q,E=U*N,V=H*q,F=H*N;Q[0]=X-F*Y,Q[4]=-W*N,Q[8]=V+E*Y,Q[1]=E+V*Y,Q[5]=W*q,Q[9]=F-X*Y,Q[2]=-W*H,Q[6]=Y,Q[10]=W*U}else if(J.order==="ZYX"){let X=W*q,E=W*N,V=Y*q,F=Y*N;Q[0]=U*q,Q[4]=V*H-E,Q[8]=X*H+F,Q[1]=U*N,Q[5]=F*H+X,Q[9]=E*H-V,Q[2]=-H,Q[6]=Y*U,Q[10]=W*U}else if(J.order==="YZX"){let X=W*U,E=W*H,V=Y*U,F=Y*H;Q[0]=U*q,Q[4]=F-X*N,Q[8]=V*N+E,Q[1]=N,Q[5]=W*q,Q[9]=-Y*q,Q[2]=-H*q,Q[6]=E*N+V,Q[10]=X-F*N}else if(J.order==="XZY"){let X=W*U,E=W*H,V=Y*U,F=Y*H;Q[0]=U*q,Q[4]=-N,Q[8]=H*q,Q[1]=X*N+F,Q[5]=W*q,Q[9]=E*N-V,Q[2]=V*N-E,Q[6]=Y*q,Q[10]=F*N+X}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(mY,J,lY)}lookAt(J,Q,K){let Z=this.elements;if(j9.subVectors(J,Q),j9.lengthSq()===0)j9.z=1;if(j9.normalize(),M6.crossVectors(K,j9),M6.lengthSq()===0){if(Math.abs(K.z)===1)j9.x+=0.0001;else j9.z+=0.0001;j9.normalize(),M6.crossVectors(K,j9)}return M6.normalize(),b7.crossVectors(j9,M6),Z[0]=M6.x,Z[4]=b7.x,Z[8]=j9.x,Z[1]=M6.y,Z[5]=b7.y,Z[9]=j9.y,Z[2]=M6.z,Z[6]=b7.z,Z[10]=j9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let K=J.elements,Z=Q.elements,$=this.elements,W=K[0],Y=K[4],U=K[8],H=K[12],q=K[1],N=K[5],X=K[9],E=K[13],V=K[2],F=K[6],O=K[10],G=K[14],D=K[3],B=K[7],R=K[11],I=K[15],L=Z[0],M=Z[4],P=Z[8],v=Z[12],A=Z[1],C=Z[5],b=Z[9],c=Z[13],g=Z[2],m=Z[6],a=Z[10],Z0=Z[14],N0=Z[3],d=Z[7],r=Z[11],M0=Z[15];return $[0]=W*L+Y*A+U*g+H*N0,$[4]=W*M+Y*C+U*m+H*d,$[8]=W*P+Y*b+U*a+H*r,$[12]=W*v+Y*c+U*Z0+H*M0,$[1]=q*L+N*A+X*g+E*N0,$[5]=q*M+N*C+X*m+E*d,$[9]=q*P+N*b+X*a+E*r,$[13]=q*v+N*c+X*Z0+E*M0,$[2]=V*L+F*A+O*g+G*N0,$[6]=V*M+F*C+O*m+G*d,$[10]=V*P+F*b+O*a+G*r,$[14]=V*v+F*c+O*Z0+G*M0,$[3]=D*L+B*A+R*g+I*N0,$[7]=D*M+B*C+R*m+I*d,$[11]=D*P+B*b+R*a+I*r,$[15]=D*v+B*c+R*Z0+I*M0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],K=J[4],Z=J[8],$=J[12],W=J[1],Y=J[5],U=J[9],H=J[13],q=J[2],N=J[6],X=J[10],E=J[14],V=J[3],F=J[7],O=J[11],G=J[15];return V*(+$*U*N-Z*H*N-$*Y*X+K*H*X+Z*Y*E-K*U*E)+F*(+Q*U*E-Q*H*X+$*W*X-Z*W*E+Z*H*q-$*U*q)+O*(+Q*H*N-Q*Y*E-$*W*N+K*W*E+$*Y*q-K*H*q)+G*(-Z*Y*q-Q*U*N+Q*Y*X+Z*W*N-K*W*X+K*U*q)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,K){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=K;return this}invert(){let J=this.elements,Q=J[0],K=J[1],Z=J[2],$=J[3],W=J[4],Y=J[5],U=J[6],H=J[7],q=J[8],N=J[9],X=J[10],E=J[11],V=J[12],F=J[13],O=J[14],G=J[15],D=N*O*H-F*X*H+F*U*E-Y*O*E-N*U*G+Y*X*G,B=V*X*H-q*O*H-V*U*E+W*O*E+q*U*G-W*X*G,R=q*F*H-V*N*H+V*Y*E-W*F*E-q*Y*G+W*N*G,I=V*N*U-q*F*U-V*Y*X+W*F*X+q*Y*O-W*N*O,L=Q*D+K*B+Z*R+$*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/L;return J[0]=D*M,J[1]=(F*X*$-N*O*$-F*Z*E+K*O*E+N*Z*G-K*X*G)*M,J[2]=(Y*O*$-F*U*$+F*Z*H-K*O*H-Y*Z*G+K*U*G)*M,J[3]=(N*U*$-Y*X*$-N*Z*H+K*X*H+Y*Z*E-K*U*E)*M,J[4]=B*M,J[5]=(q*O*$-V*X*$+V*Z*E-Q*O*E-q*Z*G+Q*X*G)*M,J[6]=(V*U*$-W*O*$-V*Z*H+Q*O*H+W*Z*G-Q*U*G)*M,J[7]=(W*X*$-q*U*$+q*Z*H-Q*X*H-W*Z*E+Q*U*E)*M,J[8]=R*M,J[9]=(V*N*$-q*F*$-V*K*E+Q*F*E+q*K*G-Q*N*G)*M,J[10]=(W*F*$-V*Y*$+V*K*H-Q*F*H-W*K*G+Q*Y*G)*M,J[11]=(q*Y*$-W*N*$-q*K*H+Q*N*H+W*K*E-Q*Y*E)*M,J[12]=I*M,J[13]=(q*F*Z-V*N*Z+V*K*X-Q*F*X-q*K*O+Q*N*O)*M,J[14]=(V*Y*Z-W*F*Z-V*K*U+Q*F*U+W*K*O-Q*Y*O)*M,J[15]=(W*N*Z-q*Y*Z+q*K*U-Q*N*U-W*K*X+Q*Y*X)*M,this}scale(J){let Q=this.elements,K=J.x,Z=J.y,$=J.z;return Q[0]*=K,Q[4]*=Z,Q[8]*=$,Q[1]*=K,Q[5]*=Z,Q[9]*=$,Q[2]*=K,Q[6]*=Z,Q[10]*=$,Q[3]*=K,Q[7]*=Z,Q[11]*=$,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],K=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,K,Z))}makeTranslation(J,Q,K){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,K,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(1,0,0,0,0,Q,-K,0,0,K,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,0,K,0,0,1,0,0,-K,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),K=Math.sin(J);return this.set(Q,-K,0,0,K,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let K=Math.cos(Q),Z=Math.sin(Q),$=1-K,W=J.x,Y=J.y,U=J.z,H=$*W,q=$*Y;return this.set(H*W+K,H*Y-Z*U,H*U+Z*Y,0,H*Y+Z*U,q*Y+K,q*U-Z*W,0,H*U-Z*Y,q*U+Z*W,$*U*U+K,0,0,0,0,1),this}makeScale(J,Q,K){return this.set(J,0,0,0,0,Q,0,0,0,0,K,0,0,0,0,1),this}makeShear(J,Q,K,Z,$,W){return this.set(1,K,$,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,K){let Z=this.elements,$=Q._x,W=Q._y,Y=Q._z,U=Q._w,H=$+$,q=W+W,N=Y+Y,X=$*H,E=$*q,V=$*N,F=W*q,O=W*N,G=Y*N,D=U*H,B=U*q,R=U*N,I=K.x,L=K.y,M=K.z;return Z[0]=(1-(F+G))*I,Z[1]=(E+R)*I,Z[2]=(V-B)*I,Z[3]=0,Z[4]=(E-R)*L,Z[5]=(1-(X+G))*L,Z[6]=(O+D)*L,Z[7]=0,Z[8]=(V+B)*M,Z[9]=(O-D)*M,Z[10]=(1-(X+F))*M,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,K){let Z=this.elements,$=YJ.set(Z[0],Z[1],Z[2]).length(),W=YJ.set(Z[4],Z[5],Z[6]).length(),Y=YJ.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)$=-$;J.x=Z[12],J.y=Z[13],J.z=Z[14],l9.copy(this);let H=1/$,q=1/W,N=1/Y;return l9.elements[0]*=H,l9.elements[1]*=H,l9.elements[2]*=H,l9.elements[4]*=q,l9.elements[5]*=q,l9.elements[6]*=q,l9.elements[8]*=N,l9.elements[9]*=N,l9.elements[10]*=N,Q.setFromRotationMatrix(l9),K.x=$,K.y=W,K.z=Y,this}makePerspective(J,Q,K,Z,$,W,Y=2000){let U=this.elements,H=2*$/(Q-J),q=2*$/(K-Z),N=(Q+J)/(Q-J),X=(K+Z)/(K-Z),E,V;if(Y===2000)E=-(W+$)/(W-$),V=-2*W*$/(W-$);else if(Y===2001)E=-W/(W-$),V=-W*$/(W-$);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return U[0]=H,U[4]=0,U[8]=N,U[12]=0,U[1]=0,U[5]=q,U[9]=X,U[13]=0,U[2]=0,U[6]=0,U[10]=E,U[14]=V,U[3]=0,U[7]=0,U[11]=-1,U[15]=0,this}makeOrthographic(J,Q,K,Z,$,W,Y=2000){let U=this.elements,H=1/(Q-J),q=1/(K-Z),N=1/(W-$),X=(Q+J)*H,E=(K+Z)*q,V,F;if(Y===2000)V=(W+$)*N,F=-2*N;else if(Y===2001)V=$*N,F=-1*N;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return U[0]=2*H,U[4]=0,U[8]=0,U[12]=-X,U[1]=0,U[5]=2*q,U[9]=0,U[13]=-E,U[2]=0,U[6]=0,U[10]=F,U[14]=-V,U[3]=0,U[7]=0,U[11]=0,U[15]=1,this}equals(J){let Q=this.elements,K=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==K[Z])return!1;return!0}fromArray(J,Q=0){for(let K=0;K<16;K++)this.elements[K]=J[K+Q];return this}toArray(J=[],Q=0){let K=this.elements;return J[Q]=K[0],J[Q+1]=K[1],J[Q+2]=K[2],J[Q+3]=K[3],J[Q+4]=K[4],J[Q+5]=K[5],J[Q+6]=K[6],J[Q+7]=K[7],J[Q+8]=K[8],J[Q+9]=K[9],J[Q+10]=K[10],J[Q+11]=K[11],J[Q+12]=K[12],J[Q+13]=K[13],J[Q+14]=K[14],J[Q+15]=K[15],J}}var YJ=new w,l9=new b8,mY=new w(0,0,0),lY=new w(1,1,1),M6=new w,b7=new w,j9=new w,C$=new b8,k$=new S6;class c9{constructor(J=0,Q=0,K=0,Z=c9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=K,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,K,Z=this._order){return this._x=J,this._y=Q,this._z=K,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,K=!0){let Z=J.elements,$=Z[0],W=Z[4],Y=Z[8],U=Z[1],H=Z[5],q=Z[9],N=Z[2],X=Z[6],E=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(I8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-q,E),this._z=Math.atan2(-W,$);else this._x=Math.atan2(X,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-I8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(Y,E),this._z=Math.atan2(U,H);else this._y=Math.atan2(-N,$),this._z=0;break;case"ZXY":if(this._x=Math.asin(I8(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(-N,E),this._z=Math.atan2(-W,H);else this._y=0,this._z=Math.atan2(U,$);break;case"ZYX":if(this._y=Math.asin(-I8(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(X,E),this._z=Math.atan2(U,$);else this._x=0,this._z=Math.atan2(-W,H);break;case"YZX":if(this._z=Math.asin(I8(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-q,H),this._y=Math.atan2(-N,$);else this._x=0,this._y=Math.atan2(Y,E);break;case"XZY":if(this._z=Math.asin(-I8(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(X,H),this._y=Math.atan2(Y,$);else this._x=Math.atan2(-q,E),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,K===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,K){return C$.makeRotationFromQuaternion(J),this.setFromRotationMatrix(C$,Q,K)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return k$.setFromEuler(this),this.setFromQuaternion(k$,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}c9.DEFAULT_ORDER="XYZ";class MQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var dY=0,P$=new w,XJ=new S6,Z6=new b8,h7=new w,iJ=new w,cY=new w,nY=new S6,T$=new w(1,0,0),w$=new w(0,1,0),z$=new w(0,0,1),S$={type:"added"},sY={type:"removed"},qJ={type:"childadded",child:null},NK={type:"childremoved",child:null};class n8 extends z6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:dY++}),this.uuid=TJ(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n8.DEFAULT_UP.clone();let J=new w,Q=new c9,K=new S6,Z=new w(1,1,1);function $(){K.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion(K,void 0,!1)}Q._onChange($),K._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:K},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new b8},normalMatrix:{value:new L8}}),this.matrix=new b8,this.matrixWorld=new b8,this.matrixAutoUpdate=n8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new MQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return XJ.setFromAxisAngle(J,Q),this.quaternion.multiply(XJ),this}rotateOnWorldAxis(J,Q){return XJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(XJ),this}rotateX(J){return this.rotateOnAxis(T$,J)}rotateY(J){return this.rotateOnAxis(w$,J)}rotateZ(J){return this.rotateOnAxis(z$,J)}translateOnAxis(J,Q){return P$.copy(J).applyQuaternion(this.quaternion),this.position.add(P$.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(T$,J)}translateY(J){return this.translateOnAxis(w$,J)}translateZ(J){return this.translateOnAxis(z$,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(Z6.copy(this.matrixWorld).invert())}lookAt(J,Q,K){if(J.isVector3)h7.copy(J);else h7.set(J,Q,K);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),iJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Z6.lookAt(iJ,h7,this.up);else Z6.lookAt(h7,iJ,this.up);if(this.quaternion.setFromRotationMatrix(Z6),Z)Z6.extractRotation(Z.matrixWorld),XJ.setFromRotationMatrix(Z6),this.quaternion.premultiply(XJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(S$),qJ.child=J,this.dispatchEvent(qJ),qJ.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let K=0;K<arguments.length;K++)this.remove(arguments[K]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(sY),NK.child=J,this.dispatchEvent(NK),NK.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),Z6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),Z6.multiply(J.parent.matrixWorld);return J.applyMatrix4(Z6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(S$),qJ.child=J,this.dispatchEvent(qJ),qJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let K=0,Z=this.children.length;K<Z;K++){let W=this.children[K].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,K=[]){if(this[J]===Q)K.push(this);let Z=this.children;for(let $=0,W=Z.length;$<W;$++)Z[$].getObjectsByProperty(J,Q,K);return K}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(iJ,J,cY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(iJ,nY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let K=0,Z=Q.length;K<Z;K++)Q[K].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let $=0,W=Z.length;$<W;$++)Z[$].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",K={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},K.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.visibility=this._visibility,Z.active=this._active,Z.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.geometryCount=this._geometryCount,Z.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere={center:Z.boundingSphere.center.toArray(),radius:Z.boundingSphere.radius};if(this.boundingBox!==null)Z.boundingBox={min:Z.boundingBox.min.toArray(),max:Z.boundingBox.max.toArray()}}function $(Y,U){if(Y[U.uuid]===void 0)Y[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=$(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let U=Y.shapes;if(Array.isArray(U))for(let H=0,q=U.length;H<q;H++){let N=U[H];$(J.shapes,N)}else $(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)$(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let U=0,H=this.material.length;U<H;U++)Y.push($(J.materials,this.material[U]));Z.material=Y}else Z.material=$(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let U=this.animations[Y];Z.animations.push($(J.animations,U))}}if(Q){let Y=W(J.geometries),U=W(J.materials),H=W(J.textures),q=W(J.images),N=W(J.shapes),X=W(J.skeletons),E=W(J.animations),V=W(J.nodes);if(Y.length>0)K.geometries=Y;if(U.length>0)K.materials=U;if(H.length>0)K.textures=H;if(q.length>0)K.images=q;if(N.length>0)K.shapes=N;if(X.length>0)K.skeletons=X;if(E.length>0)K.animations=E;if(V.length>0)K.nodes=V}return K.object=Z,K;function W(Y){let U=[];for(let H in Y){let q=Y[H];delete q.metadata,U.push(q)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let K=0;K<J.children.length;K++){let Z=J.children[K];this.add(Z.clone())}return this}}n8.DEFAULT_UP=new w(0,1,0);n8.DEFAULT_MATRIX_AUTO_UPDATE=!0;n8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var d9=new w,$6=new w,EK=new w,W6=new w,HJ=new w,NJ=new w,j$=new w,GK=new w,DK=new w,VK=new w,FK=new g8,OK=new g8,RK=new g8;class x9{constructor(J=new w,Q=new w,K=new w){this.a=J,this.b=Q,this.c=K}static getNormal(J,Q,K,Z){Z.subVectors(K,Q),d9.subVectors(J,Q),Z.cross(d9);let $=Z.lengthSq();if($>0)return Z.multiplyScalar(1/Math.sqrt($));return Z.set(0,0,0)}static getBarycoord(J,Q,K,Z,$){d9.subVectors(Z,Q),$6.subVectors(K,Q),EK.subVectors(J,Q);let W=d9.dot(d9),Y=d9.dot($6),U=d9.dot(EK),H=$6.dot($6),q=$6.dot(EK),N=W*H-Y*Y;if(N===0)return $.set(0,0,0),null;let X=1/N,E=(H*U-Y*q)*X,V=(W*q-Y*U)*X;return $.set(1-E-V,V,E)}static containsPoint(J,Q,K,Z){if(this.getBarycoord(J,Q,K,Z,W6)===null)return!1;return W6.x>=0&&W6.y>=0&&W6.x+W6.y<=1}static getInterpolation(J,Q,K,Z,$,W,Y,U){if(this.getBarycoord(J,Q,K,Z,W6)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector($,W6.x),U.addScaledVector(W,W6.y),U.addScaledVector(Y,W6.z),U}static getInterpolatedAttribute(J,Q,K,Z,$,W){return FK.setScalar(0),OK.setScalar(0),RK.setScalar(0),FK.fromBufferAttribute(J,Q),OK.fromBufferAttribute(J,K),RK.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(FK,$.x),W.addScaledVector(OK,$.y),W.addScaledVector(RK,$.z),W}static isFrontFacing(J,Q,K,Z){return d9.subVectors(K,Q),$6.subVectors(J,Q),d9.cross($6).dot(Z)<0?!0:!1}set(J,Q,K){return this.a.copy(J),this.b.copy(Q),this.c.copy(K),this}setFromPointsAndIndices(J,Q,K,Z){return this.a.copy(J[Q]),this.b.copy(J[K]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,K,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,K),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return d9.subVectors(this.c,this.b),$6.subVectors(this.a,this.b),d9.cross($6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return x9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return x9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,K,Z,$){return x9.getInterpolation(J,this.a,this.b,this.c,Q,K,Z,$)}containsPoint(J){return x9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return x9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let K=this.a,Z=this.b,$=this.c,W,Y;HJ.subVectors(Z,K),NJ.subVectors($,K),GK.subVectors(J,K);let U=HJ.dot(GK),H=NJ.dot(GK);if(U<=0&&H<=0)return Q.copy(K);DK.subVectors(J,Z);let q=HJ.dot(DK),N=NJ.dot(DK);if(q>=0&&N<=q)return Q.copy(Z);let X=U*N-q*H;if(X<=0&&U>=0&&q<=0)return W=U/(U-q),Q.copy(K).addScaledVector(HJ,W);VK.subVectors(J,$);let E=HJ.dot(VK),V=NJ.dot(VK);if(V>=0&&E<=V)return Q.copy($);let F=E*H-U*V;if(F<=0&&H>=0&&V<=0)return Y=H/(H-V),Q.copy(K).addScaledVector(NJ,Y);let O=q*V-E*N;if(O<=0&&N-q>=0&&E-V>=0)return j$.subVectors($,Z),Y=(N-q)/(N-q+(E-V)),Q.copy(Z).addScaledVector(j$,Y);let G=1/(O+F+X);return W=F*G,Y=X*G,Q.copy(K).addScaledVector(HJ,W).addScaledVector(NJ,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var KU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},C6={h:0,s:0,l:0},x7={h:0,s:0,l:0};function LK(J,Q,K){if(K<0)K+=1;if(K>1)K-=1;if(K<0.16666666666666666)return J+(Q-J)*6*K;if(K<0.5)return Q;if(K<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-K);return J}class d0{constructor(J,Q,K){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,K)}set(J,Q,K){if(Q===void 0&&K===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,K);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,j8.toWorkingColorSpace(this,Q),this}setRGB(J,Q,K,Z=j8.workingColorSpace){return this.r=J,this.g=Q,this.b=K,j8.toWorkingColorSpace(this,Z),this}setHSL(J,Q,K,Z=j8.workingColorSpace){if(J=FZ(J,1),Q=I8(Q,0,1),K=I8(K,0,1),Q===0)this.r=this.g=this.b=K;else{let $=K<=0.5?K*(1+Q):K+Q-K*Q,W=2*K-$;this.r=LK(W,$,J+0.3333333333333333),this.g=LK(W,$,J),this.b=LK(W,$,J-0.3333333333333333)}return j8.toWorkingColorSpace(this,Z),this}setStyle(J,Q="srgb"){function K($){if($===void 0)return;if(parseFloat($)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let $,W=Z[1],Y=Z[2];switch(W){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return K($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,Q);if($=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return K($[4]),this.setRGB(Math.min(100,parseInt($[1],10))/100,Math.min(100,parseInt($[2],10))/100,Math.min(100,parseInt($[3],10))/100,Q);break;case"hsl":case"hsla":if($=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return K($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let $=Z[1],W=$.length;if(W===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt($,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let K=KU[J.toLowerCase()];if(K!==void 0)this.setHex(K,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=Y6(J.r),this.g=Y6(J.g),this.b=Y6(J.b),this}copyLinearToSRGB(J){return this.r=OJ(J.r),this.g=OJ(J.g),this.b=OJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return j8.fromWorkingColorSpace(O9.copy(this),J),Math.round(I8(O9.r*255,0,255))*65536+Math.round(I8(O9.g*255,0,255))*256+Math.round(I8(O9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=j8.workingColorSpace){j8.fromWorkingColorSpace(O9.copy(this),Q);let{r:K,g:Z,b:$}=O9,W=Math.max(K,Z,$),Y=Math.min(K,Z,$),U,H,q=(Y+W)/2;if(Y===W)U=0,H=0;else{let N=W-Y;switch(H=q<=0.5?N/(W+Y):N/(2-W-Y),W){case K:U=(Z-$)/N+(Z<$?6:0);break;case Z:U=($-K)/N+2;break;case $:U=(K-Z)/N+4;break}U/=6}return J.h=U,J.s=H,J.l=q,J}getRGB(J,Q=j8.workingColorSpace){return j8.fromWorkingColorSpace(O9.copy(this),Q),J.r=O9.r,J.g=O9.g,J.b=O9.b,J}getStyle(J="srgb"){j8.fromWorkingColorSpace(O9.copy(this),J);let{r:Q,g:K,b:Z}=O9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${K.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(K*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,K){return this.getHSL(C6),this.setHSL(C6.h+J,C6.s+Q,C6.l+K)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,K){return this.r=J.r+(Q.r-J.r)*K,this.g=J.g+(Q.g-J.g)*K,this.b=J.b+(Q.b-J.b)*K,this}lerpHSL(J,Q){this.getHSL(C6),J.getHSL(x7);let K=Q7(C6.h,x7.h,Q),Z=Q7(C6.s,x7.s,Q),$=Q7(C6.l,x7.l,Q);return this.setHSL(K,Z,$),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,K=this.g,Z=this.b,$=J.elements;return this.r=$[0]*Q+$[3]*K+$[6]*Z,this.g=$[1]*Q+$[4]*K+$[7]*Z,this.b=$[2]*Q+$[5]*K+$[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var O9=new d0;d0.NAMES=KU;var iY=0;class E6 extends z6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:iY++}),this.uuid=TJ(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new d0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let K=J[Q];if(K===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set(K);else if(Z&&Z.isVector3&&(K&&K.isVector3))Z.copy(K);else this[Q]=K}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let K={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(K.uuid=this.uuid,K.type=this.type,this.name!=="")K.name=this.name;if(this.color&&this.color.isColor)K.color=this.color.getHex();if(this.roughness!==void 0)K.roughness=this.roughness;if(this.metalness!==void 0)K.metalness=this.metalness;if(this.sheen!==void 0)K.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)K.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)K.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)K.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)K.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)K.specular=this.specular.getHex();if(this.specularIntensity!==void 0)K.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)K.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)K.shininess=this.shininess;if(this.clearcoat!==void 0)K.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)K.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)K.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)K.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)K.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,K.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)K.dispersion=this.dispersion;if(this.iridescence!==void 0)K.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)K.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)K.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)K.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)K.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)K.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)K.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)K.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)K.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)K.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)K.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)K.lightMap=this.lightMap.toJSON(J).uuid,K.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)K.aoMap=this.aoMap.toJSON(J).uuid,K.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)K.bumpMap=this.bumpMap.toJSON(J).uuid,K.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)K.normalMap=this.normalMap.toJSON(J).uuid,K.normalMapType=this.normalMapType,K.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)K.displacementMap=this.displacementMap.toJSON(J).uuid,K.displacementScale=this.displacementScale,K.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)K.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)K.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)K.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)K.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)K.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)K.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(K.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)K.combine=this.combine}if(this.envMapRotation!==void 0)K.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)K.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)K.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)K.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)K.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)K.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)K.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)K.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)K.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)K.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)K.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)K.size=this.size;if(this.shadowSide!==null)K.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)K.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)K.blending=this.blending;if(this.side!==0)K.side=this.side;if(this.vertexColors===!0)K.vertexColors=!0;if(this.opacity<1)K.opacity=this.opacity;if(this.transparent===!0)K.transparent=!0;if(this.blendSrc!==204)K.blendSrc=this.blendSrc;if(this.blendDst!==205)K.blendDst=this.blendDst;if(this.blendEquation!==100)K.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)K.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)K.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)K.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)K.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)K.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)K.depthFunc=this.depthFunc;if(this.depthTest===!1)K.depthTest=this.depthTest;if(this.depthWrite===!1)K.depthWrite=this.depthWrite;if(this.colorWrite===!1)K.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)K.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)K.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)K.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)K.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)K.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)K.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)K.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)K.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)K.rotation=this.rotation;if(this.polygonOffset===!0)K.polygonOffset=!0;if(this.polygonOffsetFactor!==0)K.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)K.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)K.linewidth=this.linewidth;if(this.dashSize!==void 0)K.dashSize=this.dashSize;if(this.gapSize!==void 0)K.gapSize=this.gapSize;if(this.scale!==void 0)K.scale=this.scale;if(this.dithering===!0)K.dithering=!0;if(this.alphaTest>0)K.alphaTest=this.alphaTest;if(this.alphaHash===!0)K.alphaHash=!0;if(this.alphaToCoverage===!0)K.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)K.premultipliedAlpha=!0;if(this.forceSinglePass===!0)K.forceSinglePass=!0;if(this.wireframe===!0)K.wireframe=!0;if(this.wireframeLinewidth>1)K.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")K.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")K.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)K.flatShading=!0;if(this.visible===!1)K.visible=!1;if(this.toneMapped===!1)K.toneMapped=!1;if(this.fog===!1)K.fog=!1;if(Object.keys(this.userData).length>0)K.userData=this.userData;function Z($){let W=[];for(let Y in $){let U=$[Y];delete U.metadata,W.push(U)}return W}if(Q){let $=Z(J.textures),W=Z(J.images);if($.length>0)K.textures=$;if(W.length>0)K.images=W}return K}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,K=null;if(Q!==null){let Z=Q.length;K=new Array(Z);for(let $=0;$!==Z;++$)K[$]=Q[$].clone()}return this.clippingPlanes=K,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _8 extends E6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new d0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var J9=new w,g7=new a0;class N9{constructor(J,Q,K=!1){if(Array.isArray(J))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=K,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,K){J*=this.itemSize,K*=Q.itemSize;for(let Z=0,$=this.itemSize;Z<$;Z++)this.array[J+Z]=Q.array[K+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,K=this.count;Q<K;Q++)g7.fromBufferAttribute(this,Q),g7.applyMatrix3(J),this.setXY(Q,g7.x,g7.y);else if(this.itemSize===3)for(let Q=0,K=this.count;Q<K;Q++)J9.fromBufferAttribute(this,Q),J9.applyMatrix3(J),this.setXYZ(Q,J9.x,J9.y,J9.z);return this}applyMatrix4(J){for(let Q=0,K=this.count;Q<K;Q++)J9.fromBufferAttribute(this,Q),J9.applyMatrix4(J),this.setXYZ(Q,J9.x,J9.y,J9.z);return this}applyNormalMatrix(J){for(let Q=0,K=this.count;Q<K;Q++)J9.fromBufferAttribute(this,Q),J9.applyNormalMatrix(J),this.setXYZ(Q,J9.x,J9.y,J9.z);return this}transformDirection(J){for(let Q=0,K=this.count;Q<K;Q++)J9.fromBufferAttribute(this,Q),J9.transformDirection(J),this.setXYZ(Q,J9.x,J9.y,J9.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let K=this.array[J*this.itemSize+Q];if(this.normalized)K=FJ(K,this.array);return K}setComponent(J,Q,K){if(this.normalized)K=M9(K,this.array);return this.array[J*this.itemSize+Q]=K,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=FJ(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=M9(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=FJ(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=M9(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=FJ(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=M9(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=FJ(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=M9(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,K){if(J*=this.itemSize,this.normalized)Q=M9(Q,this.array),K=M9(K,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this}setXYZ(J,Q,K,Z){if(J*=this.itemSize,this.normalized)Q=M9(Q,this.array),K=M9(K,this.array),Z=M9(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=Z,this}setXYZW(J,Q,K,Z,$){if(J*=this.itemSize,this.normalized)Q=M9(Q,this.array),K=M9(K,this.array),Z=M9(Z,this.array),$=M9($,this.array);return this.array[J+0]=Q,this.array[J+1]=K,this.array[J+2]=Z,this.array[J+3]=$,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class CQ extends N9{constructor(J,Q,K){super(new Uint16Array(J),Q,K)}}class kQ extends N9{constructor(J,Q,K){super(new Uint32Array(J),Q,K)}}class f8 extends N9{constructor(J,Q,K){super(new Float32Array(J),Q,K)}}var oY=0,h9=new b8,_K=new n8,EJ=new w,v9=new H6,oJ=new H6,H9=new w;class i8 extends z6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oY++}),this.uuid=TJ(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((OZ(J))?kQ:CQ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,K=0){this.groups.push({start:J,count:Q,materialIndex:K})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let K=this.attributes.normal;if(K!==void 0){let $=new L8().getNormalMatrix(J);K.applyNormalMatrix($),K.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return h9.makeRotationFromQuaternion(J),this.applyMatrix4(h9),this}rotateX(J){return h9.makeRotationX(J),this.applyMatrix4(h9),this}rotateY(J){return h9.makeRotationY(J),this.applyMatrix4(h9),this}rotateZ(J){return h9.makeRotationZ(J),this.applyMatrix4(h9),this}translate(J,Q,K){return h9.makeTranslation(J,Q,K),this.applyMatrix4(h9),this}scale(J,Q,K){return h9.makeScale(J,Q,K),this.applyMatrix4(h9),this}lookAt(J){return _K.lookAt(J),_K.updateMatrix(),this.applyMatrix4(_K.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(EJ).negate(),this.translate(EJ.x,EJ.y,EJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let K=[];for(let Z=0,$=J.length;Z<$;Z++){let W=J[Z];K.push(W.x,W.y,W.z||0)}this.setAttribute("position",new f8(K,3))}else{let K=Math.min(J.length,Q.count);for(let Z=0;Z<K;Z++){let $=J[Z];Q.setXYZ(Z,$.x,$.y,$.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new H6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let K=0,Z=Q.length;K<Z;K++){let $=Q[K];if(v9.setFromBufferAttribute($),this.morphTargetsRelative)H9.addVectors(this.boundingBox.min,v9.min),this.boundingBox.expandByPoint(H9),H9.addVectors(this.boundingBox.max,v9.max),this.boundingBox.expandByPoint(H9);else this.boundingBox.expandByPoint(v9.min),this.boundingBox.expandByPoint(v9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new N6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let K=this.boundingSphere.center;if(v9.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Y=Q[$];if(oJ.setFromBufferAttribute(Y),this.morphTargetsRelative)H9.addVectors(v9.min,oJ.min),v9.expandByPoint(H9),H9.addVectors(v9.max,oJ.max),v9.expandByPoint(H9);else v9.expandByPoint(oJ.min),v9.expandByPoint(oJ.max)}v9.getCenter(K);let Z=0;for(let $=0,W=J.count;$<W;$++)H9.fromBufferAttribute(J,$),Z=Math.max(Z,K.distanceToSquared(H9));if(Q)for(let $=0,W=Q.length;$<W;$++){let Y=Q[$],U=this.morphTargetsRelative;for(let H=0,q=Y.count;H<q;H++){if(H9.fromBufferAttribute(Y,H),U)EJ.fromBufferAttribute(J,H),H9.add(EJ);Z=Math.max(Z,K.distanceToSquared(H9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:K,normal:Z,uv:$}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new N9(new Float32Array(4*K.count),4));let W=this.getAttribute("tangent"),Y=[],U=[];for(let P=0;P<K.count;P++)Y[P]=new w,U[P]=new w;let H=new w,q=new w,N=new w,X=new a0,E=new a0,V=new a0,F=new w,O=new w;function G(P,v,A){H.fromBufferAttribute(K,P),q.fromBufferAttribute(K,v),N.fromBufferAttribute(K,A),X.fromBufferAttribute($,P),E.fromBufferAttribute($,v),V.fromBufferAttribute($,A),q.sub(H),N.sub(H),E.sub(X),V.sub(X);let C=1/(E.x*V.y-V.x*E.y);if(!isFinite(C))return;F.copy(q).multiplyScalar(V.y).addScaledVector(N,-E.y).multiplyScalar(C),O.copy(N).multiplyScalar(E.x).addScaledVector(q,-V.x).multiplyScalar(C),Y[P].add(F),Y[v].add(F),Y[A].add(F),U[P].add(O),U[v].add(O),U[A].add(O)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let P=0,v=D.length;P<v;++P){let A=D[P],C=A.start,b=A.count;for(let c=C,g=C+b;c<g;c+=3)G(J.getX(c+0),J.getX(c+1),J.getX(c+2))}let B=new w,R=new w,I=new w,L=new w;function M(P){I.fromBufferAttribute(Z,P),L.copy(I);let v=Y[P];B.copy(v),B.sub(I.multiplyScalar(I.dot(v))).normalize(),R.crossVectors(L,v);let C=R.dot(U[P])<0?-1:1;W.setXYZW(P,B.x,B.y,B.z,C)}for(let P=0,v=D.length;P<v;++P){let A=D[P],C=A.start,b=A.count;for(let c=C,g=C+b;c<g;c+=3)M(J.getX(c+0)),M(J.getX(c+1)),M(J.getX(c+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let K=this.getAttribute("normal");if(K===void 0)K=new N9(new Float32Array(Q.count*3),3),this.setAttribute("normal",K);else for(let X=0,E=K.count;X<E;X++)K.setXYZ(X,0,0,0);let Z=new w,$=new w,W=new w,Y=new w,U=new w,H=new w,q=new w,N=new w;if(J)for(let X=0,E=J.count;X<E;X+=3){let V=J.getX(X+0),F=J.getX(X+1),O=J.getX(X+2);Z.fromBufferAttribute(Q,V),$.fromBufferAttribute(Q,F),W.fromBufferAttribute(Q,O),q.subVectors(W,$),N.subVectors(Z,$),q.cross(N),Y.fromBufferAttribute(K,V),U.fromBufferAttribute(K,F),H.fromBufferAttribute(K,O),Y.add(q),U.add(q),H.add(q),K.setXYZ(V,Y.x,Y.y,Y.z),K.setXYZ(F,U.x,U.y,U.z),K.setXYZ(O,H.x,H.y,H.z)}else for(let X=0,E=Q.count;X<E;X+=3)Z.fromBufferAttribute(Q,X+0),$.fromBufferAttribute(Q,X+1),W.fromBufferAttribute(Q,X+2),q.subVectors(W,$),N.subVectors(Z,$),q.cross(N),K.setXYZ(X+0,q.x,q.y,q.z),K.setXYZ(X+1,q.x,q.y,q.z),K.setXYZ(X+2,q.x,q.y,q.z);this.normalizeNormals(),K.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,K=J.count;Q<K;Q++)H9.fromBufferAttribute(J,Q),H9.normalize(),J.setXYZ(Q,H9.x,H9.y,H9.z)}toNonIndexed(){function J(Y,U){let{array:H,itemSize:q,normalized:N}=Y,X=new H.constructor(U.length*q),E=0,V=0;for(let F=0,O=U.length;F<O;F++){if(Y.isInterleavedBufferAttribute)E=U[F]*Y.data.stride+Y.offset;else E=U[F]*q;for(let G=0;G<q;G++)X[V++]=H[E++]}return new N9(X,q,N)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new i8,K=this.index.array,Z=this.attributes;for(let Y in Z){let U=Z[Y],H=J(U,K);Q.setAttribute(Y,H)}let $=this.morphAttributes;for(let Y in $){let U=[],H=$[Y];for(let q=0,N=H.length;q<N;q++){let X=H[q],E=J(X,K);U.push(E)}Q.morphAttributes[Y]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let Y=0,U=W.length;Y<U;Y++){let H=W[Y];Q.addGroup(H.start,H.count,H.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let U=this.parameters;for(let H in U)if(U[H]!==void 0)J[H]=U[H];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let K=this.attributes;for(let U in K){let H=K[U];J.data.attributes[U]=H.toJSON(J.data)}let Z={},$=!1;for(let U in this.morphAttributes){let H=this.morphAttributes[U],q=[];for(let N=0,X=H.length;N<X;N++){let E=H[N];q.push(E.toJSON(J.data))}if(q.length>0)Z[U]=q,$=!0}if($)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let K=J.index;if(K!==null)this.setIndex(K.clone(Q));let Z=J.attributes;for(let H in Z){let q=Z[H];this.setAttribute(H,q.clone(Q))}let $=J.morphAttributes;for(let H in $){let q=[],N=$[H];for(let X=0,E=N.length;X<E;X++)q.push(N[X].clone(Q));this.morphAttributes[H]=q}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let H=0,q=W.length;H<q;H++){let N=W[H];this.addGroup(N.start,N.count,N.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var v$=new b8,x6=new G7,p7=new N6,f$=new w,u7=new w,m7=new w,l7=new w,BK=new w,d7=new w,y$=new w,c7=new w;class z extends n8{constructor(J=new i8,Q=new _8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let Y=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=$}}}}getVertexPosition(J,Q){let K=this.geometry,Z=K.attributes.position,$=K.morphAttributes.position,W=K.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if($&&Y){d7.set(0,0,0);for(let U=0,H=$.length;U<H;U++){let q=Y[U],N=$[U];if(q===0)continue;if(BK.fromBufferAttribute(N,J),W)d7.addScaledVector(BK,q);else d7.addScaledVector(BK.sub(Q),q)}Q.add(d7)}return Q}raycast(J,Q){let K=this.geometry,Z=this.material,$=this.matrixWorld;if(Z===void 0)return;if(K.boundingSphere===null)K.computeBoundingSphere();if(p7.copy(K.boundingSphere),p7.applyMatrix4($),x6.copy(J.ray).recast(J.near),p7.containsPoint(x6.origin)===!1){if(x6.intersectSphere(p7,f$)===null)return;if(x6.origin.distanceToSquared(f$)>(J.far-J.near)**2)return}if(v$.copy($).invert(),x6.copy(J.ray).applyMatrix4(v$),K.boundingBox!==null){if(x6.intersectsBox(K.boundingBox)===!1)return}this._computeIntersections(J,Q,x6)}_computeIntersections(J,Q,K){let Z,$=this.geometry,W=this.material,Y=$.index,U=$.attributes.position,H=$.attributes.uv,q=$.attributes.uv1,N=$.attributes.normal,X=$.groups,E=$.drawRange;if(Y!==null)if(Array.isArray(W))for(let V=0,F=X.length;V<F;V++){let O=X[V],G=W[O.materialIndex],D=Math.max(O.start,E.start),B=Math.min(Y.count,Math.min(O.start+O.count,E.start+E.count));for(let R=D,I=B;R<I;R+=3){let L=Y.getX(R),M=Y.getX(R+1),P=Y.getX(R+2);if(Z=n7(this,G,J,K,H,q,N,L,M,P),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=O.materialIndex,Q.push(Z)}}else{let V=Math.max(0,E.start),F=Math.min(Y.count,E.start+E.count);for(let O=V,G=F;O<G;O+=3){let D=Y.getX(O),B=Y.getX(O+1),R=Y.getX(O+2);if(Z=n7(this,W,J,K,H,q,N,D,B,R),Z)Z.faceIndex=Math.floor(O/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(W))for(let V=0,F=X.length;V<F;V++){let O=X[V],G=W[O.materialIndex],D=Math.max(O.start,E.start),B=Math.min(U.count,Math.min(O.start+O.count,E.start+E.count));for(let R=D,I=B;R<I;R+=3){let L=R,M=R+1,P=R+2;if(Z=n7(this,G,J,K,H,q,N,L,M,P),Z)Z.faceIndex=Math.floor(R/3),Z.face.materialIndex=O.materialIndex,Q.push(Z)}}else{let V=Math.max(0,E.start),F=Math.min(U.count,E.start+E.count);for(let O=V,G=F;O<G;O+=3){let D=O,B=O+1,R=O+2;if(Z=n7(this,W,J,K,H,q,N,D,B,R),Z)Z.faceIndex=Math.floor(O/3),Q.push(Z)}}}}function rY(J,Q,K,Z,$,W,Y,U){let H;if(Q.side===1)H=Z.intersectTriangle(Y,W,$,!0,U);else H=Z.intersectTriangle($,W,Y,Q.side===0,U);if(H===null)return null;c7.copy(U),c7.applyMatrix4(J.matrixWorld);let q=K.ray.origin.distanceTo(c7);if(q<K.near||q>K.far)return null;return{distance:q,point:c7.clone(),object:J}}function n7(J,Q,K,Z,$,W,Y,U,H,q){J.getVertexPosition(U,u7),J.getVertexPosition(H,m7),J.getVertexPosition(q,l7);let N=rY(J,Q,K,Z,u7,m7,l7,y$);if(N){let X=new w;if(x9.getBarycoord(y$,u7,m7,l7,X),$)N.uv=x9.getInterpolatedAttribute($,U,H,q,X,new a0);if(W)N.uv1=x9.getInterpolatedAttribute(W,U,H,q,X,new a0);if(Y){if(N.normal=x9.getInterpolatedAttribute(Y,U,H,q,X,new w),N.normal.dot(Z.direction)>0)N.normal.multiplyScalar(-1)}let E={a:U,b:H,c:q,normal:new w,materialIndex:0};x9.getNormal(u7,m7,l7,E.normal),N.face=E,N.barycoord=X}return N}class T0 extends i8{constructor(J=1,Q=1,K=1,Z=1,$=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:K,widthSegments:Z,heightSegments:$,depthSegments:W};let Y=this;Z=Math.floor(Z),$=Math.floor($),W=Math.floor(W);let U=[],H=[],q=[],N=[],X=0,E=0;V("z","y","x",-1,-1,K,Q,J,W,$,0),V("z","y","x",1,-1,K,Q,-J,W,$,1),V("x","z","y",1,1,J,K,Q,Z,W,2),V("x","z","y",1,-1,J,K,-Q,Z,W,3),V("x","y","z",1,-1,J,Q,K,Z,$,4),V("x","y","z",-1,-1,J,Q,-K,Z,$,5),this.setIndex(U),this.setAttribute("position",new f8(H,3)),this.setAttribute("normal",new f8(q,3)),this.setAttribute("uv",new f8(N,2));function V(F,O,G,D,B,R,I,L,M,P,v){let A=R/M,C=I/P,b=R/2,c=I/2,g=L/2,m=M+1,a=P+1,Z0=0,N0=0,d=new w;for(let r=0;r<a;r++){let M0=r*C-c;for(let K8=0;K8<m;K8++){let W8=K8*A-b;d[F]=W8*D,d[O]=M0*B,d[G]=g,H.push(d.x,d.y,d.z),d[F]=0,d[O]=0,d[G]=L>0?1:-1,q.push(d.x,d.y,d.z),N.push(K8/M),N.push(1-r/P),Z0+=1}}for(let r=0;r<P;r++)for(let M0=0;M0<M;M0++){let K8=X+M0+m*r,W8=X+M0+m*(r+1),y=X+(M0+1)+m*(r+1),F0=X+(M0+1)+m*r;U.push(K8,W8,F0),U.push(W8,y,F0),N0+=6}Y.addGroup(E,N0,v),E+=N0,X+=Z0}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function d6(J){let Q={};for(let K in J){Q[K]={};for(let Z in J[K]){let $=J[K][Z];if($&&($.isColor||$.isMatrix3||$.isMatrix4||$.isVector2||$.isVector3||$.isVector4||$.isTexture||$.isQuaternion))if($.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[K][Z]=null;else Q[K][Z]=$.clone();else if(Array.isArray($))Q[K][Z]=$.slice();else Q[K][Z]=$}}return Q}function _9(J){let Q={};for(let K=0;K<J.length;K++){let Z=d6(J[K]);for(let $ in Z)Q[$]=Z[$]}return Q}function aY(J){let Q=[];for(let K=0;K<J.length;K++)Q.push(J[K].clone());return Q}function BZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return j8.workingColorSpace}var ZU={clone:d6,merge:_9},tY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class g9 extends E6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tY,this.fragmentShader=eY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=d6(J.uniforms),this.uniformsGroups=aY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let K={};for(let Z in this.extensions)if(this.extensions[Z]===!0)K[Z]=!0;if(Object.keys(K).length>0)Q.extensions=K;return Q}}class PQ extends n8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new b8,this.projectionMatrix=new b8,this.projectionMatrixInverse=new b8,this.coordinateSystem=2000}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var k6=new w,b$=new a0,h$=new a0;class R9 extends PQ{constructor(J=50,Q=1,K=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=K,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=RJ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(J7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return RJ*2*Math.atan(Math.tan(J7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,K){k6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(k6.x,k6.y).multiplyScalar(-J/k6.z),k6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),K.set(k6.x,k6.y).multiplyScalar(-J/k6.z)}getViewSize(J,Q){return this.getViewBounds(J,b$,h$),Q.subVectors(h$,b$)}setViewOffset(J,Q,K,Z,$,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=Z,this.view.width=$,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(J7*0.5*this.fov)/this.zoom,K=2*Q,Z=this.aspect*K,$=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:H}=W;$+=W.offsetX*Z/U,Q-=W.offsetY*K/H,Z*=W.width/U,K*=W.height/H}let Y=this.filmOffset;if(Y!==0)$+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective($,$+Z,Q,Q-K,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var GJ=-90,DJ=1;class IZ extends n8{constructor(J,Q,K){super();this.type="CubeCamera",this.renderTarget=K,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new R9(GJ,DJ,J,Q);Z.layers=this.layers,this.add(Z);let $=new R9(GJ,DJ,J,Q);$.layers=this.layers,this.add($);let W=new R9(GJ,DJ,J,Q);W.layers=this.layers,this.add(W);let Y=new R9(GJ,DJ,J,Q);Y.layers=this.layers,this.add(Y);let U=new R9(GJ,DJ,J,Q);U.layers=this.layers,this.add(U);let H=new R9(GJ,DJ,J,Q);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[K,Z,$,W,Y,U]=Q;for(let H of Q)this.remove(H);if(J===2000)K.up.set(0,1,0),K.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)K.up.set(0,-1,0),K.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Q)this.add(H),H.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:K,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[$,W,Y,U,H,q]=this.children,N=J.getRenderTarget(),X=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),V=J.xr.enabled;J.xr.enabled=!1;let F=K.texture.generateMipmaps;K.texture.generateMipmaps=!1,J.setRenderTarget(K,0,Z),J.render(Q,$),J.setRenderTarget(K,1,Z),J.render(Q,W),J.setRenderTarget(K,2,Z),J.render(Q,Y),J.setRenderTarget(K,3,Z),J.render(Q,U),J.setRenderTarget(K,4,Z),J.render(Q,H),K.texture.generateMipmaps=F,J.setRenderTarget(K,5,Z),J.render(Q,q),J.setRenderTarget(N,X,E),J.xr.enabled=V,K.texture.needsPMREMUpdate=!0}}class TQ extends D9{constructor(J,Q,K,Z,$,W,Y,U,H,q){J=J!==void 0?J:[],Q=Q!==void 0?Q:301;super(J,Q,K,Z,$,W,Y,U,H,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class AZ extends q6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let K={width:J,height:J,depth:1},Z=[K,K,K,K,K,K];this.texture=new TQ(Z,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Q.generateMipmaps!==void 0?Q.generateMipmaps:!1,this.texture.minFilter=Q.minFilter!==void 0?Q.minFilter:1006}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let K={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Z=new T0(5,5,5),$=new g9({name:"CubemapFromEquirect",uniforms:d6(K.uniforms),vertexShader:K.vertexShader,fragmentShader:K.fragmentShader,side:1,blending:0});$.uniforms.tEquirect.value=Q;let W=new z(Z,$),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new IZ(1,10,this).update(J,W),Q.minFilter=Y,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q,K,Z){let $=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,K,Z);J.setRenderTarget($)}}class D7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new d0(J),this.density=Q}clone(){return new D7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wQ extends n8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new c9,this.environmentIntensity=1,this.environmentRotation=new c9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class MZ extends D9{constructor(J=null,Q=1,K=1,Z,$,W,Y,U,H=1003,q=1003,N,X){super(null,W,Y,U,H,q,Z,$,N,X);this.isDataTexture=!0,this.image={data:J,width:Q,height:K},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class QQ extends N9{constructor(J,Q,K,Z=1){super(J,Q,K);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var VJ=new b8,x$=new b8,s7=[],g$=new H6,J1=new b8,rJ=new z,aJ=new N6;class u8 extends z{constructor(J,Q,K){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new QQ(new Float32Array(K*16),16),this.instanceColor=null,this.morphTexture=null,this.count=K,this.boundingBox=null,this.boundingSphere=null;for(let Z=0;Z<K;Z++)this.setMatrixAt(Z,J1)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new H6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let K=0;K<Q;K++)this.getMatrixAt(K,VJ),g$.copy(J.boundingBox).applyMatrix4(VJ),this.boundingBox.union(g$)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new N6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let K=0;K<Q;K++)this.getMatrixAt(K,VJ),aJ.copy(J.boundingSphere).applyMatrix4(VJ),this.boundingSphere.union(aJ)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let K=Q.morphTargetInfluences,Z=this.morphTexture.source.data.data,$=K.length+1,W=J*$+1;for(let Y=0;Y<K.length;Y++)K[Y]=Z[W+Y]}raycast(J,Q){let K=this.matrixWorld,Z=this.count;if(rJ.geometry=this.geometry,rJ.material=this.material,rJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(aJ.copy(this.boundingSphere),aJ.applyMatrix4(K),J.ray.intersectsSphere(aJ)===!1)return;for(let $=0;$<Z;$++){this.getMatrixAt($,VJ),x$.multiplyMatrices(K,VJ),rJ.matrixWorld=x$,rJ.raycast(J,s7);for(let W=0,Y=s7.length;W<Y;W++){let U=s7[W];U.instanceId=$,U.object=this,Q.push(U)}s7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new QQ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let K=Q.morphTargetInfluences,Z=K.length+1;if(this.morphTexture===null)this.morphTexture=new MZ(new Float32Array(Z*this.count),Z,this.count,1028,1015);let $=this.morphTexture.source.data.data,W=0;for(let H=0;H<K.length;H++)W+=K[H];let Y=this.geometry.morphTargetsRelative?1:1-W,U=Z*J;$[U]=Y,$.set(K,U+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}var IK=new w,Q1=new w,K1=new L8;class U6{constructor(J=new w(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,K,Z){return this.normal.set(J,Q,K),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,K){let Z=IK.subVectors(K,Q).cross(Q1.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let K=J.delta(IK),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let $=-(J.start.dot(this.normal)+this.constant)/Z;if($<0||$>1)return null;return Q.copy(J.start).addScaledVector(K,$)}intersectsLine(J){let Q=this.distanceToPoint(J.start),K=this.distanceToPoint(J.end);return Q<0&&K>0||K<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let K=Q||K1.getNormalMatrix(J),Z=this.coplanarPoint(IK).applyMatrix4(J),$=this.normal.applyMatrix3(K).normalize();return this.constant=-Z.dot($),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var g6=new N6,i7=new w;class V7{constructor(J=new U6,Q=new U6,K=new U6,Z=new U6,$=new U6,W=new U6){this.planes=[J,Q,K,Z,$,W]}set(J,Q,K,Z,$,W){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy(K),Y[3].copy(Z),Y[4].copy($),Y[5].copy(W),this}copy(J){let Q=this.planes;for(let K=0;K<6;K++)Q[K].copy(J.planes[K]);return this}setFromProjectionMatrix(J,Q=2000){let K=this.planes,Z=J.elements,$=Z[0],W=Z[1],Y=Z[2],U=Z[3],H=Z[4],q=Z[5],N=Z[6],X=Z[7],E=Z[8],V=Z[9],F=Z[10],O=Z[11],G=Z[12],D=Z[13],B=Z[14],R=Z[15];if(K[0].setComponents(U-$,X-H,O-E,R-G).normalize(),K[1].setComponents(U+$,X+H,O+E,R+G).normalize(),K[2].setComponents(U+W,X+q,O+V,R+D).normalize(),K[3].setComponents(U-W,X-q,O-V,R-D).normalize(),K[4].setComponents(U-Y,X-N,O-F,R-B).normalize(),Q===2000)K[5].setComponents(U+Y,X+N,O+F,R+B).normalize();else if(Q===2001)K[5].setComponents(Y,N,F,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();g6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();g6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(g6)}intersectsSprite(J){return g6.center.set(0,0,0),g6.radius=0.7071067811865476,g6.applyMatrix4(J.matrixWorld),this.intersectsSphere(g6)}intersectsSphere(J){let Q=this.planes,K=J.center,Z=-J.radius;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(K)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let K=0;K<6;K++){let Z=Q[K];if(i7.x=Z.normal.x>0?J.max.x:J.min.x,i7.y=Z.normal.y>0?J.max.y:J.min.y,i7.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(i7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let K=0;K<6;K++)if(Q[K].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class F7 extends E6{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new d0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var KQ=new w,ZQ=new w,p$=new b8,tJ=new G7,o7=new N6,AK=new w,u$=new w;class zQ extends n8{constructor(J=new i8,Q=new F7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,K=[0];for(let Z=1,$=Q.count;Z<$;Z++)KQ.fromBufferAttribute(Q,Z-1),ZQ.fromBufferAttribute(Q,Z),K[Z]=K[Z-1],K[Z]+=KQ.distanceTo(ZQ);J.setAttribute("lineDistance",new f8(K,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Q){let K=this.geometry,Z=this.matrixWorld,$=J.params.Line.threshold,W=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(o7.copy(K.boundingSphere),o7.applyMatrix4(Z),o7.radius+=$,J.ray.intersectsSphere(o7)===!1)return;p$.copy(Z).invert(),tJ.copy(J.ray).applyMatrix4(p$);let Y=$/((this.scale.x+this.scale.y+this.scale.z)/3),U=Y*Y,H=this.isLineSegments?2:1,q=K.index,X=K.attributes.position;if(q!==null){let E=Math.max(0,W.start),V=Math.min(q.count,W.start+W.count);for(let F=E,O=V-1;F<O;F+=H){let G=q.getX(F),D=q.getX(F+1),B=r7(this,J,tJ,U,G,D);if(B)Q.push(B)}if(this.isLineLoop){let F=q.getX(V-1),O=q.getX(E),G=r7(this,J,tJ,U,F,O);if(G)Q.push(G)}}else{let E=Math.max(0,W.start),V=Math.min(X.count,W.start+W.count);for(let F=E,O=V-1;F<O;F+=H){let G=r7(this,J,tJ,U,F,F+1);if(G)Q.push(G)}if(this.isLineLoop){let F=r7(this,J,tJ,U,V-1,E);if(F)Q.push(F)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let Y=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=$}}}}}function r7(J,Q,K,Z,$,W){let Y=J.geometry.attributes.position;if(KQ.fromBufferAttribute(Y,$),ZQ.fromBufferAttribute(Y,W),K.distanceSqToSegment(KQ,ZQ,AK,u$)>Z)return;AK.applyMatrix4(J.matrixWorld);let H=Q.ray.origin.distanceTo(AK);if(H<Q.near||H>Q.far)return;return{distance:H,point:u$.clone().applyMatrix4(J.matrixWorld),index:$,face:null,faceIndex:null,barycoord:null,object:J}}class c6 extends E6{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new d0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var m$=new b8,wK=new G7,a7=new N6,t7=new w;class wJ extends n8{constructor(J=new i8,Q=new c6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let K=this.geometry,Z=this.matrixWorld,$=J.params.Points.threshold,W=K.drawRange;if(K.boundingSphere===null)K.computeBoundingSphere();if(a7.copy(K.boundingSphere),a7.applyMatrix4(Z),a7.radius+=$,J.ray.intersectsSphere(a7)===!1)return;m$.copy(Z).invert(),wK.copy(J.ray).applyMatrix4(m$);let Y=$/((this.scale.x+this.scale.y+this.scale.z)/3),U=Y*Y,H=K.index,N=K.attributes.position;if(H!==null){let X=Math.max(0,W.start),E=Math.min(H.count,W.start+W.count);for(let V=X,F=E;V<F;V++){let O=H.getX(V);t7.fromBufferAttribute(N,O),l$(t7,O,U,Z,J,Q,this)}}else{let X=Math.max(0,W.start),E=Math.min(N.count,W.start+W.count);for(let V=X,F=E;V<F;V++)t7.fromBufferAttribute(N,V),l$(t7,V,U,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,K=Object.keys(Q);if(K.length>0){let Z=Q[K[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,W=Z.length;$<W;$++){let Y=Z[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=$}}}}}function l$(J,Q,K,Z,$,W,Y){let U=wK.distanceSqToPoint(J);if(U<K){let H=new w;wK.closestPointToPoint(J,H),H.applyMatrix4(Z);let q=$.ray.origin.distanceTo(H);if(q<$.near||q>$.far)return;W.push({distance:q,distanceToRay:Math.sqrt(U),point:H,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class q0 extends n8{constructor(){super();this.isGroup=!0,this.type="Group"}}class n6 extends D9{constructor(J,Q,K,Z,$,W,Y,U,H){super(J,Q,K,Z,$,W,Y,U,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class SQ extends D9{constructor(J,Q,K,Z,$,W,Y,U,H,q=1026){if(q!==1026&&q!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(K===void 0&&q===1026)K=1014;if(K===void 0&&q===1027)K=1020;super(null,Z,$,W,Y,U,q,K,H);this.isDepthTexture=!0,this.image={width:J,height:Q},this.magFilter=Y!==void 0?Y:1003,this.minFilter=U!==void 0?U:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class p9{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Q){let K=this.getUtoTmapping(J);return this.getPoint(K,Q)}getPoints(J=5){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPoint(K/J));return Q}getSpacedPoints(J=5){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPointAt(K/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],K,Z=this.getPoint(0),$=0;Q.push(0);for(let W=1;W<=J;W++)K=this.getPoint(W/J),$+=K.distanceTo(Z),Q.push($),Z=K;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q){let K=this.getLengths(),Z=0,$=K.length,W;if(Q)W=Q;else W=J*K[$-1];let Y=0,U=$-1,H;while(Y<=U)if(Z=Math.floor(Y+(U-Y)/2),H=K[Z]-W,H<0)Y=Z+1;else if(H>0)U=Z-1;else{U=Z;break}if(Z=U,K[Z]===W)return Z/($-1);let q=K[Z],X=K[Z+1]-q,E=(W-q)/X;return(Z+E)/($-1)}getTangent(J,Q){let Z=J-0.0001,$=J+0.0001;if(Z<0)Z=0;if($>1)$=1;let W=this.getPoint(Z),Y=this.getPoint($),U=Q||(W.isVector2?new a0:new w);return U.copy(Y).sub(W).normalize(),U}getTangentAt(J,Q){let K=this.getUtoTmapping(J);return this.getTangent(K,Q)}computeFrenetFrames(J,Q){let K=new w,Z=[],$=[],W=[],Y=new w,U=new b8;for(let E=0;E<=J;E++){let V=E/J;Z[E]=this.getTangentAt(V,new w)}$[0]=new w,W[0]=new w;let H=Number.MAX_VALUE,q=Math.abs(Z[0].x),N=Math.abs(Z[0].y),X=Math.abs(Z[0].z);if(q<=H)H=q,K.set(1,0,0);if(N<=H)H=N,K.set(0,1,0);if(X<=H)K.set(0,0,1);Y.crossVectors(Z[0],K).normalize(),$[0].crossVectors(Z[0],Y),W[0].crossVectors(Z[0],$[0]);for(let E=1;E<=J;E++){if($[E]=$[E-1].clone(),W[E]=W[E-1].clone(),Y.crossVectors(Z[E-1],Z[E]),Y.length()>Number.EPSILON){Y.normalize();let V=Math.acos(I8(Z[E-1].dot(Z[E]),-1,1));$[E].applyMatrix4(U.makeRotationAxis(Y,V))}W[E].crossVectors(Z[E],$[E])}if(Q===!0){let E=Math.acos(I8($[0].dot($[J]),-1,1));if(E/=J,Z[0].dot(Y.crossVectors($[0],$[J]))>0)E=-E;for(let V=1;V<=J;V++)$[V].applyMatrix4(U.makeRotationAxis(Z[V],E*V)),W[V].crossVectors(Z[V],$[V])}return{tangents:Z,normals:$,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class O7 extends p9{constructor(J=0,Q=0,K=1,Z=1,$=0,W=Math.PI*2,Y=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=K,this.yRadius=Z,this.aStartAngle=$,this.aEndAngle=W,this.aClockwise=Y,this.aRotation=U}getPoint(J,Q=new a0){let K=Q,Z=Math.PI*2,$=this.aEndAngle-this.aStartAngle,W=Math.abs($)<Number.EPSILON;while($<0)$+=Z;while($>Z)$-=Z;if($<Number.EPSILON)if(W)$=0;else $=Z;if(this.aClockwise===!0&&!W)if($===Z)$=-Z;else $=$-Z;let Y=this.aStartAngle+J*$,U=this.aX+this.xRadius*Math.cos(Y),H=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let q=Math.cos(this.aRotation),N=Math.sin(this.aRotation),X=U-this.aX,E=H-this.aY;U=X*q-E*N+this.aX,H=X*N+E*q+this.aY}return K.set(U,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class CZ extends O7{constructor(J,Q,K,Z,$,W){super(J,Q,K,K,Z,$,W);this.isArcCurve=!0,this.type="ArcCurve"}}function kZ(){let J=0,Q=0,K=0,Z=0;function $(W,Y,U,H){J=W,Q=U,K=-3*W+3*Y-2*U-H,Z=2*W-2*Y+U+H}return{initCatmullRom:function(W,Y,U,H,q){$(Y,U,q*(U-W),q*(H-Y))},initNonuniformCatmullRom:function(W,Y,U,H,q,N,X){let E=(Y-W)/q-(U-W)/(q+N)+(U-Y)/N,V=(U-Y)/N-(H-Y)/(N+X)+(H-U)/X;E*=N,V*=N,$(Y,U,E,V)},calc:function(W){let Y=W*W,U=Y*W;return J+Q*W+K*Y+Z*U}}}var e7=new w,MK=new kZ,CK=new kZ,kK=new kZ;class PZ extends p9{constructor(J=[],Q=!1,K="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=K,this.tension=Z}getPoint(J,Q=new w){let K=Q,Z=this.points,$=Z.length,W=($-(this.closed?0:1))*J,Y=Math.floor(W),U=W-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/$)+1)*$;else if(U===0&&Y===$-1)Y=$-2,U=1;let H,q;if(this.closed||Y>0)H=Z[(Y-1)%$];else e7.subVectors(Z[0],Z[1]).add(Z[0]),H=e7;let N=Z[Y%$],X=Z[(Y+1)%$];if(this.closed||Y+2<$)q=Z[(Y+2)%$];else e7.subVectors(Z[$-1],Z[$-2]).add(Z[$-1]),q=e7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,V=Math.pow(H.distanceToSquared(N),E),F=Math.pow(N.distanceToSquared(X),E),O=Math.pow(X.distanceToSquared(q),E);if(F<0.0001)F=1;if(V<0.0001)V=F;if(O<0.0001)O=F;MK.initNonuniformCatmullRom(H.x,N.x,X.x,q.x,V,F,O),CK.initNonuniformCatmullRom(H.y,N.y,X.y,q.y,V,F,O),kK.initNonuniformCatmullRom(H.z,N.z,X.z,q.z,V,F,O)}else if(this.curveType==="catmullrom")MK.initCatmullRom(H.x,N.x,X.x,q.x,this.tension),CK.initCatmullRom(H.y,N.y,X.y,q.y,this.tension),kK.initCatmullRom(H.z,N.z,X.z,q.z,this.tension);return K.set(MK.calc(U),CK.calc(U),kK.calc(U)),K}copy(J){super.copy(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,K=this.points.length;Q<K;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(new w().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function d$(J,Q,K,Z,$){let W=(Z-Q)*0.5,Y=($-K)*0.5,U=J*J,H=J*U;return(2*K-2*Z+W+Y)*H+(-3*K+3*Z-2*W-Y)*U+W*J+K}function Z1(J,Q){let K=1-J;return K*K*Q}function $1(J,Q){return 2*(1-J)*J*Q}function W1(J,Q){return J*J*Q}function K7(J,Q,K,Z){return Z1(J,Q)+$1(J,K)+W1(J,Z)}function U1(J,Q){let K=1-J;return K*K*K*Q}function Y1(J,Q){let K=1-J;return 3*K*K*J*Q}function X1(J,Q){return 3*(1-J)*J*J*Q}function q1(J,Q){return J*J*J*Q}function Z7(J,Q,K,Z,$){return U1(J,Q)+Y1(J,K)+X1(J,Z)+q1(J,$)}class jQ extends p9{constructor(J=new a0,Q=new a0,K=new a0,Z=new a0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=K,this.v3=Z}getPoint(J,Q=new a0){let K=Q,Z=this.v0,$=this.v1,W=this.v2,Y=this.v3;return K.set(Z7(J,Z.x,$.x,W.x,Y.x),Z7(J,Z.y,$.y,W.y,Y.y)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class TZ extends p9{constructor(J=new w,Q=new w,K=new w,Z=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=K,this.v3=Z}getPoint(J,Q=new w){let K=Q,Z=this.v0,$=this.v1,W=this.v2,Y=this.v3;return K.set(Z7(J,Z.x,$.x,W.x,Y.x),Z7(J,Z.y,$.y,W.y,Y.y),Z7(J,Z.z,$.z,W.z,Y.z)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class vQ extends p9{constructor(J=new a0,Q=new a0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new a0){let K=Q;if(J===1)K.copy(this.v2);else K.copy(this.v2).sub(this.v1),K.multiplyScalar(J).add(this.v1);return K}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new a0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class wZ extends p9{constructor(J=new w,Q=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new w){let K=Q;if(J===1)K.copy(this.v2);else K.copy(this.v2).sub(this.v1),K.multiplyScalar(J).add(this.v1);return K}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new w){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class fQ extends p9{constructor(J=new a0,Q=new a0,K=new a0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=K}getPoint(J,Q=new a0){let K=Q,Z=this.v0,$=this.v1,W=this.v2;return K.set(K7(J,Z.x,$.x,W.x),K7(J,Z.y,$.y,W.y)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class zZ extends p9{constructor(J=new w,Q=new w,K=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=K}getPoint(J,Q=new w){let K=Q,Z=this.v0,$=this.v1,W=this.v2;return K.set(K7(J,Z.x,$.x,W.x),K7(J,Z.y,$.y,W.y),K7(J,Z.z,$.z,W.z)),K}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class yQ extends p9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new a0){let K=Q,Z=this.points,$=(Z.length-1)*J,W=Math.floor($),Y=$-W,U=Z[W===0?W:W-1],H=Z[W],q=Z[W>Z.length-2?Z.length-1:W+1],N=Z[W>Z.length-3?Z.length-1:W+2];return K.set(d$(Y,U.x,H.x,q.x,N.x),d$(Y,U.y,H.y,q.y,N.y)),K}copy(J){super.copy(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,K=this.points.length;Q<K;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,K=J.points.length;Q<K;Q++){let Z=J.points[Q];this.points.push(new a0().fromArray(Z))}return this}}var c$=Object.freeze({__proto__:null,ArcCurve:CZ,CatmullRomCurve3:PZ,CubicBezierCurve:jQ,CubicBezierCurve3:TZ,EllipseCurve:O7,LineCurve:vQ,LineCurve3:wZ,QuadraticBezierCurve:fQ,QuadraticBezierCurve3:zZ,SplineCurve:yQ});class SZ extends p9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let K=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new c$[K](Q,J))}return this}getPoint(J,Q){let K=J*this.getLength(),Z=this.getCurveLengths(),$=0;while($<Z.length){if(Z[$]>=K){let W=Z[$]-K,Y=this.curves[$],U=Y.getLength(),H=U===0?0:1-W/U;return Y.getPointAt(H,Q)}$++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let K=0,Z=this.curves.length;K<Z;K++)Q+=this.curves[K].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let K=0;K<=J;K++)Q.push(this.getPoint(K/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],K;for(let Z=0,$=this.curves;Z<$.length;Z++){let W=$[Z],Y=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,U=W.getPoints(Y);for(let H=0;H<U.length;H++){let q=U[H];if(K&&K.equals(q))continue;Q.push(q),K=q}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,K=J.curves.length;Q<K;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,K=this.curves.length;Q<K;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,K=J.curves.length;Q<K;Q++){let Z=J.curves[Q];this.curves.push(new c$[Z.type]().fromJSON(Z))}return this}}class jZ extends SZ{constructor(J){super();if(this.type="Path",this.currentPoint=new a0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,K=J.length;Q<K;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let K=new vQ(this.currentPoint.clone(),new a0(J,Q));return this.curves.push(K),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,K,Z){let $=new fQ(this.currentPoint.clone(),new a0(J,Q),new a0(K,Z));return this.curves.push($),this.currentPoint.set(K,Z),this}bezierCurveTo(J,Q,K,Z,$,W){let Y=new jQ(this.currentPoint.clone(),new a0(J,Q),new a0(K,Z),new a0($,W));return this.curves.push(Y),this.currentPoint.set($,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),K=new yQ(Q);return this.curves.push(K),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,K,Z,$,W){let Y=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+Y,Q+U,K,Z,$,W),this}absarc(J,Q,K,Z,$,W){return this.absellipse(J,Q,K,K,Z,$,W),this}ellipse(J,Q,K,Z,$,W,Y,U){let H=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+H,Q+q,K,Z,$,W,Y,U),this}absellipse(J,Q,K,Z,$,W,Y,U){let H=new O7(J,Q,K,Z,$,W,Y,U);if(this.curves.length>0){let N=H.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(H);let q=H.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class bQ extends i8{constructor(J=[new a0(0,-0.5),new a0(0.5,0),new a0(0,0.5)],Q=12,K=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:K,phiLength:Z},Q=Math.floor(Q),Z=I8(Z,0,Math.PI*2);let $=[],W=[],Y=[],U=[],H=[],q=1/Q,N=new w,X=new a0,E=new w,V=new w,F=new w,O=0,G=0;for(let D=0;D<=J.length-1;D++)switch(D){case 0:O=J[D+1].x-J[D].x,G=J[D+1].y-J[D].y,E.x=G*1,E.y=-O,E.z=G*0,F.copy(E),E.normalize(),U.push(E.x,E.y,E.z);break;case J.length-1:U.push(F.x,F.y,F.z);break;default:O=J[D+1].x-J[D].x,G=J[D+1].y-J[D].y,E.x=G*1,E.y=-O,E.z=G*0,V.copy(E),E.x+=F.x,E.y+=F.y,E.z+=F.z,E.normalize(),U.push(E.x,E.y,E.z),F.copy(V)}for(let D=0;D<=Q;D++){let B=K+D*q*Z,R=Math.sin(B),I=Math.cos(B);for(let L=0;L<=J.length-1;L++){N.x=J[L].x*R,N.y=J[L].y,N.z=J[L].x*I,W.push(N.x,N.y,N.z),X.x=D/Q,X.y=L/(J.length-1),Y.push(X.x,X.y);let M=U[3*L+0]*R,P=U[3*L+1],v=U[3*L+0]*I;H.push(M,P,v)}}for(let D=0;D<Q;D++)for(let B=0;B<J.length-1;B++){let R=B+D*J.length,I=R,L=R+J.length,M=R+J.length+1,P=R+1;$.push(I,L,P),$.push(M,P,L)}this.setIndex($),this.setAttribute("position",new f8(W,3)),this.setAttribute("uv",new f8(Y,2)),this.setAttribute("normal",new f8(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new bQ(J.points,J.segments,J.phiStart,J.phiLength)}}class r8 extends bQ{constructor(J=1,Q=1,K=4,Z=8){let $=new jZ;$.absarc(0,-Q/2,J,Math.PI*1.5,0),$.absarc(0,Q/2,J,0,Math.PI*0.5);super($.getPoints(K),Z);this.type="CapsuleGeometry",this.parameters={radius:J,length:Q,capSegments:K,radialSegments:Z}}static fromJSON(J){return new r8(J.radius,J.length,J.capSegments,J.radialSegments)}}class f9 extends i8{constructor(J=1,Q=32,K=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:K,thetaLength:Z},Q=Math.max(3,Q);let $=[],W=[],Y=[],U=[],H=new w,q=new a0;W.push(0,0,0),Y.push(0,0,1),U.push(0.5,0.5);for(let N=0,X=3;N<=Q;N++,X+=3){let E=K+N/Q*Z;H.x=J*Math.cos(E),H.y=J*Math.sin(E),W.push(H.x,H.y,H.z),Y.push(0,0,1),q.x=(W[X]/J+1)/2,q.y=(W[X+1]/J+1)/2,U.push(q.x,q.y)}for(let N=1;N<=Q;N++)$.push(N,N+1,0);this.setIndex($),this.setAttribute("position",new f8(W,3)),this.setAttribute("normal",new f8(Y,3)),this.setAttribute("uv",new f8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class y0 extends i8{constructor(J=1,Q=1,K=1,Z=32,$=1,W=!1,Y=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:K,radialSegments:Z,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:U};let H=this;Z=Math.floor(Z),$=Math.floor($);let q=[],N=[],X=[],E=[],V=0,F=[],O=K/2,G=0;if(D(),W===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(q),this.setAttribute("position",new f8(N,3)),this.setAttribute("normal",new f8(X,3)),this.setAttribute("uv",new f8(E,2));function D(){let R=new w,I=new w,L=0,M=(Q-J)/K;for(let P=0;P<=$;P++){let v=[],A=P/$,C=A*(Q-J)+J;for(let b=0;b<=Z;b++){let c=b/Z,g=c*U+Y,m=Math.sin(g),a=Math.cos(g);I.x=C*m,I.y=-A*K+O,I.z=C*a,N.push(I.x,I.y,I.z),R.set(m,M,a).normalize(),X.push(R.x,R.y,R.z),E.push(c,1-A),v.push(V++)}F.push(v)}for(let P=0;P<Z;P++)for(let v=0;v<$;v++){let A=F[v][P],C=F[v+1][P],b=F[v+1][P+1],c=F[v][P+1];if(J>0||v!==0)q.push(A,C,c),L+=3;if(Q>0||v!==$-1)q.push(C,b,c),L+=3}H.addGroup(G,L,0),G+=L}function B(R){let I=V,L=new a0,M=new w,P=0,v=R===!0?J:Q,A=R===!0?1:-1;for(let b=1;b<=Z;b++)N.push(0,O*A,0),X.push(0,A,0),E.push(0.5,0.5),V++;let C=V;for(let b=0;b<=Z;b++){let g=b/Z*U+Y,m=Math.cos(g),a=Math.sin(g);M.x=v*a,M.y=O*A,M.z=v*m,N.push(M.x,M.y,M.z),X.push(0,A,0),L.x=m*0.5+0.5,L.y=a*0.5*A+0.5,E.push(L.x,L.y),V++}for(let b=0;b<Z;b++){let c=I+b,g=C+b;if(R===!0)q.push(g,g+1,c);else q.push(g+1,g,c);P+=3}H.addGroup(G,P,R===!0?1:2),G+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class X8 extends y0{constructor(J=1,Q=1,K=32,Z=1,$=!1,W=0,Y=Math.PI*2){super(0,J,Q,K,Z,$,W,Y);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:K,heightSegments:Z,openEnded:$,thetaStart:W,thetaLength:Y}}static fromJSON(J){return new X8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class R7 extends i8{constructor(J=[],Q=[],K=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:K,detail:Z};let $=[],W=[];if(Y(Z),H(K),q(),this.setAttribute("position",new f8($,3)),this.setAttribute("normal",new f8($.slice(),3)),this.setAttribute("uv",new f8(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function Y(D){let B=new w,R=new w,I=new w;for(let L=0;L<Q.length;L+=3)E(Q[L+0],B),E(Q[L+1],R),E(Q[L+2],I),U(B,R,I,D)}function U(D,B,R,I){let L=I+1,M=[];for(let P=0;P<=L;P++){M[P]=[];let v=D.clone().lerp(R,P/L),A=B.clone().lerp(R,P/L),C=L-P;for(let b=0;b<=C;b++)if(b===0&&P===L)M[P][b]=v;else M[P][b]=v.clone().lerp(A,b/C)}for(let P=0;P<L;P++)for(let v=0;v<2*(L-P)-1;v++){let A=Math.floor(v/2);if(v%2===0)X(M[P][A+1]),X(M[P+1][A]),X(M[P][A]);else X(M[P][A+1]),X(M[P+1][A+1]),X(M[P+1][A])}}function H(D){let B=new w;for(let R=0;R<$.length;R+=3)B.x=$[R+0],B.y=$[R+1],B.z=$[R+2],B.normalize().multiplyScalar(D),$[R+0]=B.x,$[R+1]=B.y,$[R+2]=B.z}function q(){let D=new w;for(let B=0;B<$.length;B+=3){D.x=$[B+0],D.y=$[B+1],D.z=$[B+2];let R=O(D)/2/Math.PI+0.5,I=G(D)/Math.PI+0.5;W.push(R,1-I)}V(),N()}function N(){for(let D=0;D<W.length;D+=6){let B=W[D+0],R=W[D+2],I=W[D+4],L=Math.max(B,R,I),M=Math.min(B,R,I);if(L>0.9&&M<0.1){if(B<0.2)W[D+0]+=1;if(R<0.2)W[D+2]+=1;if(I<0.2)W[D+4]+=1}}}function X(D){$.push(D.x,D.y,D.z)}function E(D,B){let R=D*3;B.x=J[R+0],B.y=J[R+1],B.z=J[R+2]}function V(){let D=new w,B=new w,R=new w,I=new w,L=new a0,M=new a0,P=new a0;for(let v=0,A=0;v<$.length;v+=9,A+=6){D.set($[v+0],$[v+1],$[v+2]),B.set($[v+3],$[v+4],$[v+5]),R.set($[v+6],$[v+7],$[v+8]),L.set(W[A+0],W[A+1]),M.set(W[A+2],W[A+3]),P.set(W[A+4],W[A+5]),I.copy(D).add(B).add(R).divideScalar(3);let C=O(I);F(L,A+0,D,C),F(M,A+2,B,C),F(P,A+4,R,C)}}function F(D,B,R,I){if(I<0&&D.x===1)W[B]=D.x-1;if(R.x===0&&R.z===0)W[B]=I/2/Math.PI+0.5}function O(D){return Math.atan2(D.z,-D.x)}function G(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R7(J.vertices,J.indices,J.radius,J.details)}}class y9 extends R7{constructor(J=1,Q=0){let K=(1+Math.sqrt(5))/2,Z=1/K,$=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Z,-K,0,-Z,K,0,Z,-K,0,Z,K,-Z,-K,0,-Z,K,0,Z,-K,0,Z,K,0,-K,0,-Z,K,0,-Z,-K,0,Z,K,0,Z],W=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super($,W,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new y9(J.radius,J.detail)}}class $9 extends R7{constructor(J=1,Q=0){let K=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Z=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(K,Z,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new $9(J.radius,J.detail)}}class n9 extends i8{constructor(J=1,Q=1,K=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:K,heightSegments:Z};let $=J/2,W=Q/2,Y=Math.floor(K),U=Math.floor(Z),H=Y+1,q=U+1,N=J/Y,X=Q/U,E=[],V=[],F=[],O=[];for(let G=0;G<q;G++){let D=G*X-W;for(let B=0;B<H;B++){let R=B*N-$;V.push(R,-D,0),F.push(0,0,1),O.push(B/Y),O.push(1-G/U)}}for(let G=0;G<U;G++)for(let D=0;D<Y;D++){let B=D+H*G,R=D+H*(G+1),I=D+1+H*(G+1),L=D+1+H*G;E.push(B,R,L),E.push(R,I,L)}this.setIndex(E),this.setAttribute("position",new f8(V,3)),this.setAttribute("normal",new f8(F,3)),this.setAttribute("uv",new f8(O,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new n9(J.width,J.height,J.widthSegments,J.heightSegments)}}class L7 extends i8{constructor(J=0.5,Q=1,K=32,Z=1,$=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:K,phiSegments:Z,thetaStart:$,thetaLength:W},K=Math.max(3,K),Z=Math.max(1,Z);let Y=[],U=[],H=[],q=[],N=J,X=(Q-J)/Z,E=new w,V=new a0;for(let F=0;F<=Z;F++){for(let O=0;O<=K;O++){let G=$+O/K*W;E.x=N*Math.cos(G),E.y=N*Math.sin(G),U.push(E.x,E.y,E.z),H.push(0,0,1),V.x=(E.x/Q+1)/2,V.y=(E.y/Q+1)/2,q.push(V.x,V.y)}N+=X}for(let F=0;F<Z;F++){let O=F*(K+1);for(let G=0;G<K;G++){let D=G+O,B=D,R=D+K+1,I=D+K+2,L=D+1;Y.push(B,R,L),Y.push(R,I,L)}}this.setIndex(Y),this.setAttribute("position",new f8(U,3)),this.setAttribute("normal",new f8(H,3)),this.setAttribute("uv",new f8(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new L7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class c0 extends i8{constructor(J=1,Q=32,K=16,Z=0,$=Math.PI*2,W=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:K,phiStart:Z,phiLength:$,thetaStart:W,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),K=Math.max(2,Math.floor(K));let U=Math.min(W+Y,Math.PI),H=0,q=[],N=new w,X=new w,E=[],V=[],F=[],O=[];for(let G=0;G<=K;G++){let D=[],B=G/K,R=0;if(G===0&&W===0)R=0.5/Q;else if(G===K&&U===Math.PI)R=-0.5/Q;for(let I=0;I<=Q;I++){let L=I/Q;N.x=-J*Math.cos(Z+L*$)*Math.sin(W+B*Y),N.y=J*Math.cos(W+B*Y),N.z=J*Math.sin(Z+L*$)*Math.sin(W+B*Y),V.push(N.x,N.y,N.z),X.copy(N).normalize(),F.push(X.x,X.y,X.z),O.push(L+R,1-B),D.push(H++)}q.push(D)}for(let G=0;G<K;G++)for(let D=0;D<Q;D++){let B=q[G][D+1],R=q[G][D],I=q[G+1][D],L=q[G+1][D+1];if(G!==0||W>0)E.push(B,R,L);if(G!==K-1||U<Math.PI)E.push(R,I,L)}this.setIndex(E),this.setAttribute("position",new f8(V,3)),this.setAttribute("normal",new f8(F,3)),this.setAttribute("uv",new f8(O,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class d8 extends i8{constructor(J=1,Q=0.4,K=12,Z=48,$=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:K,tubularSegments:Z,arc:$},K=Math.floor(K),Z=Math.floor(Z);let W=[],Y=[],U=[],H=[],q=new w,N=new w,X=new w;for(let E=0;E<=K;E++)for(let V=0;V<=Z;V++){let F=V/Z*$,O=E/K*Math.PI*2;N.x=(J+Q*Math.cos(O))*Math.cos(F),N.y=(J+Q*Math.cos(O))*Math.sin(F),N.z=Q*Math.sin(O),Y.push(N.x,N.y,N.z),q.x=J*Math.cos(F),q.y=J*Math.sin(F),X.subVectors(N,q).normalize(),U.push(X.x,X.y,X.z),H.push(V/Z),H.push(E/K)}for(let E=1;E<=K;E++)for(let V=1;V<=Z;V++){let F=(Z+1)*E+V-1,O=(Z+1)*(E-1)+V-1,G=(Z+1)*(E-1)+V,D=(Z+1)*E+V;W.push(F,O,D),W.push(O,G,D)}this.setIndex(W),this.setAttribute("position",new f8(Y,3)),this.setAttribute("normal",new f8(U,3)),this.setAttribute("uv",new f8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class n extends E6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new d0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new d0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new a0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class a8 extends n{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new a0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return I8(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new d0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new d0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new d0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class vZ extends E6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class fZ extends E6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function JQ(J,Q,K){if(!J||!K&&J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function H1(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class zJ{constructor(J,Q,K,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor(K),this.sampleValues=Q,this.valueSize=K,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,K=this._cachedIndex,Z=Q[K],$=Q[K-1];K:{J:{let W;Q:{Z:if(!(J<Z)){for(let Y=K+2;;){if(Z===void 0){if(J<$)break Z;return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}if(K===Y)break;if($=Z,Z=Q[++K],J<Z)break J}W=Q.length;break Q}if(!(J>=$)){let Y=Q[1];if(J<Y)K=2,$=Y;for(let U=K-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===U)break;if(Z=$,$=Q[--K-1],J>=$)break J}W=K,K=0;break Q}break K}while(K<W){let Y=K+W>>>1;if(J<Q[Y])W=Y;else K=Y+1}if(Z=Q[K],$=Q[K-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return K=Q.length,this._cachedIndex=K,this.copySampleValue_(K-1)}this._cachedIndex=K,this.intervalChanged_(K,$,Z)}return this.interpolate_(K,$,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,K=this.sampleValues,Z=this.valueSize,$=J*Z;for(let W=0;W!==Z;++W)Q[W]=K[$+W];return Q}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yZ extends zJ{constructor(J,Q,K,Z){super(J,Q,K,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,K){let Z=this.parameterPositions,$=J-2,W=J+1,Y=Z[$],U=Z[W];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:$=J,Y=2*Q-K;break;case 2402:$=Z.length-2,Y=Q+Z[$]-Z[$+1];break;default:$=J,Y=K}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,U=2*K-Q;break;case 2402:W=1,U=K+Z[1]-Z[0];break;default:W=J-1,U=Q}let H=(K-Q)*0.5,q=this.valueSize;this._weightPrev=H/(Q-Y),this._weightNext=H/(U-K),this._offsetPrev=$*q,this._offsetNext=W*q}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,U=J*Y,H=U-Y,q=this._offsetPrev,N=this._offsetNext,X=this._weightPrev,E=this._weightNext,V=(K-Q)/(Z-Q),F=V*V,O=F*V,G=-X*O+2*X*F-X*V,D=(1+X)*O+(-1.5-2*X)*F+(-0.5+X)*V+1,B=(-1-E)*O+(1.5+E)*F+0.5*V,R=E*O-E*F;for(let I=0;I!==Y;++I)$[I]=G*W[q+I]+D*W[H+I]+B*W[U+I]+R*W[N+I];return $}}class bZ extends zJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,U=J*Y,H=U-Y,q=(K-Q)/(Z-Q),N=1-q;for(let X=0;X!==Y;++X)$[X]=W[H+X]*N+W[U+X]*q;return $}}class hZ extends zJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class s9{constructor(J,Q,K,Z){if(J===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=JQ(Q,this.TimeBufferType),this.values=JQ(K,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,K;if(Q.toJSON!==this.toJSON)K=Q.toJSON(J);else{K={name:J.name,times:JQ(J.times,Array),values:JQ(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)K.interpolation=Z}return K.type=J.ValueTypeName,K}InterpolantFactoryMethodDiscrete(J){return new hZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new bZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new yZ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let K="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(K);return console.warn("THREE.KeyframeTrack:",K),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let K=0,Z=Q.length;K!==Z;++K)Q[K]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let K=0,Z=Q.length;K!==Z;++K)Q[K]*=J}return this}trim(J,Q){let K=this.times,Z=K.length,$=0,W=Z-1;while($!==Z&&K[$]<J)++$;while(W!==-1&&K[W]>Q)--W;if(++W,$!==0||W!==Z){if($>=W)W=Math.max(W,1),$=W-1;let Y=this.getValueSize();this.times=K.slice($,W),this.values=this.values.slice($*Y,W*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let K=this.times,Z=this.values,$=K.length;if($===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let Y=0;Y!==$;Y++){let U=K[Y];if(typeof U==="number"&&isNaN(U)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,U),J=!1;break}if(W!==null&&W>U){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,U,W),J=!1;break}W=U}if(Z!==void 0){if(H1(Z))for(let Y=0,U=Z.length;Y!==U;++Y){let H=Z[Y];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),K=this.getValueSize(),Z=this.getInterpolation()===2302,$=J.length-1,W=1;for(let Y=1;Y<$;++Y){let U=!1,H=J[Y],q=J[Y+1];if(H!==q&&(Y!==1||H!==J[0]))if(!Z){let N=Y*K,X=N-K,E=N+K;for(let V=0;V!==K;++V){let F=Q[N+V];if(F!==Q[X+V]||F!==Q[E+V]){U=!0;break}}}else U=!0;if(U){if(Y!==W){J[W]=J[Y];let N=Y*K,X=W*K;for(let E=0;E!==K;++E)Q[X+E]=Q[N+E]}++W}}if($>0){J[W]=J[$];for(let Y=$*K,U=W*K,H=0;H!==K;++H)Q[U+H]=Q[Y+H];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*K);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}s9.prototype.TimeBufferType=Float32Array;s9.prototype.ValueBufferType=Float32Array;s9.prototype.DefaultInterpolation=2301;class s6 extends s9{constructor(J,Q,K){super(J,Q,K)}}s6.prototype.ValueTypeName="bool";s6.prototype.ValueBufferType=Array;s6.prototype.DefaultInterpolation=2300;s6.prototype.InterpolantFactoryMethodLinear=void 0;s6.prototype.InterpolantFactoryMethodSmooth=void 0;class xZ extends s9{}xZ.prototype.ValueTypeName="color";class gZ extends s9{}gZ.prototype.ValueTypeName="number";class pZ extends zJ{constructor(J,Q,K,Z){super(J,Q,K,Z)}interpolate_(J,Q,K,Z){let $=this.resultBuffer,W=this.sampleValues,Y=this.valueSize,U=(K-Q)/(Z-Q),H=J*Y;for(let q=H+Y;H!==q;H+=4)S6.slerpFlat($,0,W,H-Y,W,H,U);return $}}class hQ extends s9{InterpolantFactoryMethodLinear(J){return new pZ(this.times,this.values,this.getValueSize(),J)}}hQ.prototype.ValueTypeName="quaternion";hQ.prototype.InterpolantFactoryMethodSmooth=void 0;class i6 extends s9{constructor(J,Q,K){super(J,Q,K)}}i6.prototype.ValueTypeName="string";i6.prototype.ValueBufferType=Array;i6.prototype.DefaultInterpolation=2300;i6.prototype.InterpolantFactoryMethodLinear=void 0;i6.prototype.InterpolantFactoryMethodSmooth=void 0;class uZ extends s9{}uZ.prototype.ValueTypeName="vector";class mZ{constructor(J,Q,K){let Z=this,$=!1,W=0,Y=0,U=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=K,this.itemStart=function(q){if(Y++,$===!1){if(Z.onStart!==void 0)Z.onStart(q,W,Y)}$=!0},this.itemEnd=function(q){if(W++,Z.onProgress!==void 0)Z.onProgress(q,W,Y);if(W===Y){if($=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(q){if(Z.onError!==void 0)Z.onError(q)},this.resolveURL=function(q){if(U)return U(q);return q},this.setURLModifier=function(q){return U=q,this},this.addHandler=function(q,N){return H.push(q,N),this},this.removeHandler=function(q){let N=H.indexOf(q);if(N!==-1)H.splice(N,2);return this},this.getHandler=function(q){for(let N=0,X=H.length;N<X;N+=2){let E=H[N],V=H[N+1];if(E.global)E.lastIndex=0;if(E.test(q))return V}return null}}}var $U=new mZ;class lZ{constructor(J){this.manager=J!==void 0?J:$U,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let K=this;return new Promise(function(Z,$){K.load(J,Z,Q,$)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}lZ.DEFAULT_MATERIAL_NAME="__DEFAULT";class SJ extends n8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new d0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class xQ extends SJ{constructor(J,Q,K){super(J,K);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(n8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new d0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var PK=new b8,n$=new w,s$=new w;class dZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new a0(512,512),this.map=null,this.mapPass=null,this.matrix=new b8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new V7,this._frameExtents=new a0(1,1),this._viewportCount=1,this._viewports=[new g8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,K=this.matrix;n$.setFromMatrixPosition(J.matrixWorld),Q.position.copy(n$),s$.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(s$),Q.updateMatrixWorld(),PK.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(PK),K.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),K.multiply(PK)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var i$=new b8,eJ=new w,TK=new w;class WU extends dZ{constructor(){super(new R9(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new a0(4,2),this._viewportCount=6,this._viewports=[new g8(2,1,1,1),new g8(0,1,1,1),new g8(3,1,1,1),new g8(1,1,1,1),new g8(3,0,1,1),new g8(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(J,Q=0){let K=this.camera,Z=this.matrix,$=J.distance||K.far;if($!==K.far)K.far=$,K.updateProjectionMatrix();eJ.setFromMatrixPosition(J.matrixWorld),K.position.copy(eJ),TK.copy(K.position),TK.add(this._cubeDirections[Q]),K.up.copy(this._cubeUps[Q]),K.lookAt(TK),K.updateMatrixWorld(),Z.makeTranslation(-eJ.x,-eJ.y,-eJ.z),i$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),this._frustum.setFromProjectionMatrix(i$)}}class gQ extends SJ{constructor(J,Q,K=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=K,this.decay=Z,this.shadow=new WU}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class pQ extends PQ{constructor(J=-1,Q=1,K=1,Z=-1,$=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=K,this.bottom=Z,this.near=$,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,K,Z,$,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=K,this.view.offsetY=Z,this.view.width=$,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),K=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,$=K-J,W=K+J,Y=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=H*this.view.offsetX,W=$+H*this.view.width,Y-=q*this.view.offsetY,U=Y-q*this.view.height}this.projectionMatrix.makeOrthographic($,W,Y,U,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class UU extends dZ{constructor(){super(new pQ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class uQ extends SJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(n8.DEFAULT_UP),this.updateMatrix(),this.target=new n8,this.shadow=new UU}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class mQ extends SJ{constructor(J,Q){super(J,Q);this.isAmbientLight=!0,this.type="AmbientLight"}}class cZ extends R9{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class lQ{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=o$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Q=o$();J=(Q-this.oldTime)/1000,this.oldTime=Q,this.elapsedTime+=J}return J}}function o$(){return performance.now()}var nZ="\\[\\]\\.:\\/",N1=new RegExp("["+nZ+"]","g"),sZ="[^"+nZ+"]",E1="[^"+nZ.replace("\\.","")+"]",G1=/((?:WC+[\/:])*)/.source.replace("WC",sZ),D1=/(WCOD+)?/.source.replace("WCOD",E1),V1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sZ),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sZ),O1=new RegExp("^"+G1+D1+V1+F1+"$"),R1=["material","materials","bones","map"];class YU{constructor(J,Q,K){let Z=K||x8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let K=this._targetGroup.nCachedObjects_,Z=this._bindings[K];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let K=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,$=K.length;Z!==$;++Z)K[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,K=J.length;Q!==K;++Q)J[Q].unbind()}}class x8{constructor(J,Q,K){this.path=Q,this.parsedPath=K||x8.parseTrackName(Q),this.node=x8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,K){if(!(J&&J.isAnimationObjectGroup))return new x8(J,Q,K);else return new x8.Composite(J,Q,K)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(J){let Q=O1.exec(J);if(Q===null)throw new Error("PropertyBinding: Cannot parse trackName: "+J);let K={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=K.nodeName&&K.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let $=K.nodeName.substring(Z+1);if(R1.indexOf($)!==-1)K.nodeName=K.nodeName.substring(0,Z),K.objectName=$}if(K.propertyName===null||K.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+J);return K}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let K=J.skeleton.getBoneByName(Q);if(K!==void 0)return K}if(J.children){let K=function($){for(let W=0;W<$.length;W++){let Y=$[W];if(Y.name===Q||Y.uuid===Q)return Y;let U=K(Y.children);if(U)return U}return null},Z=K(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)J[Q++]=K[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let K=this.resolvedProperty;for(let Z=0,$=K.length;Z!==$;++Z)K[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,K=Q.objectName,Z=Q.propertyName,$=Q.propertyIndex;if(!J)J=x8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(K){let H=Q.objectIndex;switch(K){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===H){H=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[K]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[K]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let W=J[Z];if(W===void 0){let H=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if($!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[$]!==void 0)$=J.morphTargetDictionary[$]}U=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=$}else if(W.fromArray!==void 0&&W.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))U=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}x8.Composite=YU;x8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};x8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};x8.prototype.GetterByBindingType=[x8.prototype._getValue_direct,x8.prototype._getValue_array,x8.prototype._getValue_arrayElement,x8.prototype._getValue_toArray];x8.prototype.SetterByBindingTypeAndVersioning=[[x8.prototype._setValue_direct,x8.prototype._setValue_direct_setNeedsUpdate,x8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[x8.prototype._setValue_array,x8.prototype._setValue_array_setNeedsUpdate,x8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[x8.prototype._setValue_arrayElement,x8.prototype._setValue_arrayElement_setNeedsUpdate,x8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[x8.prototype._setValue_fromArray,x8.prototype._setValue_fromArray_setNeedsUpdate,x8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DN=new Float32Array(1);function iZ(J,Q,K,Z){let $=L1(Z);switch(K){case 1021:return J*Q;case 1024:return J*Q;case 1025:return J*Q*2;case 1028:return J*Q/$.components*$.byteLength;case 1029:return J*Q/$.components*$.byteLength;case 1030:return J*Q*2/$.components*$.byteLength;case 1031:return J*Q*2/$.components*$.byteLength;case 1022:return J*Q*3/$.components*$.byteLength;case 1023:return J*Q*4/$.components*$.byteLength;case 1033:return J*Q*4/$.components*$.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw new Error(`Unable to determine texture byte length for ${K} format.`)}function L1(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));if(typeof window!=="undefined")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="172";function SU(){let J=null,Q=!1,K=null,Z=null;function $(W,Y){K(W,Y),Z=J.requestAnimationFrame($)}return{start:function(){if(Q===!0)return;if(K===null)return;Z=J.requestAnimationFrame($),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(W){K=W},setContext:function(W){J=W}}}function _1(J){let Q=new WeakMap;function K(U,H){let{array:q,usage:N}=U,X=q.byteLength,E=J.createBuffer();J.bindBuffer(H,E),J.bufferData(H,q,N),U.onUploadCallback();let V;if(q instanceof Float32Array)V=J.FLOAT;else if(q instanceof Uint16Array)if(U.isFloat16BufferAttribute)V=J.HALF_FLOAT;else V=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)V=J.SHORT;else if(q instanceof Uint32Array)V=J.UNSIGNED_INT;else if(q instanceof Int32Array)V=J.INT;else if(q instanceof Int8Array)V=J.BYTE;else if(q instanceof Uint8Array)V=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)V=J.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:E,type:V,bytesPerElement:q.BYTES_PER_ELEMENT,version:U.version,size:X}}function Z(U,H,q){let{array:N,updateRanges:X}=H;if(J.bindBuffer(q,U),X.length===0)J.bufferSubData(q,0,N);else{X.sort((V,F)=>V.start-F.start);let E=0;for(let V=1;V<X.length;V++){let F=X[E],O=X[V];if(O.start<=F.start+F.count+1)F.count=Math.max(F.count,O.start+O.count-F.start);else++E,X[E]=O}X.length=E+1;for(let V=0,F=X.length;V<F;V++){let O=X[V];J.bufferSubData(q,O.start*N.BYTES_PER_ELEMENT,N,O.start,O.count)}H.clearUpdateRanges()}H.onUploadCallback()}function $(U){if(U.isInterleavedBufferAttribute)U=U.data;return Q.get(U)}function W(U){if(U.isInterleavedBufferAttribute)U=U.data;let H=Q.get(U);if(H)J.deleteBuffer(H.buffer),Q.delete(U)}function Y(U,H){if(U.isInterleavedBufferAttribute)U=U.data;if(U.isGLBufferAttribute){let N=Q.get(U);if(!N||N.version<U.version)Q.set(U,{buffer:U.buffer,type:U.type,bytesPerElement:U.elementSize,version:U.version});return}let q=Q.get(U);if(q===void 0)Q.set(U,K(U,H));else if(q.version<U.version){if(q.size!==U.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(q.buffer,U,H),q.version=U.version}}return{get:$,remove:W,update:Y}}var B1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,A1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,T1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a1="gl_FragColor = linearToOutputTexel( gl_FragColor );",t1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,UX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,YX=`#ifdef USE_FOG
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
}`,qX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HX=`LambertMaterial material;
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
material.diffuseColor = diffuseColor.rgb;`,VX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RX=`PhysicalMaterial material;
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
#endif`,AX=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MX=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CX=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kX=`#ifdef USE_LOGDEPTHBUF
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
#endif`,wX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zX=`#if defined( USE_POINTS_UV )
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
#endif`,uX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mX=`#ifndef FLAT_SHADED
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
}`,rX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aX=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,J5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W5=`float getShadowMask() {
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
}`,U5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y5=`#ifdef USE_SKINNING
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
#endif`,X5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q5=`#ifdef USE_SKINNING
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
#endif`,H5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D5=`#ifdef USE_TRANSMISSION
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
#endif`,V5=`#ifdef USE_TRANSMISSION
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
#endif`,F5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B5=`uniform sampler2D t2D;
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
}`,I5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k5=`#include <common>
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
}`,P5=`#if DEPTH_PACKING == 3200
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
}`,T5=`#define DISTANCE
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
}`,w5=`#define DISTANCE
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
}`,z5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j5=`uniform float scale;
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
}`,v5=`uniform vec3 diffuse;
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
}`,f5=`#include <common>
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
}`,y5=`uniform vec3 diffuse;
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
}`,b5=`#define LAMBERT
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
}`,h5=`#define LAMBERT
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
}`,x5=`#define MATCAP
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
}`,g5=`#define MATCAP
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
}`,p5=`#define NORMAL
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
}`,u5=`#define NORMAL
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
}`,m5=`#define PHONG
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
}`,l5=`#define PHONG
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
}`,d5=`#define STANDARD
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
}`,c5=`#define STANDARD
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
}`,n5=`#define TOON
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
}`,s5=`#define TOON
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
}`,i5=`uniform float size;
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
}`,o5=`uniform vec3 diffuse;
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
}`,r5=`#include <common>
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
}`,a5=`uniform vec3 color;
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
}`,t5=`uniform float rotation;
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
}`,e5=`uniform vec3 diffuse;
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
}`,A8={alphahash_fragment:B1,alphahash_pars_fragment:I1,alphamap_fragment:A1,alphamap_pars_fragment:M1,alphatest_fragment:C1,alphatest_pars_fragment:k1,aomap_fragment:P1,aomap_pars_fragment:T1,batching_pars_vertex:w1,batching_vertex:z1,begin_vertex:S1,beginnormal_vertex:j1,bsdfs:v1,iridescence_fragment:f1,bumpmap_pars_fragment:y1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:x1,clipping_planes_vertex:g1,color_fragment:p1,color_pars_fragment:u1,color_pars_vertex:m1,color_vertex:l1,common:d1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:n1,displacementmap_pars_vertex:s1,displacementmap_vertex:i1,emissivemap_fragment:o1,emissivemap_pars_fragment:r1,colorspace_fragment:a1,colorspace_pars_fragment:t1,envmap_fragment:e1,envmap_common_pars_fragment:JX,envmap_pars_fragment:QX,envmap_pars_vertex:KX,envmap_physical_pars_fragment:GX,envmap_vertex:ZX,fog_vertex:$X,fog_pars_vertex:WX,fog_fragment:UX,fog_pars_fragment:YX,gradientmap_pars_fragment:XX,lightmap_pars_fragment:qX,lights_lambert_fragment:HX,lights_lambert_pars_fragment:NX,lights_pars_begin:EX,lights_toon_fragment:DX,lights_toon_pars_fragment:VX,lights_phong_fragment:FX,lights_phong_pars_fragment:OX,lights_physical_fragment:RX,lights_physical_pars_fragment:LX,lights_fragment_begin:_X,lights_fragment_maps:BX,lights_fragment_end:IX,logdepthbuf_fragment:AX,logdepthbuf_pars_fragment:MX,logdepthbuf_pars_vertex:CX,logdepthbuf_vertex:kX,map_fragment:PX,map_pars_fragment:TX,map_particle_fragment:wX,map_particle_pars_fragment:zX,metalnessmap_fragment:SX,metalnessmap_pars_fragment:jX,morphinstance_vertex:vX,morphcolor_vertex:fX,morphnormal_vertex:yX,morphtarget_pars_vertex:bX,morphtarget_vertex:hX,normal_fragment_begin:xX,normal_fragment_maps:gX,normal_pars_fragment:pX,normal_pars_vertex:uX,normal_vertex:mX,normalmap_pars_fragment:lX,clearcoat_normal_fragment_begin:dX,clearcoat_normal_fragment_maps:cX,clearcoat_pars_fragment:nX,iridescence_pars_fragment:sX,opaque_fragment:iX,packing:oX,premultiplied_alpha_fragment:rX,project_vertex:aX,dithering_fragment:tX,dithering_pars_fragment:eX,roughnessmap_fragment:J5,roughnessmap_pars_fragment:Q5,shadowmap_pars_fragment:K5,shadowmap_pars_vertex:Z5,shadowmap_vertex:$5,shadowmask_pars_fragment:W5,skinbase_vertex:U5,skinning_pars_vertex:Y5,skinning_vertex:X5,skinnormal_vertex:q5,specularmap_fragment:H5,specularmap_pars_fragment:N5,tonemapping_fragment:E5,tonemapping_pars_fragment:G5,transmission_fragment:D5,transmission_pars_fragment:V5,uv_pars_fragment:F5,uv_pars_vertex:O5,uv_vertex:R5,worldpos_vertex:L5,background_vert:_5,background_frag:B5,backgroundCube_vert:I5,backgroundCube_frag:A5,cube_vert:M5,cube_frag:C5,depth_vert:k5,depth_frag:P5,distanceRGBA_vert:T5,distanceRGBA_frag:w5,equirect_vert:z5,equirect_frag:S5,linedashed_vert:j5,linedashed_frag:v5,meshbasic_vert:f5,meshbasic_frag:y5,meshlambert_vert:b5,meshlambert_frag:h5,meshmatcap_vert:x5,meshmatcap_frag:g5,meshnormal_vert:p5,meshnormal_frag:u5,meshphong_vert:m5,meshphong_frag:l5,meshphysical_vert:d5,meshphysical_frag:c5,meshtoon_vert:n5,meshtoon_frag:s5,points_vert:i5,points_frag:o5,shadow_vert:r5,shadow_frag:a5,sprite_vert:t5,sprite_frag:e5},p0={common:{diffuse:{value:new d0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new L8},alphaMap:{value:null},alphaMapTransform:{value:new L8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L8}},envmap:{envMap:{value:null},envMapRotation:{value:new L8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L8},normalScale:{value:new a0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new d0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new d0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L8},alphaTest:{value:0},uvTransform:{value:new L8}},sprite:{diffuse:{value:new d0(16777215)},opacity:{value:1},center:{value:new a0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L8},alphaMap:{value:null},alphaMapTransform:{value:new L8},alphaTest:{value:0}}},r9={basic:{uniforms:_9([p0.common,p0.specularmap,p0.envmap,p0.aomap,p0.lightmap,p0.fog]),vertexShader:A8.meshbasic_vert,fragmentShader:A8.meshbasic_frag},lambert:{uniforms:_9([p0.common,p0.specularmap,p0.envmap,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.fog,p0.lights,{emissive:{value:new d0(0)}}]),vertexShader:A8.meshlambert_vert,fragmentShader:A8.meshlambert_frag},phong:{uniforms:_9([p0.common,p0.specularmap,p0.envmap,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.fog,p0.lights,{emissive:{value:new d0(0)},specular:{value:new d0(1118481)},shininess:{value:30}}]),vertexShader:A8.meshphong_vert,fragmentShader:A8.meshphong_frag},standard:{uniforms:_9([p0.common,p0.envmap,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.roughnessmap,p0.metalnessmap,p0.fog,p0.lights,{emissive:{value:new d0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:A8.meshphysical_vert,fragmentShader:A8.meshphysical_frag},toon:{uniforms:_9([p0.common,p0.aomap,p0.lightmap,p0.emissivemap,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.gradientmap,p0.fog,p0.lights,{emissive:{value:new d0(0)}}]),vertexShader:A8.meshtoon_vert,fragmentShader:A8.meshtoon_frag},matcap:{uniforms:_9([p0.common,p0.bumpmap,p0.normalmap,p0.displacementmap,p0.fog,{matcap:{value:null}}]),vertexShader:A8.meshmatcap_vert,fragmentShader:A8.meshmatcap_frag},points:{uniforms:_9([p0.points,p0.fog]),vertexShader:A8.points_vert,fragmentShader:A8.points_frag},dashed:{uniforms:_9([p0.common,p0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:A8.linedashed_vert,fragmentShader:A8.linedashed_frag},depth:{uniforms:_9([p0.common,p0.displacementmap]),vertexShader:A8.depth_vert,fragmentShader:A8.depth_frag},normal:{uniforms:_9([p0.common,p0.bumpmap,p0.normalmap,p0.displacementmap,{opacity:{value:1}}]),vertexShader:A8.meshnormal_vert,fragmentShader:A8.meshnormal_frag},sprite:{uniforms:_9([p0.sprite,p0.fog]),vertexShader:A8.sprite_vert,fragmentShader:A8.sprite_frag},background:{uniforms:{uvTransform:{value:new L8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:A8.background_vert,fragmentShader:A8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L8}},vertexShader:A8.backgroundCube_vert,fragmentShader:A8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:A8.cube_vert,fragmentShader:A8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:A8.equirect_vert,fragmentShader:A8.equirect_frag},distanceRGBA:{uniforms:_9([p0.common,p0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:A8.distanceRGBA_vert,fragmentShader:A8.distanceRGBA_frag},shadow:{uniforms:_9([p0.lights,p0.fog,{color:{value:new d0(0)},opacity:{value:1}}]),vertexShader:A8.shadow_vert,fragmentShader:A8.shadow_frag}};r9.physical={uniforms:_9([r9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L8},clearcoatNormalScale:{value:new a0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L8},sheen:{value:0},sheenColor:{value:new d0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L8},transmissionSamplerSize:{value:new a0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L8},attenuationDistance:{value:0},attenuationColor:{value:new d0(0)},specularColor:{value:new d0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L8},anisotropyVector:{value:new a0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L8}}]),vertexShader:A8.meshphysical_vert,fragmentShader:A8.meshphysical_frag};var dQ={r:0,b:0,g:0},o6=new c9,Jq=new b8;function Qq(J,Q,K,Z,$,W,Y){let U=new d0(0),H=W===!0?0:1,q,N,X=null,E=0,V=null;function F(R){let I=R.isScene===!0?R.background:null;if(I&&I.isTexture)I=(R.backgroundBlurriness>0?K:Q).get(I);return I}function O(R){let I=!1,L=F(R);if(L===null)D(U,H);else if(L&&L.isColor)D(L,1),I=!0;let M=J.xr.getEnvironmentBlendMode();if(M==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(M==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||I)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function G(R,I){let L=F(I);if(L&&(L.isCubeTexture||L.mapping===Y7)){if(N===void 0)N=new z(new T0(1,1,1),new g9({name:"BackgroundCubeMaterial",uniforms:d6(r9.backgroundCube.uniforms),vertexShader:r9.backgroundCube.vertexShader,fragmentShader:r9.backgroundCube.fragmentShader,side:L9,depthTest:!1,depthWrite:!1,fog:!1})),N.geometry.deleteAttribute("normal"),N.geometry.deleteAttribute("uv"),N.onBeforeRender=function(M,P,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(N.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(N);if(o6.copy(I.backgroundRotation),o6.x*=-1,o6.y*=-1,o6.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)o6.y*=-1,o6.z*=-1;if(N.material.uniforms.envMap.value=L,N.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,N.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,N.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,N.material.uniforms.backgroundRotation.value.setFromMatrix4(Jq.makeRotationFromEuler(o6)),N.material.toneMapped=j8.getTransfer(L.colorSpace)!==m8,X!==L||E!==L.version||V!==J.toneMapping)N.material.needsUpdate=!0,X=L,E=L.version,V=J.toneMapping;N.layers.enableAll(),R.unshift(N,N.geometry,N.material,0,0,null)}else if(L&&L.isTexture){if(q===void 0)q=new z(new n9(2,2),new g9({name:"BackgroundMaterial",uniforms:d6(r9.background.uniforms),vertexShader:r9.background.vertexShader,fragmentShader:r9.background.fragmentShader,side:LJ,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(q);if(q.material.uniforms.t2D.value=L,q.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,q.material.toneMapped=j8.getTransfer(L.colorSpace)!==m8,L.matrixAutoUpdate===!0)L.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(L.matrix),X!==L||E!==L.version||V!==J.toneMapping)q.material.needsUpdate=!0,X=L,E=L.version,V=J.toneMapping;q.layers.enableAll(),R.unshift(q,q.geometry,q.material,0,0,null)}}function D(R,I){R.getRGB(dQ,BZ(J)),Z.buffers.color.setClear(dQ.r,dQ.g,dQ.b,I,Y)}function B(){if(N!==void 0)N.geometry.dispose(),N.material.dispose();if(q!==void 0)q.geometry.dispose(),q.material.dispose()}return{getClearColor:function(){return U},setClearColor:function(R,I=1){U.set(R),H=I,D(U,H)},getClearAlpha:function(){return H},setClearAlpha:function(R){H=R,D(U,H)},render:O,addToRenderList:G,dispose:B}}function Kq(J,Q){let K=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},$=E(null),W=$,Y=!1;function U(C,b,c,g,m){let a=!1,Z0=X(g,c,b);if(W!==Z0)W=Z0,q(W.object);if(a=V(C,g,c,m),a)F(C,g,c,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(a||Y){if(Y=!1,I(C,b,c,g),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function H(){return J.createVertexArray()}function q(C){return J.bindVertexArray(C)}function N(C){return J.deleteVertexArray(C)}function X(C,b,c){let g=c.wireframe===!0,m=Z[C.id];if(m===void 0)m={},Z[C.id]=m;let a=m[b.id];if(a===void 0)a={},m[b.id]=a;let Z0=a[g];if(Z0===void 0)Z0=E(H()),a[g]=Z0;return Z0}function E(C){let b=[],c=[],g=[];for(let m=0;m<K;m++)b[m]=0,c[m]=0,g[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:c,attributeDivisors:g,object:C,attributes:{},index:null}}function V(C,b,c,g){let m=W.attributes,a=b.attributes,Z0=0,N0=c.getAttributes();for(let d in N0)if(N0[d].location>=0){let M0=m[d],K8=a[d];if(K8===void 0){if(d==="instanceMatrix"&&C.instanceMatrix)K8=C.instanceMatrix;if(d==="instanceColor"&&C.instanceColor)K8=C.instanceColor}if(M0===void 0)return!0;if(M0.attribute!==K8)return!0;if(K8&&M0.data!==K8.data)return!0;Z0++}if(W.attributesNum!==Z0)return!0;if(W.index!==g)return!0;return!1}function F(C,b,c,g){let m={},a=b.attributes,Z0=0,N0=c.getAttributes();for(let d in N0)if(N0[d].location>=0){let M0=a[d];if(M0===void 0){if(d==="instanceMatrix"&&C.instanceMatrix)M0=C.instanceMatrix;if(d==="instanceColor"&&C.instanceColor)M0=C.instanceColor}let K8={};if(K8.attribute=M0,M0&&M0.data)K8.data=M0.data;m[d]=K8,Z0++}W.attributes=m,W.attributesNum=Z0,W.index=g}function O(){let C=W.newAttributes;for(let b=0,c=C.length;b<c;b++)C[b]=0}function G(C){D(C,0)}function D(C,b){let{newAttributes:c,enabledAttributes:g,attributeDivisors:m}=W;if(c[C]=1,g[C]===0)J.enableVertexAttribArray(C),g[C]=1;if(m[C]!==b)J.vertexAttribDivisor(C,b),m[C]=b}function B(){let{newAttributes:C,enabledAttributes:b}=W;for(let c=0,g=b.length;c<g;c++)if(b[c]!==C[c])J.disableVertexAttribArray(c),b[c]=0}function R(C,b,c,g,m,a,Z0){if(Z0===!0)J.vertexAttribIPointer(C,b,c,m,a);else J.vertexAttribPointer(C,b,c,g,m,a)}function I(C,b,c,g){O();let m=g.attributes,a=c.getAttributes(),Z0=b.defaultAttributeValues;for(let N0 in a){let d=a[N0];if(d.location>=0){let r=m[N0];if(r===void 0){if(N0==="instanceMatrix"&&C.instanceMatrix)r=C.instanceMatrix;if(N0==="instanceColor"&&C.instanceColor)r=C.instanceColor}if(r!==void 0){let{normalized:M0,itemSize:K8}=r,W8=Q.get(r);if(W8===void 0)continue;let{buffer:y,type:F0,bytesPerElement:u0}=W8,f0=F0===J.INT||F0===J.UNSIGNED_INT||r.gpuType===yK;if(r.isInterleavedBufferAttribute){let B0=r.data,e0=B0.stride,q8=r.offset;if(B0.isInstancedInterleavedBuffer){for(let i0=0;i0<d.locationSize;i0++)D(d.location+i0,B0.meshPerAttribute);if(C.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=B0.meshPerAttribute*B0.count}else for(let i0=0;i0<d.locationSize;i0++)G(d.location+i0);J.bindBuffer(J.ARRAY_BUFFER,y);for(let i0=0;i0<d.locationSize;i0++)R(d.location+i0,K8/d.locationSize,F0,M0,e0*u0,(q8+K8/d.locationSize*i0)*u0,f0)}else{if(r.isInstancedBufferAttribute){for(let B0=0;B0<d.locationSize;B0++)D(d.location+B0,r.meshPerAttribute);if(C.isInstancedMesh!==!0&&g._maxInstanceCount===void 0)g._maxInstanceCount=r.meshPerAttribute*r.count}else for(let B0=0;B0<d.locationSize;B0++)G(d.location+B0);J.bindBuffer(J.ARRAY_BUFFER,y);for(let B0=0;B0<d.locationSize;B0++)R(d.location+B0,K8/d.locationSize,F0,M0,K8*u0,K8/d.locationSize*B0*u0,f0)}}else if(Z0!==void 0){let M0=Z0[N0];if(M0!==void 0)switch(M0.length){case 2:J.vertexAttrib2fv(d.location,M0);break;case 3:J.vertexAttrib3fv(d.location,M0);break;case 4:J.vertexAttrib4fv(d.location,M0);break;default:J.vertexAttrib1fv(d.location,M0)}}}}B()}function L(){v();for(let C in Z){let b=Z[C];for(let c in b){let g=b[c];for(let m in g)N(g[m].object),delete g[m];delete b[c]}delete Z[C]}}function M(C){if(Z[C.id]===void 0)return;let b=Z[C.id];for(let c in b){let g=b[c];for(let m in g)N(g[m].object),delete g[m];delete b[c]}delete Z[C.id]}function P(C){for(let b in Z){let c=Z[b];if(c[C.id]===void 0)continue;let g=c[C.id];for(let m in g)N(g[m].object),delete g[m];delete c[C.id]}}function v(){if(A(),Y=!0,W===$)return;W=$,q(W.object)}function A(){$.geometry=null,$.program=null,$.wireframe=!1}return{setup:U,reset:v,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:M,releaseStatesOfProgram:P,initAttributes:O,enableAttribute:G,disableUnusedAttributes:B}}function Zq(J,Q,K){let Z;function $(q){Z=q}function W(q,N){J.drawArrays(Z,q,N),K.update(N,Z,1)}function Y(q,N,X){if(X===0)return;J.drawArraysInstanced(Z,q,N,X),K.update(N,Z,X)}function U(q,N,X){if(X===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,q,0,N,0,X);let V=0;for(let F=0;F<X;F++)V+=N[F];K.update(V,Z,1)}function H(q,N,X,E){if(X===0)return;let V=Q.get("WEBGL_multi_draw");if(V===null)for(let F=0;F<q.length;F++)Y(q[F],N[F],E[F]);else{V.multiDrawArraysInstancedWEBGL(Z,q,0,N,0,E,0,X);let F=0;for(let O=0;O<X;O++)F+=N[O]*E[O];K.update(F,Z,1)}}this.setMode=$,this.render=W,this.renderInstances=Y,this.renderMultiDraw=U,this.renderMultiDrawInstances=H}function $q(J,Q,K,Z){let $;function W(){if($!==void 0)return $;if(Q.has("EXT_texture_filter_anisotropic")===!0){let P=Q.get("EXT_texture_filter_anisotropic");$=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else $=0;return $}function Y(P){if(P!==o9&&Z.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(P){let v=P===H7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(P!==T6&&Z.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==w6&&!v)return!1;return!0}function H(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=K.precision!==void 0?K.precision:"highp",N=H(q);if(N!==q)console.warn("THREE.WebGLRenderer:",q,"not supported, using",N,"instead."),q=N;let X=K.logarithmicDepthBuffer===!0,E=K.reverseDepthBuffer===!0&&Q.has("EXT_clip_control"),V=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_TEXTURE_SIZE),G=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),R=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),L=F>0,M=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:H,textureFormatReadable:Y,textureTypeReadable:U,precision:q,logarithmicDepthBuffer:X,reverseDepthBuffer:E,maxTextures:V,maxVertexTextures:F,maxTextureSize:O,maxCubemapSize:G,maxAttributes:D,maxVertexUniforms:B,maxVaryings:R,maxFragmentUniforms:I,vertexTextures:L,maxSamples:M}}function Wq(J){let Q=this,K=null,Z=0,$=!1,W=!1,Y=new U6,U=new L8,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(X,E){let V=X.length!==0||E||Z!==0||$;return $=E,Z=X.length,V},this.beginShadows=function(){W=!0,N(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(X,E){K=N(X,E,0)},this.setState=function(X,E,V){let{clippingPlanes:F,clipIntersection:O,clipShadows:G}=X,D=J.get(X);if(!$||F===null||F.length===0||W&&!G)if(W)N(null);else q();else{let B=W?0:Z,R=B*4,I=D.clippingState||null;H.value=I,I=N(F,E,R,V);for(let L=0;L!==R;++L)I[L]=K[L];D.clippingState=I,this.numIntersection=O?this.numPlanes:0,this.numPlanes+=B}};function q(){if(H.value!==K)H.value=K,H.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function N(X,E,V,F){let O=X!==null?X.length:0,G=null;if(O!==0){if(G=H.value,F!==!0||G===null){let D=V+O*4,B=E.matrixWorldInverse;if(U.getNormalMatrix(B),G===null||G.length<D)G=new Float32Array(D);for(let R=0,I=V;R!==O;++R,I+=4)Y.copy(X[R]).applyMatrix4(B,U),Y.normal.toArray(G,I),G[I+3]=Y.constant}H.value=G,H.needsUpdate=!0}return Q.numPlanes=O,Q.numIntersection=0,G}}function Uq(J){let Q=new WeakMap;function K(Y,U){if(U===GQ)Y.mapping=BJ;else if(U===DQ)Y.mapping=p6;return Y}function Z(Y){if(Y&&Y.isTexture){let U=Y.mapping;if(U===GQ||U===DQ)if(Q.has(Y)){let H=Q.get(Y).texture;return K(H,Y.mapping)}else{let H=Y.image;if(H&&H.height>0){let q=new AZ(H.height);return q.fromEquirectangularTexture(J,Y),Q.set(Y,q),Y.addEventListener("dispose",$),K(q.texture,Y.mapping)}else return null}}return Y}function $(Y){let U=Y.target;U.removeEventListener("dispose",$);let H=Q.get(U);if(H!==void 0)Q.delete(U),H.dispose()}function W(){Q=new WeakMap}return{get:Z,dispose:W}}var vJ=4,XU=[0.125,0.215,0.35,0.446,0.526,0.582],t6=20,oZ=new pQ,qU=new d0,rZ=null,aZ=0,tZ=0,eZ=!1,a6=(1+Math.sqrt(5))/2,jJ=1/a6,HU=[new w(-a6,jJ,0),new w(a6,jJ,0),new w(-jJ,0,a6),new w(jJ,0,a6),new w(0,a6,-jJ),new w(0,a6,jJ),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class Q${constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,K=0.1,Z=100){rZ=this._renderer.getRenderTarget(),aZ=this._renderer.getActiveCubeFace(),tZ=this._renderer.getActiveMipmapLevel(),eZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let $=this._allocateTargets();if($.depthBuffer=!0,this._sceneToCubeUV(J,K,Z,$),Q>0)this._blur($,0,0,Q);return this._applyPMREM($),this._cleanup($),$}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=GU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=EU(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(rZ,aZ,tZ),this._renderer.xr.enabled=eZ,J.scissorTest=!1,cQ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===BJ||J.mapping===p6)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);rZ=this._renderer.getRenderTarget(),aZ=this._renderer.getActiveCubeFace(),tZ=this._renderer.getActiveMipmapLevel(),eZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let K=Q||this._allocateTargets();return this._textureToCubeUV(J,K),this._applyPMREM(K),this._cleanup(K),K}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,K={magFilter:u6,minFilter:u6,generateMipmaps:!1,type:H7,format:o9,colorSpace:E7,depthBuffer:!1},Z=NU(J,Q,K);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=NU(J,Q,K);let{_lodMax:$}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yq($)),this._blurMaterial=Xq($,J,Q)}return Z}_compileMaterial(J){let Q=new z(this._lodPlanes[0],J);this._renderer.compile(Q,oZ)}_sceneToCubeUV(J,Q,K,Z){let Y=new R9(90,1,Q,K),U=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],q=this._renderer,N=q.autoClear,X=q.toneMapping;q.getClearColor(qU),q.toneMapping=X6,q.autoClear=!1;let E=new _8({name:"PMREM.Background",side:L9,depthWrite:!1,depthTest:!1}),V=new z(new T0,E),F=!1,O=J.background;if(O){if(O.isColor)E.color.copy(O),J.background=null,F=!0}else E.color.copy(qU),F=!0;for(let G=0;G<6;G++){let D=G%3;if(D===0)Y.up.set(0,U[G],0),Y.lookAt(H[G],0,0);else if(D===1)Y.up.set(0,0,U[G]),Y.lookAt(0,H[G],0);else Y.up.set(0,U[G],0),Y.lookAt(0,0,H[G]);let B=this._cubeSize;if(cQ(Z,D*B,G>2?B:0,B,B),q.setRenderTarget(Z),F)q.render(V,Y);q.render(J,Y)}V.geometry.dispose(),V.material.dispose(),q.toneMapping=X,q.autoClear=N,J.background=O}_textureToCubeUV(J,Q){let K=this._renderer,Z=J.mapping===BJ||J.mapping===p6;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=GU();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=EU();let $=Z?this._cubemapMaterial:this._equirectMaterial,W=new z(this._lodPlanes[0],$),Y=$.uniforms;Y.envMap.value=J;let U=this._cubeSize;cQ(Q,0,0,3*U,2*U),K.setRenderTarget(Q),K.render(W,oZ)}_applyPMREM(J){let Q=this._renderer,K=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let $=1;$<Z;$++){let W=Math.sqrt(this._sigmas[$]*this._sigmas[$]-this._sigmas[$-1]*this._sigmas[$-1]),Y=HU[(Z-$-1)%HU.length];this._blur(J,$-1,$,W,Y)}Q.autoClear=K}_blur(J,Q,K,Z,$){let W=this._pingPongRenderTarget;this._halfBlur(J,W,Q,K,Z,"latitudinal",$),this._halfBlur(W,J,K,K,Z,"longitudinal",$)}_halfBlur(J,Q,K,Z,$,W,Y){let U=this._renderer,H=this._blurMaterial;if(W!=="latitudinal"&&W!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let q=3,N=new z(this._lodPlanes[Z],H),X=H.uniforms,E=this._sizeLods[K]-1,V=isFinite($)?Math.PI/(2*E):2*Math.PI/(2*t6-1),F=$/V,O=isFinite($)?1+Math.floor(q*F):t6;if(O>t6)console.warn(`sigmaRadians, ${$}, is too large and will clip, as it requested ${O} samples when the maximum is set to ${t6}`);let G=[],D=0;for(let M=0;M<t6;++M){let P=M/F,v=Math.exp(-P*P/2);if(G.push(v),M===0)D+=v;else if(M<O)D+=2*v}for(let M=0;M<G.length;M++)G[M]=G[M]/D;if(X.envMap.value=J.texture,X.samples.value=O,X.weights.value=G,X.latitudinal.value=W==="latitudinal",Y)X.poleAxis.value=Y;let{_lodMax:B}=this;X.dTheta.value=V,X.mipInt.value=B-K;let R=this._sizeLods[Z],I=3*R*(Z>B-vJ?Z-B+vJ:0),L=4*(this._cubeSize-R);cQ(Q,I,L,3*R,2*R),U.setRenderTarget(Q),U.render(N,oZ)}}function Yq(J){let Q=[],K=[],Z=[],$=J,W=J-vJ+1+XU.length;for(let Y=0;Y<W;Y++){let U=Math.pow(2,$);K.push(U);let H=1/U;if(Y>J-vJ)H=XU[Y-J+vJ-1];else if(Y===0)H=0;Z.push(H);let q=1/(U-2),N=-q,X=1+q,E=[N,N,X,N,X,X,N,N,X,X,N,X],V=6,F=6,O=3,G=2,D=1,B=new Float32Array(O*F*V),R=new Float32Array(G*F*V),I=new Float32Array(D*F*V);for(let M=0;M<V;M++){let P=M%3*2/3-1,v=M>2?0:-1,A=[P,v,0,P+0.6666666666666666,v,0,P+0.6666666666666666,v+1,0,P,v,0,P+0.6666666666666666,v+1,0,P,v+1,0];B.set(A,O*F*M),R.set(E,G*F*M);let C=[M,M,M,M,M,M];I.set(C,D*F*M)}let L=new i8;if(L.setAttribute("position",new N9(B,O)),L.setAttribute("uv",new N9(R,G)),L.setAttribute("faceIndex",new N9(I,D)),Q.push(L),$>vJ)$--}return{lodPlanes:Q,sizeLods:K,sigmas:Z}}function NU(J,Q,K){let Z=new q6(J,Q,K);return Z.texture.mapping=Y7,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function cQ(J,Q,K,Z,$){J.viewport.set(Q,K,Z,$),J.scissor.set(Q,K,Z,$)}function Xq(J,Q,K){let Z=new Float32Array(t6),$=new w(0,1,0);return new g9({name:"SphericalGaussianBlur",defines:{n:t6,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/K,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:$}},vertexShader:Z$(),fragmentShader:`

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
		`,blending:P6,depthTest:!1,depthWrite:!1})}function EU(){return new g9({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Z$(),fragmentShader:`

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
		`,blending:P6,depthTest:!1,depthWrite:!1})}function GU(){return new g9({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Z$(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:P6,depthTest:!1,depthWrite:!1})}function Z$(){return`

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
	`}function qq(J){let Q=new WeakMap,K=null;function Z(U){if(U&&U.isTexture){let H=U.mapping,q=H===GQ||H===DQ,N=H===BJ||H===p6;if(q||N){let X=Q.get(U),E=X!==void 0?X.texture.pmremVersion:0;if(U.isRenderTargetTexture&&U.pmremVersion!==E){if(K===null)K=new Q$(J);return X=q?K.fromEquirectangular(U,X):K.fromCubemap(U,X),X.texture.pmremVersion=U.pmremVersion,Q.set(U,X),X.texture}else if(X!==void 0)return X.texture;else{let V=U.image;if(q&&V&&V.height>0||N&&V&&$(V)){if(K===null)K=new Q$(J);return X=q?K.fromEquirectangular(U):K.fromCubemap(U),X.texture.pmremVersion=U.pmremVersion,Q.set(U,X),U.addEventListener("dispose",W),X.texture}else return null}}}return U}function $(U){let H=0,q=6;for(let N=0;N<q;N++)if(U[N]!==void 0)H++;return H===q}function W(U){let H=U.target;H.removeEventListener("dispose",W);let q=Q.get(H);if(q!==void 0)Q.delete(H),q.dispose()}function Y(){if(Q=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:Y}}function Hq(J){let Q={};function K(Z){if(Q[Z]!==void 0)return Q[Z];let $;switch(Z){case"WEBGL_depth_texture":$=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":$=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":$=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":$=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:$=J.getExtension(Z)}return Q[Z]=$,$}return{has:function(Z){return K(Z)!==null},init:function(){K("EXT_color_buffer_float"),K("WEBGL_clip_cull_distance"),K("OES_texture_float_linear"),K("EXT_color_buffer_half_float"),K("WEBGL_multisampled_render_to_texture"),K("WEBGL_render_shared_exponent")},get:function(Z){let $=K(Z);if($===null)l6("THREE.WebGLRenderer: "+Z+" extension not supported.");return $}}}function Nq(J,Q,K,Z){let $={},W=new WeakMap;function Y(X){let E=X.target;if(E.index!==null)Q.remove(E.index);for(let F in E.attributes)Q.remove(E.attributes[F]);E.removeEventListener("dispose",Y),delete $[E.id];let V=W.get(E);if(V)Q.remove(V),W.delete(E);if(Z.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0)delete E._maxInstanceCount;K.memory.geometries--}function U(X,E){if($[E.id]===!0)return E;return E.addEventListener("dispose",Y),$[E.id]=!0,K.memory.geometries++,E}function H(X){let E=X.attributes;for(let V in E)Q.update(E[V],J.ARRAY_BUFFER)}function q(X){let E=[],V=X.index,F=X.attributes.position,O=0;if(V!==null){let B=V.array;O=V.version;for(let R=0,I=B.length;R<I;R+=3){let L=B[R+0],M=B[R+1],P=B[R+2];E.push(L,M,M,P,P,L)}}else if(F!==void 0){let B=F.array;O=F.version;for(let R=0,I=B.length/3-1;R<I;R+=3){let L=R+0,M=R+1,P=R+2;E.push(L,M,M,P,P,L)}}else return;let G=new((OZ(E))?kQ:CQ)(E,1);G.version=O;let D=W.get(X);if(D)Q.remove(D);W.set(X,G)}function N(X){let E=W.get(X);if(E){let V=X.index;if(V!==null){if(E.version<V.version)q(X)}}else q(X);return W.get(X)}return{get:U,update:H,getWireframeAttribute:N}}function Eq(J,Q,K){let Z;function $(E){Z=E}let W,Y;function U(E){W=E.type,Y=E.bytesPerElement}function H(E,V){J.drawElements(Z,V,W,E*Y),K.update(V,Z,1)}function q(E,V,F){if(F===0)return;J.drawElementsInstanced(Z,V,W,E*Y,F),K.update(V,Z,F)}function N(E,V,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,V,0,W,E,0,F);let G=0;for(let D=0;D<F;D++)G+=V[D];K.update(G,Z,1)}function X(E,V,F,O){if(F===0)return;let G=Q.get("WEBGL_multi_draw");if(G===null)for(let D=0;D<E.length;D++)q(E[D]/Y,V[D],O[D]);else{G.multiDrawElementsInstancedWEBGL(Z,V,0,W,E,0,O,0,F);let D=0;for(let B=0;B<F;B++)D+=V[B]*O[B];K.update(D,Z,1)}}this.setMode=$,this.setIndex=U,this.render=H,this.renderInstances=q,this.renderMultiDraw=N,this.renderMultiDrawInstances=X}function Gq(J){let Q={geometries:0,textures:0},K={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,Y,U){switch(K.calls++,Y){case J.TRIANGLES:K.triangles+=U*(W/3);break;case J.LINES:K.lines+=U*(W/2);break;case J.LINE_STRIP:K.lines+=U*(W-1);break;case J.LINE_LOOP:K.lines+=U*W;break;case J.POINTS:K.points+=U*W;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function $(){K.calls=0,K.triangles=0,K.points=0,K.lines=0}return{memory:Q,render:K,programs:null,autoReset:!0,reset:$,update:Z}}function Dq(J,Q,K){let Z=new WeakMap,$=new g8;function W(Y,U,H){let q=Y.morphTargetInfluences,N=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,X=N!==void 0?N.length:0,E=Z.get(U);if(E===void 0||E.count!==X){let A=function(){P.dispose(),Z.delete(U),U.removeEventListener("dispose",A)};if(E!==void 0)E.texture.dispose();let V=U.morphAttributes.position!==void 0,F=U.morphAttributes.normal!==void 0,O=U.morphAttributes.color!==void 0,G=U.morphAttributes.position||[],D=U.morphAttributes.normal||[],B=U.morphAttributes.color||[],R=0;if(V===!0)R=1;if(F===!0)R=2;if(O===!0)R=3;let I=U.attributes.position.count*R,L=1;if(I>Q.maxTextureSize)L=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let M=new Float32Array(I*L*4*X),P=new AQ(M,I,L,X);P.type=w6,P.needsUpdate=!0;let v=R*4;for(let C=0;C<X;C++){let b=G[C],c=D[C],g=B[C],m=I*L*4*C;for(let a=0;a<b.count;a++){let Z0=a*v;if(V===!0)$.fromBufferAttribute(b,a),M[m+Z0+0]=$.x,M[m+Z0+1]=$.y,M[m+Z0+2]=$.z,M[m+Z0+3]=0;if(F===!0)$.fromBufferAttribute(c,a),M[m+Z0+4]=$.x,M[m+Z0+5]=$.y,M[m+Z0+6]=$.z,M[m+Z0+7]=0;if(O===!0)$.fromBufferAttribute(g,a),M[m+Z0+8]=$.x,M[m+Z0+9]=$.y,M[m+Z0+10]=$.z,M[m+Z0+11]=g.itemSize===4?$.w:1}}E={count:X,texture:P,size:new a0(I,L)},Z.set(U,E),U.addEventListener("dispose",A)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",Y.morphTexture,K);else{let V=0;for(let O=0;O<q.length;O++)V+=q[O];let F=U.morphTargetsRelative?1:1-V;H.getUniforms().setValue(J,"morphTargetBaseInfluence",F),H.getUniforms().setValue(J,"morphTargetInfluences",q)}H.getUniforms().setValue(J,"morphTargetsTexture",E.texture,K),H.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:W}}function Vq(J,Q,K,Z){let $=new WeakMap;function W(H){let q=Z.render.frame,N=H.geometry,X=Q.get(H,N);if($.get(X)!==q)Q.update(X),$.set(X,q);if(H.isInstancedMesh){if(H.hasEventListener("dispose",U)===!1)H.addEventListener("dispose",U);if($.get(H)!==q){if(K.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)K.update(H.instanceColor,J.ARRAY_BUFFER);$.set(H,q)}}if(H.isSkinnedMesh){let E=H.skeleton;if($.get(E)!==q)E.update(),$.set(E,q)}return X}function Y(){$=new WeakMap}function U(H){let q=H.target;if(q.removeEventListener("dispose",U),K.remove(q.instanceMatrix),q.instanceColor!==null)K.remove(q.instanceColor)}return{update:W,dispose:Y}}var jU=new D9,DU=new SQ(1,1),vU=new AQ,fU=new _Z,yU=new TQ,VU=[],FU=[],OU=new Float32Array(16),RU=new Float32Array(9),LU=new Float32Array(4);function fJ(J,Q,K){let Z=J[0];if(Z<=0||Z>0)return J;let $=Q*K,W=VU[$];if(W===void 0)W=new Float32Array($),VU[$]=W;if(Q!==0){Z.toArray(W,0);for(let Y=1,U=0;Y!==Q;++Y)U+=K,J[Y].toArray(W,U)}return W}function W9(J,Q){if(J.length!==Q.length)return!1;for(let K=0,Z=J.length;K<Z;K++)if(J[K]!==Q[K])return!1;return!0}function U9(J,Q){for(let K=0,Z=Q.length;K<Z;K++)J[K]=Q[K]}function iQ(J,Q){let K=FU[Q];if(K===void 0)K=new Int32Array(Q),FU[Q]=K;for(let Z=0;Z!==Q;++Z)K[Z]=J.allocateTextureUnit();return K}function Fq(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1f(this.addr,Q),K[0]=Q}function Oq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(W9(K,Q))return;J.uniform2fv(this.addr,Q),U9(K,Q)}}function Rq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else if(Q.r!==void 0){if(K[0]!==Q.r||K[1]!==Q.g||K[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),K[0]=Q.r,K[1]=Q.g,K[2]=Q.b}else{if(W9(K,Q))return;J.uniform3fv(this.addr,Q),U9(K,Q)}}function Lq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(W9(K,Q))return;J.uniform4fv(this.addr,Q),U9(K,Q)}}function _q(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(W9(K,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),U9(K,Q)}else{if(W9(K,Z))return;LU.set(Z),J.uniformMatrix2fv(this.addr,!1,LU),U9(K,Z)}}function Bq(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(W9(K,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),U9(K,Q)}else{if(W9(K,Z))return;RU.set(Z),J.uniformMatrix3fv(this.addr,!1,RU),U9(K,Z)}}function Iq(J,Q){let K=this.cache,Z=Q.elements;if(Z===void 0){if(W9(K,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),U9(K,Q)}else{if(W9(K,Z))return;OU.set(Z),J.uniformMatrix4fv(this.addr,!1,OU),U9(K,Z)}}function Aq(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1i(this.addr,Q),K[0]=Q}function Mq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(W9(K,Q))return;J.uniform2iv(this.addr,Q),U9(K,Q)}}function Cq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(W9(K,Q))return;J.uniform3iv(this.addr,Q),U9(K,Q)}}function kq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(W9(K,Q))return;J.uniform4iv(this.addr,Q),U9(K,Q)}}function Pq(J,Q){let K=this.cache;if(K[0]===Q)return;J.uniform1ui(this.addr,Q),K[0]=Q}function Tq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),K[0]=Q.x,K[1]=Q.y}else{if(W9(K,Q))return;J.uniform2uiv(this.addr,Q),U9(K,Q)}}function wq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z}else{if(W9(K,Q))return;J.uniform3uiv(this.addr,Q),U9(K,Q)}}function zq(J,Q){let K=this.cache;if(Q.x!==void 0){if(K[0]!==Q.x||K[1]!==Q.y||K[2]!==Q.z||K[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),K[0]=Q.x,K[1]=Q.y,K[2]=Q.z,K[3]=Q.w}else{if(W9(K,Q))return;J.uniform4uiv(this.addr,Q),U9(K,Q)}}function Sq(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;let W;if(this.type===J.SAMPLER_2D_SHADOW)DU.compareFunction=DZ,W=DU;else W=jU;K.setTexture2D(Q||W,$)}function jq(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTexture3D(Q||fU,$)}function vq(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTextureCube(Q||yU,$)}function fq(J,Q,K){let Z=this.cache,$=K.allocateTextureUnit();if(Z[0]!==$)J.uniform1i(this.addr,$),Z[0]=$;K.setTexture2DArray(Q||vU,$)}function yq(J){switch(J){case 5126:return Fq;case 35664:return Oq;case 35665:return Rq;case 35666:return Lq;case 35674:return _q;case 35675:return Bq;case 35676:return Iq;case 5124:case 35670:return Aq;case 35667:case 35671:return Mq;case 35668:case 35672:return Cq;case 35669:case 35673:return kq;case 5125:return Pq;case 36294:return Tq;case 36295:return wq;case 36296:return zq;case 35678:case 36198:case 36298:case 36306:case 35682:return Sq;case 35679:case 36299:case 36307:return jq;case 35680:case 36300:case 36308:case 36293:return vq;case 36289:case 36303:case 36311:case 36292:return fq}}function bq(J,Q){J.uniform1fv(this.addr,Q)}function hq(J,Q){let K=fJ(Q,this.size,2);J.uniform2fv(this.addr,K)}function xq(J,Q){let K=fJ(Q,this.size,3);J.uniform3fv(this.addr,K)}function gq(J,Q){let K=fJ(Q,this.size,4);J.uniform4fv(this.addr,K)}function pq(J,Q){let K=fJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,K)}function uq(J,Q){let K=fJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,K)}function mq(J,Q){let K=fJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,K)}function lq(J,Q){J.uniform1iv(this.addr,Q)}function dq(J,Q){J.uniform2iv(this.addr,Q)}function cq(J,Q){J.uniform3iv(this.addr,Q)}function nq(J,Q){J.uniform4iv(this.addr,Q)}function sq(J,Q){J.uniform1uiv(this.addr,Q)}function iq(J,Q){J.uniform2uiv(this.addr,Q)}function oq(J,Q){J.uniform3uiv(this.addr,Q)}function rq(J,Q){J.uniform4uiv(this.addr,Q)}function aq(J,Q,K){let Z=this.cache,$=Q.length,W=iQ(K,$);if(!W9(Z,W))J.uniform1iv(this.addr,W),U9(Z,W);for(let Y=0;Y!==$;++Y)K.setTexture2D(Q[Y]||jU,W[Y])}function tq(J,Q,K){let Z=this.cache,$=Q.length,W=iQ(K,$);if(!W9(Z,W))J.uniform1iv(this.addr,W),U9(Z,W);for(let Y=0;Y!==$;++Y)K.setTexture3D(Q[Y]||fU,W[Y])}function eq(J,Q,K){let Z=this.cache,$=Q.length,W=iQ(K,$);if(!W9(Z,W))J.uniform1iv(this.addr,W),U9(Z,W);for(let Y=0;Y!==$;++Y)K.setTextureCube(Q[Y]||yU,W[Y])}function JH(J,Q,K){let Z=this.cache,$=Q.length,W=iQ(K,$);if(!W9(Z,W))J.uniform1iv(this.addr,W),U9(Z,W);for(let Y=0;Y!==$;++Y)K.setTexture2DArray(Q[Y]||vU,W[Y])}function QH(J){switch(J){case 5126:return bq;case 35664:return hq;case 35665:return xq;case 35666:return gq;case 35674:return pq;case 35675:return uq;case 35676:return mq;case 5124:case 35670:return lq;case 35667:case 35671:return dq;case 35668:case 35672:return cq;case 35669:case 35673:return nq;case 5125:return sq;case 36294:return iq;case 36295:return oq;case 36296:return rq;case 35678:case 36198:case 36298:case 36306:case 35682:return aq;case 35679:case 36299:case 36307:return tq;case 35680:case 36300:case 36308:case 36293:return eq;case 36289:case 36303:case 36311:case 36292:return JH}}class bU{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.setValue=yq(Q.type)}}class hU{constructor(J,Q,K){this.id=J,this.addr=K,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=QH(Q.type)}}class xU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,K){let Z=this.seq;for(let $=0,W=Z.length;$!==W;++$){let Y=Z[$];Y.setValue(J,Q[Y.id],K)}}}var J$=/(\w+)(\])?(\[|\.)?/g;function _U(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function KH(J,Q,K){let Z=J.name,$=Z.length;J$.lastIndex=0;while(!0){let W=J$.exec(Z),Y=J$.lastIndex,U=W[1],H=W[2]==="]",q=W[3];if(H)U=U|0;if(q===void 0||q==="["&&Y+2===$){_U(K,q===void 0?new bU(U,J,Q):new hU(U,J,Q));break}else{let X=K.map[U];if(X===void 0)X=new xU(U),_U(K,X);K=X}}}class B7{constructor(J,Q){this.seq=[],this.map={};let K=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<K;++Z){let $=J.getActiveUniform(Q,Z),W=J.getUniformLocation(Q,$.name);KH($,W,this)}}setValue(J,Q,K,Z){let $=this.map[Q];if($!==void 0)$.setValue(J,K,Z)}setOptional(J,Q,K){let Z=Q[K];if(Z!==void 0)this.setValue(J,K,Z)}static upload(J,Q,K,Z){for(let $=0,W=Q.length;$!==W;++$){let Y=Q[$],U=K[Y.id];if(U.needsUpdate!==!1)Y.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let K=[];for(let Z=0,$=J.length;Z!==$;++Z){let W=J[Z];if(W.id in Q)K.push(W)}return K}}function BU(J,Q,K){let Z=J.createShader(Q);return J.shaderSource(Z,K),J.compileShader(Z),Z}var ZH=37297,$H=0;function WH(J,Q){let K=J.split(`
`),Z=[],$=Math.max(Q-6,0),W=Math.min(Q+6,K.length);for(let Y=$;Y<W;Y++){let U=Y+1;Z.push(`${U===Q?">":" "} ${U}: ${K[Y]}`)}return Z.join(`
`)}var IU=new L8;function UH(J){j8._getMatrix(IU,j8.workingColorSpace,J);let Q=`mat3( ${IU.elements.map((K)=>K.toFixed(4))} )`;switch(j8.getTransfer(J)){case GZ:return[Q,"LinearTransferOETF"];case m8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function AU(J,Q,K){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),$=J.getShaderInfoLog(Q).trim();if(Z&&$==="")return"";let W=/ERROR: 0:(\d+)/.exec($);if(W){let Y=parseInt(W[1]);return K.toUpperCase()+`

`+$+`

`+WH(J.getShaderSource(Q),Y)}else return $}function YH(J,Q){let K=UH(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${K[1]}( vec4( value.rgb * ${K[0]}, value.a ) );`,"}"].join(`
`)}function XH(J,Q){let K;switch(Q){case IW:K="Linear";break;case AW:K="Reinhard";break;case MW:K="Cineon";break;case EQ:K="ACESFilmic";break;case kW:K="AgX";break;case PW:K="Neutral";break;case CW:K="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),K="Linear"}return"vec3 "+J+"( vec3 color ) { return "+K+"ToneMapping( color ); }"}var nQ=new w;function qH(){j8.getLuminanceCoefficients(nQ);let J=nQ.x.toFixed(4),Q=nQ.y.toFixed(4),K=nQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${K} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function HH(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_7).join(`
`)}function NH(J){let Q=[];for(let K in J){let Z=J[K];if(Z===!1)continue;Q.push("#define "+K+" "+Z)}return Q.join(`
`)}function EH(J,Q){let K={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let $=0;$<Z;$++){let W=J.getActiveAttrib(Q,$),Y=W.name,U=1;if(W.type===J.FLOAT_MAT2)U=2;if(W.type===J.FLOAT_MAT3)U=3;if(W.type===J.FLOAT_MAT4)U=4;K[Y]={type:W.type,location:J.getAttribLocation(Q,Y),locationSize:U}}return K}function _7(J){return J!==""}function MU(J,Q){let K=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,K).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function CU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var GH=/^[ \t]*#include +<([\w\d./]+)>/gm;function K$(J){return J.replace(GH,VH)}var DH=new Map;function VH(J,Q){let K=A8[Q];if(K===void 0){let Z=DH.get(Q);if(Z!==void 0)K=A8[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw new Error("Can not resolve #include <"+Q+">")}return K$(K)}var FH=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kU(J){return J.replace(FH,OH)}function OH(J,Q,K,Z){let $="";for(let W=parseInt(Q);W<parseInt(K);W++)$+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return $}function PU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function RH(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===SK)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===$Q)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===i9)Q="SHADOWMAP_TYPE_VSM";return Q}function LH(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case BJ:case p6:Q="ENVMAP_TYPE_CUBE";break;case Y7:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function _H(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case p6:Q="ENVMAP_MODE_REFRACTION";break}return Q}function BH(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case LW:Q="ENVMAP_BLENDING_MULTIPLY";break;case _W:Q="ENVMAP_BLENDING_MIX";break;case BW:Q="ENVMAP_BLENDING_ADD";break}return Q}function IH(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let K=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:Z,maxMip:K}}function AH(J,Q,K,Z){let $=J.getContext(),W=K.defines,Y=K.vertexShader,U=K.fragmentShader,H=RH(K),q=LH(K),N=_H(K),X=BH(K),E=IH(K),V=HH(K),F=NH(W),O=$.createProgram(),G,D,B=K.glslVersion?"#version "+K.glslVersion+`
`:"";if(K.isRawShaderMaterial){if(G=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F].filter(_7).join(`
`),G.length>0)G+=`
`;if(D=["#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F].filter(_7).join(`
`),D.length>0)D+=`
`}else G=[PU(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F,K.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",K.batching?"#define USE_BATCHING":"",K.batchingColor?"#define USE_BATCHING_COLOR":"",K.instancing?"#define USE_INSTANCING":"",K.instancingColor?"#define USE_INSTANCING_COLOR":"",K.instancingMorph?"#define USE_INSTANCING_MORPH":"",K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.map?"#define USE_MAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+N:"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.displacementMap?"#define USE_DISPLACEMENTMAP":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.mapUv?"#define MAP_UV "+K.mapUv:"",K.alphaMapUv?"#define ALPHAMAP_UV "+K.alphaMapUv:"",K.lightMapUv?"#define LIGHTMAP_UV "+K.lightMapUv:"",K.aoMapUv?"#define AOMAP_UV "+K.aoMapUv:"",K.emissiveMapUv?"#define EMISSIVEMAP_UV "+K.emissiveMapUv:"",K.bumpMapUv?"#define BUMPMAP_UV "+K.bumpMapUv:"",K.normalMapUv?"#define NORMALMAP_UV "+K.normalMapUv:"",K.displacementMapUv?"#define DISPLACEMENTMAP_UV "+K.displacementMapUv:"",K.metalnessMapUv?"#define METALNESSMAP_UV "+K.metalnessMapUv:"",K.roughnessMapUv?"#define ROUGHNESSMAP_UV "+K.roughnessMapUv:"",K.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+K.anisotropyMapUv:"",K.clearcoatMapUv?"#define CLEARCOATMAP_UV "+K.clearcoatMapUv:"",K.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+K.clearcoatNormalMapUv:"",K.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+K.clearcoatRoughnessMapUv:"",K.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+K.iridescenceMapUv:"",K.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+K.iridescenceThicknessMapUv:"",K.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+K.sheenColorMapUv:"",K.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+K.sheenRoughnessMapUv:"",K.specularMapUv?"#define SPECULARMAP_UV "+K.specularMapUv:"",K.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+K.specularColorMapUv:"",K.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+K.specularIntensityMapUv:"",K.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+K.transmissionMapUv:"",K.thicknessMapUv?"#define THICKNESSMAP_UV "+K.thicknessMapUv:"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexColors?"#define USE_COLOR":"",K.vertexAlphas?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.flatShading?"#define FLAT_SHADED":"",K.skinning?"#define USE_SKINNING":"",K.morphTargets?"#define USE_MORPHTARGETS":"",K.morphNormals&&K.flatShading===!1?"#define USE_MORPHNORMALS":"",K.morphColors?"#define USE_MORPHCOLORS":"",K.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+K.morphTextureStride:"",K.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+K.morphTargetsCount:"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+H:"",K.sizeAttenuation?"#define USE_SIZEATTENUATION":"",K.numLightProbes>0?"#define USE_LIGHT_PROBES":"",K.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",K.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(_7).join(`
`),D=[PU(K),"#define SHADER_TYPE "+K.shaderType,"#define SHADER_NAME "+K.shaderName,F,K.useFog&&K.fog?"#define USE_FOG":"",K.useFog&&K.fogExp2?"#define FOG_EXP2":"",K.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",K.map?"#define USE_MAP":"",K.matcap?"#define USE_MATCAP":"",K.envMap?"#define USE_ENVMAP":"",K.envMap?"#define "+q:"",K.envMap?"#define "+N:"",K.envMap?"#define "+X:"",E?"#define CUBEUV_TEXEL_WIDTH "+E.texelWidth:"",E?"#define CUBEUV_TEXEL_HEIGHT "+E.texelHeight:"",E?"#define CUBEUV_MAX_MIP "+E.maxMip+".0":"",K.lightMap?"#define USE_LIGHTMAP":"",K.aoMap?"#define USE_AOMAP":"",K.bumpMap?"#define USE_BUMPMAP":"",K.normalMap?"#define USE_NORMALMAP":"",K.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",K.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",K.emissiveMap?"#define USE_EMISSIVEMAP":"",K.anisotropy?"#define USE_ANISOTROPY":"",K.anisotropyMap?"#define USE_ANISOTROPYMAP":"",K.clearcoat?"#define USE_CLEARCOAT":"",K.clearcoatMap?"#define USE_CLEARCOATMAP":"",K.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",K.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",K.dispersion?"#define USE_DISPERSION":"",K.iridescence?"#define USE_IRIDESCENCE":"",K.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",K.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",K.specularMap?"#define USE_SPECULARMAP":"",K.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",K.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",K.roughnessMap?"#define USE_ROUGHNESSMAP":"",K.metalnessMap?"#define USE_METALNESSMAP":"",K.alphaMap?"#define USE_ALPHAMAP":"",K.alphaTest?"#define USE_ALPHATEST":"",K.alphaHash?"#define USE_ALPHAHASH":"",K.sheen?"#define USE_SHEEN":"",K.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",K.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",K.transmission?"#define USE_TRANSMISSION":"",K.transmissionMap?"#define USE_TRANSMISSIONMAP":"",K.thicknessMap?"#define USE_THICKNESSMAP":"",K.vertexTangents&&K.flatShading===!1?"#define USE_TANGENT":"",K.vertexColors||K.instancingColor||K.batchingColor?"#define USE_COLOR":"",K.vertexAlphas?"#define USE_COLOR_ALPHA":"",K.vertexUv1s?"#define USE_UV1":"",K.vertexUv2s?"#define USE_UV2":"",K.vertexUv3s?"#define USE_UV3":"",K.pointsUvs?"#define USE_POINTS_UV":"",K.gradientMap?"#define USE_GRADIENTMAP":"",K.flatShading?"#define FLAT_SHADED":"",K.doubleSided?"#define DOUBLE_SIDED":"",K.flipSided?"#define FLIP_SIDED":"",K.shadowMapEnabled?"#define USE_SHADOWMAP":"",K.shadowMapEnabled?"#define "+H:"",K.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",K.numLightProbes>0?"#define USE_LIGHT_PROBES":"",K.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",K.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",K.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",K.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",K.toneMapping!==X6?"#define TONE_MAPPING":"",K.toneMapping!==X6?A8.tonemapping_pars_fragment:"",K.toneMapping!==X6?XH("toneMapping",K.toneMapping):"",K.dithering?"#define DITHERING":"",K.opaque?"#define OPAQUE":"",A8.colorspace_pars_fragment,YH("linearToOutputTexel",K.outputColorSpace),qH(),K.useDepthPacking?"#define DEPTH_PACKING "+K.depthPacking:"",`
`].filter(_7).join(`
`);if(Y=K$(Y),Y=MU(Y,K),Y=CU(Y,K),U=K$(U),U=MU(U,K),U=CU(U,K),Y=kU(Y),U=kU(U),K.isRawShaderMaterial!==!0)B=`#version 300 es
`,G=[V,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+G,D=["#define varying in",K.glslVersion===VZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",K.glslVersion===VZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let R=B+G+Y,I=B+D+U,L=BU($,$.VERTEX_SHADER,R),M=BU($,$.FRAGMENT_SHADER,I);if($.attachShader(O,L),$.attachShader(O,M),K.index0AttributeName!==void 0)$.bindAttribLocation(O,0,K.index0AttributeName);else if(K.morphTargets===!0)$.bindAttribLocation(O,0,"position");$.linkProgram(O);function P(b){if(J.debug.checkShaderErrors){let c=$.getProgramInfoLog(O).trim(),g=$.getShaderInfoLog(L).trim(),m=$.getShaderInfoLog(M).trim(),a=!0,Z0=!0;if($.getProgramParameter(O,$.LINK_STATUS)===!1)if(a=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError($,O,L,M);else{let N0=AU($,L,"vertex"),d=AU($,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+$.getError()+" - VALIDATE_STATUS "+$.getProgramParameter(O,$.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+c+`
`+N0+`
`+d)}else if(c!=="")console.warn("THREE.WebGLProgram: Program Info Log:",c);else if(g===""||m==="")Z0=!1;if(Z0)b.diagnostics={runnable:a,programLog:c,vertexShader:{log:g,prefix:G},fragmentShader:{log:m,prefix:D}}}$.deleteShader(L),$.deleteShader(M),v=new B7($,O),A=EH($,O)}let v;this.getUniforms=function(){if(v===void 0)P(this);return v};let A;this.getAttributes=function(){if(A===void 0)P(this);return A};let C=K.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=$.getProgramParameter(O,ZH);return C},this.destroy=function(){Z.releaseStatesOfProgram(this),$.deleteProgram(O),this.program=void 0},this.type=K.shaderType,this.name=K.shaderName,this.id=$H++,this.cacheKey=Q,this.usedTimes=1,this.program=O,this.vertexShader=L,this.fragmentShader=M,this}var MH=0;class gU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:K}=J,Z=this._getShaderStage(Q),$=this._getShaderStage(K),W=this._getShaderCacheForMaterial(J);if(W.has(Z)===!1)W.add(Z),Z.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let K of Q)if(K.usedTimes--,K.usedTimes===0)this.shaderCache.delete(K.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,K=Q.get(J);if(K===void 0)K=new Set,Q.set(J,K);return K}_getShaderStage(J){let Q=this.shaderCache,K=Q.get(J);if(K===void 0)K=new pU(J),Q.set(J,K);return K}}class pU{constructor(J){this.id=MH++,this.code=J,this.usedTimes=0}}function CH(J,Q,K,Z,$,W,Y){let U=new MQ,H=new gU,q=new Set,N=[],X=$.logarithmicDepthBuffer,E=$.vertexTextures,V=$.precision,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(A){if(q.add(A),A===0)return"uv";return`uv${A}`}function G(A,C,b,c,g){let m=c.fog,a=g.geometry,Z0=A.isMeshStandardMaterial?c.environment:null,N0=(A.isMeshStandardMaterial?K:Q).get(A.envMap||Z0),d=!!N0&&N0.mapping===Y7?N0.image.height:null,r=F[A.type];if(A.precision!==null){if(V=$.getMaxPrecision(A.precision),V!==A.precision)console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",V,"instead.")}let M0=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,K8=M0!==void 0?M0.length:0,W8=0;if(a.morphAttributes.position!==void 0)W8=1;if(a.morphAttributes.normal!==void 0)W8=2;if(a.morphAttributes.color!==void 0)W8=3;let y,F0,u0,f0;if(r){let B8=r9[r];y=B8.vertexShader,F0=B8.fragmentShader}else y=A.vertexShader,F0=A.fragmentShader,H.update(A),u0=H.getVertexShaderID(A),f0=H.getFragmentShaderID(A);let B0=J.getRenderTarget(),e0=J.state.buffers.depth.getReversed(),q8=g.isInstancedMesh===!0,i0=g.isBatchedMesh===!0,X0=!!A.map,C0=!!A.matcap,S=!!N0,n0=!!A.aoMap,m0=!!A.lightMap,Y8=!!A.bumpMap,w0=!!A.normalMap,R8=!!A.displacementMap,j0=!!A.emissiveMap,W0=!!A.metalnessMap,j=!!A.roughnessMap,k=A.anisotropy>0,t=A.clearcoat>0,O0=A.dispersion>0,R0=A.iridescence>0,E0=A.sheen>0,J8=A.transmission>0,b0=k&&!!A.anisotropyMap,h0=t&&!!A.clearcoatMap,D8=t&&!!A.clearcoatNormalMap,p=t&&!!A.clearcoatRoughnessMap,_0=R0&&!!A.iridescenceMap,v0=R0&&!!A.iridescenceThicknessMap,k0=E0&&!!A.sheenColorMap,D0=E0&&!!A.sheenRoughnessMap,g0=!!A.specularMap,o0=!!A.specularColorMap,Q8=!!A.specularIntensityMap,x=J8&&!!A.transmissionMap,V0=J8&&!!A.thicknessMap,Y0=!!A.gradientMap,K0=!!A.alphaMap,z0=A.alphaTest>0,S0=!!A.alphaHash,E8=!!A.extensions,k8=X6;if(A.toneMapped){if(B0===null||B0.isXRRenderTarget===!0)k8=J.toneMapping}let w8={shaderID:r,shaderType:A.type,shaderName:A.name,vertexShader:y,fragmentShader:F0,defines:A.defines,customVertexShaderID:u0,customFragmentShaderID:f0,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:V,batching:i0,batchingColor:i0&&g._colorsTexture!==null,instancing:q8,instancingColor:q8&&g.instanceColor!==null,instancingMorph:q8&&g.morphTexture!==null,supportsVertexTextures:E,outputColorSpace:B0===null?J.outputColorSpace:B0.isXRRenderTarget===!0?B0.texture.colorSpace:E7,alphaToCoverage:!!A.alphaToCoverage,map:X0,matcap:C0,envMap:S,envMapMode:S&&N0.mapping,envMapCubeUVHeight:d,aoMap:n0,lightMap:m0,bumpMap:Y8,normalMap:w0,displacementMap:E&&R8,emissiveMap:j0,normalMapObjectSpace:w0&&A.normalMapType===lW,normalMapTangentSpace:w0&&A.normalMapType===mW,metalnessMap:W0,roughnessMap:j,anisotropy:k,anisotropyMap:b0,clearcoat:t,clearcoatMap:h0,clearcoatNormalMap:D8,clearcoatRoughnessMap:p,dispersion:O0,iridescence:R0,iridescenceMap:_0,iridescenceThicknessMap:v0,sheen:E0,sheenColorMap:k0,sheenRoughnessMap:D0,specularMap:g0,specularColorMap:o0,specularIntensityMap:Q8,transmission:J8,transmissionMap:x,thicknessMap:V0,gradientMap:Y0,opaque:A.transparent===!1&&A.blending===W7&&A.alphaToCoverage===!1,alphaMap:K0,alphaTest:z0,alphaHash:S0,combine:A.combine,mapUv:X0&&O(A.map.channel),aoMapUv:n0&&O(A.aoMap.channel),lightMapUv:m0&&O(A.lightMap.channel),bumpMapUv:Y8&&O(A.bumpMap.channel),normalMapUv:w0&&O(A.normalMap.channel),displacementMapUv:R8&&O(A.displacementMap.channel),emissiveMapUv:j0&&O(A.emissiveMap.channel),metalnessMapUv:W0&&O(A.metalnessMap.channel),roughnessMapUv:j&&O(A.roughnessMap.channel),anisotropyMapUv:b0&&O(A.anisotropyMap.channel),clearcoatMapUv:h0&&O(A.clearcoatMap.channel),clearcoatNormalMapUv:D8&&O(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:p&&O(A.clearcoatRoughnessMap.channel),iridescenceMapUv:_0&&O(A.iridescenceMap.channel),iridescenceThicknessMapUv:v0&&O(A.iridescenceThicknessMap.channel),sheenColorMapUv:k0&&O(A.sheenColorMap.channel),sheenRoughnessMapUv:D0&&O(A.sheenRoughnessMap.channel),specularMapUv:g0&&O(A.specularMap.channel),specularColorMapUv:o0&&O(A.specularColorMap.channel),specularIntensityMapUv:Q8&&O(A.specularIntensityMap.channel),transmissionMapUv:x&&O(A.transmissionMap.channel),thicknessMapUv:V0&&O(A.thicknessMap.channel),alphaMapUv:K0&&O(A.alphaMap.channel),vertexTangents:!!a.attributes.tangent&&(w0||k),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!a.attributes.color&&a.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!a.attributes.uv&&(X0||K0),fog:!!m,useFog:A.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:X,reverseDepthBuffer:e0,skinning:g.isSkinnedMesh===!0,morphTargets:a.morphAttributes.position!==void 0,morphNormals:a.morphAttributes.normal!==void 0,morphColors:a.morphAttributes.color!==void 0,morphTargetsCount:K8,morphTextureStride:W8,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:A.dithering,shadowMapEnabled:J.shadowMap.enabled&&b.length>0,shadowMapType:J.shadowMap.type,toneMapping:k8,decodeVideoTexture:X0&&A.map.isVideoTexture===!0&&j8.getTransfer(A.map.colorSpace)===m8,decodeVideoTextureEmissive:j0&&A.emissiveMap.isVideoTexture===!0&&j8.getTransfer(A.emissiveMap.colorSpace)===m8,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===l8,flipSided:A.side===L9,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:E8&&A.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(E8&&A.extensions.multiDraw===!0||i0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return w8.vertexUv1s=q.has(1),w8.vertexUv2s=q.has(2),w8.vertexUv3s=q.has(3),q.clear(),w8}function D(A){let C=[];if(A.shaderID)C.push(A.shaderID);else C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID);if(A.defines!==void 0)for(let b in A.defines)C.push(b),C.push(A.defines[b]);if(A.isRawShaderMaterial===!1)B(C,A),R(C,A),C.push(J.outputColorSpace);return C.push(A.customProgramCacheKey),C.join()}function B(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function R(A,C){if(U.disableAll(),C.supportsVertexTextures)U.enable(0);if(C.instancing)U.enable(1);if(C.instancingColor)U.enable(2);if(C.instancingMorph)U.enable(3);if(C.matcap)U.enable(4);if(C.envMap)U.enable(5);if(C.normalMapObjectSpace)U.enable(6);if(C.normalMapTangentSpace)U.enable(7);if(C.clearcoat)U.enable(8);if(C.iridescence)U.enable(9);if(C.alphaTest)U.enable(10);if(C.vertexColors)U.enable(11);if(C.vertexAlphas)U.enable(12);if(C.vertexUv1s)U.enable(13);if(C.vertexUv2s)U.enable(14);if(C.vertexUv3s)U.enable(15);if(C.vertexTangents)U.enable(16);if(C.anisotropy)U.enable(17);if(C.alphaHash)U.enable(18);if(C.batching)U.enable(19);if(C.dispersion)U.enable(20);if(C.batchingColor)U.enable(21);if(A.push(U.mask),U.disableAll(),C.fog)U.enable(0);if(C.useFog)U.enable(1);if(C.flatShading)U.enable(2);if(C.logarithmicDepthBuffer)U.enable(3);if(C.reverseDepthBuffer)U.enable(4);if(C.skinning)U.enable(5);if(C.morphTargets)U.enable(6);if(C.morphNormals)U.enable(7);if(C.morphColors)U.enable(8);if(C.premultipliedAlpha)U.enable(9);if(C.shadowMapEnabled)U.enable(10);if(C.doubleSided)U.enable(11);if(C.flipSided)U.enable(12);if(C.useDepthPacking)U.enable(13);if(C.dithering)U.enable(14);if(C.transmission)U.enable(15);if(C.sheen)U.enable(16);if(C.opaque)U.enable(17);if(C.pointsUvs)U.enable(18);if(C.decodeVideoTexture)U.enable(19);if(C.decodeVideoTextureEmissive)U.enable(20);if(C.alphaToCoverage)U.enable(21);A.push(U.mask)}function I(A){let C=F[A.type],b;if(C){let c=r9[C];b=ZU.clone(c.uniforms)}else b=A.uniforms;return b}function L(A,C){let b;for(let c=0,g=N.length;c<g;c++){let m=N[c];if(m.cacheKey===C){b=m,++b.usedTimes;break}}if(b===void 0)b=new AH(J,C,A,W),N.push(b);return b}function M(A){if(--A.usedTimes===0){let C=N.indexOf(A);N[C]=N[N.length-1],N.pop(),A.destroy()}}function P(A){H.remove(A)}function v(){H.dispose()}return{getParameters:G,getProgramCacheKey:D,getUniforms:I,acquireProgram:L,releaseProgram:M,releaseShaderCache:P,programs:N,dispose:v}}function kH(){let J=new WeakMap;function Q(Y){return J.has(Y)}function K(Y){let U=J.get(Y);if(U===void 0)U={},J.set(Y,U);return U}function Z(Y){J.delete(Y)}function $(Y,U,H){J.get(Y)[U]=H}function W(){J=new WeakMap}return{has:Q,get:K,remove:Z,update:$,dispose:W}}function PH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function TU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function wU(){let J=[],Q=0,K=[],Z=[],$=[];function W(){Q=0,K.length=0,Z.length=0,$.length=0}function Y(X,E,V,F,O,G){let D=J[Q];if(D===void 0)D={id:X.id,object:X,geometry:E,material:V,groupOrder:F,renderOrder:X.renderOrder,z:O,group:G},J[Q]=D;else D.id=X.id,D.object=X,D.geometry=E,D.material=V,D.groupOrder=F,D.renderOrder=X.renderOrder,D.z=O,D.group=G;return Q++,D}function U(X,E,V,F,O,G){let D=Y(X,E,V,F,O,G);if(V.transmission>0)Z.push(D);else if(V.transparent===!0)$.push(D);else K.push(D)}function H(X,E,V,F,O,G){let D=Y(X,E,V,F,O,G);if(V.transmission>0)Z.unshift(D);else if(V.transparent===!0)$.unshift(D);else K.unshift(D)}function q(X,E){if(K.length>1)K.sort(X||PH);if(Z.length>1)Z.sort(E||TU);if($.length>1)$.sort(E||TU)}function N(){for(let X=Q,E=J.length;X<E;X++){let V=J[X];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:K,transmissive:Z,transparent:$,init:W,push:U,unshift:H,finish:N,sort:q}}function TH(){let J=new WeakMap;function Q(Z,$){let W=J.get(Z),Y;if(W===void 0)Y=new wU,J.set(Z,[Y]);else if($>=W.length)Y=new wU,W.push(Y);else Y=W[$];return Y}function K(){J=new WeakMap}return{get:Q,dispose:K}}function wH(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"DirectionalLight":K={direction:new w,color:new d0};break;case"SpotLight":K={position:new w,direction:new w,color:new d0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":K={position:new w,color:new d0,distance:0,decay:0};break;case"HemisphereLight":K={direction:new w,skyColor:new d0,groundColor:new d0};break;case"RectAreaLight":K={color:new d0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Q.id]=K,K}}}function zH(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let K;switch(Q.type){case"DirectionalLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a0};break;case"SpotLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a0};break;case"PointLight":K={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=K,K}}}var SH=0;function jH(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function vH(J){let Q=new wH,K=zH(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)Z.probe.push(new w);let $=new w,W=new b8,Y=new b8;function U(q){let N=0,X=0,E=0;for(let A=0;A<9;A++)Z.probe[A].set(0,0,0);let V=0,F=0,O=0,G=0,D=0,B=0,R=0,I=0,L=0,M=0,P=0;q.sort(jH);for(let A=0,C=q.length;A<C;A++){let b=q[A],c=b.color,g=b.intensity,m=b.distance,a=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)N+=c.r*g,X+=c.g*g,E+=c.b*g;else if(b.isLightProbe){for(let Z0=0;Z0<9;Z0++)Z.probe[Z0].addScaledVector(b.sh.coefficients[Z0],g);P++}else if(b.isDirectionalLight){let Z0=Q.get(b);if(Z0.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let N0=b.shadow,d=K.get(b);d.shadowIntensity=N0.intensity,d.shadowBias=N0.bias,d.shadowNormalBias=N0.normalBias,d.shadowRadius=N0.radius,d.shadowMapSize=N0.mapSize,Z.directionalShadow[V]=d,Z.directionalShadowMap[V]=a,Z.directionalShadowMatrix[V]=b.shadow.matrix,B++}Z.directional[V]=Z0,V++}else if(b.isSpotLight){let Z0=Q.get(b);Z0.position.setFromMatrixPosition(b.matrixWorld),Z0.color.copy(c).multiplyScalar(g),Z0.distance=m,Z0.coneCos=Math.cos(b.angle),Z0.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),Z0.decay=b.decay,Z.spot[O]=Z0;let N0=b.shadow;if(b.map){if(Z.spotLightMap[L]=b.map,L++,N0.updateMatrices(b),b.castShadow)M++}if(Z.spotLightMatrix[O]=N0.matrix,b.castShadow){let d=K.get(b);d.shadowIntensity=N0.intensity,d.shadowBias=N0.bias,d.shadowNormalBias=N0.normalBias,d.shadowRadius=N0.radius,d.shadowMapSize=N0.mapSize,Z.spotShadow[O]=d,Z.spotShadowMap[O]=a,I++}O++}else if(b.isRectAreaLight){let Z0=Q.get(b);Z0.color.copy(c).multiplyScalar(g),Z0.halfWidth.set(b.width*0.5,0,0),Z0.halfHeight.set(0,b.height*0.5,0),Z.rectArea[G]=Z0,G++}else if(b.isPointLight){let Z0=Q.get(b);if(Z0.color.copy(b.color).multiplyScalar(b.intensity),Z0.distance=b.distance,Z0.decay=b.decay,b.castShadow){let N0=b.shadow,d=K.get(b);d.shadowIntensity=N0.intensity,d.shadowBias=N0.bias,d.shadowNormalBias=N0.normalBias,d.shadowRadius=N0.radius,d.shadowMapSize=N0.mapSize,d.shadowCameraNear=N0.camera.near,d.shadowCameraFar=N0.camera.far,Z.pointShadow[F]=d,Z.pointShadowMap[F]=a,Z.pointShadowMatrix[F]=b.shadow.matrix,R++}Z.point[F]=Z0,F++}else if(b.isHemisphereLight){let Z0=Q.get(b);Z0.skyColor.copy(b.color).multiplyScalar(g),Z0.groundColor.copy(b.groundColor).multiplyScalar(g),Z.hemi[D]=Z0,D++}}if(G>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=p0.LTC_FLOAT_1,Z.rectAreaLTC2=p0.LTC_FLOAT_2;else Z.rectAreaLTC1=p0.LTC_HALF_1,Z.rectAreaLTC2=p0.LTC_HALF_2;Z.ambient[0]=N,Z.ambient[1]=X,Z.ambient[2]=E;let v=Z.hash;if(v.directionalLength!==V||v.pointLength!==F||v.spotLength!==O||v.rectAreaLength!==G||v.hemiLength!==D||v.numDirectionalShadows!==B||v.numPointShadows!==R||v.numSpotShadows!==I||v.numSpotMaps!==L||v.numLightProbes!==P)Z.directional.length=V,Z.spot.length=O,Z.rectArea.length=G,Z.point.length=F,Z.hemi.length=D,Z.directionalShadow.length=B,Z.directionalShadowMap.length=B,Z.pointShadow.length=R,Z.pointShadowMap.length=R,Z.spotShadow.length=I,Z.spotShadowMap.length=I,Z.directionalShadowMatrix.length=B,Z.pointShadowMatrix.length=R,Z.spotLightMatrix.length=I+L-M,Z.spotLightMap.length=L,Z.numSpotLightShadowsWithMaps=M,Z.numLightProbes=P,v.directionalLength=V,v.pointLength=F,v.spotLength=O,v.rectAreaLength=G,v.hemiLength=D,v.numDirectionalShadows=B,v.numPointShadows=R,v.numSpotShadows=I,v.numSpotMaps=L,v.numLightProbes=P,Z.version=SH++}function H(q,N){let X=0,E=0,V=0,F=0,O=0,G=N.matrixWorldInverse;for(let D=0,B=q.length;D<B;D++){let R=q[D];if(R.isDirectionalLight){let I=Z.directional[X];I.direction.setFromMatrixPosition(R.matrixWorld),$.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub($),I.direction.transformDirection(G),X++}else if(R.isSpotLight){let I=Z.spot[V];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(G),I.direction.setFromMatrixPosition(R.matrixWorld),$.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub($),I.direction.transformDirection(G),V++}else if(R.isRectAreaLight){let I=Z.rectArea[F];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(G),Y.identity(),W.copy(R.matrixWorld),W.premultiply(G),Y.extractRotation(W),I.halfWidth.set(R.width*0.5,0,0),I.halfHeight.set(0,R.height*0.5,0),I.halfWidth.applyMatrix4(Y),I.halfHeight.applyMatrix4(Y),F++}else if(R.isPointLight){let I=Z.point[E];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(G),E++}else if(R.isHemisphereLight){let I=Z.hemi[O];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(G),O++}}}return{setup:U,setupView:H,state:Z}}function zU(J){let Q=new vH(J),K=[],Z=[];function $(N){q.camera=N,K.length=0,Z.length=0}function W(N){K.push(N)}function Y(N){Z.push(N)}function U(){Q.setup(K)}function H(N){Q.setupView(K,N)}let q={lightsArray:K,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:$,state:q,setupLights:U,setupLightsView:H,pushLight:W,pushShadow:Y}}function fH(J){let Q=new WeakMap;function K($,W=0){let Y=Q.get($),U;if(Y===void 0)U=new zU(J),Q.set($,[U]);else if(W>=Y.length)U=new zU(J),Y.push(U);else U=Y[W];return U}function Z(){Q=new WeakMap}return{get:K,dispose:Z}}var yH=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bH=`uniform sampler2D shadow_pass;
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
}`;function hH(J,Q,K){let Z=new V7,$=new a0,W=new a0,Y=new g8,U=new vZ({depthPacking:uW}),H=new fZ,q={},N=K.maxTextureSize,X={[LJ]:L9,[L9]:LJ,[l8]:l8},E=new g9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new a0},radius:{value:4}},vertexShader:yH,fragmentShader:bH}),V=E.clone();V.defines.HORIZONTAL_PASS=1;let F=new i8;F.setAttribute("position",new N9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let O=new z(F,E),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=SK;let D=this.type;this.render=function(M,P,v){if(G.enabled===!1)return;if(G.autoUpdate===!1&&G.needsUpdate===!1)return;if(M.length===0)return;let A=J.getRenderTarget(),C=J.getActiveCubeFace(),b=J.getActiveMipmapLevel(),c=J.state;c.setBlending(P6),c.buffers.color.setClear(1,1,1,1),c.buffers.depth.setTest(!0),c.setScissorTest(!1);let g=D!==i9&&this.type===i9,m=D===i9&&this.type!==i9;for(let a=0,Z0=M.length;a<Z0;a++){let N0=M[a],d=N0.shadow;if(d===void 0){console.warn("THREE.WebGLShadowMap:",N0,"has no shadow.");continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;$.copy(d.mapSize);let r=d.getFrameExtents();if($.multiply(r),W.copy(d.mapSize),$.x>N||$.y>N){if($.x>N)W.x=Math.floor(N/r.x),$.x=W.x*r.x,d.mapSize.x=W.x;if($.y>N)W.y=Math.floor(N/r.y),$.y=W.y*r.y,d.mapSize.y=W.y}if(d.map===null||g===!0||m===!0){let K8=this.type!==i9?{minFilter:AJ,magFilter:AJ}:{};if(d.map!==null)d.map.dispose();d.map=new q6($.x,$.y,K8),d.map.texture.name=N0.name+".shadowMap",d.camera.updateProjectionMatrix()}J.setRenderTarget(d.map),J.clear();let M0=d.getViewportCount();for(let K8=0;K8<M0;K8++){let W8=d.getViewport(K8);Y.set(W.x*W8.x,W.y*W8.y,W.x*W8.z,W.y*W8.w),c.viewport(Y),d.updateMatrices(N0,K8),Z=d.getFrustum(),I(P,v,d.camera,N0,this.type)}if(d.isPointLightShadow!==!0&&this.type===i9)B(d,v);d.needsUpdate=!1}D=this.type,G.needsUpdate=!1,J.setRenderTarget(A,C,b)};function B(M,P){let v=Q.update(O);if(E.defines.VSM_SAMPLES!==M.blurSamples)E.defines.VSM_SAMPLES=M.blurSamples,V.defines.VSM_SAMPLES=M.blurSamples,E.needsUpdate=!0,V.needsUpdate=!0;if(M.mapPass===null)M.mapPass=new q6($.x,$.y);E.uniforms.shadow_pass.value=M.map.texture,E.uniforms.resolution.value=M.mapSize,E.uniforms.radius.value=M.radius,J.setRenderTarget(M.mapPass),J.clear(),J.renderBufferDirect(P,null,v,E,O,null),V.uniforms.shadow_pass.value=M.mapPass.texture,V.uniforms.resolution.value=M.mapSize,V.uniforms.radius.value=M.radius,J.setRenderTarget(M.map),J.clear(),J.renderBufferDirect(P,null,v,V,O,null)}function R(M,P,v,A){let C=null,b=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)C=b;else if(C=v.isPointLight===!0?H:U,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let c=C.uuid,g=P.uuid,m=q[c];if(m===void 0)m={},q[c]=m;let a=m[g];if(a===void 0)a=C.clone(),m[g]=a,P.addEventListener("dispose",L);C=a}if(C.visible=P.visible,C.wireframe=P.wireframe,A===i9)C.side=P.shadowSide!==null?P.shadowSide:P.side;else C.side=P.shadowSide!==null?P.shadowSide:X[P.side];if(C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let c=J.properties.get(C);c.light=v}return C}function I(M,P,v,A,C){if(M.visible===!1)return;if(M.layers.test(P.layers)&&(M.isMesh||M.isLine||M.isPoints)){if((M.castShadow||M.receiveShadow&&C===i9)&&(!M.frustumCulled||Z.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let g=Q.update(M),m=M.material;if(Array.isArray(m)){let a=g.groups;for(let Z0=0,N0=a.length;Z0<N0;Z0++){let d=a[Z0],r=m[d.materialIndex];if(r&&r.visible){let M0=R(M,r,A,C);M.onBeforeShadow(J,M,P,v,g,M0,d),J.renderBufferDirect(v,null,g,M0,M,d),M.onAfterShadow(J,M,P,v,g,M0,d)}}}else if(m.visible){let a=R(M,m,A,C);M.onBeforeShadow(J,M,P,v,g,a,null),J.renderBufferDirect(v,null,g,a,M,null),M.onAfterShadow(J,M,P,v,g,a,null)}}}let c=M.children;for(let g=0,m=c.length;g<m;g++)I(c[g],P,v,A,C)}function L(M){M.target.removeEventListener("dispose",L);for(let v in q){let A=q[v],C=M.target.uuid;if(C in A)A[C].dispose(),delete A[C]}}}var xH={[WQ]:UQ,[YQ]:HQ,[XQ]:NQ,[U7]:qQ,[UQ]:WQ,[HQ]:YQ,[NQ]:XQ,[qQ]:U7};function gH(J,Q){function K(){let x=!1,V0=new g8,Y0=null,K0=new g8(0,0,0,0);return{setMask:function(z0){if(Y0!==z0&&!x)J.colorMask(z0,z0,z0,z0),Y0=z0},setLocked:function(z0){x=z0},setClear:function(z0,S0,E8,k8,w8){if(w8===!0)z0*=k8,S0*=k8,E8*=k8;if(V0.set(z0,S0,E8,k8),K0.equals(V0)===!1)J.clearColor(z0,S0,E8,k8),K0.copy(V0)},reset:function(){x=!1,Y0=null,K0.set(-1,0,0,0)}}}function Z(){let x=!1,V0=!1,Y0=null,K0=null,z0=null;return{setReversed:function(S0){if(V0!==S0){let E8=Q.get("EXT_clip_control");if(V0)E8.clipControlEXT(E8.LOWER_LEFT_EXT,E8.ZERO_TO_ONE_EXT);else E8.clipControlEXT(E8.LOWER_LEFT_EXT,E8.NEGATIVE_ONE_TO_ONE_EXT);let k8=z0;z0=null,this.setClear(k8)}V0=S0},getReversed:function(){return V0},setTest:function(S0){if(S0)B0(J.DEPTH_TEST);else e0(J.DEPTH_TEST)},setMask:function(S0){if(Y0!==S0&&!x)J.depthMask(S0),Y0=S0},setFunc:function(S0){if(V0)S0=xH[S0];if(K0!==S0){switch(S0){case WQ:J.depthFunc(J.NEVER);break;case UQ:J.depthFunc(J.ALWAYS);break;case YQ:J.depthFunc(J.LESS);break;case U7:J.depthFunc(J.LEQUAL);break;case XQ:J.depthFunc(J.EQUAL);break;case qQ:J.depthFunc(J.GEQUAL);break;case HQ:J.depthFunc(J.GREATER);break;case NQ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}K0=S0}},setLocked:function(S0){x=S0},setClear:function(S0){if(z0!==S0){if(V0)S0=1-S0;J.clearDepth(S0),z0=S0}},reset:function(){x=!1,Y0=null,K0=null,z0=null,V0=!1}}}function $(){let x=!1,V0=null,Y0=null,K0=null,z0=null,S0=null,E8=null,k8=null,w8=null;return{setTest:function(B8){if(!x)if(B8)B0(J.STENCIL_TEST);else e0(J.STENCIL_TEST)},setMask:function(B8){if(V0!==B8&&!x)J.stencilMask(B8),V0=B8},setFunc:function(B8,C9,J0){if(Y0!==B8||K0!==C9||z0!==J0)J.stencilFunc(B8,C9,J0),Y0=B8,K0=C9,z0=J0},setOp:function(B8,C9,J0){if(S0!==B8||E8!==C9||k8!==J0)J.stencilOp(B8,C9,J0),S0=B8,E8=C9,k8=J0},setLocked:function(B8){x=B8},setClear:function(B8){if(w8!==B8)J.clearStencil(B8),w8=B8},reset:function(){x=!1,V0=null,Y0=null,K0=null,z0=null,S0=null,E8=null,k8=null,w8=null}}}let W=new K,Y=new Z,U=new $,H=new WeakMap,q=new WeakMap,N={},X={},E=new WeakMap,V=[],F=null,O=!1,G=null,D=null,B=null,R=null,I=null,L=null,M=null,P=new d0(0,0,0),v=0,A=!1,C=null,b=null,c=null,g=null,m=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z0=!1,N0=0,d=J.getParameter(J.VERSION);if(d.indexOf("WebGL")!==-1)N0=parseFloat(/^WebGL (\d)/.exec(d)[1]),Z0=N0>=1;else if(d.indexOf("OpenGL ES")!==-1)N0=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),Z0=N0>=2;let r=null,M0={},K8=J.getParameter(J.SCISSOR_BOX),W8=J.getParameter(J.VIEWPORT),y=new g8().fromArray(K8),F0=new g8().fromArray(W8);function u0(x,V0,Y0,K0){let z0=new Uint8Array(4),S0=J.createTexture();J.bindTexture(x,S0),J.texParameteri(x,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(x,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let E8=0;E8<Y0;E8++)if(x===J.TEXTURE_3D||x===J.TEXTURE_2D_ARRAY)J.texImage3D(V0,0,J.RGBA,1,1,K0,0,J.RGBA,J.UNSIGNED_BYTE,z0);else J.texImage2D(V0+E8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,z0);return S0}let f0={};f0[J.TEXTURE_2D]=u0(J.TEXTURE_2D,J.TEXTURE_2D,1),f0[J.TEXTURE_CUBE_MAP]=u0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),f0[J.TEXTURE_2D_ARRAY]=u0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),f0[J.TEXTURE_3D]=u0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),Y.setClear(1),U.setClear(0),B0(J.DEPTH_TEST),Y.setFunc(U7),Y8(!1),w0(zK),B0(J.CULL_FACE),n0(P6);function B0(x){if(N[x]!==!0)J.enable(x),N[x]=!0}function e0(x){if(N[x]!==!1)J.disable(x),N[x]=!1}function q8(x,V0){if(X[x]!==V0){if(J.bindFramebuffer(x,V0),X[x]=V0,x===J.DRAW_FRAMEBUFFER)X[J.FRAMEBUFFER]=V0;if(x===J.FRAMEBUFFER)X[J.DRAW_FRAMEBUFFER]=V0;return!0}return!1}function i0(x,V0){let Y0=V,K0=!1;if(x){if(Y0=E.get(V0),Y0===void 0)Y0=[],E.set(V0,Y0);let z0=x.textures;if(Y0.length!==z0.length||Y0[0]!==J.COLOR_ATTACHMENT0){for(let S0=0,E8=z0.length;S0<E8;S0++)Y0[S0]=J.COLOR_ATTACHMENT0+S0;Y0.length=z0.length,K0=!0}}else if(Y0[0]!==J.BACK)Y0[0]=J.BACK,K0=!0;if(K0)J.drawBuffers(Y0)}function X0(x){if(F!==x)return J.useProgram(x),F=x,!0;return!1}let C0={[_J]:J.FUNC_ADD,[JW]:J.FUNC_SUBTRACT,[QW]:J.FUNC_REVERSE_SUBTRACT};C0[KW]=J.MIN,C0[ZW]=J.MAX;let S={[$W]:J.ZERO,[WW]:J.ONE,[UW]:J.SRC_COLOR,[XW]:J.SRC_ALPHA,[DW]:J.SRC_ALPHA_SATURATE,[EW]:J.DST_COLOR,[HW]:J.DST_ALPHA,[YW]:J.ONE_MINUS_SRC_COLOR,[qW]:J.ONE_MINUS_SRC_ALPHA,[GW]:J.ONE_MINUS_DST_COLOR,[NW]:J.ONE_MINUS_DST_ALPHA,[VW]:J.CONSTANT_COLOR,[FW]:J.ONE_MINUS_CONSTANT_COLOR,[OW]:J.CONSTANT_ALPHA,[RW]:J.ONE_MINUS_CONSTANT_ALPHA};function n0(x,V0,Y0,K0,z0,S0,E8,k8,w8,B8){if(x===P6){if(O===!0)e0(J.BLEND),O=!1;return}if(O===!1)B0(J.BLEND),O=!0;if(x!==e$){if(x!==G||B8!==A){if(D!==_J||I!==_J)J.blendEquation(J.FUNC_ADD),D=_J,I=_J;if(B8)switch(x){case W7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case jK:J.blendFunc(J.ONE,J.ONE);break;case vK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case fK:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}else switch(x){case W7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case jK:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case vK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case fK:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",x);break}B=null,R=null,L=null,M=null,P.set(0,0,0),v=0,G=x,A=B8}return}if(z0=z0||V0,S0=S0||Y0,E8=E8||K0,V0!==D||z0!==I)J.blendEquationSeparate(C0[V0],C0[z0]),D=V0,I=z0;if(Y0!==B||K0!==R||S0!==L||E8!==M)J.blendFuncSeparate(S[Y0],S[K0],S[S0],S[E8]),B=Y0,R=K0,L=S0,M=E8;if(k8.equals(P)===!1||w8!==v)J.blendColor(k8.r,k8.g,k8.b,w8),P.copy(k8),v=w8;G=x,A=!1}function m0(x,V0){x.side===l8?e0(J.CULL_FACE):B0(J.CULL_FACE);let Y0=x.side===L9;if(V0)Y0=!Y0;Y8(Y0),x.blending===W7&&x.transparent===!1?n0(P6):n0(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),Y.setFunc(x.depthFunc),Y.setTest(x.depthTest),Y.setMask(x.depthWrite),W.setMask(x.colorWrite);let K0=x.stencilWrite;if(U.setTest(K0),K0)U.setMask(x.stencilWriteMask),U.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),U.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass);j0(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?B0(J.SAMPLE_ALPHA_TO_COVERAGE):e0(J.SAMPLE_ALPHA_TO_COVERAGE)}function Y8(x){if(C!==x){if(x)J.frontFace(J.CW);else J.frontFace(J.CCW);C=x}}function w0(x){if(x!==a$){if(B0(J.CULL_FACE),x!==b)if(x===zK)J.cullFace(J.BACK);else if(x===t$)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else e0(J.CULL_FACE);b=x}function R8(x){if(x!==c){if(Z0)J.lineWidth(x);c=x}}function j0(x,V0,Y0){if(x){if(B0(J.POLYGON_OFFSET_FILL),g!==V0||m!==Y0)J.polygonOffset(V0,Y0),g=V0,m=Y0}else e0(J.POLYGON_OFFSET_FILL)}function W0(x){if(x)B0(J.SCISSOR_TEST);else e0(J.SCISSOR_TEST)}function j(x){if(x===void 0)x=J.TEXTURE0+a-1;if(r!==x)J.activeTexture(x),r=x}function k(x,V0,Y0){if(Y0===void 0)if(r===null)Y0=J.TEXTURE0+a-1;else Y0=r;let K0=M0[Y0];if(K0===void 0)K0={type:void 0,texture:void 0},M0[Y0]=K0;if(K0.type!==x||K0.texture!==V0){if(r!==Y0)J.activeTexture(Y0),r=Y0;J.bindTexture(x,V0||f0[x]),K0.type=x,K0.texture=V0}}function t(){let x=M0[r];if(x!==void 0&&x.type!==void 0)J.bindTexture(x.type,null),x.type=void 0,x.texture=void 0}function O0(){try{J.compressedTexImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function R0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function E0(){try{J.texSubImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function J8(){try{J.texSubImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function b0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function h0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function D8(){try{J.texStorage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function p(){try{J.texStorage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function _0(){try{J.texImage2D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function v0(){try{J.texImage3D.apply(J,arguments)}catch(x){console.error("THREE.WebGLState:",x)}}function k0(x){if(y.equals(x)===!1)J.scissor(x.x,x.y,x.z,x.w),y.copy(x)}function D0(x){if(F0.equals(x)===!1)J.viewport(x.x,x.y,x.z,x.w),F0.copy(x)}function g0(x,V0){let Y0=q.get(V0);if(Y0===void 0)Y0=new WeakMap,q.set(V0,Y0);let K0=Y0.get(x);if(K0===void 0)K0=J.getUniformBlockIndex(V0,x.name),Y0.set(x,K0)}function o0(x,V0){let K0=q.get(V0).get(x);if(H.get(V0)!==K0)J.uniformBlockBinding(V0,K0,x.__bindingPointIndex),H.set(V0,K0)}function Q8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),N={},r=null,M0={},X={},E=new WeakMap,V=[],F=null,O=!1,G=null,D=null,B=null,R=null,I=null,L=null,M=null,P=new d0(0,0,0),v=0,A=!1,C=null,b=null,c=null,g=null,m=null,y.set(0,0,J.canvas.width,J.canvas.height),F0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),Y.reset(),U.reset()}return{buffers:{color:W,depth:Y,stencil:U},enable:B0,disable:e0,bindFramebuffer:q8,drawBuffers:i0,useProgram:X0,setBlending:n0,setMaterial:m0,setFlipSided:Y8,setCullFace:w0,setLineWidth:R8,setPolygonOffset:j0,setScissorTest:W0,activeTexture:j,bindTexture:k,unbindTexture:t,compressedTexImage2D:O0,compressedTexImage3D:R0,texImage2D:_0,texImage3D:v0,updateUBOMapping:g0,uniformBlockBinding:o0,texStorage2D:D8,texStorage3D:p,texSubImage2D:E0,texSubImage3D:J8,compressedTexSubImage2D:b0,compressedTexSubImage3D:h0,scissor:k0,viewport:D0,reset:Q8}}function pH(J,Q,K,Z,$,W,Y){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator==="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new a0,N=new WeakMap,X,E=new WeakMap,V=!1;try{V=typeof OffscreenCanvas!=="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(j){}function F(j,k){return V?new OffscreenCanvas(j,k):$7("canvas")}function O(j,k,t){let O0=1,R0=W0(j);if(R0.width>t||R0.height>t)O0=t/Math.max(R0.width,R0.height);if(O0<1)if(typeof HTMLImageElement!=="undefined"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement!=="undefined"&&j instanceof HTMLCanvasElement||typeof ImageBitmap!=="undefined"&&j instanceof ImageBitmap||typeof VideoFrame!=="undefined"&&j instanceof VideoFrame){let E0=Math.floor(O0*R0.width),J8=Math.floor(O0*R0.height);if(X===void 0)X=F(E0,J8);let b0=k?F(E0,J8):X;return b0.width=E0,b0.height=J8,b0.getContext("2d").drawImage(j,0,0,E0,J8),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R0.width+"x"+R0.height+") to ("+E0+"x"+J8+")."),b0}else{if("data"in j)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R0.width+"x"+R0.height+").");return j}return j}function G(j){return j.generateMipmaps}function D(j){J.generateMipmap(j)}function B(j){if(j.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(j.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function R(j,k,t,O0,R0=!1){if(j!==null){if(J[j]!==void 0)return J[j];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let E0=k;if(k===J.RED){if(t===J.FLOAT)E0=J.R32F;if(t===J.HALF_FLOAT)E0=J.R16F;if(t===J.UNSIGNED_BYTE)E0=J.R8}if(k===J.RED_INTEGER){if(t===J.UNSIGNED_BYTE)E0=J.R8UI;if(t===J.UNSIGNED_SHORT)E0=J.R16UI;if(t===J.UNSIGNED_INT)E0=J.R32UI;if(t===J.BYTE)E0=J.R8I;if(t===J.SHORT)E0=J.R16I;if(t===J.INT)E0=J.R32I}if(k===J.RG){if(t===J.FLOAT)E0=J.RG32F;if(t===J.HALF_FLOAT)E0=J.RG16F;if(t===J.UNSIGNED_BYTE)E0=J.RG8}if(k===J.RG_INTEGER){if(t===J.UNSIGNED_BYTE)E0=J.RG8UI;if(t===J.UNSIGNED_SHORT)E0=J.RG16UI;if(t===J.UNSIGNED_INT)E0=J.RG32UI;if(t===J.BYTE)E0=J.RG8I;if(t===J.SHORT)E0=J.RG16I;if(t===J.INT)E0=J.RG32I}if(k===J.RGB_INTEGER){if(t===J.UNSIGNED_BYTE)E0=J.RGB8UI;if(t===J.UNSIGNED_SHORT)E0=J.RGB16UI;if(t===J.UNSIGNED_INT)E0=J.RGB32UI;if(t===J.BYTE)E0=J.RGB8I;if(t===J.SHORT)E0=J.RGB16I;if(t===J.INT)E0=J.RGB32I}if(k===J.RGBA_INTEGER){if(t===J.UNSIGNED_BYTE)E0=J.RGBA8UI;if(t===J.UNSIGNED_SHORT)E0=J.RGBA16UI;if(t===J.UNSIGNED_INT)E0=J.RGBA32UI;if(t===J.BYTE)E0=J.RGBA8I;if(t===J.SHORT)E0=J.RGBA16I;if(t===J.INT)E0=J.RGBA32I}if(k===J.RGB){if(t===J.UNSIGNED_INT_5_9_9_9_REV)E0=J.RGB9_E5}if(k===J.RGBA){let J8=R0?GZ:j8.getTransfer(O0);if(t===J.FLOAT)E0=J.RGBA32F;if(t===J.HALF_FLOAT)E0=J.RGBA16F;if(t===J.UNSIGNED_BYTE)E0=J8===m8?J.SRGB8_ALPHA8:J.RGBA8;if(t===J.UNSIGNED_SHORT_4_4_4_4)E0=J.RGBA4;if(t===J.UNSIGNED_SHORT_5_5_5_1)E0=J.RGB5_A1}if(E0===J.R16F||E0===J.R32F||E0===J.RG16F||E0===J.RG32F||E0===J.RGBA16F||E0===J.RGBA32F)Q.get("EXT_color_buffer_float");return E0}function I(j,k){let t;if(j){if(k===null||k===CJ||k===kJ)t=J.DEPTH24_STENCIL8;else if(k===w6)t=J.DEPTH32F_STENCIL8;else if(k===q7)t=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===CJ||k===kJ)t=J.DEPTH_COMPONENT24;else if(k===w6)t=J.DEPTH_COMPONENT32F;else if(k===q7)t=J.DEPTH_COMPONENT16;return t}function L(j,k){if(G(j)===!0||j.isFramebufferTexture&&j.minFilter!==AJ&&j.minFilter!==u6)return Math.log2(Math.max(k.width,k.height))+1;else if(j.mipmaps!==void 0&&j.mipmaps.length>0)return j.mipmaps.length;else if(j.isCompressedTexture&&Array.isArray(j.image))return k.mipmaps.length;else return 1}function M(j){let k=j.target;if(k.removeEventListener("dispose",M),v(k),k.isVideoTexture)N.delete(k)}function P(j){let k=j.target;k.removeEventListener("dispose",P),C(k)}function v(j){let k=Z.get(j);if(k.__webglInit===void 0)return;let t=j.source,O0=E.get(t);if(O0){let R0=O0[k.__cacheKey];if(R0.usedTimes--,R0.usedTimes===0)A(j);if(Object.keys(O0).length===0)E.delete(t)}Z.remove(j)}function A(j){let k=Z.get(j);J.deleteTexture(k.__webglTexture);let t=j.source,O0=E.get(t);delete O0[k.__cacheKey],Y.memory.textures--}function C(j){let k=Z.get(j);if(j.depthTexture)j.depthTexture.dispose(),Z.remove(j.depthTexture);if(j.isWebGLCubeRenderTarget)for(let O0=0;O0<6;O0++){if(Array.isArray(k.__webglFramebuffer[O0]))for(let R0=0;R0<k.__webglFramebuffer[O0].length;R0++)J.deleteFramebuffer(k.__webglFramebuffer[O0][R0]);else J.deleteFramebuffer(k.__webglFramebuffer[O0]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[O0])}else{if(Array.isArray(k.__webglFramebuffer))for(let O0=0;O0<k.__webglFramebuffer.length;O0++)J.deleteFramebuffer(k.__webglFramebuffer[O0]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let O0=0;O0<k.__webglColorRenderbuffer.length;O0++)if(k.__webglColorRenderbuffer[O0])J.deleteRenderbuffer(k.__webglColorRenderbuffer[O0])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let t=j.textures;for(let O0=0,R0=t.length;O0<R0;O0++){let E0=Z.get(t[O0]);if(E0.__webglTexture)J.deleteTexture(E0.__webglTexture),Y.memory.textures--;Z.remove(t[O0])}Z.remove(j)}let b=0;function c(){b=0}function g(){let j=b;if(j>=$.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+j+" texture units while this GPU supports only "+$.maxTextures);return b+=1,j}function m(j){let k=[];return k.push(j.wrapS),k.push(j.wrapT),k.push(j.wrapR||0),k.push(j.magFilter),k.push(j.minFilter),k.push(j.anisotropy),k.push(j.internalFormat),k.push(j.format),k.push(j.type),k.push(j.generateMipmaps),k.push(j.premultiplyAlpha),k.push(j.flipY),k.push(j.unpackAlignment),k.push(j.colorSpace),k.join()}function a(j,k){let t=Z.get(j);if(j.isVideoTexture)R8(j);if(j.isRenderTargetTexture===!1&&j.version>0&&t.__version!==j.version){let O0=j.image;if(O0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F0(t,j,k);return}}K.bindTexture(J.TEXTURE_2D,t.__webglTexture,J.TEXTURE0+k)}function Z0(j,k){let t=Z.get(j);if(j.version>0&&t.__version!==j.version){F0(t,j,k);return}K.bindTexture(J.TEXTURE_2D_ARRAY,t.__webglTexture,J.TEXTURE0+k)}function N0(j,k){let t=Z.get(j);if(j.version>0&&t.__version!==j.version){F0(t,j,k);return}K.bindTexture(J.TEXTURE_3D,t.__webglTexture,J.TEXTURE0+k)}function d(j,k){let t=Z.get(j);if(j.version>0&&t.__version!==j.version){u0(t,j,k);return}K.bindTexture(J.TEXTURE_CUBE_MAP,t.__webglTexture,J.TEXTURE0+k)}let r={[IJ]:J.REPEAT,[TW]:J.CLAMP_TO_EDGE,[wW]:J.MIRRORED_REPEAT},M0={[AJ]:J.NEAREST,[zW]:J.NEAREST_MIPMAP_NEAREST,[X7]:J.NEAREST_MIPMAP_LINEAR,[u6]:J.LINEAR,[VQ]:J.LINEAR_MIPMAP_NEAREST,[MJ]:J.LINEAR_MIPMAP_LINEAR},K8={[dW]:J.NEVER,[rW]:J.ALWAYS,[cW]:J.LESS,[DZ]:J.LEQUAL,[nW]:J.EQUAL,[oW]:J.GEQUAL,[sW]:J.GREATER,[iW]:J.NOTEQUAL};function W8(j,k){if(k.type===w6&&Q.has("OES_texture_float_linear")===!1&&(k.magFilter===u6||k.magFilter===VQ||k.magFilter===X7||k.magFilter===MJ||k.minFilter===u6||k.minFilter===VQ||k.minFilter===X7||k.minFilter===MJ))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(j,J.TEXTURE_WRAP_S,r[k.wrapS]),J.texParameteri(j,J.TEXTURE_WRAP_T,r[k.wrapT]),j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texParameteri(j,J.TEXTURE_WRAP_R,r[k.wrapR]);if(J.texParameteri(j,J.TEXTURE_MAG_FILTER,M0[k.magFilter]),J.texParameteri(j,J.TEXTURE_MIN_FILTER,M0[k.minFilter]),k.compareFunction)J.texParameteri(j,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(j,J.TEXTURE_COMPARE_FUNC,K8[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===AJ)return;if(k.minFilter!==X7&&k.minFilter!==MJ)return;if(k.type===w6&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||Z.get(k).__currentAnisotropy){let t=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(j,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,$.getMaxAnisotropy())),Z.get(k).__currentAnisotropy=k.anisotropy}}}function y(j,k){let t=!1;if(j.__webglInit===void 0)j.__webglInit=!0,k.addEventListener("dispose",M);let O0=k.source,R0=E.get(O0);if(R0===void 0)R0={},E.set(O0,R0);let E0=m(k);if(E0!==j.__cacheKey){if(R0[E0]===void 0)R0[E0]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,t=!0;R0[E0].usedTimes++;let J8=R0[j.__cacheKey];if(J8!==void 0){if(R0[j.__cacheKey].usedTimes--,J8.usedTimes===0)A(k)}j.__cacheKey=E0,j.__webglTexture=R0[E0].texture}return t}function F0(j,k,t){let O0=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)O0=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)O0=J.TEXTURE_3D;let R0=y(j,k),E0=k.source;K.bindTexture(O0,j.__webglTexture,J.TEXTURE0+t);let J8=Z.get(E0);if(E0.version!==J8.__version||R0===!0){K.activeTexture(J.TEXTURE0+t);let b0=j8.getPrimaries(j8.workingColorSpace),h0=k.colorSpace===m6?null:j8.getPrimaries(k.colorSpace),D8=k.colorSpace===m6||b0===h0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,D8);let p=O(k.image,!1,$.maxTextureSize);p=j0(k,p);let _0=W.convert(k.format,k.colorSpace),v0=W.convert(k.type),k0=R(k.internalFormat,_0,v0,k.colorSpace,k.isVideoTexture);W8(O0,k);let D0,g0=k.mipmaps,o0=k.isVideoTexture!==!0,Q8=J8.__version===void 0||R0===!0,x=E0.dataReady,V0=L(k,p);if(k.isDepthTexture){if(k0=I(k.format===N7,k.type),Q8)if(o0)K.texStorage2D(J.TEXTURE_2D,1,k0,p.width,p.height);else K.texImage2D(J.TEXTURE_2D,0,k0,p.width,p.height,0,_0,v0,null)}else if(k.isDataTexture)if(g0.length>0){if(o0&&Q8)K.texStorage2D(J.TEXTURE_2D,V0,k0,g0[0].width,g0[0].height);for(let Y0=0,K0=g0.length;Y0<K0;Y0++)if(D0=g0[Y0],o0){if(x)K.texSubImage2D(J.TEXTURE_2D,Y0,0,0,D0.width,D0.height,_0,v0,D0.data)}else K.texImage2D(J.TEXTURE_2D,Y0,k0,D0.width,D0.height,0,_0,v0,D0.data);k.generateMipmaps=!1}else if(o0){if(Q8)K.texStorage2D(J.TEXTURE_2D,V0,k0,p.width,p.height);if(x)K.texSubImage2D(J.TEXTURE_2D,0,0,0,p.width,p.height,_0,v0,p.data)}else K.texImage2D(J.TEXTURE_2D,0,k0,p.width,p.height,0,_0,v0,p.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(o0&&Q8)K.texStorage3D(J.TEXTURE_2D_ARRAY,V0,k0,g0[0].width,g0[0].height,p.depth);for(let Y0=0,K0=g0.length;Y0<K0;Y0++)if(D0=g0[Y0],k.format!==o9)if(_0!==null)if(o0){if(x)if(k.layerUpdates.size>0){let z0=iZ(D0.width,D0.height,k.format,k.type);for(let S0 of k.layerUpdates){let E8=D0.data.subarray(S0*z0/D0.data.BYTES_PER_ELEMENT,(S0+1)*z0/D0.data.BYTES_PER_ELEMENT);K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,S0,D0.width,D0.height,1,_0,E8)}k.clearLayerUpdates()}else K.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,D0.width,D0.height,p.depth,_0,D0.data)}else K.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Y0,k0,D0.width,D0.height,p.depth,0,D0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(x)K.texSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,D0.width,D0.height,p.depth,_0,v0,D0.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,Y0,k0,D0.width,D0.height,p.depth,0,_0,v0,D0.data)}else{if(o0&&Q8)K.texStorage2D(J.TEXTURE_2D,V0,k0,g0[0].width,g0[0].height);for(let Y0=0,K0=g0.length;Y0<K0;Y0++)if(D0=g0[Y0],k.format!==o9)if(_0!==null)if(o0){if(x)K.compressedTexSubImage2D(J.TEXTURE_2D,Y0,0,0,D0.width,D0.height,_0,D0.data)}else K.compressedTexImage2D(J.TEXTURE_2D,Y0,k0,D0.width,D0.height,0,D0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(o0){if(x)K.texSubImage2D(J.TEXTURE_2D,Y0,0,0,D0.width,D0.height,_0,v0,D0.data)}else K.texImage2D(J.TEXTURE_2D,Y0,k0,D0.width,D0.height,0,_0,v0,D0.data)}else if(k.isDataArrayTexture)if(o0){if(Q8)K.texStorage3D(J.TEXTURE_2D_ARRAY,V0,k0,p.width,p.height,p.depth);if(x)if(k.layerUpdates.size>0){let Y0=iZ(p.width,p.height,k.format,k.type);for(let K0 of k.layerUpdates){let z0=p.data.subarray(K0*Y0/p.data.BYTES_PER_ELEMENT,(K0+1)*Y0/p.data.BYTES_PER_ELEMENT);K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,K0,p.width,p.height,1,_0,v0,z0)}k.clearLayerUpdates()}else K.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,_0,v0,p.data)}else K.texImage3D(J.TEXTURE_2D_ARRAY,0,k0,p.width,p.height,p.depth,0,_0,v0,p.data);else if(k.isData3DTexture)if(o0){if(Q8)K.texStorage3D(J.TEXTURE_3D,V0,k0,p.width,p.height,p.depth);if(x)K.texSubImage3D(J.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,_0,v0,p.data)}else K.texImage3D(J.TEXTURE_3D,0,k0,p.width,p.height,p.depth,0,_0,v0,p.data);else if(k.isFramebufferTexture){if(Q8)if(o0)K.texStorage2D(J.TEXTURE_2D,V0,k0,p.width,p.height);else{let{width:Y0,height:K0}=p;for(let z0=0;z0<V0;z0++)K.texImage2D(J.TEXTURE_2D,z0,k0,Y0,K0,0,_0,v0,null),Y0>>=1,K0>>=1}}else if(g0.length>0){if(o0&&Q8){let Y0=W0(g0[0]);K.texStorage2D(J.TEXTURE_2D,V0,k0,Y0.width,Y0.height)}for(let Y0=0,K0=g0.length;Y0<K0;Y0++)if(D0=g0[Y0],o0){if(x)K.texSubImage2D(J.TEXTURE_2D,Y0,0,0,_0,v0,D0)}else K.texImage2D(J.TEXTURE_2D,Y0,k0,_0,v0,D0);k.generateMipmaps=!1}else if(o0){if(Q8){let Y0=W0(p);K.texStorage2D(J.TEXTURE_2D,V0,k0,Y0.width,Y0.height)}if(x)K.texSubImage2D(J.TEXTURE_2D,0,0,0,_0,v0,p)}else K.texImage2D(J.TEXTURE_2D,0,k0,_0,v0,p);if(G(k))D(O0);if(J8.__version=E0.version,k.onUpdate)k.onUpdate(k)}j.__version=k.version}function u0(j,k,t){if(k.image.length!==6)return;let O0=y(j,k),R0=k.source;K.bindTexture(J.TEXTURE_CUBE_MAP,j.__webglTexture,J.TEXTURE0+t);let E0=Z.get(R0);if(R0.version!==E0.__version||O0===!0){K.activeTexture(J.TEXTURE0+t);let J8=j8.getPrimaries(j8.workingColorSpace),b0=k.colorSpace===m6?null:j8.getPrimaries(k.colorSpace),h0=k.colorSpace===m6||J8===b0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,h0);let D8=k.isCompressedTexture||k.image[0].isCompressedTexture,p=k.image[0]&&k.image[0].isDataTexture,_0=[];for(let K0=0;K0<6;K0++){if(!D8&&!p)_0[K0]=O(k.image[K0],!0,$.maxCubemapSize);else _0[K0]=p?k.image[K0].image:k.image[K0];_0[K0]=j0(k,_0[K0])}let v0=_0[0],k0=W.convert(k.format,k.colorSpace),D0=W.convert(k.type),g0=R(k.internalFormat,k0,D0,k.colorSpace),o0=k.isVideoTexture!==!0,Q8=E0.__version===void 0||O0===!0,x=R0.dataReady,V0=L(k,v0);W8(J.TEXTURE_CUBE_MAP,k);let Y0;if(D8){if(o0&&Q8)K.texStorage2D(J.TEXTURE_CUBE_MAP,V0,g0,v0.width,v0.height);for(let K0=0;K0<6;K0++){Y0=_0[K0].mipmaps;for(let z0=0;z0<Y0.length;z0++){let S0=Y0[z0];if(k.format!==o9)if(k0!==null)if(o0){if(x)K.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0,0,0,S0.width,S0.height,k0,S0.data)}else K.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0,g0,S0.width,S0.height,0,S0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(o0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0,0,0,S0.width,S0.height,k0,D0,S0.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0,g0,S0.width,S0.height,0,k0,D0,S0.data)}}}else{if(Y0=k.mipmaps,o0&&Q8){if(Y0.length>0)V0++;let K0=W0(_0[0]);K.texStorage2D(J.TEXTURE_CUBE_MAP,V0,g0,K0.width,K0.height)}for(let K0=0;K0<6;K0++)if(p){if(o0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,_0[K0].width,_0[K0].height,k0,D0,_0[K0].data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,g0,_0[K0].width,_0[K0].height,0,k0,D0,_0[K0].data);for(let z0=0;z0<Y0.length;z0++){let E8=Y0[z0].image[K0].image;if(o0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0+1,0,0,E8.width,E8.height,k0,D0,E8.data)}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0+1,g0,E8.width,E8.height,0,k0,D0,E8.data)}}else{if(o0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,0,0,k0,D0,_0[K0])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,0,g0,k0,D0,_0[K0]);for(let z0=0;z0<Y0.length;z0++){let S0=Y0[z0];if(o0){if(x)K.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0+1,0,0,k0,D0,S0.image[K0])}else K.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+K0,z0+1,g0,k0,D0,S0.image[K0])}}}if(G(k))D(J.TEXTURE_CUBE_MAP);if(E0.__version=R0.version,k.onUpdate)k.onUpdate(k)}j.__version=k.version}function f0(j,k,t,O0,R0,E0){let J8=W.convert(t.format,t.colorSpace),b0=W.convert(t.type),h0=R(t.internalFormat,J8,b0,t.colorSpace),D8=Z.get(k),p=Z.get(t);if(p.__renderTarget=k,!D8.__hasExternalTextures){let _0=Math.max(1,k.width>>E0),v0=Math.max(1,k.height>>E0);if(R0===J.TEXTURE_3D||R0===J.TEXTURE_2D_ARRAY)K.texImage3D(R0,E0,h0,_0,v0,k.depth,0,J8,b0,null);else K.texImage2D(R0,E0,h0,_0,v0,0,J8,b0,null)}if(K.bindFramebuffer(J.FRAMEBUFFER,j),w0(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,O0,R0,p.__webglTexture,0,Y8(k));else if(R0===J.TEXTURE_2D||R0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&R0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,O0,R0,p.__webglTexture,E0);K.bindFramebuffer(J.FRAMEBUFFER,null)}function B0(j,k,t){if(J.bindRenderbuffer(J.RENDERBUFFER,j),k.depthBuffer){let O0=k.depthTexture,R0=O0&&O0.isDepthTexture?O0.type:null,E0=I(k.stencilBuffer,R0),J8=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,b0=Y8(k);if(w0(k))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,b0,E0,k.width,k.height);else if(t)J.renderbufferStorageMultisample(J.RENDERBUFFER,b0,E0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,E0,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,J8,J.RENDERBUFFER,j)}else{let O0=k.textures;for(let R0=0;R0<O0.length;R0++){let E0=O0[R0],J8=W.convert(E0.format,E0.colorSpace),b0=W.convert(E0.type),h0=R(E0.internalFormat,J8,b0,E0.colorSpace),D8=Y8(k);if(t&&w0(k)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,D8,h0,k.width,k.height);else if(w0(k))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,D8,h0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,h0,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function e0(j,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(K.bindFramebuffer(J.FRAMEBUFFER,j),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O0=Z.get(k.depthTexture);if(O0.__renderTarget=k,!O0.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0;a(k.depthTexture,0);let R0=O0.__webglTexture,E0=Y8(k);if(k.depthTexture.format===FQ)if(w0(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,R0,0,E0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,R0,0);else if(k.depthTexture.format===N7)if(w0(k))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,R0,0,E0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,R0,0);else throw new Error("Unknown depthTexture format")}function q8(j){let k=Z.get(j),t=j.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==j.depthTexture){let O0=j.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(O0){let R0=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,O0.removeEventListener("dispose",R0)};O0.addEventListener("dispose",R0),k.__depthDisposeCallback=R0}k.__boundDepthTexture=O0}if(j.depthTexture&&!k.__autoAllocateDepthBuffer){if(t)throw new Error("target.depthTexture not supported in Cube render targets");e0(k.__webglFramebuffer,j)}else if(t){k.__webglDepthbuffer=[];for(let O0=0;O0<6;O0++)if(K.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[O0]),k.__webglDepthbuffer[O0]===void 0)k.__webglDepthbuffer[O0]=J.createRenderbuffer(),B0(k.__webglDepthbuffer[O0],j,!1);else{let R0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=k.__webglDepthbuffer[O0];J.bindRenderbuffer(J.RENDERBUFFER,E0),J.framebufferRenderbuffer(J.FRAMEBUFFER,R0,J.RENDERBUFFER,E0)}}else if(K.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),B0(k.__webglDepthbuffer,j,!1);else{let O0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,R0),J.framebufferRenderbuffer(J.FRAMEBUFFER,O0,J.RENDERBUFFER,R0)}K.bindFramebuffer(J.FRAMEBUFFER,null)}function i0(j,k,t){let O0=Z.get(j);if(k!==void 0)f0(O0.__webglFramebuffer,j,j.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(t!==void 0)q8(j)}function X0(j){let k=j.texture,t=Z.get(j),O0=Z.get(k);j.addEventListener("dispose",P);let R0=j.textures,E0=j.isWebGLCubeRenderTarget===!0,J8=R0.length>1;if(!J8){if(O0.__webglTexture===void 0)O0.__webglTexture=J.createTexture();O0.__version=k.version,Y.memory.textures++}if(E0){t.__webglFramebuffer=[];for(let b0=0;b0<6;b0++)if(k.mipmaps&&k.mipmaps.length>0){t.__webglFramebuffer[b0]=[];for(let h0=0;h0<k.mipmaps.length;h0++)t.__webglFramebuffer[b0][h0]=J.createFramebuffer()}else t.__webglFramebuffer[b0]=J.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){t.__webglFramebuffer=[];for(let b0=0;b0<k.mipmaps.length;b0++)t.__webglFramebuffer[b0]=J.createFramebuffer()}else t.__webglFramebuffer=J.createFramebuffer();if(J8)for(let b0=0,h0=R0.length;b0<h0;b0++){let D8=Z.get(R0[b0]);if(D8.__webglTexture===void 0)D8.__webglTexture=J.createTexture(),Y.memory.textures++}if(j.samples>0&&w0(j)===!1){t.__webglMultisampledFramebuffer=J.createFramebuffer(),t.__webglColorRenderbuffer=[],K.bindFramebuffer(J.FRAMEBUFFER,t.__webglMultisampledFramebuffer);for(let b0=0;b0<R0.length;b0++){let h0=R0[b0];t.__webglColorRenderbuffer[b0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,t.__webglColorRenderbuffer[b0]);let D8=W.convert(h0.format,h0.colorSpace),p=W.convert(h0.type),_0=R(h0.internalFormat,D8,p,h0.colorSpace,j.isXRRenderTarget===!0),v0=Y8(j);J.renderbufferStorageMultisample(J.RENDERBUFFER,v0,_0,j.width,j.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+b0,J.RENDERBUFFER,t.__webglColorRenderbuffer[b0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),j.depthBuffer)t.__webglDepthRenderbuffer=J.createRenderbuffer(),B0(t.__webglDepthRenderbuffer,j,!0);K.bindFramebuffer(J.FRAMEBUFFER,null)}}if(E0){K.bindTexture(J.TEXTURE_CUBE_MAP,O0.__webglTexture),W8(J.TEXTURE_CUBE_MAP,k);for(let b0=0;b0<6;b0++)if(k.mipmaps&&k.mipmaps.length>0)for(let h0=0;h0<k.mipmaps.length;h0++)f0(t.__webglFramebuffer[b0][h0],j,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+b0,h0);else f0(t.__webglFramebuffer[b0],j,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+b0,0);if(G(k))D(J.TEXTURE_CUBE_MAP);K.unbindTexture()}else if(J8){for(let b0=0,h0=R0.length;b0<h0;b0++){let D8=R0[b0],p=Z.get(D8);if(K.bindTexture(J.TEXTURE_2D,p.__webglTexture),W8(J.TEXTURE_2D,D8),f0(t.__webglFramebuffer,j,D8,J.COLOR_ATTACHMENT0+b0,J.TEXTURE_2D,0),G(D8))D(J.TEXTURE_2D)}K.unbindTexture()}else{let b0=J.TEXTURE_2D;if(j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)b0=j.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(K.bindTexture(b0,O0.__webglTexture),W8(b0,k),k.mipmaps&&k.mipmaps.length>0)for(let h0=0;h0<k.mipmaps.length;h0++)f0(t.__webglFramebuffer[h0],j,k,J.COLOR_ATTACHMENT0,b0,h0);else f0(t.__webglFramebuffer,j,k,J.COLOR_ATTACHMENT0,b0,0);if(G(k))D(b0);K.unbindTexture()}if(j.depthBuffer)q8(j)}function C0(j){let k=j.textures;for(let t=0,O0=k.length;t<O0;t++){let R0=k[t];if(G(R0)){let E0=B(j),J8=Z.get(R0).__webglTexture;K.bindTexture(E0,J8),D(E0),K.unbindTexture()}}}let S=[],n0=[];function m0(j){if(j.samples>0){if(w0(j)===!1){let{textures:k,width:t,height:O0}=j,R0=J.COLOR_BUFFER_BIT,E0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J8=Z.get(j),b0=k.length>1;if(b0)for(let h0=0;h0<k.length;h0++)K.bindFramebuffer(J.FRAMEBUFFER,J8.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+h0,J.RENDERBUFFER,null),K.bindFramebuffer(J.FRAMEBUFFER,J8.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+h0,J.TEXTURE_2D,null,0);K.bindFramebuffer(J.READ_FRAMEBUFFER,J8.__webglMultisampledFramebuffer),K.bindFramebuffer(J.DRAW_FRAMEBUFFER,J8.__webglFramebuffer);for(let h0=0;h0<k.length;h0++){if(j.resolveDepthBuffer){if(j.depthBuffer)R0|=J.DEPTH_BUFFER_BIT;if(j.stencilBuffer&&j.resolveStencilBuffer)R0|=J.STENCIL_BUFFER_BIT}if(b0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,J8.__webglColorRenderbuffer[h0]);let D8=Z.get(k[h0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,D8,0)}if(J.blitFramebuffer(0,0,t,O0,0,0,t,O0,R0,J.NEAREST),H===!0){if(S.length=0,n0.length=0,S.push(J.COLOR_ATTACHMENT0+h0),j.depthBuffer&&j.resolveDepthBuffer===!1)S.push(E0),n0.push(E0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,n0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,S)}}if(K.bindFramebuffer(J.READ_FRAMEBUFFER,null),K.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),b0)for(let h0=0;h0<k.length;h0++){K.bindFramebuffer(J.FRAMEBUFFER,J8.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+h0,J.RENDERBUFFER,J8.__webglColorRenderbuffer[h0]);let D8=Z.get(k[h0]).__webglTexture;K.bindFramebuffer(J.FRAMEBUFFER,J8.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+h0,J.TEXTURE_2D,D8,0)}K.bindFramebuffer(J.DRAW_FRAMEBUFFER,J8.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.resolveDepthBuffer===!1&&H){let k=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function Y8(j){return Math.min($.maxSamples,j.samples)}function w0(j){let k=Z.get(j);return j.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function R8(j){let k=Y.render.frame;if(N.get(j)!==k)N.set(j,k),j.update()}function j0(j,k){let{colorSpace:t,format:O0,type:R0}=j;if(j.isCompressedTexture===!0||j.isVideoTexture===!0)return k;if(t!==E7&&t!==m6)if(j8.getTransfer(t)===m8){if(O0!==o9||R0!==T6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",t);return k}function W0(j){if(typeof HTMLImageElement!=="undefined"&&j instanceof HTMLImageElement)q.width=j.naturalWidth||j.width,q.height=j.naturalHeight||j.height;else if(typeof VideoFrame!=="undefined"&&j instanceof VideoFrame)q.width=j.displayWidth,q.height=j.displayHeight;else q.width=j.width,q.height=j.height;return q}this.allocateTextureUnit=g,this.resetTextureUnits=c,this.setTexture2D=a,this.setTexture2DArray=Z0,this.setTexture3D=N0,this.setTextureCube=d,this.rebindTextures=i0,this.setupRenderTarget=X0,this.updateRenderTargetMipmap=C0,this.updateMultisampleRenderTarget=m0,this.setupDepthRenderbuffer=q8,this.setupFrameBufferTexture=f0,this.useMultisampledRTT=w0}function uH(J,Q){function K(Z,$=m6){let W,Y=j8.getTransfer($);if(Z===T6)return J.UNSIGNED_BYTE;if(Z===bK)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===hK)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===vW)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===SW)return J.BYTE;if(Z===jW)return J.SHORT;if(Z===q7)return J.UNSIGNED_SHORT;if(Z===yK)return J.INT;if(Z===CJ)return J.UNSIGNED_INT;if(Z===w6)return J.FLOAT;if(Z===H7)return J.HALF_FLOAT;if(Z===fW)return J.ALPHA;if(Z===yW)return J.RGB;if(Z===o9)return J.RGBA;if(Z===bW)return J.LUMINANCE;if(Z===hW)return J.LUMINANCE_ALPHA;if(Z===FQ)return J.DEPTH_COMPONENT;if(Z===N7)return J.DEPTH_STENCIL;if(Z===xW)return J.RED;if(Z===xK)return J.RED_INTEGER;if(Z===gW)return J.RG;if(Z===gK)return J.RG_INTEGER;if(Z===pK)return J.RGBA_INTEGER;if(Z===OQ||Z===RQ||Z===LQ||Z===_Q)if(Y===m8)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===OQ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===RQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===LQ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===_Q)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===OQ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===RQ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===LQ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===_Q)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===uK||Z===mK||Z===lK||Z===dK)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===uK)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===mK)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===lK)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===dK)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===cK||Z===nK||Z===sK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===cK||Z===nK)return Y===m8?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===sK)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===iK||Z===oK||Z===rK||Z===aK||Z===tK||Z===eK||Z===JZ||Z===QZ||Z===KZ||Z===ZZ||Z===$Z||Z===WZ||Z===UZ||Z===YZ)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===iK)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===oK)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===rK)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===aK)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===tK)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===eK)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===JZ)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===QZ)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===KZ)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===ZZ)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===$Z)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===WZ)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===UZ)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===YZ)return Y===m8?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===BQ||Z===XZ||Z===qZ)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===BQ)return Y===m8?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===XZ)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===qZ)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===pW||Z===HZ||Z===NZ||Z===EZ)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===BQ)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===HZ)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===NZ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===EZ)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===kJ)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:K}}var mH={type:"move"};class sQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new q0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new q0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new q0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let K of J.hand.values())this._getHandJoint(Q,K)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,K){let Z=null,$=null,W=null,Y=this._targetRay,U=this._grip,H=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(H&&J.hand){W=!0;for(let F of J.hand.values()){let O=Q.getJointPose(F,K),G=this._getHandJoint(H,F);if(O!==null)G.matrix.fromArray(O.transform.matrix),G.matrix.decompose(G.position,G.rotation,G.scale),G.matrixWorldNeedsUpdate=!0,G.jointRadius=O.radius;G.visible=O!==null}let q=H.joints["index-finger-tip"],N=H.joints["thumb-tip"],X=q.position.distanceTo(N.position),E=0.02,V=0.005;if(H.inputState.pinching&&X>E+V)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&X<=E-V)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if($=Q.getPose(J.gripSpace,K),$!==null){if(U.matrix.fromArray($.transform.matrix),U.matrix.decompose(U.position,U.rotation,U.scale),U.matrixWorldNeedsUpdate=!0,$.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy($.linearVelocity);else U.hasLinearVelocity=!1;if($.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy($.angularVelocity);else U.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,K),Z===null&&$!==null)Z=$;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(mH)}}}if(Y!==null)Y.visible=Z!==null;if(U!==null)U.visible=$!==null;if(H!==null)H.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let K=new q0;K.matrixAutoUpdate=!1,K.visible=!1,J.joints[Q.jointName]=K,J.add(K)}return J.joints[Q.jointName]}}var lH=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dH=`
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

}`;class uU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q,K){if(this.texture===null){let Z=new D9,$=J.properties.get(Z);if($.__webglTexture=Q.texture,Q.depthNear!==K.depthNear||Q.depthFar!==K.depthFar)this.depthNear=Q.depthNear,this.depthFar=Q.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,K=new g9({vertexShader:lH,fragmentShader:dH,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new z(new n9(20,20),K)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mU extends z6{constructor(J,Q){super();let K=this,Z=null,$=1,W=null,Y="local-floor",U=1,H=null,q=null,N=null,X=null,E=null,V=null,F=new uU,O=Q.getContextAttributes(),G=null,D=null,B=[],R=[],I=new a0,L=null,M=new R9;M.viewport=new g8;let P=new R9;P.viewport=new g8;let v=[M,P],A=new cZ,C=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(y){let F0=B[y];if(F0===void 0)F0=new sQ,B[y]=F0;return F0.getTargetRaySpace()},this.getControllerGrip=function(y){let F0=B[y];if(F0===void 0)F0=new sQ,B[y]=F0;return F0.getGripSpace()},this.getHand=function(y){let F0=B[y];if(F0===void 0)F0=new sQ,B[y]=F0;return F0.getHandSpace()};function c(y){let F0=R.indexOf(y.inputSource);if(F0===-1)return;let u0=B[F0];if(u0!==void 0)u0.update(y.inputSource,y.frame,H||W),u0.dispatchEvent({type:y.type,data:y.inputSource})}function g(){Z.removeEventListener("select",c),Z.removeEventListener("selectstart",c),Z.removeEventListener("selectend",c),Z.removeEventListener("squeeze",c),Z.removeEventListener("squeezestart",c),Z.removeEventListener("squeezeend",c),Z.removeEventListener("end",g),Z.removeEventListener("inputsourceschange",m);for(let y=0;y<B.length;y++){let F0=R[y];if(F0===null)continue;R[y]=null,B[y].disconnect(F0)}C=null,b=null,F.reset(),J.setRenderTarget(G),E=null,X=null,N=null,Z=null,D=null,W8.stop(),K.isPresenting=!1,J.setPixelRatio(L),J.setSize(I.width,I.height,!1),K.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(y){if($=y,K.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(y){if(Y=y,K.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||W},this.setReferenceSpace=function(y){H=y},this.getBaseLayer=function(){return X!==null?X:E},this.getBinding=function(){return N},this.getFrame=function(){return V},this.getSession=function(){return Z},this.setSession=async function(y){if(Z=y,Z!==null){if(G=J.getRenderTarget(),Z.addEventListener("select",c),Z.addEventListener("selectstart",c),Z.addEventListener("selectend",c),Z.addEventListener("squeeze",c),Z.addEventListener("squeezestart",c),Z.addEventListener("squeezeend",c),Z.addEventListener("end",g),Z.addEventListener("inputsourceschange",m),O.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(I),!(Z.enabledFeatures!==void 0&&Z.enabledFeatures.includes("layers"))){let u0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:$};E=new XRWebGLLayer(Z,Q,u0),Z.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new q6(E.framebufferWidth,E.framebufferHeight,{format:o9,type:T6,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil})}else{let u0=null,f0=null,B0=null;if(O.depth)B0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,u0=O.stencil?N7:FQ,f0=O.stencil?kJ:CJ;let e0={colorFormat:Q.RGBA8,depthFormat:B0,scaleFactor:$};N=new XRWebGLBinding(Z,Q),X=N.createProjectionLayer(e0),Z.updateRenderState({layers:[X]}),J.setPixelRatio(1),J.setSize(X.textureWidth,X.textureHeight,!1),D=new q6(X.textureWidth,X.textureHeight,{format:o9,type:T6,depthTexture:new SQ(X.textureWidth,X.textureHeight,f0,void 0,void 0,void 0,void 0,void 0,void 0,u0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:X.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(U),H=null,W=await Z.requestReferenceSpace(Y),W8.setContext(Z),W8.start(),K.isPresenting=!0,K.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return F.getDepthTexture()};function m(y){for(let F0=0;F0<y.removed.length;F0++){let u0=y.removed[F0],f0=R.indexOf(u0);if(f0>=0)R[f0]=null,B[f0].disconnect(u0)}for(let F0=0;F0<y.added.length;F0++){let u0=y.added[F0],f0=R.indexOf(u0);if(f0===-1){for(let e0=0;e0<B.length;e0++)if(e0>=R.length){R.push(u0),f0=e0;break}else if(R[e0]===null){R[e0]=u0,f0=e0;break}if(f0===-1)break}let B0=B[f0];if(B0)B0.connect(u0)}}let a=new w,Z0=new w;function N0(y,F0,u0){a.setFromMatrixPosition(F0.matrixWorld),Z0.setFromMatrixPosition(u0.matrixWorld);let f0=a.distanceTo(Z0),B0=F0.projectionMatrix.elements,e0=u0.projectionMatrix.elements,q8=B0[14]/(B0[10]-1),i0=B0[14]/(B0[10]+1),X0=(B0[9]+1)/B0[5],C0=(B0[9]-1)/B0[5],S=(B0[8]-1)/B0[0],n0=(e0[8]+1)/e0[0],m0=q8*S,Y8=q8*n0,w0=f0/(-S+n0),R8=w0*-S;if(F0.matrixWorld.decompose(y.position,y.quaternion,y.scale),y.translateX(R8),y.translateZ(w0),y.matrixWorld.compose(y.position,y.quaternion,y.scale),y.matrixWorldInverse.copy(y.matrixWorld).invert(),B0[10]===-1)y.projectionMatrix.copy(F0.projectionMatrix),y.projectionMatrixInverse.copy(F0.projectionMatrixInverse);else{let j0=q8+w0,W0=i0+w0,j=m0-R8,k=Y8+(f0-R8),t=X0*i0/W0*j0,O0=C0*i0/W0*j0;y.projectionMatrix.makePerspective(j,k,t,O0,j0,W0),y.projectionMatrixInverse.copy(y.projectionMatrix).invert()}}function d(y,F0){if(F0===null)y.matrixWorld.copy(y.matrix);else y.matrixWorld.multiplyMatrices(F0.matrixWorld,y.matrix);y.matrixWorldInverse.copy(y.matrixWorld).invert()}this.updateCamera=function(y){if(Z===null)return;let{near:F0,far:u0}=y;if(F.texture!==null){if(F.depthNear>0)F0=F.depthNear;if(F.depthFar>0)u0=F.depthFar}if(A.near=P.near=M.near=F0,A.far=P.far=M.far=u0,C!==A.near||b!==A.far)Z.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,b=A.far;M.layers.mask=y.layers.mask|2,P.layers.mask=y.layers.mask|4,A.layers.mask=M.layers.mask|P.layers.mask;let f0=y.parent,B0=A.cameras;d(A,f0);for(let e0=0;e0<B0.length;e0++)d(B0[e0],f0);if(B0.length===2)N0(A,M,P);else A.projectionMatrix.copy(M.projectionMatrix);r(y,A,f0)};function r(y,F0,u0){if(u0===null)y.matrix.copy(F0.matrixWorld);else y.matrix.copy(u0.matrixWorld),y.matrix.invert(),y.matrix.multiply(F0.matrixWorld);if(y.matrix.decompose(y.position,y.quaternion,y.scale),y.updateMatrixWorld(!0),y.projectionMatrix.copy(F0.projectionMatrix),y.projectionMatrixInverse.copy(F0.projectionMatrixInverse),y.isPerspectiveCamera)y.fov=RJ*2*Math.atan(1/y.projectionMatrix.elements[5]),y.zoom=1}this.getCamera=function(){return A},this.getFoveation=function(){if(X===null&&E===null)return;return U},this.setFoveation=function(y){if(U=y,X!==null)X.fixedFoveation=y;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=y},this.hasDepthSensing=function(){return F.texture!==null},this.getDepthSensingMesh=function(){return F.getMesh(A)};let M0=null;function K8(y,F0){if(q=F0.getViewerPose(H||W),V=F0,q!==null){let u0=q.views;if(E!==null)J.setRenderTargetFramebuffer(D,E.framebuffer),J.setRenderTarget(D);let f0=!1;if(u0.length!==A.cameras.length)A.cameras.length=0,f0=!0;for(let e0=0;e0<u0.length;e0++){let q8=u0[e0],i0=null;if(E!==null)i0=E.getViewport(q8);else{let C0=N.getViewSubImage(X,q8);if(i0=C0.viewport,e0===0)J.setRenderTargetTextures(D,C0.colorTexture,X.ignoreDepthValues?void 0:C0.depthStencilTexture),J.setRenderTarget(D)}let X0=v[e0];if(X0===void 0)X0=new R9,X0.layers.enable(e0),X0.viewport=new g8,v[e0]=X0;if(X0.matrix.fromArray(q8.transform.matrix),X0.matrix.decompose(X0.position,X0.quaternion,X0.scale),X0.projectionMatrix.fromArray(q8.projectionMatrix),X0.projectionMatrixInverse.copy(X0.projectionMatrix).invert(),X0.viewport.set(i0.x,i0.y,i0.width,i0.height),e0===0)A.matrix.copy(X0.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale);if(f0===!0)A.cameras.push(X0)}let B0=Z.enabledFeatures;if(B0&&B0.includes("depth-sensing")){let e0=N.getDepthInformation(u0[0]);if(e0&&e0.isValid&&e0.texture)F.init(J,e0,Z.renderState)}}for(let u0=0;u0<B.length;u0++){let f0=R[u0],B0=B[u0];if(f0!==null&&B0!==void 0)B0.update(f0,F0,H||W)}if(M0)M0(y,F0);if(F0.detectedPlanes)K.dispatchEvent({type:"planesdetected",data:F0});V=null}let W8=new SU;W8.setAnimationLoop(K8),this.setAnimationLoop=function(y){M0=y},this.dispose=function(){}}}var r6=new c9,cH=new b8;function nH(J,Q){function K(G,D){if(G.matrixAutoUpdate===!0)G.updateMatrix();D.value.copy(G.matrix)}function Z(G,D){if(D.color.getRGB(G.fogColor.value,BZ(J)),D.isFog)G.fogNear.value=D.near,G.fogFar.value=D.far;else if(D.isFogExp2)G.fogDensity.value=D.density}function $(G,D,B,R,I){if(D.isMeshBasicMaterial)W(G,D);else if(D.isMeshLambertMaterial)W(G,D);else if(D.isMeshToonMaterial)W(G,D),X(G,D);else if(D.isMeshPhongMaterial)W(G,D),N(G,D);else if(D.isMeshStandardMaterial){if(W(G,D),E(G,D),D.isMeshPhysicalMaterial)V(G,D,I)}else if(D.isMeshMatcapMaterial)W(G,D),F(G,D);else if(D.isMeshDepthMaterial)W(G,D);else if(D.isMeshDistanceMaterial)W(G,D),O(G,D);else if(D.isMeshNormalMaterial)W(G,D);else if(D.isLineBasicMaterial){if(Y(G,D),D.isLineDashedMaterial)U(G,D)}else if(D.isPointsMaterial)H(G,D,B,R);else if(D.isSpriteMaterial)q(G,D);else if(D.isShadowMaterial)G.color.value.copy(D.color),G.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function W(G,D){if(G.opacity.value=D.opacity,D.color)G.diffuse.value.copy(D.color);if(D.emissive)G.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)G.map.value=D.map,K(D.map,G.mapTransform);if(D.alphaMap)G.alphaMap.value=D.alphaMap,K(D.alphaMap,G.alphaMapTransform);if(D.bumpMap){if(G.bumpMap.value=D.bumpMap,K(D.bumpMap,G.bumpMapTransform),G.bumpScale.value=D.bumpScale,D.side===L9)G.bumpScale.value*=-1}if(D.normalMap){if(G.normalMap.value=D.normalMap,K(D.normalMap,G.normalMapTransform),G.normalScale.value.copy(D.normalScale),D.side===L9)G.normalScale.value.negate()}if(D.displacementMap)G.displacementMap.value=D.displacementMap,K(D.displacementMap,G.displacementMapTransform),G.displacementScale.value=D.displacementScale,G.displacementBias.value=D.displacementBias;if(D.emissiveMap)G.emissiveMap.value=D.emissiveMap,K(D.emissiveMap,G.emissiveMapTransform);if(D.specularMap)G.specularMap.value=D.specularMap,K(D.specularMap,G.specularMapTransform);if(D.alphaTest>0)G.alphaTest.value=D.alphaTest;let B=Q.get(D),R=B.envMap,I=B.envMapRotation;if(R){if(G.envMap.value=R,r6.copy(I),r6.x*=-1,r6.y*=-1,r6.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)r6.y*=-1,r6.z*=-1;G.envMapRotation.value.setFromMatrix4(cH.makeRotationFromEuler(r6)),G.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,G.reflectivity.value=D.reflectivity,G.ior.value=D.ior,G.refractionRatio.value=D.refractionRatio}if(D.lightMap)G.lightMap.value=D.lightMap,G.lightMapIntensity.value=D.lightMapIntensity,K(D.lightMap,G.lightMapTransform);if(D.aoMap)G.aoMap.value=D.aoMap,G.aoMapIntensity.value=D.aoMapIntensity,K(D.aoMap,G.aoMapTransform)}function Y(G,D){if(G.diffuse.value.copy(D.color),G.opacity.value=D.opacity,D.map)G.map.value=D.map,K(D.map,G.mapTransform)}function U(G,D){G.dashSize.value=D.dashSize,G.totalSize.value=D.dashSize+D.gapSize,G.scale.value=D.scale}function H(G,D,B,R){if(G.diffuse.value.copy(D.color),G.opacity.value=D.opacity,G.size.value=D.size*B,G.scale.value=R*0.5,D.map)G.map.value=D.map,K(D.map,G.uvTransform);if(D.alphaMap)G.alphaMap.value=D.alphaMap,K(D.alphaMap,G.alphaMapTransform);if(D.alphaTest>0)G.alphaTest.value=D.alphaTest}function q(G,D){if(G.diffuse.value.copy(D.color),G.opacity.value=D.opacity,G.rotation.value=D.rotation,D.map)G.map.value=D.map,K(D.map,G.mapTransform);if(D.alphaMap)G.alphaMap.value=D.alphaMap,K(D.alphaMap,G.alphaMapTransform);if(D.alphaTest>0)G.alphaTest.value=D.alphaTest}function N(G,D){G.specular.value.copy(D.specular),G.shininess.value=Math.max(D.shininess,0.0001)}function X(G,D){if(D.gradientMap)G.gradientMap.value=D.gradientMap}function E(G,D){if(G.metalness.value=D.metalness,D.metalnessMap)G.metalnessMap.value=D.metalnessMap,K(D.metalnessMap,G.metalnessMapTransform);if(G.roughness.value=D.roughness,D.roughnessMap)G.roughnessMap.value=D.roughnessMap,K(D.roughnessMap,G.roughnessMapTransform);if(D.envMap)G.envMapIntensity.value=D.envMapIntensity}function V(G,D,B){if(G.ior.value=D.ior,D.sheen>0){if(G.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),G.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)G.sheenColorMap.value=D.sheenColorMap,K(D.sheenColorMap,G.sheenColorMapTransform);if(D.sheenRoughnessMap)G.sheenRoughnessMap.value=D.sheenRoughnessMap,K(D.sheenRoughnessMap,G.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(G.clearcoat.value=D.clearcoat,G.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)G.clearcoatMap.value=D.clearcoatMap,K(D.clearcoatMap,G.clearcoatMapTransform);if(D.clearcoatRoughnessMap)G.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,K(D.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(G.clearcoatNormalMap.value=D.clearcoatNormalMap,K(D.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===L9)G.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)G.dispersion.value=D.dispersion;if(D.iridescence>0){if(G.iridescence.value=D.iridescence,G.iridescenceIOR.value=D.iridescenceIOR,G.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],G.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)G.iridescenceMap.value=D.iridescenceMap,K(D.iridescenceMap,G.iridescenceMapTransform);if(D.iridescenceThicknessMap)G.iridescenceThicknessMap.value=D.iridescenceThicknessMap,K(D.iridescenceThicknessMap,G.iridescenceThicknessMapTransform)}if(D.transmission>0){if(G.transmission.value=D.transmission,G.transmissionSamplerMap.value=B.texture,G.transmissionSamplerSize.value.set(B.width,B.height),D.transmissionMap)G.transmissionMap.value=D.transmissionMap,K(D.transmissionMap,G.transmissionMapTransform);if(G.thickness.value=D.thickness,D.thicknessMap)G.thicknessMap.value=D.thicknessMap,K(D.thicknessMap,G.thicknessMapTransform);G.attenuationDistance.value=D.attenuationDistance,G.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(G.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)G.anisotropyMap.value=D.anisotropyMap,K(D.anisotropyMap,G.anisotropyMapTransform)}if(G.specularIntensity.value=D.specularIntensity,G.specularColor.value.copy(D.specularColor),D.specularColorMap)G.specularColorMap.value=D.specularColorMap,K(D.specularColorMap,G.specularColorMapTransform);if(D.specularIntensityMap)G.specularIntensityMap.value=D.specularIntensityMap,K(D.specularIntensityMap,G.specularIntensityMapTransform)}function F(G,D){if(D.matcap)G.matcap.value=D.matcap}function O(G,D){let B=Q.get(D).light;G.referencePosition.value.setFromMatrixPosition(B.matrixWorld),G.nearDistance.value=B.shadow.camera.near,G.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:$}}function sH(J,Q,K,Z){let $={},W={},Y=[],U=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(B,R){let I=R.program;Z.uniformBlockBinding(B,I)}function q(B,R){let I=$[B.id];if(I===void 0)F(B),I=N(B),$[B.id]=I,B.addEventListener("dispose",G);let L=R.program;Z.updateUBOMapping(B,L);let M=Q.render.frame;if(W[B.id]!==M)E(B),W[B.id]=M}function N(B){let R=X();B.__bindingPointIndex=R;let I=J.createBuffer(),L=B.__size,M=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,L,M),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,R,I),I}function X(){for(let B=0;B<U;B++)if(Y.indexOf(B)===-1)return Y.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function E(B){let R=$[B.id],I=B.uniforms,L=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,R);for(let M=0,P=I.length;M<P;M++){let v=Array.isArray(I[M])?I[M]:[I[M]];for(let A=0,C=v.length;A<C;A++){let b=v[A];if(V(b,M,A,L)===!0){let c=b.__offset,g=Array.isArray(b.value)?b.value:[b.value],m=0;for(let a=0;a<g.length;a++){let Z0=g[a],N0=O(Z0);if(typeof Z0==="number"||typeof Z0==="boolean")b.__data[0]=Z0,J.bufferSubData(J.UNIFORM_BUFFER,c+m,b.__data);else if(Z0.isMatrix3)b.__data[0]=Z0.elements[0],b.__data[1]=Z0.elements[1],b.__data[2]=Z0.elements[2],b.__data[3]=0,b.__data[4]=Z0.elements[3],b.__data[5]=Z0.elements[4],b.__data[6]=Z0.elements[5],b.__data[7]=0,b.__data[8]=Z0.elements[6],b.__data[9]=Z0.elements[7],b.__data[10]=Z0.elements[8],b.__data[11]=0;else Z0.toArray(b.__data,m),m+=N0.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,c,b.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function V(B,R,I,L){let M=B.value,P=R+"_"+I;if(L[P]===void 0){if(typeof M==="number"||typeof M==="boolean")L[P]=M;else L[P]=M.clone();return!0}else{let v=L[P];if(typeof M==="number"||typeof M==="boolean"){if(v!==M)return L[P]=M,!0}else if(v.equals(M)===!1)return v.copy(M),!0}return!1}function F(B){let R=B.uniforms,I=0,L=16;for(let P=0,v=R.length;P<v;P++){let A=Array.isArray(R[P])?R[P]:[R[P]];for(let C=0,b=A.length;C<b;C++){let c=A[C],g=Array.isArray(c.value)?c.value:[c.value];for(let m=0,a=g.length;m<a;m++){let Z0=g[m],N0=O(Z0),d=I%L,r=d%N0.boundary,M0=d+r;if(I+=r,M0!==0&&L-M0<N0.storage)I+=L-M0;c.__data=new Float32Array(N0.storage/Float32Array.BYTES_PER_ELEMENT),c.__offset=I,I+=N0.storage}}}let M=I%L;if(M>0)I+=L-M;return B.__size=I,B.__cache={},this}function O(B){let R={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")R.boundary=4,R.storage=4;else if(B.isVector2)R.boundary=8,R.storage=8;else if(B.isVector3||B.isColor)R.boundary=16,R.storage=12;else if(B.isVector4)R.boundary=16,R.storage=16;else if(B.isMatrix3)R.boundary=48,R.storage=48;else if(B.isMatrix4)R.boundary=64,R.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return R}function G(B){let R=B.target;R.removeEventListener("dispose",G);let I=Y.indexOf(R.__bindingPointIndex);Y.splice(I,1),J.deleteBuffer($[R.id]),delete $[R.id],delete W[R.id]}function D(){for(let B in $)J.deleteBuffer($[B]);Y=[],$={},W={}}return{bind:H,update:q,dispose:D}}class $${constructor(J={}){let{canvas:Q=tW(),context:K=null,depth:Z=!0,stencil:$=!1,alpha:W=!1,antialias:Y=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:H=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:N=!1,reverseDepthBuffer:X=!1}=J;this.isWebGLRenderer=!0;let E;if(K!==null){if(typeof WebGLRenderingContext!=="undefined"&&K instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=K.getContextAttributes().alpha}else E=W;let V=new Uint32Array(4),F=new Int32Array(4),O=null,G=null,D=[],B=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=PJ,this.toneMapping=X6,this.toneMappingExposure=1;let R=this,I=!1,L=0,M=0,P=null,v=-1,A=null,C=new g8,b=new g8,c=null,g=new d0(0),m=0,a=Q.width,Z0=Q.height,N0=1,d=null,r=null,M0=new g8(0,0,a,Z0),K8=new g8(0,0,a,Z0),W8=!1,y=new V7,F0=!1,u0=!1;this.transmissionResolutionScale=1;let f0=new b8,B0=new b8,e0=new w,q8=new g8,i0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X0=!1;function C0(){return P===null?N0:1}let S=K;function n0(T,s){return Q.getContext(T,s)}try{let T={alpha:!0,depth:Z,stencil:$,antialias:Y,premultipliedAlpha:U,preserveDrawingBuffer:H,powerPreference:q,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${r$}`);if(Q.addEventListener("webglcontextlost",Y0,!1),Q.addEventListener("webglcontextrestored",K0,!1),Q.addEventListener("webglcontextcreationerror",z0,!1),S===null){if(S=n0("webgl2",T),S===null)if(n0("webgl2"))throw new Error("Error creating WebGL context with your selected attributes.");else throw new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let m0,Y8,w0,R8,j0,W0,j,k,t,O0,R0,E0,J8,b0,h0,D8,p,_0,v0,k0,D0,g0,o0,Q8;function x(){if(m0=new Hq(S),m0.init(),g0=new uH(S,m0),Y8=new $q(S,m0,J,g0),w0=new gH(S,m0),Y8.reverseDepthBuffer&&X)w0.buffers.depth.setReversed(!0);R8=new Gq(S),j0=new kH,W0=new pH(S,m0,w0,j0,Y8,g0,R8),j=new Uq(R),k=new qq(R),t=new _1(S),o0=new Kq(S,t),O0=new Nq(S,t,R8,o0),R0=new Vq(S,O0,t,R8),v0=new Dq(S,Y8,W0),D8=new Wq(j0),E0=new CH(R,j,k,m0,Y8,o0,D8),J8=new nH(R,j0),b0=new TH,h0=new fH(m0),_0=new Qq(R,j,k,w0,R0,E,U),p=new hH(R,R0,Y8),Q8=new sH(S,R8,Y8,w0),k0=new Zq(S,m0,R8),D0=new Eq(S,m0,R8),R8.programs=E0.programs,R.capabilities=Y8,R.extensions=m0,R.properties=j0,R.renderLists=b0,R.shadowMap=p,R.state=w0,R.info=R8}x();let V0=new mU(R,S);this.xr=V0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let T=m0.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=m0.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return N0},this.setPixelRatio=function(T){if(T===void 0)return;N0=T,this.setSize(a,Z0,!1)},this.getSize=function(T){return T.set(a,Z0)},this.setSize=function(T,s,Q0=!0){if(V0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(a=T,Z0=s,Q.width=Math.floor(T*N0),Q.height=Math.floor(s*N0),Q0===!0)Q.style.width=T+"px",Q.style.height=s+"px";this.setViewport(0,0,T,s)},this.getDrawingBufferSize=function(T){return T.set(a*N0,Z0*N0).floor()},this.setDrawingBufferSize=function(T,s,Q0){a=T,Z0=s,N0=Q0,Q.width=Math.floor(T*Q0),Q.height=Math.floor(s*Q0),this.setViewport(0,0,T,s)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(M0)},this.setViewport=function(T,s,Q0,U0){if(T.isVector4)M0.set(T.x,T.y,T.z,T.w);else M0.set(T,s,Q0,U0);w0.viewport(C.copy(M0).multiplyScalar(N0).round())},this.getScissor=function(T){return T.copy(K8)},this.setScissor=function(T,s,Q0,U0){if(T.isVector4)K8.set(T.x,T.y,T.z,T.w);else K8.set(T,s,Q0,U0);w0.scissor(b.copy(K8).multiplyScalar(N0).round())},this.getScissorTest=function(){return W8},this.setScissorTest=function(T){w0.setScissorTest(W8=T)},this.setOpaqueSort=function(T){d=T},this.setTransparentSort=function(T){r=T},this.getClearColor=function(T){return T.copy(_0.getClearColor())},this.setClearColor=function(){_0.setClearColor.apply(_0,arguments)},this.getClearAlpha=function(){return _0.getClearAlpha()},this.setClearAlpha=function(){_0.setClearAlpha.apply(_0,arguments)},this.clear=function(T=!0,s=!0,Q0=!0){let U0=0;if(T){let i=!1;if(P!==null){let A0=P.texture.format;i=A0===pK||A0===gK||A0===xK}if(i){let A0=P.texture.type,x0=A0===T6||A0===CJ||A0===q7||A0===kJ||A0===bK||A0===hK,s0=_0.getClearColor(),r0=_0.getClearAlpha(),V8=s0.r,F8=s0.g,$8=s0.b;if(x0)V[0]=V8,V[1]=F8,V[2]=$8,V[3]=r0,S.clearBufferuiv(S.COLOR,0,V);else F[0]=V8,F[1]=F8,F[2]=$8,F[3]=r0,S.clearBufferiv(S.COLOR,0,F)}else U0|=S.COLOR_BUFFER_BIT}if(s)U0|=S.DEPTH_BUFFER_BIT;if(Q0)U0|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);S.clear(U0)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",K0,!1),Q.removeEventListener("webglcontextcreationerror",z0,!1),_0.dispose(),b0.dispose(),h0.dispose(),j0.dispose(),j.dispose(),k.dispose(),R0.dispose(),o0.dispose(),Q8.dispose(),E0.dispose(),V0.dispose(),V0.removeEventListener("sessionstart",J0),V0.removeEventListener("sessionend",c8),Y9.stop()};function Y0(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function K0(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=R8.autoReset,s=p.enabled,Q0=p.autoUpdate,U0=p.needsUpdate,i=p.type;x(),R8.autoReset=T,p.enabled=s,p.autoUpdate=Q0,p.needsUpdate=U0,p.type=i}function z0(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function S0(T){let s=T.target;s.removeEventListener("dispose",S0),E8(s)}function E8(T){k8(T),j0.remove(T)}function k8(T){let s=j0.get(T).programs;if(s!==void 0){if(s.forEach(function(Q0){E0.releaseProgram(Q0)}),T.isShaderMaterial)E0.releaseShaderCache(T)}}this.renderBufferDirect=function(T,s,Q0,U0,i,A0){if(s===null)s=i0;let x0=i.isMesh&&i.matrixWorld.determinant()<0,s0=pJ(T,s,Q0,U0,i);w0.setMaterial(U0,x0);let r0=Q0.index,V8=1;if(U0.wireframe===!0){if(r0=O0.getWireframeAttribute(Q0),r0===void 0)return;V8=2}let F8=Q0.drawRange,$8=Q0.attributes.position,P8=F8.start*V8,S8=(F8.start+F8.count)*V8;if(A0!==null)P8=Math.max(P8,A0.start*V8),S8=Math.min(S8,(A0.start+A0.count)*V8);if(r0!==null)P8=Math.max(P8,0),S8=Math.min(S8,r0.count);else if($8!==void 0&&$8!==null)P8=Math.max(P8,0),S8=Math.min(S8,$8.count);let o8=S8-P8;if(o8<0||o8===1/0)return;o0.setup(i,U0,s0,Q0,r0);let s8,T8=k0;if(r0!==null)s8=t.get(r0),T8=D0,T8.setIndex(s8);if(i.isMesh)if(U0.wireframe===!0)w0.setLineWidth(U0.wireframeLinewidth*C0()),T8.setMode(S.LINES);else T8.setMode(S.TRIANGLES);else if(i.isLine){let U8=U0.linewidth;if(U8===void 0)U8=1;if(w0.setLineWidth(U8*C0()),i.isLineSegments)T8.setMode(S.LINES);else if(i.isLineLoop)T8.setMode(S.LINE_LOOP);else T8.setMode(S.LINE_STRIP)}else if(i.isPoints)T8.setMode(S.POINTS);else if(i.isSprite)T8.setMode(S.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)T8.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(!m0.get("WEBGL_multi_draw")){let{_multiDrawStarts:U8,_multiDrawCounts:K9,_multiDrawCount:v8}=i,I9=r0?t.get(r0).bytesPerElement:1,R6=j0.get(U0).currentProgram.getUniforms();for(let A9=0;A9<v8;A9++)R6.setValue(S,"_gl_DrawID",A9),T8.render(U8[A9]/I9,K9[A9])}else T8.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)T8.renderInstances(P8,o8,i.count);else if(Q0.isInstancedBufferGeometry){let U8=Q0._maxInstanceCount!==void 0?Q0._maxInstanceCount:1/0,K9=Math.min(Q0.instanceCount,U8);T8.renderInstances(P8,o8,K9)}else T8.render(P8,o8)};function w8(T,s,Q0){if(T.transparent===!0&&T.side===l8&&T.forceSinglePass===!1)T.side=L9,T.needsUpdate=!0,B9(T,s,Q0),T.side=LJ,T.needsUpdate=!0,B9(T,s,Q0),T.side=l8;else B9(T,s,Q0)}this.compile=function(T,s,Q0=null){if(Q0===null)Q0=T;if(G=h0.get(Q0),G.init(s),B.push(G),Q0.traverseVisible(function(i){if(i.isLight&&i.layers.test(s.layers)){if(G.pushLight(i),i.castShadow)G.pushShadow(i)}}),T!==Q0)T.traverseVisible(function(i){if(i.isLight&&i.layers.test(s.layers)){if(G.pushLight(i),i.castShadow)G.pushShadow(i)}});G.setupLights();let U0=new Set;return T.traverse(function(i){if(!(i.isMesh||i.isPoints||i.isLine||i.isSprite))return;let A0=i.material;if(A0)if(Array.isArray(A0))for(let x0=0;x0<A0.length;x0++){let s0=A0[x0];w8(s0,Q0,i),U0.add(s0)}else w8(A0,Q0,i),U0.add(A0)}),B.pop(),G=null,U0},this.compileAsync=function(T,s,Q0=null){let U0=this.compile(T,s,Q0);return new Promise((i)=>{function A0(){if(U0.forEach(function(x0){if(j0.get(x0).currentProgram.isReady())U0.delete(x0)}),U0.size===0){i(T);return}setTimeout(A0,10)}if(m0.get("KHR_parallel_shader_compile")!==null)A0();else setTimeout(A0,10)})};let B8=null;function C9(T){if(B8)B8(T)}function J0(){Y9.stop()}function c8(){Y9.start()}let Y9=new SU;if(Y9.setAnimationLoop(C9),typeof self!=="undefined")Y9.setContext(self);this.setAnimationLoop=function(T){B8=T,V0.setAnimationLoop(T),T===null?Y9.stop():Y9.start()},V0.addEventListener("sessionstart",J0),V0.addEventListener("sessionend",c8),this.render=function(T,s){if(s!==void 0&&s.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(s.parent===null&&s.matrixWorldAutoUpdate===!0)s.updateMatrixWorld();if(V0.enabled===!0&&V0.isPresenting===!0){if(V0.cameraAutoUpdate===!0)V0.updateCamera(s);s=V0.getCamera()}if(T.isScene===!0)T.onBeforeRender(R,T,s,P);if(G=h0.get(T,B.length),G.init(s),B.push(G),B0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),y.setFromProjectionMatrix(B0),u0=this.localClippingEnabled,F0=D8.init(this.clippingPlanes,u0),O=b0.get(T,D.length),O.init(),D.push(O),V0.enabled===!0&&V0.isPresenting===!0){let A0=R.xr.getDepthSensingMesh();if(A0!==null)k9(A0,s,-1/0,R.sortObjects)}if(k9(T,s,0,R.sortObjects),O.finish(),R.sortObjects===!0)O.sort(d,r);if(X0=V0.enabled===!1||V0.isPresenting===!1||V0.hasDepthSensing()===!1,X0)_0.addToRenderList(O,T);if(this.info.render.frame++,F0===!0)D8.beginShadows();let Q0=G.state.shadowsArray;if(p.render(Q0,T,s),F0===!0)D8.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:U0,transmissive:i}=O;if(G.setupLights(),s.isArrayCamera){let A0=s.cameras;if(i.length>0)for(let x0=0,s0=A0.length;x0<s0;x0++){let r0=A0[x0];T9(U0,i,T,r0)}if(X0)_0.render(T);for(let x0=0,s0=A0.length;x0<s0;x0++){let r0=A0[x0];P9(O,T,r0,r0.viewport)}}else{if(i.length>0)T9(U0,i,T,s);if(X0)_0.render(T);P9(O,T,s)}if(P!==null&&M===0)W0.updateMultisampleRenderTarget(P),W0.updateRenderTargetMipmap(P);if(T.isScene===!0)T.onAfterRender(R,T,s);if(o0.resetDefaultState(),v=-1,A=null,B.pop(),B.length>0){if(G=B[B.length-1],F0===!0)D8.setGlobalState(R.clippingPlanes,G.state.camera)}else G=null;if(D.pop(),D.length>0)O=D[D.length-1];else O=null};function k9(T,s,Q0,U0){if(T.visible===!1)return;if(T.layers.test(s.layers)){if(T.isGroup)Q0=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(s)}else if(T.isLight){if(G.pushLight(T),T.castShadow)G.pushShadow(T)}else if(T.isSprite){if(!T.frustumCulled||y.intersectsSprite(T)){if(U0)q8.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B0);let x0=R0.update(T),s0=T.material;if(s0.visible)O.push(T,x0,s0,Q0,q8.z,null)}}else if(T.isMesh||T.isLine||T.isPoints){if(!T.frustumCulled||y.intersectsObject(T)){let x0=R0.update(T),s0=T.material;if(U0){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();q8.copy(T.boundingSphere.center)}else{if(x0.boundingSphere===null)x0.computeBoundingSphere();q8.copy(x0.boundingSphere.center)}q8.applyMatrix4(T.matrixWorld).applyMatrix4(B0)}if(Array.isArray(s0)){let r0=x0.groups;for(let V8=0,F8=r0.length;V8<F8;V8++){let $8=r0[V8],P8=s0[$8.materialIndex];if(P8&&P8.visible)O.push(T,x0,P8,Q0,q8.z,$8)}}else if(s0.visible)O.push(T,x0,s0,Q0,q8.z,null)}}}let A0=T.children;for(let x0=0,s0=A0.length;x0<s0;x0++)k9(A0[x0],s,Q0,U0)}function P9(T,s,Q0,U0){let{opaque:i,transmissive:A0,transparent:x0}=T;if(G.setupLightsView(Q0),F0===!0)D8.setGlobalState(R.clippingPlanes,Q0);if(U0)w0.viewport(C.copy(U0));if(i.length>0)l0(i,s,Q0);if(A0.length>0)l0(A0,s,Q0);if(x0.length>0)l0(x0,s,Q0);w0.buffers.depth.setTest(!0),w0.buffers.depth.setMask(!0),w0.buffers.color.setMask(!0),w0.setPolygonOffset(!1)}function T9(T,s,Q0,U0){if((Q0.isScene===!0?Q0.overrideMaterial:null)!==null)return;if(G.state.transmissionRenderTarget[U0.id]===void 0)G.state.transmissionRenderTarget[U0.id]=new q6(1,1,{generateMipmaps:!0,type:m0.has("EXT_color_buffer_half_float")||m0.has("EXT_color_buffer_float")?H7:T6,minFilter:MJ,samples:4,stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:j8.workingColorSpace});let A0=G.state.transmissionRenderTarget[U0.id],x0=U0.viewport||C;A0.setSize(x0.z*R.transmissionResolutionScale,x0.w*R.transmissionResolutionScale);let s0=R.getRenderTarget();if(R.setRenderTarget(A0),R.getClearColor(g),m=R.getClearAlpha(),m<1)R.setClearColor(16777215,0.5);if(R.clear(),X0)_0.render(Q0);let r0=R.toneMapping;R.toneMapping=X6;let V8=U0.viewport;if(U0.viewport!==void 0)U0.viewport=void 0;if(G.setupLightsView(U0),F0===!0)D8.setGlobalState(R.clippingPlanes,U0);if(l0(T,Q0,U0),W0.updateMultisampleRenderTarget(A0),W0.updateRenderTargetMipmap(A0),m0.has("WEBGL_multisampled_render_to_texture")===!1){let F8=!1;for(let $8=0,P8=s.length;$8<P8;$8++){let S8=s[$8],o8=S8.object,s8=S8.geometry,T8=S8.material,U8=S8.group;if(T8.side===l8&&o8.layers.test(U0.layers)){let K9=T8.side;T8.side=L9,T8.needsUpdate=!0,L0(o8,Q0,U0,s8,T8,U8),T8.side=K9,T8.needsUpdate=!0,F8=!0}}if(F8===!0)W0.updateMultisampleRenderTarget(A0),W0.updateRenderTargetMipmap(A0)}if(R.setRenderTarget(s0),R.setClearColor(g,m),V8!==void 0)U0.viewport=V8;R.toneMapping=r0}function l0(T,s,Q0){let U0=s.isScene===!0?s.overrideMaterial:null;for(let i=0,A0=T.length;i<A0;i++){let x0=T[i],s0=x0.object,r0=x0.geometry,V8=U0===null?x0.material:U0,F8=x0.group;if(s0.layers.test(Q0.layers))L0(s0,s,Q0,r0,V8,F8)}}function L0(T,s,Q0,U0,i,A0){if(T.onBeforeRender(R,s,Q0,U0,i,A0),T.modelViewMatrix.multiplyMatrices(Q0.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),i.onBeforeRender(R,s,Q0,U0,T,A0),i.transparent===!0&&i.side===l8&&i.forceSinglePass===!1)i.side=L9,i.needsUpdate=!0,R.renderBufferDirect(Q0,s,U0,i,T,A0),i.side=LJ,i.needsUpdate=!0,R.renderBufferDirect(Q0,s,U0,i,T,A0),i.side=l8;else R.renderBufferDirect(Q0,s,U0,i,T,A0);T.onAfterRender(R,s,Q0,U0,i,A0)}function B9(T,s,Q0){if(s.isScene!==!0)s=i0;let U0=j0.get(T),i=G.state.lights,A0=G.state.shadowsArray,x0=i.state.version,s0=E0.getParameters(T,i.state,A0,s,Q0),r0=E0.getProgramCacheKey(s0),V8=U0.programs;if(U0.environment=T.isMeshStandardMaterial?s.environment:null,U0.fog=s.fog,U0.envMap=(T.isMeshStandardMaterial?k:j).get(T.envMap||U0.environment),U0.envMapRotation=U0.environment!==null&&T.envMap===null?s.environmentRotation:T.envMapRotation,V8===void 0)T.addEventListener("dispose",S0),V8=new Map,U0.programs=V8;let F8=V8.get(r0);if(F8!==void 0){if(U0.currentProgram===F8&&U0.lightsStateVersion===x0)return gJ(T,s0),F8}else s0.uniforms=E0.getUniforms(T),T.onBeforeCompile(s0,R),F8=E0.acquireProgram(s0,r0),V8.set(r0,F8),U0.uniforms=s0.uniforms;let $8=U0.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)$8.clippingPlanes=D8.uniform;if(gJ(T,s0),U0.needsLights=mJ(T),U0.lightsStateVersion=x0,U0.needsLights)$8.ambientLightColor.value=i.state.ambient,$8.lightProbe.value=i.state.probe,$8.directionalLights.value=i.state.directional,$8.directionalLightShadows.value=i.state.directionalShadow,$8.spotLights.value=i.state.spot,$8.spotLightShadows.value=i.state.spotShadow,$8.rectAreaLights.value=i.state.rectArea,$8.ltc_1.value=i.state.rectAreaLTC1,$8.ltc_2.value=i.state.rectAreaLTC2,$8.pointLights.value=i.state.point,$8.pointLightShadows.value=i.state.pointShadow,$8.hemisphereLights.value=i.state.hemi,$8.directionalShadowMap.value=i.state.directionalShadowMap,$8.directionalShadowMatrix.value=i.state.directionalShadowMatrix,$8.spotShadowMap.value=i.state.spotShadowMap,$8.spotLightMatrix.value=i.state.spotLightMatrix,$8.spotLightMap.value=i.state.spotLightMap,$8.pointShadowMap.value=i.state.pointShadowMap,$8.pointShadowMatrix.value=i.state.pointShadowMatrix;return U0.currentProgram=F8,U0.uniformsList=null,F8}function t9(T){if(T.uniformsList===null){let s=T.currentProgram.getUniforms();T.uniformsList=B7.seqWithValue(s.seq,T.uniforms)}return T.uniformsList}function gJ(T,s){let Q0=j0.get(T);Q0.outputColorSpace=s.outputColorSpace,Q0.batching=s.batching,Q0.batchingColor=s.batchingColor,Q0.instancing=s.instancing,Q0.instancingColor=s.instancingColor,Q0.instancingMorph=s.instancingMorph,Q0.skinning=s.skinning,Q0.morphTargets=s.morphTargets,Q0.morphNormals=s.morphNormals,Q0.morphColors=s.morphColors,Q0.morphTargetsCount=s.morphTargetsCount,Q0.numClippingPlanes=s.numClippingPlanes,Q0.numIntersection=s.numClipIntersection,Q0.vertexAlphas=s.vertexAlphas,Q0.vertexTangents=s.vertexTangents,Q0.toneMapping=s.toneMapping}function pJ(T,s,Q0,U0,i){if(s.isScene!==!0)s=i0;W0.resetTextureUnits();let A0=s.fog,x0=U0.isMeshStandardMaterial?s.environment:null,s0=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:E7,r0=(U0.isMeshStandardMaterial?k:j).get(U0.envMap||x0),V8=U0.vertexColors===!0&&!!Q0.attributes.color&&Q0.attributes.color.itemSize===4,F8=!!Q0.attributes.tangent&&(!!U0.normalMap||U0.anisotropy>0),$8=!!Q0.morphAttributes.position,P8=!!Q0.morphAttributes.normal,S8=!!Q0.morphAttributes.color,o8=X6;if(U0.toneMapped){if(P===null||P.isXRRenderTarget===!0)o8=R.toneMapping}let s8=Q0.morphAttributes.position||Q0.morphAttributes.normal||Q0.morphAttributes.color,T8=s8!==void 0?s8.length:0,U8=j0.get(U0),K9=G.state.lights;if(F0===!0){if(u0===!0||T!==A){let G9=T===A&&U0.id===v;D8.setState(U0,T,G9)}}let v8=!1;if(U0.version===U8.__version){if(U8.needsLights&&U8.lightsStateVersion!==K9.state.version)v8=!0;else if(U8.outputColorSpace!==s0)v8=!0;else if(i.isBatchedMesh&&U8.batching===!1)v8=!0;else if(!i.isBatchedMesh&&U8.batching===!0)v8=!0;else if(i.isBatchedMesh&&U8.batchingColor===!0&&i.colorTexture===null)v8=!0;else if(i.isBatchedMesh&&U8.batchingColor===!1&&i.colorTexture!==null)v8=!0;else if(i.isInstancedMesh&&U8.instancing===!1)v8=!0;else if(!i.isInstancedMesh&&U8.instancing===!0)v8=!0;else if(i.isSkinnedMesh&&U8.skinning===!1)v8=!0;else if(!i.isSkinnedMesh&&U8.skinning===!0)v8=!0;else if(i.isInstancedMesh&&U8.instancingColor===!0&&i.instanceColor===null)v8=!0;else if(i.isInstancedMesh&&U8.instancingColor===!1&&i.instanceColor!==null)v8=!0;else if(i.isInstancedMesh&&U8.instancingMorph===!0&&i.morphTexture===null)v8=!0;else if(i.isInstancedMesh&&U8.instancingMorph===!1&&i.morphTexture!==null)v8=!0;else if(U8.envMap!==r0)v8=!0;else if(U0.fog===!0&&U8.fog!==A0)v8=!0;else if(U8.numClippingPlanes!==void 0&&(U8.numClippingPlanes!==D8.numPlanes||U8.numIntersection!==D8.numIntersection))v8=!0;else if(U8.vertexAlphas!==V8)v8=!0;else if(U8.vertexTangents!==F8)v8=!0;else if(U8.morphTargets!==$8)v8=!0;else if(U8.morphNormals!==P8)v8=!0;else if(U8.morphColors!==S8)v8=!0;else if(U8.toneMapping!==o8)v8=!0;else if(U8.morphTargetsCount!==T8)v8=!0}else v8=!0,U8.__version=U0.version;let I9=U8.currentProgram;if(v8===!0)I9=B9(U0,s,i);let R6=!1,A9=!1,f6=!1,h8=I9.getUniforms(),w9=U8.uniforms;if(w0.useProgram(I9.program))R6=!0,A9=!0,f6=!0;if(U0.id!==v)v=U0.id,A9=!0;if(R6||A!==T){if(w0.buffers.depth.getReversed())f0.copy(T.projectionMatrix),JU(f0),QU(f0),h8.setValue(S,"projectionMatrix",f0);else h8.setValue(S,"projectionMatrix",T.projectionMatrix);h8.setValue(S,"viewMatrix",T.matrixWorldInverse);let Z9=h8.map.cameraPosition;if(Z9!==void 0)Z9.setValue(S,e0.setFromMatrixPosition(T.matrixWorld));if(Y8.logarithmicDepthBuffer)h8.setValue(S,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(U0.isMeshPhongMaterial||U0.isMeshToonMaterial||U0.isMeshLambertMaterial||U0.isMeshBasicMaterial||U0.isMeshStandardMaterial||U0.isShaderMaterial)h8.setValue(S,"isOrthographic",T.isOrthographicCamera===!0);if(A!==T)A=T,A9=!0,f6=!0}if(i.isSkinnedMesh){h8.setOptional(S,i,"bindMatrix"),h8.setOptional(S,i,"bindMatrixInverse");let G9=i.skeleton;if(G9){if(G9.boneTexture===null)G9.computeBoneTexture();h8.setValue(S,"boneTexture",G9.boneTexture,W0)}}if(i.isBatchedMesh){if(h8.setOptional(S,i,"batchingTexture"),h8.setValue(S,"batchingTexture",i._matricesTexture,W0),h8.setOptional(S,i,"batchingIdTexture"),h8.setValue(S,"batchingIdTexture",i._indirectTexture,W0),h8.setOptional(S,i,"batchingColorTexture"),i._colorsTexture!==null)h8.setValue(S,"batchingColorTexture",i._colorsTexture,W0)}let X9=Q0.morphAttributes;if(X9.position!==void 0||X9.normal!==void 0||X9.color!==void 0)v0.update(i,Q0,I9);if(A9||U8.receiveShadow!==i.receiveShadow)U8.receiveShadow=i.receiveShadow,h8.setValue(S,"receiveShadow",i.receiveShadow);if(U0.isMeshGouraudMaterial&&U0.envMap!==null)w9.envMap.value=r0,w9.flipEnvMap.value=r0.isCubeTexture&&r0.isRenderTargetTexture===!1?-1:1;if(U0.isMeshStandardMaterial&&U0.envMap===null&&s.environment!==null)w9.envMapIntensity.value=s.environmentIntensity;if(A9){if(h8.setValue(S,"toneMappingExposure",R.toneMappingExposure),U8.needsLights)uJ(w9,f6);if(A0&&U0.fog===!0)J8.refreshFogUniforms(w9,A0);J8.refreshMaterialUniforms(w9,U0,N0,Z0,G.state.transmissionRenderTarget[T.id]),B7.upload(S,t9(U8),w9,W0)}if(U0.isShaderMaterial&&U0.uniformsNeedUpdate===!0)B7.upload(S,t9(U8),w9,W0),U0.uniformsNeedUpdate=!1;if(U0.isSpriteMaterial)h8.setValue(S,"center",i.center);if(h8.setValue(S,"modelViewMatrix",i.modelViewMatrix),h8.setValue(S,"normalMatrix",i.normalMatrix),h8.setValue(S,"modelMatrix",i.matrixWorld),U0.isShaderMaterial||U0.isRawShaderMaterial){let G9=U0.uniformsGroups;for(let Z9=0,y6=G9.length;Z9<y6;Z9++){let e9=G9[Z9];Q8.update(e9,I9),Q8.bind(e9,I9)}}return I9}function uJ(T,s){T.ambientLightColor.needsUpdate=s,T.lightProbe.needsUpdate=s,T.directionalLights.needsUpdate=s,T.directionalLightShadows.needsUpdate=s,T.pointLights.needsUpdate=s,T.pointLightShadows.needsUpdate=s,T.spotLights.needsUpdate=s,T.spotLightShadows.needsUpdate=s,T.rectAreaLights.needsUpdate=s,T.hemisphereLights.needsUpdate=s}function mJ(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,s,Q0){j0.get(T.texture).__webglTexture=s,j0.get(T.depthTexture).__webglTexture=Q0;let U0=j0.get(T);if(U0.__hasExternalTextures=!0,U0.__autoAllocateDepthBuffer=Q0===void 0,!U0.__autoAllocateDepthBuffer){if(m0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),U0.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(T,s){let Q0=j0.get(T);Q0.__webglFramebuffer=s,Q0.__useDefaultFramebuffer=s===void 0};let lJ=S.createFramebuffer();this.setRenderTarget=function(T,s=0,Q0=0){P=T,L=s,M=Q0;let U0=!0,i=null,A0=!1,x0=!1;if(T){let r0=j0.get(T);if(r0.__useDefaultFramebuffer!==void 0)w0.bindFramebuffer(S.FRAMEBUFFER,null),U0=!1;else if(r0.__webglFramebuffer===void 0)W0.setupRenderTarget(T);else if(r0.__hasExternalTextures)W0.rebindTextures(T,j0.get(T.texture).__webglTexture,j0.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $8=T.depthTexture;if(r0.__boundDepthTexture!==$8){if($8!==null&&j0.has($8)&&(T.width!==$8.image.width||T.height!==$8.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W0.setupDepthRenderbuffer(T)}}let V8=T.texture;if(V8.isData3DTexture||V8.isDataArrayTexture||V8.isCompressedArrayTexture)x0=!0;let F8=j0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(F8[s]))i=F8[s][Q0];else i=F8[s];A0=!0}else if(T.samples>0&&W0.useMultisampledRTT(T)===!1)i=j0.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(F8))i=F8[Q0];else i=F8;C.copy(T.viewport),b.copy(T.scissor),c=T.scissorTest}else C.copy(M0).multiplyScalar(N0).floor(),b.copy(K8).multiplyScalar(N0).floor(),c=W8;if(Q0!==0)i=lJ;if(w0.bindFramebuffer(S.FRAMEBUFFER,i)&&U0)w0.drawBuffers(T,i);if(w0.viewport(C),w0.scissor(b),w0.setScissorTest(c),A0){let r0=j0.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+s,r0.__webglTexture,Q0)}else if(x0){let r0=j0.get(T.texture),V8=s;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,r0.__webglTexture,Q0,V8)}else if(T!==null&&Q0!==0){let r0=j0.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,r0.__webglTexture,Q0)}v=-1},this.readRenderTargetPixels=function(T,s,Q0,U0,i,A0,x0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let s0=j0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&x0!==void 0)s0=s0[x0];if(s0){w0.bindFramebuffer(S.FRAMEBUFFER,s0);try{let r0=T.texture,V8=r0.format,F8=r0.type;if(!Y8.textureFormatReadable(V8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y8.textureTypeReadable(F8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(s>=0&&s<=T.width-U0&&(Q0>=0&&Q0<=T.height-i))S.readPixels(s,Q0,U0,i,g0.convert(V8),g0.convert(F8),A0)}finally{let r0=P!==null?j0.get(P).__webglFramebuffer:null;w0.bindFramebuffer(S.FRAMEBUFFER,r0)}}},this.readRenderTargetPixelsAsync=async function(T,s,Q0,U0,i,A0,x0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let s0=j0.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&x0!==void 0)s0=s0[x0];if(s0){let r0=T.texture,V8=r0.format,F8=r0.type;if(!Y8.textureFormatReadable(V8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y8.textureTypeReadable(F8))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(s>=0&&s<=T.width-U0&&(Q0>=0&&Q0<=T.height-i)){w0.bindFramebuffer(S.FRAMEBUFFER,s0);let $8=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,$8),S.bufferData(S.PIXEL_PACK_BUFFER,A0.byteLength,S.STREAM_READ),S.readPixels(s,Q0,U0,i,g0.convert(V8),g0.convert(F8),0);let P8=P!==null?j0.get(P).__webglFramebuffer:null;w0.bindFramebuffer(S.FRAMEBUFFER,P8);let S8=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await eW(S,S8,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,$8),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,A0),S.deleteBuffer($8),S.deleteSync(S8),A0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,s=null,Q0=0){if(T.isTexture!==!0)l6("WebGLRenderer: copyFramebufferToTexture function signature has changed."),s=arguments[0]||null,T=arguments[1];let U0=Math.pow(2,-Q0),i=Math.floor(T.image.width*U0),A0=Math.floor(T.image.height*U0),x0=s!==null?s.x:0,s0=s!==null?s.y:0;W0.setTexture2D(T,0),S.copyTexSubImage2D(S.TEXTURE_2D,Q0,0,0,x0,s0,i,A0),w0.unbindTexture()};let dJ=S.createFramebuffer(),JJ=S.createFramebuffer();if(this.copyTextureToTexture=function(T,s,Q0=null,U0=null,i=0,A0=null){if(T.isTexture!==!0)l6("WebGLRenderer: copyTextureToTexture function signature has changed."),U0=arguments[0]||null,T=arguments[1],s=arguments[2],A0=arguments[3]||0,Q0=null;if(A0===null)if(i!==0)l6("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),A0=i,i=0;else A0=0;let x0,s0,r0,V8,F8,$8,P8,S8,o8,s8=T.isCompressedTexture?T.mipmaps[A0]:T.image;if(Q0!==null)x0=Q0.max.x-Q0.min.x,s0=Q0.max.y-Q0.min.y,r0=Q0.isBox3?Q0.max.z-Q0.min.z:1,V8=Q0.min.x,F8=Q0.min.y,$8=Q0.isBox3?Q0.min.z:0;else{let X9=Math.pow(2,-i);if(x0=Math.floor(s8.width*X9),s0=Math.floor(s8.height*X9),T.isDataArrayTexture)r0=s8.depth;else if(T.isData3DTexture)r0=Math.floor(s8.depth*X9);else r0=1;V8=0,F8=0,$8=0}if(U0!==null)P8=U0.x,S8=U0.y,o8=U0.z;else P8=0,S8=0,o8=0;let T8=g0.convert(s.format),U8=g0.convert(s.type),K9;if(s.isData3DTexture)W0.setTexture3D(s,0),K9=S.TEXTURE_3D;else if(s.isDataArrayTexture||s.isCompressedArrayTexture)W0.setTexture2DArray(s,0),K9=S.TEXTURE_2D_ARRAY;else W0.setTexture2D(s,0),K9=S.TEXTURE_2D;S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,s.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,s.unpackAlignment);let v8=S.getParameter(S.UNPACK_ROW_LENGTH),I9=S.getParameter(S.UNPACK_IMAGE_HEIGHT),R6=S.getParameter(S.UNPACK_SKIP_PIXELS),A9=S.getParameter(S.UNPACK_SKIP_ROWS),f6=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,s8.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,s8.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,V8),S.pixelStorei(S.UNPACK_SKIP_ROWS,F8),S.pixelStorei(S.UNPACK_SKIP_IMAGES,$8);let h8=T.isDataArrayTexture||T.isData3DTexture,w9=s.isDataArrayTexture||s.isData3DTexture;if(T.isDepthTexture){let X9=j0.get(T),G9=j0.get(s),Z9=j0.get(X9.__renderTarget),y6=j0.get(G9.__renderTarget);w0.bindFramebuffer(S.READ_FRAMEBUFFER,Z9.__webglFramebuffer),w0.bindFramebuffer(S.DRAW_FRAMEBUFFER,y6.__webglFramebuffer);for(let e9=0;e9<r0;e9++){if(h8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,j0.get(T).__webglTexture,i,$8+e9),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,j0.get(s).__webglTexture,A0,o8+e9);S.blitFramebuffer(V8,F8,x0,s0,P8,S8,x0,s0,S.DEPTH_BUFFER_BIT,S.NEAREST)}w0.bindFramebuffer(S.READ_FRAMEBUFFER,null),w0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(i!==0||T.isRenderTargetTexture||j0.has(T)){let X9=j0.get(T),G9=j0.get(s);w0.bindFramebuffer(S.READ_FRAMEBUFFER,dJ),w0.bindFramebuffer(S.DRAW_FRAMEBUFFER,JJ);for(let Z9=0;Z9<r0;Z9++){if(h8)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,X9.__webglTexture,i,$8+Z9);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,X9.__webglTexture,i);if(w9)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,G9.__webglTexture,A0,o8+Z9);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,G9.__webglTexture,A0);if(i!==0)S.blitFramebuffer(V8,F8,x0,s0,P8,S8,x0,s0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(w9)S.copyTexSubImage3D(K9,A0,P8,S8,o8+Z9,V8,F8,x0,s0);else S.copyTexSubImage2D(K9,A0,P8,S8,V8,F8,x0,s0)}w0.bindFramebuffer(S.READ_FRAMEBUFFER,null),w0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(w9)if(T.isDataTexture||T.isData3DTexture)S.texSubImage3D(K9,A0,P8,S8,o8,x0,s0,r0,T8,U8,s8.data);else if(s.isCompressedArrayTexture)S.compressedTexSubImage3D(K9,A0,P8,S8,o8,x0,s0,r0,T8,s8.data);else S.texSubImage3D(K9,A0,P8,S8,o8,x0,s0,r0,T8,U8,s8);else if(T.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,A0,P8,S8,x0,s0,T8,U8,s8.data);else if(T.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,A0,P8,S8,s8.width,s8.height,T8,s8.data);else S.texSubImage2D(S.TEXTURE_2D,A0,P8,S8,x0,s0,T8,U8,s8);if(S.pixelStorei(S.UNPACK_ROW_LENGTH,v8),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,I9),S.pixelStorei(S.UNPACK_SKIP_PIXELS,R6),S.pixelStorei(S.UNPACK_SKIP_ROWS,A9),S.pixelStorei(S.UNPACK_SKIP_IMAGES,f6),A0===0&&s.generateMipmaps)S.generateMipmap(K9);w0.unbindTexture()},this.copyTextureToTexture3D=function(T,s,Q0=null,U0=null,i=0){if(T.isTexture!==!0)l6("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q0=arguments[0]||null,U0=arguments[1]||null,T=arguments[2],s=arguments[3],i=arguments[4]||0;return l6('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,s,Q0,U0,i)},this.initRenderTarget=function(T){if(j0.get(T).__webglFramebuffer===void 0)W0.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)W0.setTextureCube(T,0);else if(T.isData3DTexture)W0.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)W0.setTexture2DArray(T,0);else W0.setTexture2D(T,0);w0.unbindTexture()},this.resetState=function(){L=0,M=0,P=null,w0.reset(),o0.reset()},typeof __THREE_DEVTOOLS__!=="undefined")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorspace=j8._getDrawingBufferColorSpace(J),Q.unpackColorSpace=j8._getUnpackColorSpace()}}var G6=new Map;function lU(J){let Q=J%2147483647;if(Q<=0)Q+=2147483646;return()=>{return Q=Q*16807%2147483647,(Q-1)/2147483646}}function oQ(J,Q){let K=document.createElement("canvas");return K.width=J,K.height=Q,K}function dU({id:J,baseColor:Q,undercoatColor:K,highlightColor:Z,pattern:$="solid",patternColor:W="#222222",seed:Y=42,size:U=256}){let H=`fur_${J}`;if(G6.has(H))return G6.get(H);let q=lU(Y),N=oQ(U,U),X=N.getContext("2d"),E=oQ(U,U),V=E.getContext("2d");X.fillStyle=Q,X.fillRect(0,0,U,U),V.fillStyle="#808080",V.fillRect(0,0,U,U);for(let R=0;R<180;R++){let I=q()*U,L=q()*U,M=8+q()*28,P=X.createRadialGradient(I,L,0,I,L,M);P.addColorStop(0,R%2===0?K:Z),P.addColorStop(1,"rgba(0,0,0,0)"),X.globalAlpha=0.14,X.fillStyle=P,X.beginPath(),X.arc(I,L,M,0,Math.PI*2),X.fill()}if(X.globalAlpha=1,$==="tabby"){X.strokeStyle=W,X.lineCap="round";for(let R=0;R<9;R++){let I=R/9*U;X.globalAlpha=0.55,X.lineWidth=6+q()*7,X.beginPath();for(let L=0;L<=U;L+=16){let M=I+Math.sin(L*0.05+R)*8;if(L===0)X.moveTo(L,M);else X.lineTo(L,M)}X.stroke()}X.globalAlpha=1}else if($==="spotted"){for(let R=0;R<95;R++){let I=q()*U,L=q()*U,M=3+q()*9,P=2.5+q()*7,v=q()*Math.PI;X.save(),X.translate(I,L),X.rotate(v),X.globalAlpha=0.35+q()*0.3,X.fillStyle=R%3===0?Z:W,X.beginPath(),X.ellipse(0,0,M,P,0,0,Math.PI*2),X.fill(),X.restore()}X.globalAlpha=1}else if($==="ringed"){let I=U/7;for(let L=0;L<7;L++)X.fillStyle=L%2===0?W:Q,X.globalAlpha=0.72,X.fillRect(0,L*I,U,I*0.55);X.globalAlpha=1}else if($==="feathers"||$==="owl"){let R=$==="owl"?14:16,I=$==="owl"?10:12,L=U/R,M=U/I;for(let P=0;P<R+1;P++)for(let v=-1;v<I+1;v++){let A=(v+P%2*0.5)*M,C=P*L;if(X.fillStyle=(P+v)%3===0?K:Q,X.beginPath(),X.ellipse(A,C,M*0.58,L*0.75,0,0,Math.PI*2),X.fill(),X.strokeStyle=W,X.globalAlpha=$==="owl"?0.35:0.48,X.lineWidth=1.4,X.stroke(),X.beginPath(),X.moveTo(A,C-L*0.55),X.lineTo(A,C+L*0.55),X.stroke(),$==="owl"&&q()>0.45)X.fillStyle=Z,X.globalAlpha=0.6,X.beginPath(),X.arc(A,C+L*0.25,1.8,0,Math.PI*2),X.fill();X.globalAlpha=1,V.fillStyle="#a8a8a8",V.beginPath(),V.ellipse(A,C,M*0.52,L*0.65,0,0,Math.PI*2),V.fill(),V.strokeStyle="#404040",V.lineWidth=1.5,V.stroke()}}else if($==="scales"){let L=U/16,M=U/14;for(let P=-1;P<18;P++)for(let v=-1;v<16;v++){let A=(v+P%2*0.5)*M,C=P*L,b=(P%5===0||P%5===1)&&v%3===0;X.fillStyle=b?W:(P+v)%2===0?Q:K,X.beginPath(),X.moveTo(A,C-L*0.65),X.lineTo(A+M*0.55,C),X.lineTo(A,C+L*0.65),X.lineTo(A-M*0.55,C),X.closePath(),X.fill(),X.strokeStyle="rgba(15,30,12,0.55)",X.lineWidth=1.2,X.stroke(),V.fillStyle="#c2c2c2",V.beginPath(),V.moveTo(A,C-L*0.55),V.lineTo(A+M*0.48,C),V.lineTo(A,C+L*0.55),V.lineTo(A-M*0.48,C),V.closePath(),V.fill(),V.strokeStyle="#363636",V.lineWidth=1.5,V.stroke()}}let F=$==="sleek"?2400:3800,O=$==="sleek"?8:11;for(let R=0;R<F;R++){let I=q()*U,L=q()*U,M=(q()-0.5)*2.2,P=O*(0.6+q()*0.6),v=q();X.strokeStyle=v<0.38?K:v<0.72?Z:Q,X.globalAlpha=$==="sleek"?0.26:0.42,X.lineWidth=$==="sleek"?0.9:1.15,X.beginPath(),X.moveTo(I,L),X.lineTo(I+M,L+P),X.stroke(),V.strokeStyle=v<0.5?"#c8c8c8":"#585858",V.globalAlpha=0.35,V.lineWidth=1,V.beginPath(),V.moveTo(I,L),V.lineTo(I+M,L+P),V.stroke()}X.globalAlpha=1,V.globalAlpha=1;let G=new n6(N);G.colorSpace=PJ,G.wrapS=G.wrapT=IJ;let D=new n6(E);D.wrapS=D.wrapT=IJ;let B={map:G,bumpMap:D};return G6.set(H,B),B}function cU(J="#c8832a",Q=!1){let K=`eye_${J}_${Q}`;if(G6.has(K))return G6.get(K);let Z=128,$=oQ(Z,Z),W=$.getContext("2d"),Y=Z/2,U=Z/2;W.fillStyle="#151210",W.fillRect(0,0,Z,Z);let H=W.createRadialGradient(Y,U,8,Y,U,52);H.addColorStop(0,J),H.addColorStop(0.75,J),H.addColorStop(1,"#11100e"),W.fillStyle=H,W.beginPath(),W.arc(Y,U,52,0,Math.PI*2),W.fill(),W.strokeStyle="rgba(255,245,215,0.22)",W.lineWidth=1.5;for(let N=0;N<40;N++){let X=N/40*Math.PI*2;W.beginPath(),W.moveTo(Y+Math.cos(X)*18,U+Math.sin(X)*18),W.lineTo(Y+Math.cos(X)*48,U+Math.sin(X)*48),W.stroke()}if(W.fillStyle="#060606",W.beginPath(),Q)W.ellipse(Y,U,11,34,0,0,Math.PI*2);else W.arc(Y,U,26,0,Math.PI*2);W.fill(),W.fillStyle="rgba(255,255,255,0.92)",W.beginPath(),W.ellipse(Y-14,U-16,10,7,-0.4,0,Math.PI*2),W.fill(),W.fillStyle="rgba(255,255,255,0.55)",W.beginPath(),W.arc(Y+15,U+14,4.5,0,Math.PI*2),W.fill();let q=new n6($);return q.colorSpace=PJ,G6.set(K,q),q}function z9(J){let Q=`env_${J}`;if(G6.has(Q))return G6.get(Q);let K=256,Z=oQ(K,K),$=Z.getContext("2d"),W=lU(J.split("").reduce((U,H)=>U+H.charCodeAt(0)*31,7));if(J==="wood"){$.fillStyle="#9c6e44",$.fillRect(0,0,K,K);for(let U=0;U<K;U+=3)$.fillStyle=W()>0.5?"rgba(65,40,18,0.16)":"rgba(215,175,130,0.12)",$.fillRect(0,U,K,2+W()*2);$.strokeStyle="rgba(45,25,10,0.35)",$.lineWidth=2;for(let U=0;U<K;U+=64)$.beginPath(),$.moveTo(U,0),$.lineTo(U,K),$.stroke()}else if(J==="bark"){$.fillStyle="#533b28",$.fillRect(0,0,K,K);for(let U=0;U<420;U++){let H=W()*K,q=W()*K;$.fillStyle=W()>0.45?"#3b281a":"#6c503a",$.fillRect(H,q,2+W()*5,14+W()*34)}}else if(J==="asphalt"){$.fillStyle="#3c4048",$.fillRect(0,0,K,K);for(let U=0;U<3500;U++){let H=42+Math.floor(W()*48);$.fillStyle=`rgb(${H},${H+2},${H+5})`,$.fillRect(W()*K,W()*K,2,2)}}else if(J==="floor"){$.fillStyle="#c89b6e",$.fillRect(0,0,K,K);let U=32;for(let H=0;H<K/U;H++){let q=Math.floor((W()-0.5)*18);$.fillStyle=`rgb(${198+q},${150+q},${104+q})`,$.fillRect(0,H*U,K,U-1),$.fillStyle="rgba(70,42,20,0.22)",$.fillRect(0,H*U+U-1,K,1.5)}}else if(J==="soil"){$.fillStyle="#4e3522",$.fillRect(0,0,K,K);for(let U=0;U<2400;U++){let H=W()*K,q=W()*K,N=1+W()*3.5;$.fillStyle=W()<0.4?"#382315":W()<0.78?"#65462e":"#80644a",$.beginPath(),$.arc(H,q,N,0,Math.PI*2),$.fill()}}else if(J==="water"){$.fillStyle="#1b85a8",$.fillRect(0,0,K,K);for(let U=0;U<140;U++){let H=W()*K,q=W()*K,N=10+W()*24,X=4+W()*10;$.strokeStyle="rgba(195,245,255,0.22)",$.lineWidth=1.5,$.beginPath(),$.ellipse(H,q,N,X,W()*0.5,0,Math.PI*2),$.stroke()}}else if(J==="brick"){$.fillStyle="#b45a44",$.fillRect(0,0,K,K);let U=24,H=48;for(let q=0;q<K/U;q++){let N=q%2*(H/2);for(let X=-1;X<K/H+1;X++){let E=Math.floor((W()-0.5)*24);$.fillStyle=`rgb(${176+E},${88+E},${66+E})`,$.fillRect(X*H+N+2,q*U+2,H-4,U-4)}}}else $.fillStyle="#888888",$.fillRect(0,0,K,K);let Y=new n6(Z);return Y.colorSpace=PJ,Y.wrapS=Y.wrapT=IJ,G6.set(Q,Y),Y}var e6=[{id:"otter",name:"River Otter",tag:"Aquatic & Land",icon:"\uD83E\uDDA6",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:12.2,jumpForce:9.2,scale:1.05,attackName:"Splash Tail Whip",attackDesc:"Spins and whips its muscular tail to knock back & stun owners and zookeepers.",attackCooldown:1.4,specialName:"Deep Dive",specialDesc:"Aquatic swimmer! Dive deep underwater to explore coral reefs, fish & sunken pearls.",specialCooldown:0.8,summary:"Sleek amphibious escape artist — dives underwater and burrows on land.",accent:"#2ea8c9"},{id:"seal",name:"Harbor Seal",tag:"Aquatic Swimmer",icon:"\uD83E\uDDAD",canFly:!1,canDiveUnderwater:!0,canBurrow:!1,speed:10.6,jumpForce:7.4,scale:1.15,attackName:"Flipper Slam",attackDesc:"Heavy rolling belly-flop & flipper smash that creates a stun shockwave.",attackCooldown:1.8,specialName:"Belly Hydro-Slide",specialDesc:"Aquatic diver + rockets forward on a super-slick belly slide that bowls over pursuers!",specialCooldown:5.5,summary:"Spotted coastal marine swimmer — dives deep underwater and hydro-slides across land & snow.",accent:"#7aa5b8"},{id:"snake",name:"Emerald Water Snake",tag:"Aquatic & Burrower",icon:"\uD83D\uDC0D",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:13,jumpForce:8.2,scale:1.05,attackName:"Venom Fang Strike",attackDesc:"Coils and lunges forward with a lightning bite that stuns pursuers longer!",attackCooldown:1.3,specialName:"Coiled Viper Dash",specialDesc:"Slithers at blinding speed across land & underwater! Can both dive underwater and burrow underground.",specialCooldown:5,summary:"Iridescent emerald serpent — glides silently through water, tunnels underground, and strikes fast.",accent:"#34a853"},{id:"red_panda",name:"Red Panda",tag:"Land Climber",icon:"\uD83E\uDD9D",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:12,jumpForce:11.2,scale:1,attackName:"Standing Claw Swipe",attackDesc:"Rears up onto hind legs in threat stance and unleashes a fierce double swipe!",attackCooldown:1.5,specialName:"Canopy Vault",specialDesc:"Acrobatic spring-vault high over fences, zoo enclosures, cars, and chasing guards.",specialCooldown:4.5,summary:"Lush rust-red coat & ringed tail with fearless standing swipes and springy high leaps.",accent:"#d95b2b"},{id:"cat",name:"Tabby Cat",tag:"Land Stealth",icon:"\uD83D\uDC08",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.4,jumpForce:11.8,scale:0.96,attackName:"Feral Pounce",attackDesc:"Lightning forward lunge & multi-claw strike that stuns the nearest pursuer.",attackCooldown:1.3,specialName:"Shadow Prowl",specialDesc:"Enters near-silent feline stealth for 6s: owners & zookeepers barely notice you!",specialCooldown:8.5,summary:"Striped ginger ninja — ultra-agile, quiet on streets and rooftops, with stealth vision.",accent:"#e39a3b"},{id:"dog",name:"Golden Retriever",tag:"Land Sprinter",icon:"\uD83D\uDC15",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.8,jumpForce:9.8,scale:1.15,attackName:"Thunder Bark",attackDesc:"Unleashes a booming 360° sonic bark wave that pushes back & disorients nearby guards!",attackCooldown:1.9,specialName:"Scent Sprint",specialDesc:"Blazing adrenaline sprint for 5s while illuminating golden trails toward Escape Tokens!",specialCooldown:7.5,summary:"Loyal, athletic golden hound with a booming bark wave and super-speed scent tracking.",accent:"#d89b42"},{id:"hamster",name:"Syrian Hamster",tag:"COSMIC ALL-POWER",icon:"\uD83D\uDC39",canFly:!0,canDiveUnderwater:!0,canBurrow:!0,isCosmicHamster:!0,speed:13.8,jumpForce:10.2,scale:0.82,attackName:"Seed Spit Barrage",attackDesc:"Fires rapid-fire sunflower seeds + unlocks Stop Time, Fire Breath, Water Breath & Ice Freeze!",attackCooldown:1,specialName:"Turbo Fur-Ball",specialDesc:"Can FLY, breathe underwater, burrow, STOP TIME, breathe FIRE & WATER, and FREEZE enemies in ice!",specialCooldown:5,summary:"Unstoppable cosmic hamster — flies for some reason, breathes underwater, stops time, breathes fire & water, and freezes stuff!",accent:"#f5b841"},{id:"falcon",name:"Peregrine Falcon",tag:"Flying Bird",icon:"\uD83E\uDD85",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15,jumpForce:10.5,scale:1,attackName:"Talon Dive-Strike",attackDesc:"Razor-sharp swooping talon strike that deals heavy stun impact!",attackCooldown:1.4,specialName:"Skyward Jet-Gust",specialDesc:"Hold Space to FLY high over the house, zoo, forest, snow & desert! Special launches a jet-boost!",specialCooldown:5,summary:"True flying raptor — soar high above spotlights and fences across every biome.",accent:"#4d7ea8"},{id:"owl",name:"Barn Owl",tag:"Night Flying Bird",icon:"\uD83E\uDD89",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:13.6,jumpForce:10.2,scale:1.04,attackName:"Phantom Screech",attackDesc:"Haunting 360° sonic ring that freezes all nearby owners & zookeepers!",attackCooldown:1.9,specialName:"Silent Night Glide",specialDesc:"Hold Space to FLY silently! Press Special for 6s of ghostly flight that slows pursuers.",specialCooldown:8,summary:"Heart-faced snowy barn owl — silent master of the night sky with a freezing screech.",accent:"#c9b38c"},{id:"fox",name:"Red Fox",tag:"Land Trickster",icon:"\uD83E\uDD8A",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:14,jumpForce:10.6,scale:1.05,attackName:"Snap & Sidestep",attackDesc:"Swift lunging snap followed by an agile evasive hop!",attackCooldown:1.4,specialName:"Phantom Decoy",specialDesc:"Drops a shimmering fox decoy that lures owners & zookeepers away while you dash free!",specialCooldown:8,summary:"Fiery forest trickster with a snowy brush tail and clever decoy illusions.",accent:"#de6024"},{id:"rabbit",name:"Arctic Rabbit",tag:"Land Hopper",icon:"\uD83D\uDC07",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:13.2,jumpForce:13.4,scale:0.92,attackName:"Thump Quake",attackDesc:"Slams muscular hind feet down, sending an earth-shaking ring that trips pursuers!",attackCooldown:1.6,specialName:"Super Zig-Zag Hop",specialDesc:"Launches an explosive triple-power spring leap with rapid speed burst!",specialCooldown:4.5,summary:"Velvety snow hare with booming earth-thumps and massive springy bounds.",accent:"#e2e6ef"},{id:"dragon",name:"Crimson Dragon",tag:"Main Flying Legend",icon:"\uD83D\uDC09",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15.8,jumpForce:11.5,scale:1.28,attackName:"Dragonfire Breath",attackDesc:"Blasts blazing 3D fireballs that stun owners & zookeepers at long range!",attackCooldown:1.5,specialName:"Inferno Sky Roar",specialDesc:"Hold Space to FLY! Launches skyward in a fiery shockwave with supersonic wing boost!",specialCooldown:5.5,summary:"Armored winged crimson dragon with glowing golden horns, blazing fireballs, and true flight.",accent:"#e03c28"},{id:"bat",name:"Midnight Bat",tag:"Main Night Flyer",icon:"\uD83E\uDD87",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:14.4,jumpForce:10.6,scale:0.96,attackName:"Sonar Screech",attackDesc:"Emits a 360° ultrasonic echolocation ring that disorients & freezes nearby guards!",attackCooldown:1.6,specialName:"Midnight Swoop",specialDesc:"Hold Space to FLY! Activates silent night-cloak stealth & rapid gliding dash!",specialCooldown:6.5,summary:"Velvety dark night-flyer with wide veined wings, sonar screech, and shadow stealth.",accent:"#7a52c7"},{id:"hummingbird",name:"Ruby Hummingbird",tag:"Flying Bird",icon:"\uD83D\uDC26",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:15.6,jumpForce:11,scale:0.72,attackName:"Needle Beak Dart",attackDesc:"Ultra-fast humming dart-strike that zips forward and stuns pursuers!",attackCooldown:1,specialName:"Hyper-Hover Zip",specialDesc:"Hold Space to FLY & HOVER! Triggers an instant blur-speed aerial zip burst!",specialCooldown:4,summary:"Iridescent emerald & ruby-throated bird with blur-fast humming wings and pinpoint agility.",accent:"#1ec48b"},{id:"crow",name:"Raven Crow",tag:"Flying Bird",icon:"\uD83D\uDC26‍⬛",canFly:!0,canDiveUnderwater:!1,canBurrow:!1,speed:14.6,jumpForce:10.6,scale:0.95,attackName:"Murder Caw & Swoop",attackDesc:"Piercing caw shockwave + talon slash that startles owners and zookeepers!",attackCooldown:1.4,specialName:"Shadow Flock Dive",specialDesc:"Hold Space to FLY! Rockets forward in a dark wing-burst that confuses guards!",specialCooldown:5,summary:"Glossy midnight-black corvid with keen intelligence, swift wings, and startling caws.",accent:"#4a5568"},{id:"cougar",name:"Mountain Cougar",tag:"Land Apex Cat",icon:"\uD83D\uDC06",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:15.2,jumpForce:13,scale:1.22,attackName:"Apex Pounce",attackDesc:"Explosive forward claw lunge that slams and stuns owners & zookeepers!",attackCooldown:1.35,specialName:"Mountain Ambush Leap",specialDesc:"Powerhouse feline super-leap that clears fences, cars, and Zoo walls in one bound!",specialCooldown:4.8,summary:"Muscular tawny mountain lion built for blazing sprints and colossal leaps.",accent:"#c9935b"},{id:"lion",name:"African Lion",tag:"Land King",icon:"\uD83E\uDD81",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,speed:14.2,jumpForce:11.4,scale:1.32,attackName:"King's Mighty Roar",attackDesc:"Colossal 360° golden roar shockwave that stuns every nearby owner & zookeeper!",attackCooldown:1.9,specialName:"Savanna Charge",specialDesc:"Unstoppable royal sprint burst that knocks guards back & shreds through danger!",specialCooldown:6,summary:"Majestic golden-maned king of the wild with an earth-shaking roar and fearless charge.",accent:"#d99a2b"},{id:"python",name:"Giant Python",tag:"Aquatic & Burrower",icon:"\uD83D\uDC0D",canFly:!1,canDiveUnderwater:!0,canBurrow:!0,speed:12.8,jumpForce:8,scale:1.24,attackName:"Constrictor Coil Slam",attackDesc:"Heavy whipping constrictor slam that stuns pursuers for extra-long duration!",attackCooldown:1.5,specialName:"Silent Slither Surge",specialDesc:"Aquatic & burrower! Blazing ambush slither speed on land AND deep underwater!",specialCooldown:5,summary:"Massive reticulated golden-brown constrictor that swims underwater and tunnels underground.",accent:"#b8893a"},{id:"hedgehog",name:"Spiky Hedgehog",tag:"⭐ MOD ANIMAL",icon:"\uD83E\uDD94",canFly:!1,canDiveUnderwater:!1,canBurrow:!0,isModAnimal:!0,speed:13.5,jumpForce:10.4,scale:0.9,attackName:"Quill Spine Burst",attackDesc:"Launches a 360° ring of razor-sharp 3D quills that stun every nearby owner, zookeeper & hunter!",attackCooldown:1.35,specialName:"Supersonic Spin-Dash",specialDesc:"Curls into a blazing spiny 3D hedgehog ball that rockets across the map bowling over pursuers!",specialCooldown:4.5,summary:"Special Mod Character — adorable spiky woodland hedgehog with 3D layered quills and supersonic spin-dash!",accent:"#8c694a"}],iH=new Set(["cat","dog","red_panda","rabbit"]);for(let J of e6)J.canFreezeTime=!iH.has(J.id);function V6(J){return e6.find((Q)=>Q.id===J)||e6[0]}function p8(J,Q=0.86,K=0){let{map:Z,bumpMap:$}=dU(J);if(K>0)return new a8({map:Z,bumpMap:$,bumpScale:0.035,roughness:Q,metalness:0.04,clearcoat:K,clearcoatRoughness:0.22});return new n({map:Z,bumpMap:$,bumpScale:0.04,roughness:Q,metalness:0.02})}function t8(J,Q=0.78,K=0.04){return new n({color:J,roughness:Q,metalness:K})}function nU(J=1446676){return new a8({color:J,roughness:0.14,metalness:0.06,clearcoat:0.85,clearcoatRoughness:0.1})}function V9(J,{x:Q=0.14,y:K=0.06,z:Z=0.24,radius:$=0.055,iris:W="#9c6220",slit:Y=!1}){let U=cU(W,Y),H=new a8({map:U,roughness:0.06,metalness:0.05,clearcoat:1,clearcoatRoughness:0.04}),q=t8(1774866,0.75),N=new c0($,18,16),X=new c0($*1.12,14,12),E=[];for(let V of[-1,1]){let F=new q0;F.position.set(V*Q,K,Z);let O=new z(X,q);O.scale.set(1,0.94,0.72),O.position.z=-$*0.18,F.add(O);let G=new z(N,H);G.rotation.y=-Math.PI/2,F.add(G),J.add(F),E.push(F)}return E}function yJ(J,{x:Q=0.12,y:K=-0.02,z:Z=0.28,len:$=0.26,count:W=3,color:Y=15657180}){let U=new _8({color:Y}),H=new y0(0.004,0.0015,$,5);H.rotateZ(Math.PI/2);for(let q of[-1,1])for(let N=0;N<W;N++){let X=new z(H,U);X.position.set(q*(Q+$*0.35),K+(N-1)*0.025,Z-N*0.012),X.rotation.y=q*(-0.25+N*0.1),X.rotation.z=q*(-0.12+N*0.09),J.add(X)}}function Q9(J,Q,K){let Z=new z(new r8(J,Q,10,18),K);return Z.castShadow=!0,Z.receiveShadow=!0,Z}function P0(J,Q,K=1,Z=1,$=1){let W=new z(new c0(J,22,18),Q);return W.scale.set(K,Z,$),W.castShadow=!0,W.receiveShadow=!0,W}function S9(J,Q,K,Z,$,W,Y=[1.1,0.65,1.4]){let U=new q0,H=Q9(K,J,$);H.position.y=-J*0.5,U.add(H);let q=new q0;q.position.y=-J,U.add(q);let N=Q9(Z,Q,W||$);N.position.y=-Q*0.5,q.add(N);let X=P0(Z*1.15,W||$,Y[0],Y[1],Y[2]);return X.position.set(0,-Q-Z*0.3,Z*0.45),q.add(X),{hip:U,knee:q,paw:X}}function D6(J,Q,K,Z,$){let W=new q0,Y=[],U=W;for(let H=0;H<J;H++){let q=H/Math.max(1,J-1),N=O8.lerp(Q,K,q),X=new q0;if(H>0)X.position.z=-Z*0.88;let E=Q9(N,Z,$);E.rotation.x=Math.PI/2,E.position.z=-Z*0.45,X.add(E),U.add(X),Y.push(X),U=X}return{root:W,segments:Y}}function F6(J){let Q=new q0,K=new q0;Q.add(K);let Z={root:Q,bodyPivot:K,torso:null,head:null,ears:[],legs:[],flippers:[],wings:[],tail:null,cheeks:[],style:"quadruped",baseHeight:0.65},$=nU(1577748),W=nU(14256790);if(J==="otter"){Z.style="otter",Z.baseHeight=0.42;let U=p8({id:"otter",baseColor:"#563c28",undercoatColor:"#372417",highlightColor:"#7a593f",pattern:"sleek",seed:11},0.52,0.32),H=p8({id:"otter_belly",baseColor:"#c7b093",undercoatColor:"#9e8468",highlightColor:"#dfd0ba",pattern:"sleek",seed:12},0.62,0.18),q=t8(2956820,0.55),N=new q0;K.add(N),Z.torso=N;let X=Q9(0.28,0.92,U);X.rotation.x=Math.PI/2,X.scale.set(1.02,1,0.88),N.add(X);let E=P0(0.25,H,0.88,0.72,1.45);E.position.set(0,-0.09,0.14),N.add(E);let V=P0(0.27,U,1.02,0.92,1.15);V.position.set(0,0,-0.44),N.add(V);let F=new q0;F.position.set(0,0.13,0.64),N.add(F),Z.head=F;let O=Q9(0.2,0.24,U);O.rotation.x=Math.PI/2.6,O.position.set(0,-0.06,-0.14),F.add(O);let G=P0(0.22,U,1.08,0.84,1.12);F.add(G);let D=P0(0.145,H,1.12,0.78,1.05);D.position.set(0,-0.04,0.18),F.add(D);let B=P0(0.055,$,1.25,0.85,0.8);B.position.set(0,0.005,0.31),F.add(B),V9(F,{x:0.125,y:0.06,z:0.16,radius:0.044,iris:"#3d2514"}),yJ(F,{x:0.11,y:-0.03,z:0.23,len:0.26,count:4});for(let L of[-1,1]){let M=P0(0.055,U,0.7,0.9,0.55);M.position.set(L*0.19,0.08,-0.04),F.add(M),Z.ears.push(M)}let R=[[-0.22,-0.12,0.36],[0.22,-0.12,0.36],[-0.23,-0.12,-0.38],[0.23,-0.12,-0.38]];for(let[L,M,P]of R){let v=S9(0.16,0.14,0.085,0.068,U,q,[1.55,0.45,1.8]);v.hip.position.set(L,M,P),N.add(v.hip),Z.legs.push(v)}let I=D6(5,0.15,0.045,0.23,U);I.root.position.set(0,-0.02,-0.58),N.add(I.root),Z.tail=I}else if(J==="seal"){Z.style="seal",Z.baseHeight=0.36;let U=p8({id:"seal",baseColor:"#8d969c",undercoatColor:"#5c666d",highlightColor:"#c3ccd1",pattern:"spotted",patternColor:"#3a4147",seed:21},0.42,0.45),H=p8({id:"seal_belly",baseColor:"#bfc6ca",undercoatColor:"#98a1a8",highlightColor:"#dde3e6",pattern:"sleek",seed:22},0.48,0.35),q=t8(4936537,0.45),N=new q0;K.add(N),Z.torso=N;let X=P0(0.42,U,1,0.85,2.05);N.add(X);let E=P0(0.36,H,0.92,0.65,1.85);E.position.set(0,-0.14,0.05),N.add(E);let V=new q0;V.position.set(0,0.18,0.82),N.add(V),Z.head=V;let F=P0(0.28,U,0.95,0.88,1.25);F.position.set(0,-0.07,-0.18),V.add(F);let O=P0(0.24,U,1,0.92,1.15);V.add(O);let G=P0(0.14,H,1.08,0.78,1.12);G.position.set(0,-0.05,0.21),V.add(G);let D=P0(0.055,$,1.15,0.75,0.75);D.position.set(0,0,0.34),V.add(D),V9(V,{x:0.13,y:0.06,z:0.17,radius:0.062,iris:"#1f1610"}),yJ(V,{x:0.1,y:-0.04,z:0.25,len:0.28,count:4,color:15132907});for(let R of[-1,1]){let I=new q0;I.position.set(R*0.35,-0.16,0.34);let L=P0(0.18,q,1.85,0.26,0.95);L.position.set(R*0.22,-0.03,-0.06),L.rotation.y=R*-0.45,I.add(L),N.add(I),Z.flippers.push(I)}let B=new q0;B.position.set(0,-0.06,-0.82),N.add(B);for(let R of[-1,1]){let I=P0(0.17,q,0.9,0.24,1.9);I.position.set(R*0.16,-0.02,-0.22),I.rotation.y=R*0.28,B.add(I)}Z.tail={root:B,segments:[B]}}else if(J==="red_panda"){Z.style="quadruped",Z.baseHeight=0.56;let U=p8({id:"rp_red",baseColor:"#c44b1d",undercoatColor:"#8d2d0d",highlightColor:"#e6743c",seed:31},0.92),H=p8({id:"rp_dark",baseColor:"#251914",undercoatColor:"#140c09",highlightColor:"#402c24",seed:32},0.9),q=p8({id:"rp_cream",baseColor:"#f2e8dc",undercoatColor:"#d8c8b6",highlightColor:"#ffffff",seed:33},0.92),N=p8({id:"rp_tail",baseColor:"#cb5020",undercoatColor:"#8e2d0d",highlightColor:"#e97e46",pattern:"ringed",patternColor:"#291710",seed:34},0.94),X=new q0;K.add(X),Z.torso=X;let E=Q9(0.28,0.62,U);E.rotation.x=Math.PI/2,X.add(E);let V=P0(0.26,H,0.94,0.72,1.48);V.position.set(0,-0.1,0),X.add(V);let F=new q0;F.position.set(0,0.16,0.52),X.add(F),Z.head=F,F.add(P0(0.24,U,1.12,0.94,1));let O=P0(0.12,q,1.15,0.85,1.05);O.position.set(0,-0.05,0.2),F.add(O);for(let R of[-1,1]){let I=P0(0.095,q,1,0.75,0.7);I.position.set(R*0.15,-0.05,0.12),F.add(I);let L=P0(0.042,q,1.1,0.7,0.6);L.position.set(R*0.1,0.12,0.19),F.add(L);let M=P0(0.036,U,0.7,1.35,0.5);M.position.set(R*0.085,-0.01,0.21),F.add(M);let P=new q0;P.position.set(R*0.17,0.21,0);let v=P0(0.09,q,0.85,1.15,0.45),A=P0(0.06,H,0.75,1.05,0.45);A.position.z=0.015,P.add(v,A),P.rotation.z=R*-0.25,F.add(P),Z.ears.push(P)}let G=P0(0.042,$,1.15,0.85,0.8);G.position.set(0,-0.02,0.31),F.add(G),V9(F,{x:0.11,y:0.045,z:0.195,radius:0.045,iris:"#301d12"});let D=[[-0.19,-0.1,0.28],[0.19,-0.1,0.28],[-0.2,-0.1,-0.28],[0.2,-0.1,-0.28]];for(let[R,I,L]of D){let M=S9(0.22,0.19,0.088,0.072,H,H,[1.25,0.58,1.45]);M.hip.position.set(R,I,L),X.add(M.hip),Z.legs.push(M)}let B=D6(5,0.145,0.11,0.23,N);B.root.position.set(0,0.02,-0.44),X.add(B.root),Z.tail=B}else if(J==="cat"){Z.style="quadruped",Z.baseHeight=0.62;let U=p8({id:"cat_tabby",baseColor:"#d9883a",undercoatColor:"#ad5e1d",highlightColor:"#f2b872",pattern:"tabby",patternColor:"#69340e",seed:41},0.85),H=p8({id:"cat_cream",baseColor:"#f4e6d2",undercoatColor:"#dfd0bc",highlightColor:"#ffffff",seed:42},0.88),q=new q0;K.add(q),Z.torso=q;let N=Q9(0.21,0.68,U);N.rotation.x=Math.PI/2,N.scale.set(0.92,1,1.02),q.add(N);let X=P0(0.19,H,0.85,0.9,1.1);X.position.set(0,-0.05,0.3),q.add(X);let E=new q0;E.position.set(0,0.22,0.54),q.add(E),Z.head=E;let V=Q9(0.13,0.22,U);V.rotation.x=0.65,V.position.set(0,-0.1,-0.12),E.add(V),E.add(P0(0.2,U,1.05,0.94,1.02));let F=P0(0.095,H,1.15,0.8,1);F.position.set(0,-0.055,0.17),E.add(F);let O=P0(0.032,W,1.1,0.8,0.7);O.position.set(0,-0.025,0.255),E.add(O),V9(E,{x:0.095,y:0.04,z:0.165,radius:0.046,iris:"#7db538",slit:!0}),yJ(E,{x:0.09,y:-0.045,z:0.21,len:0.28,count:3,color:16777215});let G=new X8(0.075,0.16,12),D=t8(14393502,0.8);for(let I of[-1,1]){let L=new q0;L.position.set(I*0.12,0.19,0.01),L.rotation.z=I*-0.22;let M=new z(G,U);M.castShadow=!0;let P=new z(new X8(0.045,0.11,10),D);P.position.set(0,-0.01,0.024),L.add(M,P),E.add(L),Z.ears.push(L)}let B=[[-0.14,-0.08,0.3],[0.14,-0.08,0.3],[-0.15,-0.08,-0.32],[0.15,-0.08,-0.32]];for(let[I,L,M]of B){let P=S9(0.26,0.24,0.062,0.048,U,H,[1.15,0.55,1.35]);P.hip.position.set(I,L,M),q.add(P.hip),Z.legs.push(P)}let R=D6(6,0.055,0.036,0.17,U);R.root.position.set(0,0.1,-0.42),R.root.rotation.x=0.55,q.add(R.root),Z.tail=R}else if(J==="dog"){Z.style="quadruped",Z.baseHeight=0.78;let U=p8({id:"dog_gold",baseColor:"#d9a455",undercoatColor:"#b07b32",highlightColor:"#f3d296",seed:51},0.88),H=p8({id:"dog_cream",baseColor:"#eed6a8",undercoatColor:"#cfb17c",highlightColor:"#fff0cf",seed:52},0.9),q=new q0;K.add(q),Z.torso=q;let N=P0(0.32,U,0.92,1.02,1.2);N.position.set(0,0.02,0.24),q.add(N);let X=Q9(0.25,0.62,U);X.rotation.x=Math.PI/2,X.position.set(0,0.02,-0.14),q.add(X);let E=P0(0.26,H,0.95,1,0.85);E.position.set(0,-0.02,0.44),q.add(E);let V=new q0;V.position.set(0,0.34,0.64),q.add(V),Z.head=V;let F=Q9(0.18,0.28,U);F.rotation.x=0.58,F.position.set(0,-0.15,-0.14),V.add(F),V.add(P0(0.22,U,1.02,0.95,1.08));let O=Q9(0.105,0.2,H);O.rotation.x=Math.PI/2,O.position.set(0,-0.04,0.23),V.add(O);let G=P0(0.056,$,1.15,0.85,0.85);G.position.set(0,0.005,0.36),V.add(G);let D=P0(0.045,t8(14708090,0.4),0.85,0.35,1.4);D.position.set(0,-0.11,0.27),D.rotation.x=0.35,V.add(D),V9(V,{x:0.115,y:0.05,z:0.175,radius:0.046,iris:"#5c3818"});for(let I of[-1,1]){let L=new q0;L.position.set(I*0.2,0.08,0.01);let M=P0(0.1,U,0.42,1.65,0.95);M.position.set(I*0.02,-0.13,0),L.add(M),L.rotation.z=I*0.18,V.add(L),Z.ears.push(L)}let B=[[-0.19,-0.1,0.36],[0.19,-0.1,0.36],[-0.2,-0.1,-0.38],[0.2,-0.1,-0.38]];for(let[I,L,M]of B){let P=S9(0.32,0.31,0.085,0.064,U,H,[1.2,0.6,1.4]);P.hip.position.set(I,L,M),q.add(P.hip),Z.legs.push(P)}let R=D6(5,0.085,0.045,0.18,H);R.root.position.set(0,0.1,-0.5),R.root.rotation.x=0.35,q.add(R.root),Z.tail=R}else if(J==="hamster"){Z.style="hamster",Z.baseHeight=0.34;let U=p8({id:"ham_gold",baseColor:"#dfa15a",undercoatColor:"#b37534",highlightColor:"#f8cfa0",seed:61},0.95),H=p8({id:"ham_cream",baseColor:"#faf2e6",undercoatColor:"#e2d4c2",highlightColor:"#ffffff",seed:62},0.95),q=t8(15246765,0.65),N=new q0;K.add(N),Z.torso=N;let X=P0(0.34,U,1.06,0.92,1.28);N.add(X);let E=P0(0.3,H,0.98,0.72,1.15);E.position.set(0,-0.1,0.04),N.add(E);let V=new q0;V.position.set(0,0.08,0.38),N.add(V),Z.head=V,V.add(P0(0.24,U,1.12,0.95,0.98));for(let D of[-1,1]){let B=P0(0.135,H,1.08,0.95,0.95);B.position.set(D*0.16,-0.05,0.11),V.add(B),Z.cheeks.push(B);let R=new q0;R.position.set(D*0.17,0.19,-0.02);let I=P0(0.075,q,0.95,1,0.38);R.add(I),R.rotation.z=D*-0.3,V.add(R),Z.ears.push(R)}let F=P0(0.038,W,1.1,0.85,0.8);F.position.set(0,-0.015,0.245),V.add(F),V9(V,{x:0.115,y:0.06,z:0.19,radius:0.048,iris:"#16110e"}),yJ(V,{x:0.1,y:-0.03,z:0.21,len:0.22,count:3,color:16777215});let O=[[-0.2,-0.18,0.2],[0.2,-0.18,0.2],[-0.22,-0.18,-0.22],[0.22,-0.18,-0.22]];for(let[D,B,R]of O){let I=S9(0.08,0.07,0.058,0.044,H,q,[1.3,0.5,1.5]);I.hip.position.set(D,B,R),N.add(I.hip),Z.legs.push(I)}let G=new q0;G.position.set(0,-0.04,-0.42),G.add(P0(0.055,q,0.9,0.9,1.2)),N.add(G),Z.tail={root:G,segments:[G]}}else if(J==="falcon"||J==="owl"){Z.style="bird",Z.baseHeight=0.56;let U=J==="owl",H=p8(U?{id:"owl_plume",baseColor:"#c89b62",undercoatColor:"#916738",highlightColor:"#f5e4c8",pattern:"owl",patternColor:"#5c3f20",seed:71}:{id:"falcon_plume",baseColor:"#485b6e",undercoatColor:"#2c3947",highlightColor:"#8ba2b8",pattern:"feathers",patternColor:"#1f2933",seed:72},0.86),q=p8(U?{id:"owl_breast",baseColor:"#f7f1e6",undercoatColor:"#dfd3c1",highlightColor:"#ffffff",pattern:"owl",patternColor:"#b59b7c",seed:73}:{id:"falcon_breast",baseColor:"#ece4d5",undercoatColor:"#cfc3ae",highlightColor:"#ffffff",pattern:"feathers",patternColor:"#4d463c",seed:74},0.88),N=t8(U?14271116:14922029,0.35,0.12),X=t8(U?7035981:14460712,0.48),E=new q0;K.add(E),Z.torso=E;let V=P0(0.28,H,0.92,0.95,1.48);V.rotation.x=-0.22,E.add(V);let F=P0(0.25,q,0.88,0.88,1.15);F.position.set(0,-0.04,0.16),E.add(F);let O=new q0;if(O.position.set(0,0.28,0.36),E.add(O),Z.head=O,O.add(P0(U?0.23:0.175,U?q:H,U?1.12:0.95,1,U?0.95:1.08)),U){let B=P0(0.22,H,1.18,1.04,0.55);B.position.set(0,0,-0.04),O.add(B),V9(O,{x:0.095,y:0.04,z:0.17,radius:0.056,iris:"#1e120a"})}else{let B=P0(0.176,t8(2239542,0.8),0.98,0.82,1.02);B.position.set(0,0.05,0.01),O.add(B),V9(O,{x:0.1,y:0.035,z:0.125,radius:0.042,iris:"#d99e26"})}let G=new z(new X8(0.055,0.18,10),N);G.rotation.x=Math.PI/2+0.38,G.position.set(0,-0.03,U?0.21:0.22),O.add(G);for(let B of[-1,1]){let R=new q0;R.position.set(B*0.24,0.1,0.06);let I=P0(0.22,H,2.2,0.22,1.15);I.position.set(B*0.42,0,-0.05),R.add(I);let L=new q0;L.position.set(B*0.84,0,-0.06),R.add(L);for(let M=0;M<5;M++){let P=P0(0.08,H,3.2-M*0.32,0.16,0.58);P.position.set(B*(0.28-M*0.03),0,-0.08-M*0.075),P.rotation.y=B*(-0.12-M*0.11),L.add(P)}E.add(R),Z.wings.push({root:R,outer:L,side:B})}let D=new q0;D.position.set(0,-0.04,-0.44);for(let B=-2;B<=2;B++){let R=P0(0.075,H,0.72,0.16,2.6);R.position.set(B*0.055,0,-0.2),R.rotation.y=-B*0.13,D.add(R)}E.add(D),Z.tail={root:D,segments:[D]};for(let B of[-1,1]){let R=S9(0.18,0.2,0.055,0.034,q,X,[1.5,0.45,1.8]);R.hip.position.set(B*0.12,-0.2,-0.02),E.add(R.hip),Z.legs.push(R)}}else if(J==="fox"){Z.style="quadruped",Z.baseHeight=0.68;let U=p8({id:"fox_orange",baseColor:"#d9571e",undercoatColor:"#9e330c",highlightColor:"#f58442",seed:81},0.86),H=p8({id:"fox_white",baseColor:"#f7f4ee",undercoatColor:"#dcd6cc",highlightColor:"#ffffff",seed:82},0.88),q=t8(1775381,0.85),N=new q0;K.add(N),Z.torso=N;let X=Q9(0.22,0.74,U);X.rotation.x=Math.PI/2,N.add(X);let E=P0(0.2,H,0.9,0.95,1.15);E.position.set(0,-0.05,0.34),N.add(E);let V=new q0;V.position.set(0,0.26,0.58),N.add(V),Z.head=V,V.add(P0(0.19,U,1.05,0.92,1.08));let F=new z(new X8(0.1,0.28,14),U);F.rotation.x=Math.PI/2,F.position.set(0,-0.04,0.25),V.add(F);let O=P0(0.085,H,1.05,0.55,1.25);O.position.set(0,-0.09,0.16),V.add(O);let G=P0(0.036,$,1,0.85,0.85);G.position.set(0,-0.03,0.39),V.add(G),V9(V,{x:0.095,y:0.045,z:0.15,radius:0.043,iris:"#d98824",slit:!0});for(let I of[-1,1]){let L=new q0;L.position.set(I*0.125,0.22,-0.01),L.rotation.z=I*-0.18;let M=new z(new X8(0.075,0.22,12),U),P=new z(new X8(0.04,0.09,10),q);P.position.y=0.075,L.add(M,P),V.add(L),Z.ears.push(L)}let D=[[-0.15,-0.1,0.32],[0.15,-0.1,0.32],[-0.16,-0.1,-0.34],[0.16,-0.1,-0.34]];for(let[I,L,M]of D){let P=S9(0.28,0.27,0.065,0.046,U,q,[1.1,0.55,1.35]);P.hip.position.set(I,L,M),N.add(P.hip),Z.legs.push(P)}let B=D6(5,0.135,0.08,0.21,U),R=P0(0.11,H,0.95,0.95,1.45);R.position.z=-0.18,B.segments[B.segments.length-1].add(R),B.root.position.set(0,0.04,-0.46),N.add(B.root),Z.tail=B}else{Z.style="rabbit",Z.baseHeight=0.44;let U=p8({id:"rabbit_snow",baseColor:"#f3f2ee",undercoatColor:"#d9d8d2",highlightColor:"#ffffff",seed:91},0.95),H=t8(15446714,0.7),q=new q0;K.add(q),Z.torso=q;let N=P0(0.32,U,0.96,0.96,1.25);N.position.set(0,0.02,-0.08),q.add(N);let X=P0(0.24,U,0.9,0.92,1);X.position.set(0,0.05,0.22),q.add(X);let E=new q0;E.position.set(0,0.24,0.42),q.add(E),Z.head=E,E.add(P0(0.2,U,0.95,0.94,1.15));let V=P0(0.036,W,1,0.75,0.8);V.position.set(0,-0.02,0.235),E.add(V),V9(E,{x:0.115,y:0.045,z:0.135,radius:0.048,iris:"#543222"}),yJ(E,{x:0.09,y:-0.03,z:0.19,len:0.22,count:3,color:16777215});for(let O of[-1,1]){let G=new q0;G.position.set(O*0.085,0.18,-0.04),G.rotation.z=O*-0.14,G.rotation.x=-0.12;let D=P0(0.075,U,0.72,3.1,0.45);D.position.y=0.22;let B=P0(0.048,H,0.62,2.5,0.35);B.position.set(0,0.21,0.022),G.add(D,B),E.add(G),Z.ears.push(G)}for(let O of[-1,1]){let G=S9(0.15,0.14,0.056,0.042,U,U,[1.15,0.55,1.3]);G.hip.position.set(O*0.14,-0.1,0.26),q.add(G.hip),Z.legs.push(G)}for(let O of[-1,1]){let G=S9(0.22,0.2,0.095,0.065,U,U,[1.25,0.55,2.3]);G.hip.position.set(O*0.2,-0.08,-0.22),q.add(G.hip),Z.legs.push(G)}let F=new q0;F.position.set(0,0.04,-0.44),F.add(P0(0.12,U,1,1,1)),q.add(F),Z.tail={root:F,segments:[F]}}if(J==="snake"){K.clear(),Z.style="snake",Z.baseHeight=0.16,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=p8({id:"snake_scales",baseColor:"#2c7d42",undercoatColor:"#1b542b",highlightColor:"#67b863",pattern:"scales",patternColor:"#14331d",seed:105},0.34,0.55),H=t8(13358750,0.45),q=new _8({color:15086148}),N=new q0;K.add(N),Z.torso=N;let X=new q0;X.position.set(0,0.08,0.52),N.add(X),Z.head=X;let E=P0(0.16,U,1.05,0.62,1.48);X.add(E);let V=P0(0.13,H,0.92,0.35,1.32);V.position.set(0,-0.05,0.02),X.add(V),V9(X,{x:0.1,y:0.04,z:0.08,radius:0.042,iris:"#e8a825",slit:!0});let F=new q0;F.position.set(0,-0.02,0.22);let O=new z(new y0(0.008,0.008,0.18,5),q);O.rotation.x=Math.PI/2,O.position.z=0.09,F.add(O);for(let D of[-1,1]){let B=new z(new y0(0.006,0.004,0.09,5),q);B.rotation.x=Math.PI/2,B.rotation.z=D*0.45,B.position.set(D*0.025,0,0.2),F.add(B)}X.add(F),Z.tongue=F;let G=D6(10,0.135,0.028,0.24,U);G.root.position.set(0,0.02,0.36),N.add(G.root),Z.tail=G}if(J==="python"){K.clear(),Z.style="snake",Z.baseHeight=0.2,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=p8({id:"python_scales",baseColor:"#a88442",undercoatColor:"#694d22",highlightColor:"#e0c27b",pattern:"scales",patternColor:"#2e2011",seed:109},0.32,0.58),H=t8(15129011,0.48),q=new _8({color:15086148}),N=new q0;K.add(N),Z.torso=N;let X=new q0;X.position.set(0,0.1,0.62),N.add(X),Z.head=X,X.add(P0(0.2,U,1.08,0.66,1.52));let E=P0(0.16,H,0.94,0.38,1.38);E.position.set(0,-0.06,0.03),X.add(E),V9(X,{x:0.125,y:0.045,z:0.1,radius:0.045,iris:"#d9981e",slit:!0});let V=new q0;V.position.set(0,-0.02,0.28);let F=new z(new y0(0.009,0.009,0.22,5),q);F.rotation.x=Math.PI/2,F.position.z=0.11,V.add(F);for(let G of[-1,1]){let D=new z(new y0(0.007,0.004,0.11,5),q);D.rotation.x=Math.PI/2,D.rotation.z=G*0.45,D.position.set(G*0.028,0,0.24),V.add(D)}X.add(V),Z.tongue=V;let O=D6(12,0.185,0.036,0.28,U);O.root.position.set(0,0.02,0.42),N.add(O.root),Z.tail=O}if(J==="hummingbird"||J==="crow"){K.clear(),Z.style="bird",Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=J==="hummingbird";Z.baseHeight=U?0.48:0.54;let H=U?p8({id:"hum_green",baseColor:"#179c68",undercoatColor:"#0c6b48",highlightColor:"#48f2a8",pattern:"feathers",patternColor:"#0a4a33",seed:112},0.35,0.6):p8({id:"crow_black",baseColor:"#1f242c",undercoatColor:"#11141a",highlightColor:"#435166",pattern:"feathers",patternColor:"#0a0c10",seed:113},0.42,0.35),q=U?new a8({color:15080523,roughness:0.22,metalness:0.25,clearcoat:0.85}):H,N=t8(1447964,0.3,0.15),X=new q0;K.add(X),Z.torso=X;let E=P0(U?0.2:0.26,H,0.86,0.9,1.45);E.rotation.x=-0.22,X.add(E);let V=P0(U?0.17:0.22,q,0.84,0.82,1);V.position.set(0,-0.02,0.14),X.add(V);let F=new q0;if(F.position.set(0,U?0.2:0.26,U?0.24:0.34),X.add(F),Z.head=F,F.add(P0(U?0.14:0.17,H,0.96,0.96,1.1)),U){let D=P0(0.11,q,1.02,0.72,0.85);D.position.set(0,-0.06,0.08),F.add(D)}V9(F,{x:U?0.08:0.095,y:0.03,z:0.1,radius:0.034,iris:"#1a1612"});let O=new z(new X8(U?0.022:0.052,U?0.44:0.24,10),N);O.rotation.x=Math.PI/2,O.position.set(0,-0.01,U?0.34:0.24),F.add(O);for(let D of[-1,1]){let B=new q0;B.position.set(D*(U?0.15:0.22),0.08,0.04);let R=P0(U?0.14:0.2,H,U?2.4:2.2,0.18,U?0.75:1.1);R.position.set(D*(U?0.32:0.4),0,-0.04),B.add(R);let I=new q0;I.position.set(D*(U?0.6:0.8),0,-0.05),B.add(I);for(let L=0;L<4;L++){let M=P0(U?0.05:0.075,H,3-L*0.35,0.14,0.52);M.position.set(D*(0.22-L*0.025),0,-0.05-L*0.06),M.rotation.y=D*(-0.1-L*0.11),I.add(M)}X.add(B),Z.wings.push({root:B,outer:I,side:D})}let G=new q0;G.position.set(0,-0.03,U?-0.28:-0.4);for(let D=-2;D<=2;D++){let B=P0(U?0.048:0.07,H,0.68,0.15,2.5);B.position.set(D*0.04,0,-0.16),B.rotation.y=-D*0.14,G.add(B)}X.add(G),Z.tail={root:G,segments:[G]};for(let D of[-1,1]){let B=S9(0.14,0.16,0.04,0.026,N,N,[1.4,0.45,1.7]);B.hip.position.set(D*0.09,-0.16,-0.02),X.add(B.hip),Z.legs.push(B)}}if(J==="bat"){K.clear(),Z.style="bird",Z.baseHeight=0.52,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=p8({id:"bat_fur",baseColor:"#2f242c",undercoatColor:"#1b1419",highlightColor:"#54434f",seed:118},0.92),H=new n({color:2497828,roughness:0.65,side:l8}),q=t8(4141627,0.7),N=new q0;K.add(N),Z.torso=N,N.add(P0(0.24,U,0.9,0.95,1.32));let X=new q0;X.position.set(0,0.18,0.34),N.add(X),Z.head=X,X.add(P0(0.175,U,1,0.92,1.08));let E=P0(0.042,W,1.1,1.1,0.75);E.position.set(0,-0.01,0.19),X.add(E),V9(X,{x:0.085,y:0.035,z:0.135,radius:0.042,iris:"#b83b2c"});for(let V of[-1,1]){let F=new q0;F.position.set(V*0.11,0.19,0),F.rotation.z=V*-0.22;let O=new z(new X8(0.07,0.24,10),U);F.add(O),X.add(F),Z.ears.push(F)}for(let V of[-1,1]){let F=new q0;F.position.set(V*0.2,0.06,0.06);let O=Q9(0.032,0.62,q);O.rotation.z=Math.PI/2,O.position.set(V*0.32,0.04,0.05),F.add(O);let G=P0(0.24,H,1.9,0.08,1.45);G.position.set(V*0.36,0,-0.14),F.add(G);let D=new q0;D.position.set(V*0.68,0.03,0.02),F.add(D);for(let B=0;B<4;B++){let R=Q9(0.02,0.58-B*0.06,q);R.rotation.z=Math.PI/2,R.rotation.y=V*(-0.15-B*0.28),R.position.set(V*(0.28-B*0.05),0,-0.06-B*0.11),D.add(R);let I=P0(0.16,H,2.2-B*0.2,0.06,0.88);I.position.set(V*(0.3-B*0.05),0,-0.12-B*0.11),D.add(I)}N.add(F),Z.wings.push({root:F,outer:D,side:V})}for(let V of[-1,1]){let F=S9(0.14,0.14,0.04,0.03,U,q,[1.2,0.5,1.5]);F.hip.position.set(V*0.1,-0.18,-0.2),N.add(F.hip),Z.legs.push(F)}}if(J==="dragon"){K.clear(),Z.style="dragon",Z.baseHeight=0.78,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=p8({id:"dragon_scales",baseColor:"#a82218",undercoatColor:"#69100b",highlightColor:"#e65432",pattern:"scales",patternColor:"#3d0906",seed:121},0.38,0.52),H=t8(14264402,0.48,0.18),q=t8(15259048,0.35,0.12),N=new n({color:7017486,roughness:0.58,side:l8}),X=new q0;K.add(X),Z.torso=X;let E=P0(0.38,U,0.96,1,1.38);E.position.set(0,0.04,0.18),X.add(E);let V=P0(0.32,H,0.85,0.65,1.55);V.position.set(0,-0.12,0.08),X.add(V);for(let I=0;I<5;I++){let L=new z(new X8(0.06,0.22,6),q);L.position.set(0,0.38-I*0.02,0.38-I*0.22),L.rotation.x=-0.3,X.add(L)}let F=new q0;F.position.set(0,0.54,0.88),X.add(F),Z.head=F;let O=Q9(0.18,0.54,U);O.rotation.x=0.68,O.position.set(0,-0.24,-0.24),F.add(O),F.add(P0(0.24,U,0.96,0.84,1.28));let G=Q9(0.13,0.32,U);G.rotation.x=Math.PI/2,G.position.set(0,-0.04,0.32),F.add(G),V9(F,{x:0.145,y:0.055,z:0.16,radius:0.05,iris:"#ffae19",slit:!0});for(let I of[-1,1]){let L=new z(new X8(0.055,0.48,8),q);L.position.set(I*0.14,0.22,-0.18),L.rotation.x=-0.85,L.rotation.z=I*-0.28,F.add(L)}for(let I of[-1,1]){let L=new q0;L.position.set(I*0.32,0.26,0.16);let M=Q9(0.055,0.95,U);M.rotation.z=Math.PI/2,M.position.set(I*0.48,0.12,0.04),L.add(M);let P=P0(0.36,N,1.9,0.08,1.35);P.position.set(I*0.52,0.02,-0.22),L.add(P);let v=new q0;v.position.set(I*0.98,0.1,0.02),L.add(v);for(let A=0;A<4;A++){let C=Q9(0.032,0.85-A*0.1,U);C.rotation.z=Math.PI/2,C.rotation.y=I*(-0.12-A*0.26),C.position.set(I*(0.42-A*0.07),0,-0.1-A*0.15),v.add(C);let b=P0(0.24,N,2.2-A*0.18,0.06,0.95);b.position.set(I*(0.44-A*0.07),0,-0.18-A*0.16),v.add(b)}X.add(L),Z.wings.push({root:L,outer:v,side:I})}let D=[[-0.25,-0.14,0.36],[0.25,-0.14,0.36],[-0.26,-0.14,-0.38],[0.26,-0.14,-0.38]];for(let[I,L,M]of D){let P=S9(0.32,0.3,0.11,0.08,U,q,[1.3,0.55,1.5]);P.hip.position.set(I,L,M),X.add(P.hip),Z.legs.push(P)}let B=D6(6,0.16,0.045,0.28,U),R=new z(new X8(0.14,0.32,4),q);R.rotation.x=-Math.PI/2,R.position.z=-0.25,B.segments[B.segments.length-1].add(R),B.root.position.set(0,0.02,-0.48),X.add(B.root),Z.tail=B}if(J==="cougar"||J==="lion"){K.clear(),Z.style="quadruped";let U=J==="lion";Z.baseHeight=U?0.84:0.76,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let H=p8(U?{id:"lion_coat",baseColor:"#cfa052",undercoatColor:"#a67932",highlightColor:"#edd08e",seed:131}:{id:"cougar_coat",baseColor:"#b88c5c",undercoatColor:"#8c643b",highlightColor:"#dfc096",seed:132},0.86),q=p8({id:"bigcat_belly",baseColor:"#efe1c8",undercoatColor:"#d1be9f",highlightColor:"#ffffff",seed:133},0.9),N=p8({id:"lion_mane",baseColor:"#693c18",undercoatColor:"#3b1e0a",highlightColor:"#9c622b",seed:134},0.95),X=t8(2497815,0.85),E=new q0;K.add(E),Z.torso=E;let V=P0(U?0.36:0.31,H,0.94,1.04,1.24);V.position.set(0,0.04,0.28),E.add(V);let F=Q9(U?0.28:0.24,0.74,H);F.rotation.x=Math.PI/2,F.position.set(0,0.03,-0.14),E.add(F);let O=P0(0.24,q,0.88,0.68,1.55);O.position.set(0,-0.12,0.04),E.add(O);let G=new q0;G.position.set(0,U?0.36:0.3,U?0.72:0.68),E.add(G),Z.head=G;let D=Q9(0.2,0.28,H);if(D.rotation.x=0.62,D.position.set(0,-0.14,-0.16),G.add(D),U){let P=P0(0.42,N,1.08,1.12,0.92);P.position.set(0,-0.02,-0.08),G.add(P);for(let v=0;v<10;v++){let A=v/10*Math.PI*2,C=P0(0.18,N,1,1.25,0.85);C.position.set(Math.cos(A)*0.32,Math.sin(A)*0.32-0.02,-0.05),G.add(C)}}G.add(P0(0.24,H,1.04,0.94,1.1));let B=P0(0.13,q,1.15,0.85,1.18);B.position.set(0,-0.06,0.22),G.add(B);let R=P0(0.055,$,1.25,0.82,0.75);R.position.set(0,-0.015,0.35),G.add(R),V9(G,{x:0.115,y:0.05,z:0.185,radius:0.048,iris:"#d99a26",slit:!0}),yJ(G,{x:0.11,y:-0.05,z:0.26,len:0.32,count:3,color:16249576});for(let P of[-1,1]){let v=new q0;v.position.set(P*0.18,0.22,-0.02);let A=P0(0.082,U?H:X,0.85,1.05,0.45);v.add(A),G.add(v),Z.ears.push(v)}let I=[[-0.21,-0.1,0.4],[0.21,-0.1,0.4],[-0.22,-0.1,-0.42],[0.22,-0.1,-0.42]];for(let[P,v,A]of I){let C=S9(0.35,0.33,0.095,0.072,H,q,[1.28,0.58,1.45]);C.hip.position.set(P,v,A),E.add(C.hip),Z.legs.push(C)}let L=D6(6,0.075,0.042,0.21,H),M=P0(U?0.12:0.068,U?N:X,0.9,0.9,1.5);M.position.z=-0.18,L.segments[L.segments.length-1].add(M),L.root.position.set(0,0.08,-0.54),E.add(L.root),Z.tail=L}if(J==="hedgehog"){K.clear(),Z.style="hamster",Z.baseHeight=0.34,Z.legs=[],Z.ears=[],Z.wings=[],Z.flippers=[],Z.cheeks=[];let U=p8({id:"hedge_face",baseColor:"#c9b399",undercoatColor:"#9c8369",highlightColor:"#ebe0d2",seed:141},0.92),H=t8(4863269,0.78),q=t8(14602686,0.75),N=t8(14393510,0.7),X=new q0;K.add(X),Z.torso=X,X.add(P0(0.36,U,1.05,0.88,1.32));let E=new X8(0.042,0.28,6);for(let D=0;D<5;D++){let B=0.16-D*0.14,R=D===0||D===4?7:12;for(let I=0;I<R;I++){let L=(I/(R-1)-0.5)*Math.PI*1.05,M=new z(E,(I+D)%2===0?H:q),P=0.33-Math.abs(D-2)*0.025;M.position.set(Math.sin(L)*P,Math.cos(L)*P*0.85+0.05,B),M.rotation.z=-L,M.rotation.x=-0.58,M.castShadow=!0,X.add(M)}}let V=new q0;V.position.set(0,0.02,0.44),X.add(V),Z.head=V;let F=new z(new X8(0.18,0.38,14),U);F.rotation.x=Math.PI/2,F.position.set(0,-0.02,0.08),V.add(F);let O=P0(0.046,$,1,0.9,0.9);O.position.set(0,-0.01,0.27),V.add(O),V9(V,{x:0.115,y:0.06,z:0.06,radius:0.046,iris:"#16110e"});for(let D of[-1,1]){let B=P0(0.072,U,0.9,1,0.38);B.position.set(D*0.16,0.14,-0.06),V.add(B),Z.ears.push(B)}let G=[[-0.2,-0.18,0.2],[0.2,-0.18,0.2],[-0.22,-0.18,-0.22],[0.22,-0.18,-0.22]];for(let[D,B,R]of G){let I=S9(0.09,0.08,0.056,0.042,U,N,[1.25,0.5,1.45]);I.hip.position.set(D,B,R),X.add(I.hip),Z.legs.push(I)}}if(J==="hamster"){let U=new z(new d8(0.46,0.035,8,22),new _8({color:16769126,transparent:!0,opacity:0.85}));U.rotation.x=Math.PI/2,U.position.y=-0.12,U.visible=!1,K.add(U),Z.flightHalo=U}let Y=V6(J);return Q.scale.setScalar(Y.scale),K.position.y=Z.baseHeight,Z}function u9(J,{time:Q,speedRatio:K,isGrounded:Z,isFlying:$,isUnderwater:W,isBurrowed:Y,attackTimer:U,specialTimer:H,ragdollTimer:q=0,isCrouching:N=!1,animalId:X}){let{bodyPivot:E,torso:V,head:F,legs:O,flippers:G,wings:D,tail:B,ears:R,cheeks:I,tongue:L,flightHalo:M,style:P,baseHeight:v}=J,A=Math.sin(Q*3.1)*0.022;if(V)V.scale.set(1+A,1+A*0.8,1);if(E.rotation.set(0,0,0),E.scale.set(1,1,1),E.position.y=v,F)F.rotation.z=0,F.rotation.x=0;if(M)M.visible=$||W,M.rotation.z=Q*4,M.material.color.setHex(W?7272447:16769126);if(q>0){let g=Math.min(1,q);if(E.position.y=v*0.52+Math.abs(Math.sin(Q*8.5))*0.12*g,E.rotation.z=Math.PI/2*0.92+Math.sin(Q*11)*0.38*g,E.rotation.x=Math.cos(Q*9.2)*0.45*g,O.forEach((m,a)=>{m.hip.rotation.x=Math.sin(Q*13+a*1.7)*1.15,m.hip.rotation.z=Math.cos(Q*11+a)*0.65,m.knee.rotation.x=0.6+Math.sin(Q*15+a)*0.5}),D.forEach((m)=>{m.root.rotation.z=m.side*Math.sin(Q*10)*0.9}),B&&B.segments)B.segments.forEach((m,a)=>{m.rotation.y=Math.sin(Q*10+a)*0.55,m.rotation.x=Math.cos(Q*9+a)*0.35});if(F)F.rotation.z=Math.sin(Q*12)*0.5,F.rotation.x=0.35;return}if(O.forEach((g)=>{g.hip.rotation.z=0}),N&&!$&&!W&&!Y)E.position.y=v*0.56,E.scale.set(1.06,0.72,1.06),E.rotation.x=0.08;let C=K>0.06,c=Q*(P==="hamster"?18:P==="rabbit"?11:10.5);if(H>0){if(X==="hamster"||X==="hedgehog"){E.rotation.x=Q*19,E.position.y=v+Math.abs(Math.sin(Q*19))*0.14;return}if(X==="seal"){if(E.position.y=v*0.65,E.rotation.x=0.08,F)F.rotation.x=-0.25;G.forEach((g,m)=>{g.rotation.y=(m===0?1:-1)*0.55});return}if(X==="cat")E.position.y=v*0.72}if(X==="hamster"&&$){E.position.y=v+Math.sin(Q*6)*0.12,E.rotation.x=0.25,O.forEach((g)=>{g.hip.rotation.x=1.1});return}if(U>0){let g=Math.sin(U/0.45*Math.PI);if(X==="otter")E.rotation.y=(1-U/0.45)*Math.PI*2;else if(X==="red_panda"){if(E.rotation.x=-0.82*g,E.position.y=v+0.25*g,O[0]&&O[1])O[0].hip.rotation.x=-1.2*g+Math.sin(Q*32)*0.5,O[1].hip.rotation.x=-1.2*g-Math.sin(Q*32)*0.5}else if(X==="seal")E.position.y=v+0.35*g,E.rotation.z=Math.sin(U*24)*0.45;else if(X==="hamster")I.forEach((m)=>m.scale.setScalar(1+0.48*g));else if(X==="snake"||X==="python"){if(E.position.y=v+0.25*g,E.position.z=0.48*g,F)F.rotation.x=-0.28*g}else if(X==="dragon"||X==="lion"){if(F)F.rotation.x=-0.35*g;E.position.y=v+0.16*g}else E.rotation.x=0.25*g,E.position.z=0.22*g}else E.position.z=0,I.forEach((g)=>g.scale.setScalar(1));if(P==="snake"){let g=C?W?11.5:10.5:2.6,m=C?0.42:0.14;if(F)F.rotation.y=Math.sin(Q*g)*(C?0.25:0.1),F.position.y=W?0.08+Math.sin(Q*5)*0.06:0.14;if(L){let a=Math.sin(Q*7.5)>0.55;L.visible=a,L.rotation.x=Math.sin(Q*34)*0.25}if(B&&B.segments)B.segments.forEach((a,Z0)=>{a.rotation.y=Math.sin(Q*g-Z0*0.62)*m,a.rotation.x=W?Math.cos(Q*6-Z0*0.5)*0.1:0});return}if(W&&(P==="otter"||P==="seal")){if(E.rotation.x=Math.sin(Q*6.5)*0.14,E.rotation.y+=Math.sin(Q*5.2)*0.12,F)F.rotation.y=-Math.sin(Q*5.2)*0.15;if(O.forEach((g,m)=>{g.hip.rotation.x=0.75+Math.sin(Q*7+m)*0.25,g.knee.rotation.x=0.3}),G.forEach((g,m)=>{g.rotation.z=(m===0?1:-1)*Math.sin(Q*6.5)*0.55,g.rotation.y=(m===0?-1:1)*0.35}),B)B.segments.forEach((g,m)=>{g.rotation.x=Math.sin(Q*8-m*0.7)*0.26,g.rotation.y=Math.cos(Q*5-m*0.6)*0.16});return}if(P==="dragon"){let g=$||!Z,m=g?7.8:2.2;if(D.forEach((a)=>{if(g)a.root.rotation.z=a.side*(Math.sin(Q*m)*0.88+0.25),a.root.rotation.y=0,a.outer.rotation.z=a.side*Math.sin(Q*m-0.65)*0.45;else a.root.rotation.z=a.side*0.55,a.root.rotation.y=a.side*-0.45,a.outer.rotation.z=a.side*-0.5}),g)E.position.y=v+Math.sin(Q*m)*0.16,E.rotation.x=0.14,O.forEach((a)=>{a.hip.rotation.x=0.75});else if(C){let a=[0,Math.PI,Math.PI*0.85,Math.PI*1.85];O.forEach((Z0,N0)=>{Z0.hip.rotation.x=Math.sin(c+a[N0])*0.68*Math.min(1,K)})}else O.forEach((a)=>{a.hip.rotation.x*=0.85});if(B&&B.segments)B.segments.forEach((a,Z0)=>{a.rotation.y=Math.sin(Q*3.8-Z0*0.5)*0.18});return}if(P==="bird"){let g=X==="hummingbird",m=$||!Z||g,a=g?36:m?11.5:2.2,Z0=g?0.72:m?0.95:0.06;if(D.forEach((N0)=>{if(m){let d=Math.sin(Q*a)*Z0+0.18;N0.root.rotation.z=N0.side*d,N0.root.rotation.y=0,N0.outer.rotation.z=N0.side*Math.sin(Q*a-0.7)*0.48}else N0.root.rotation.z=N0.side*-1.05,N0.root.rotation.y=N0.side*-0.42,N0.outer.rotation.z=N0.side*-0.35}),m)E.position.y=v+Math.sin(Q*a)*0.12,E.rotation.x=0.16,O.forEach((N0)=>{N0.hip.rotation.x=0.85});else if(C)E.position.y=v+Math.abs(Math.sin(c))*0.07,O.forEach((N0,d)=>{let r=Math.sin(c+d*Math.PI);N0.hip.rotation.x=r*0.65*Math.min(1,K),N0.knee.rotation.x=Math.max(0,-r*0.5)});else O.forEach((N0)=>{N0.hip.rotation.x=0,N0.knee.rotation.x=0});if(F)F.rotation.y=Math.sin(Q*1.9)*0.2;return}if(P==="seal"){if(C){let g=Math.sin(Q*9.5);if(E.position.y=v+Math.max(0,g)*0.16,E.rotation.x=Math.cos(Q*9.5)*0.18,G.forEach((m,a)=>{m.rotation.z=(a===0?1:-1)*(0.2+g*0.35),m.rotation.y=(a===0?-1:1)*(0.25+Math.cos(Q*9.5)*0.3)}),B)B.root.rotation.x=-g*0.22}else G.forEach((g,m)=>{g.rotation.z=(m===0?1:-1)*0.12,g.rotation.y=0});if(F)F.rotation.y=Math.sin(Q*1.6)*0.16,F.rotation.x=Math.sin(Q*2.2)*0.05;return}if(P==="rabbit"){if(C||!Z){let g=Math.sin(c);if(E.position.y=v+(Z?Math.max(0,g)*0.28*Math.min(1,K):0),E.rotation.x=-Math.cos(c)*0.25*Math.min(1,K),O.length===4)O[0].hip.rotation.x=g*0.7,O[1].hip.rotation.x=g*0.7,O[2].hip.rotation.x=-g*0.9,O[3].hip.rotation.x=-g*0.9}else O.forEach((g)=>{g.hip.rotation.x=0,g.knee.rotation.x=0});R.forEach((g,m)=>{g.rotation.x=-0.14+Math.sin(Q*3.5+m)*0.12-(C?0.35:0)});return}if(C){let g=Math.min(1.15,K)*(P==="hamster"?0.55:0.78),m=Math.abs(Math.sin(c))*(Y?0.04:0.1)*Math.min(1,K);E.position.y+=m,E.rotation.x+=Math.sin(c)*0.07*Math.min(1,K);let a=[0,Math.PI,Math.PI*0.85,Math.PI*1.85];O.forEach((Z0,N0)=>{let d=Math.sin(c+a[N0]);Z0.hip.rotation.x=d*g,Z0.knee.rotation.x=Math.max(0,-Math.cos(c+a[N0])*0.55*Math.min(1,K))})}else O.forEach((g)=>{g.hip.rotation.x*=0.8,g.knee.rotation.x*=0.8});if(B&&B.segments){let g=X==="dog"?9:3.2,m=X==="dog"?0.32:0.14;B.segments.forEach((a,Z0)=>{a.rotation.y=Math.sin(Q*g-Z0*0.55)*m,a.rotation.x=Math.cos(Q*2.4-Z0*0.4)*0.06})}if(F)F.rotation.y=Math.sin(Q*1.5)*0.1;R.forEach((g,m)=>{g.rotation.x=Math.sin(Q*4.2+m*2.1)*0.05})}var bJ=650,e8=-0.35;function sU(J){return typeof J==="string"&&J.startsWith("ocean")}function W$(J,Q){if(J>=-14.5&&J<=14.5&&Q>=-10.5&&Q<=8.5)return"house";let K=z8(Q);if(J>K+2){let Z=J-K;if(Q<-210)return"ocean_arctic";if(Q>=340)return"ocean_shipwreck";if(Z>=200)return"ocean_abyss";if(Q<95)return"ocean_reef";return"ocean_kelp"}if(J>K-16)return"beach";if(J>=-62&&J<=62&&Q>=-26&&Q<=44)return"neighborhood";if(J<-210&&Q<-190)return"volcano";if(J>=-210&&J<10&&Q<-220)return"mushroom";if(J>=10&&Q<-250)return"crystal";if(J>=10&&Q<-22)return"snow";if(J<-220&&Q<150)return"jungle";if(J<-210&&Q>=150)return"savanna";if(J>=-210&&Q>=280)return"sakura";if(Q>38)return"desert";return"forest"}function iU(J){switch(J){case"house":return"\uD83C\uDFE0 Owner's House";case"neighborhood":return"\uD83D\uDEE3️ Little Streets";case"forest":return"\uD83C\uDF32 Big Forest";case"snow":return"❄️ Snow Places";case"desert":return"\uD83C\uDFDC️ Golden Desert";case"beach":return"\uD83C\uDFD6️ Sandy Coast";case"volcano":return"\uD83C\uDF0B Volcanic Caldera";case"jungle":return"\uD83C\uDF34 Tropical Rainforest";case"mushroom":return"\uD83C\uDF44 Mushroom Highlands";case"savanna":return"\uD83E\uDD92 Golden Savanna";case"sakura":return"\uD83C\uDF38 Cherry Blossom Valley";case"crystal":return"\uD83D\uDD2E Crystal Cavern Peaks";case"ocean_arctic":return"\uD83E\uDDCA Frozen Arctic Sea";case"ocean_reef":return"\uD83E\uDEB8 Vibrant Coral Reef";case"ocean_kelp":return"\uD83C\uDF3F Giant Kelp Forest";case"ocean_shipwreck":return"\uD83C\uDFF4‍☠️ Shipwreck Lagoon";case"ocean_abyss":return"\uD83C\uDF0C Bioluminescent Abyss";case"ocean":return"\uD83C\uDF0A Deep Ocean";default:return"Wildlands"}}var a9={minX:-102,maxX:-70,minZ:42,maxZ:68,kennelPos:new w(-94,0.35,58),doorX:-86,doorZ:42};function I7(J,Q){return J>=a9.minX&&J<=a9.maxX&&Q>=a9.minZ&&Q<=a9.maxZ}function z8(J){return 155+Math.sin(J*0.011)*28+Math.cos(J*0.026)*12}function N8(J,Q){let K=Math.max(Math.abs(J)-115,Math.abs(Q-12)-56),Z=O8.clamp(K/26,0,1),$=z8(Q);if(J>$-16){let N=J-$;if(N>=0){let X=Math.min(7.2,N*0.08+Math.sin(J*0.06)*0.4+Math.cos(Q*0.06)*0.4);if(N>175&&Q>-220&&Q<350){let E=O8.clamp((N-175)/48,0,1),V=O8.clamp((Q+220)/36,0,1)*O8.clamp((350-Q)/36,0,1);X+=E*V*6.5}return-0.35-X}else{let X=(N+16)/16;return O8.lerp(0.35*Z,-0.3,X)}}let W=0,Y=O8.clamp(($-20-J)/28,0,1),U=Math.max(Math.abs(J-22)-38,Math.abs(Q-88)-40),H=O8.clamp(U/16,0,1);if(J<18&&Q<40){let N=O8.clamp((40-Q)/34,0,1)*O8.clamp((18-J)/26,0,1);W+=N*(Math.sin(J*0.025)*Math.cos(Q*0.025)*4.2+Math.sin(J*0.06+Q*0.05)*1.4+1.4)}let q=Math.hypot(J+420,Q+400);if(q<170){let N=1-q/170;if(W+=N*N*16,q<34)W-=(1-q/34)*7.5}if(J>4&&Q<-18){let N=O8.clamp((-18-Q)/30,0,1)*O8.clamp((J-4)/28,0,1),X=Q<-240?O8.clamp((-240-Q)/60,0,1)*5:0;W+=N*Y*(3.6+X+Math.sin(J*0.032)*3.4+Math.cos(Q*0.035)*3)}if(Q>34&&J<$-16){let N=O8.clamp((Q-34)/28,0,1),X=Math.hypot(J+92,Q-118),E=X<18?-(1-X/18)*2.2:0,V=Math.hypot(J+50,Q-465),F=V<22?-(1-V/22)*2.2:0;W+=H*(N*Y*(1.9+Math.sin(J*0.03+Math.sin(Q*0.02)*2)*2.4+Math.cos(Q*0.025)*1.4)+E+F)}return W*Z}function oH(J,Q){let K=N8(J,Q),Z=z8(Q),$=J>Z-2,W=Math.hypot(J+92,Q-118)<12.5,Y=Math.hypot(J+50,Q-465)<16;if(($||W||Y)&&K<e8)return e8-K;return 0}function b9(J,Q,K,Z,$,W=4.5,Y="wall"){J.push({minX:Q,maxX:K,minZ:Z,maxZ:$,height:W,tag:Y})}function oU(J,Q=J){let K=[],Z=new q0,$=[],W=[],Y=[],U=[],H=[],q=[],N=new c0(1150,32,20),X=new g9({side:L9,depthWrite:!1,uniforms:{topColor:{value:new d0(2980040)},horizonColor:{value:new d0(13428727)},bottomColor:{value:new d0(9157332)}},vertexShader:`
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
    `}),E=new z(N,X);Q.add(E);let V=new q0,F=new n({color:16777215,roughness:0.96,metalness:0}),O=new c0(1,10,8);for(let _=0;_<42;_++){let f=new q0,h=_/42*Math.PI*2,u=70+_%7*85;f.position.set(Math.cos(h)*u,72+_%4*14,Math.sin(h)*u);for(let e=0;e<4;e++){let l=new z(O,F);l.position.set((e-1.5)*6.5,e%2*1.8,(e%3-1)*3),l.scale.set(9.5+e%2*3.5,4.2,6.8),f.add(l)}V.add(f)}Q.add(V);let G=1380,D=160,B=new n9(G,G,D,D);B.rotateX(-Math.PI/2);let R=B.attributes.position,I=new Float32Array(R.count*3),L=new d0;for(let _=0;_<R.count;_++){let f=R.getX(_),h=R.getZ(_),u=N8(f,h);R.setY(_,u);let e=z8(h),l=(Math.sin(f*0.09)*Math.cos(h*0.11)+1)*0.5,o=W$(f,h);if(o==="ocean_arctic")L.setHex(8960207).lerp(new d0(5406873),l*0.45);else if(o==="ocean_shipwreck")L.setHex(13215080).lerp(new d0(8156244),l*0.45);else if(o==="ocean_abyss")L.setHex(1582392).lerp(new d0(989739),l*0.5);else if(o==="ocean_reef")L.setHex(14732182).lerp(new d0(7586494),l*0.4);else if(o==="ocean_kelp")L.setHex(4883040).lerp(new d0(2907209),l*0.5);else if(o==="beach")L.setHex(15060372).lerp(new d0(14269566),l*0.35);else if(o==="volcano")if(Math.hypot(f+420,h+400)<34)L.setHex(16732699);else L.setHex(3025452).lerp(new d0(5190701),l*0.55);else if(o==="jungle")L.setHex(2059062).lerp(new d0(3050050),l*0.5);else if(o==="mushroom")L.setHex(6046323).lerp(new d0(4157026),l*0.45);else if(o==="crystal")L.setHex(13821175).lerp(new d0(10915808),l*0.42);else if(o==="savanna")L.setHex(13212743).lerp(new d0(11041842),l*0.45);else if(o==="sakura")L.setHex(8307307).lerp(new d0(15906508),l*0.35);else if(o==="desert")if(Math.hypot(f+92,h-118)<14)L.setHex(6921806);else L.setHex(14923885).lerp(new d0(13603658),l*0.45);else if(o==="snow")L.setHex(15660539).lerp(new d0(13886706),l*0.3);else if(o==="forest")L.setHex(3829298).lerp(new d0(5473342),l*0.5);else L.setHex(6202184).lerp(new d0(7648598),l*0.35);I[_*3]=L.r,I[_*3+1]=L.g,I[_*3+2]=L.b}B.setAttribute("color",new N9(I,3)),B.computeVertexNormals();let M=new n({vertexColors:!0,roughness:0.92,metalness:0.02}),P=new z(B,M);P.receiveShadow=!0,J.add(P);let v=z9("water");v.repeat.set(48,66);let A=new a8({map:v,color:2006212,roughness:0.14,metalness:0.08,transmission:0.25,transparent:!0,opacity:0.78,side:l8}),C=new n9(580,1380,44,72);C.rotateX(-Math.PI/2);let b=new z(C,A);b.position.set(400,e8,0),b.receiveShadow=!0,J.add(b);let c=new z(new f9(12.5,28),A);c.rotation.x=-Math.PI/2,c.position.set(-92,e8,118),J.add(c);let g=new z(new f9(16,28),A);g.rotation.x=-Math.PI/2,g.position.set(-50,e8,465),J.add(g);let m=new q0;J.add(m);let a=z9("floor");a.repeat.set(7,5);let Z0=z9("wood"),N0=z9("brick");N0.repeat.set(4,2);let d=new z(new T0(28.4,0.24,18.4),new n({map:a,roughness:0.72}));d.position.set(0,0.08,-1),d.receiveShadow=!0,m.add(d);let r=new n({color:16051424,roughness:0.82}),M0=new n({color:15656408,roughness:0.88}),K8=new n({color:7030571,roughness:0.7}),W8=new n({map:N0,color:9388853,roughness:0.85});function y(_,f,h,u,e=5.2,l=0.48,o=r){let H0=h-_,I0=u-f,$0=Math.hypot(H0,I0),t0=(_+h)/2,Z8=(f+u)/2,H8=new z(new T0($0,e,l),o);H8.position.set(t0,e/2+0.12,Z8),H8.rotation.y=-Math.atan2(I0,H0),H8.castShadow=!0,H8.receiveShadow=!0,m.add(H8);let C8=Math.min(_,h)-l*0.65,q9=Math.max(_,h)+l*0.65,J6=Math.min(f,u)-l*0.65,cJ=Math.max(f,u)+l*0.65;b9(K,C8,q9,J6,cJ,e,"house")}y(-14,8,-2.2,8),y(2.2,8,14,8),y(-14,-10,4.5,-10),y(9.5,-10,14,-10),y(-14,-10,-14,1.5),y(-14,4.5,-14,8),y(14,-10,14,8),y(-14,-1,-7.5,-1,4.6,0.32,M0),y(-3.5,-1,4.5,-1,4.6,0.32,M0),y(8.5,-1,14,-1,4.6,0.32,M0),y(0,-10,0,-5.5,4.6,0.32,M0),y(0,-2,0,2.2,4.6,0.32,M0),y(0,5.5,0,8,4.6,0.32,M0);let F0=new n({map:Z0,roughness:0.78}),u0=new z(new T0(8,0.24,3.6),F0);u0.position.set(0,0.08,9.8),u0.receiveShadow=!0,m.add(u0);let f0=new z(new T0(8,0.24,3.4),F0);f0.position.set(7,0.08,-11.7),f0.receiveShadow=!0,m.add(f0);let B0=new z(new T0(30.6,0.45,12.2),W8);B0.position.set(0,7.2,-5.8),B0.rotation.x=0.42,B0.castShadow=!0,Z.add(B0);let e0=new z(new T0(30.6,0.45,12.2),W8);e0.position.set(0,7.2,3.8),e0.rotation.x=-0.42,e0.castShadow=!0,Z.add(e0);let q8=new z(new T0(2,4.2,2),new n({map:N0,roughness:0.9}));q8.position.set(-8.5,8.6,-4.5),q8.castShadow=!0,Z.add(q8),J.add(Z);function i0(_,f,h,u,e,l,o,H0=!1){let I0=new z(new T0(u,e,l),new n({color:o,roughness:0.72}));if(I0.position.set(_,f+e/2,h),I0.castShadow=!0,I0.receiveShadow=!0,m.add(I0),H0)b9(K,_-u/2,_+u/2,h-l/2,h+l/2,e,"furniture");return I0}let X0=new z(new T0(6.8,0.04,4.8),new n({color:11751997,roughness:0.95}));X0.position.set(-7.2,0.22,3.4),X0.receiveShadow=!0,m.add(X0),i0(-10.8,0.2,3.4,1.9,0.85,4.8,4154749,!0),i0(-11.5,0.8,3.4,0.55,1.1,4.8,3561581,!1),i0(-7.4,0.2,3.4,1.8,0.65,2.8,8147762,!0),i0(-2,0.2,3.4,1.1,0.9,3.4,5060390,!0),i0(-1.9,1.1,3.4,0.16,1.4,2.5,1448223,!1);let C0=new z(new d8(1.15,0.28,12,24),new n({color:14256714,roughness:0.92}));C0.rotation.x=Math.PI/2,C0.position.set(-5.8,0.36,6.2),m.add(C0);let S=new z(new y0(1.05,1.05,0.18,22),new n({color:16047809,roughness:0.95}));S.position.set(-5.8,0.28,6.2),m.add(S),i0(12.8,0.2,3.5,1.6,1.4,7.6,14673128,!0),i0(12.6,0.2,0.4,1.7,3.2,1.8,13094870,!0),i0(6.8,0.2,3.8,3.6,1.15,2.2,9396797,!0);for(let _ of[3.2,4.2]){let f=new z(new y0(0.32,0.38,0.2,16),new n({color:_<3.6?3901124:14046021,roughness:0.35}));f.position.set(_,0.3,6.8),m.add(f)}i0(-10.2,0.2,-5.8,4.8,0.85,3.8,6061214,!0),i0(-12.3,0.9,-5.8,0.5,1.5,3.8,7030056,!1),i0(-11.4,1.05,-6.7,0.8,0.32,1.2,16250094,!1),i0(-11.4,1.05,-4.9,0.8,0.32,1.2,16250094,!1),i0(-2.2,0.2,-8.8,3,1.6,1.3,7556143,!0),i0(12.2,0.2,-8.2,2,1,1.5,9265985,!0);for(let[_,f]of[[2.2,-8.4],[11.8,-2.5]]){let h=new z(new y0(0.45,0.34,0.7,12),new n({color:12082493,roughness:0.85}));h.position.set(_,0.55,f);let u=new z(new c0(0.85,12,10),new n({color:4164155,roughness:0.85}));u.position.set(_,1.35,f),m.add(h,u)}let n0=new n({map:Z0,roughness:0.82});function m0(_,f,h,u){let e=Math.hypot(h-_,u-f),l=new z(new T0(e,1.85,0.26),n0);l.position.set((_+h)/2,0.92,(f+u)/2),l.rotation.y=-Math.atan2(u-f,h-_),l.castShadow=!0,l.receiveShadow=!0,J.add(l),b9(K,Math.min(_,h)-0.3,Math.max(_,h)+0.3,Math.min(f,u)-0.3,Math.max(f,u)+0.3,1.85,"fence")}m0(-24,-22,4,-22),m0(10,-22,24,-22),m0(-24,-22,-24,14),m0(24,-22,24,14),m0(-24,14,-5,14),m0(5,14,24,14);let Y8=z9("asphalt");Y8.repeat.set(22,2);let w0=new n({map:Y8,roughness:0.88}),R8=new n({color:13223614,roughness:0.86}),j0=new n({color:16043078,roughness:0.6}),W0=new n({color:16119280,roughness:0.7});function j(_,f,h,u,e=!0){let l=new z(new T0(e?h:h+3.6,0.14,e?u+3.6:u),R8);l.position.set(_,0.05,f),l.receiveShadow=!0,J.add(l);let o=new z(new T0(h,0.18,u),w0);o.position.set(_,0.07,f),o.receiveShadow=!0,J.add(o);let H0=e?h:u,I0=Math.floor(H0/7);for(let $0=0;$0<I0;$0++){let t0=-H0/2+3.5+$0*7,Z8=new z(new T0(e?3.2:0.35,0.03,e?0.35:3.2),j0);Z8.position.set(e?_+t0:_,0.17,e?f:f+t0),J.add(Z8)}}j(4,26,232,9.4,!0),j(0,-34,186,8.8,!0),j(-44,4,8.8,108,!1),j(-96,10,8.6,96,!1),j(44,2,8.8,96,!1),j(96,4,8.6,108,!1);for(let _=-3;_<=3;_++){let f=new z(new T0(0.65,0.04,7.6),W0);f.position.set(_*1.15,0.18,26),J.add(f)}let k=new n({color:3093819,roughness:0.45,metalness:0.65}),t=new n({color:16773572,emissive:16765557,emissiveIntensity:1.1});for(let _ of[-86,-60,-34,-14,14,34,60,86,110]){let f=new z(new y0(0.14,0.18,6.2,8),k);f.position.set(_,3.1,19.6),f.castShadow=!0;let h=new z(new c0(0.42,10,8),t);h.position.set(_,6.3,19.6),J.add(f,h)}let O0=new n({color:12444922,emissive:16768921,emissiveIntensity:0.42,roughness:0.18,metalness:0.2}),R0=new n({color:16250352,roughness:0.72}),E0=new n({color:2977333,roughness:0.92}),J8=new n({color:10920860,roughness:0.88}),b0=new n({color:15778376,metalness:0.85,roughness:0.25}),h0=[{x:-34,z:4,w:12,d:9.5,color:15259838,roof:4942466,faceZ:1},{x:34,z:4,w:12,d:9.5,color:14279637,roof:8145466,faceZ:1},{x:-18,z:40,w:13,d:9.5,color:15785937,roof:6050664,faceZ:-1},{x:18,z:40,w:13,d:9.5,color:15001811,roof:3894876,faceZ:-1},{x:-66,z:4,w:13,d:10,color:15918805,roof:7029816,faceZ:1},{x:-82,z:-12,w:12,d:9.5,color:14542573,roof:3889523,faceZ:1},{x:-66,z:-18,w:12,d:9.5,color:15589576,roof:7230522,faceZ:-1},{x:-32,z:-50,w:13,d:10,color:16116696,roof:8012342,faceZ:1},{x:0,z:-50,w:14,d:10,color:14674140,roof:4612947,faceZ:1},{x:30,z:-50,w:13,d:10,color:15261653,roof:5463669,faceZ:1},{x:66,z:4,w:13,d:10,color:16050388,roof:4746882,faceZ:1},{x:66,z:-18,w:12,d:9.5,color:15130064,roof:7882809,faceZ:-1},{x:66,z:40,w:13,d:10,color:14477032,roof:3826810,faceZ:-1},{x:82,z:-50,w:12,d:9.5,color:15787473,roof:6901819,faceZ:1},{x:114,z:4,w:12,d:9.5,color:15594229,roof:3897497,faceZ:1},{x:114,z:40,w:12,d:9.5,color:16116182,roof:8867384,faceZ:-1}];for(let _ of h0){let f=new q0;f.position.set(_.x,0,_.z);let h=new z(new T0(_.w+0.5,0.55,_.d+0.5),J8);h.position.y=0.27,h.receiveShadow=!0;let u=new z(new T0(_.w,5.4,_.d),new n({color:_.color,roughness:0.84}));u.position.y=3.2,u.castShadow=!0,u.receiveShadow=!0;let e=new z(new X8(Math.max(_.w,_.d)*0.78,4.1,4),new n({color:_.roof,roughness:0.82}));e.position.y=7.9,e.rotation.y=Math.PI/4,e.castShadow=!0;let l=new z(new T0(1.3,3.2,1.3),new n({map:N0,roughness:0.9}));l.position.set(_.w*0.24,8.2,-_.d*0.16);let o=_.faceZ*(_.d/2),H0=new z(new T0(4.4,0.45,2),J8);H0.position.set(0,0.25,o+_.faceZ*1);let I0=new z(new T0(4.8,0.25,2.2),new n({color:_.roof,roughness:0.8}));I0.position.set(0,3.55,o+_.faceZ*1.05);for(let H8 of[-1.9,1.9]){let C8=new z(new y0(0.11,0.12,3.1,6),R0);C8.position.set(H8,1.95,o+_.faceZ*1.85),f.add(C8)}let $0=new z(new T0(1.9,3.1,0.22),R0);$0.position.set(0,2,o+_.faceZ*0.04);let t0=new z(new T0(1.55,2.85,0.26),K8);t0.position.set(0,1.92,o+_.faceZ*0.06);let Z8=new z(new c0(0.08,6,6),b0);Z8.position.set(0.52,1.85,o+_.faceZ*0.21);for(let H8 of[-_.w*0.31,_.w*0.31]){let C8=new z(new T0(2,1.75,0.2),R0);C8.position.set(H8,3.25,o+_.faceZ*0.04);let q9=new z(new T0(1.68,1.42,0.24),O0);q9.position.set(H8,3.25,o+_.faceZ*0.06);let J6=new z(new y9(0.75,0),E0);J6.scale.set(1.3,0.85,1),J6.position.set(H8,0.65,o+_.faceZ*0.95),f.add(C8,q9,J6)}f.add(h,u,e,l,H0,I0,$0,t0,Z8),J.add(f),b9(K,_.x-_.w/2,_.x+_.w/2,_.z-_.d/2,_.z+_.d/2,6.2,"cottage")}let D8=new q0;J.add(D8);let p=new z(new T0(32.4,0.24,26.4),new n({map:a,color:15459285,roughness:0.68}));p.position.set(-86,0.14,55),p.receiveShadow=!0,J.add(p);let _0=new n({color:16051942,roughness:0.82}),v0=new n({color:3050432,roughness:0.55}),k0=new n({color:3884111,metalness:0.72,roughness:0.35});function D0(_,f,h,u,e=5.4,l=_0,o="wall"){let H0=Math.hypot(h-_,u-f),I0=new z(new T0(H0,e,0.55),l);I0.position.set((_+h)/2,e/2+0.14,(f+u)/2),I0.rotation.y=-Math.atan2(u-f,h-_),I0.castShadow=!0,I0.receiveShadow=!0,J.add(I0),b9(K,Math.min(_,h)-0.35,Math.max(_,h)+0.35,Math.min(f,u)-0.35,Math.max(f,u)+0.35,e,o)}D0(-102,42,-89.5,42),D0(-82.5,42,-70,42),D0(-102,68,-70,68),D0(-102,42,-102,68),D0(-70,42,-70,68);let g0=new z(new T0(14,1.8,0.6),v0);g0.position.set(-86,6.2,41.8),J.add(g0);let o0=new z(new T0(33.6,0.5,27.6),new n({color:3050432,roughness:0.72}));o0.position.set(-86,5.75,55),D8.add(o0),D0(-100,53,-96.2,53,2.5,k0,"fence"),D0(-91.8,53,-88,53,2.5,k0,"fence"),D0(-88,53,-88,65,2.5,k0,"fence");let Q8=new z(new T0(4.2,2.4,0.24),new n({color:14261048,roughness:0.6}));Q8.position.set(-94,1.35,53),J.add(Q8);let x={minX:-96.3,maxX:-91.7,minZ:52.6,maxZ:53.4,height:2.5,tag:"fence"};K.push(x);let V0=!1;function Y0(_){V0=_,Q8.visible=!_,x.height=_?-10:2.5}let K0=[],z0=[{name:"Pet Adopter (Sarah)",shirt:14245770,x:-78,z:52,wps:[[-78,48],[-78,62],[-86,58],[-86,48]]},{name:"Pet Adopter (David)",shirt:3902574,x:-86,z:48,wps:[[-94,48],[-78,48],[-78,56],[-94,56]]}];for(let _ of z0){let f=new q0,h=new z(new T0(0.7,0.9,0.4),new n({color:_.shirt,roughness:0.78}));h.position.y=1.4;let u=new z(new c0(0.28,12,10),new n({color:15778462,roughness:0.72}));u.position.y=2.15;let e=[];for(let o of[-0.18,0.18]){let H0=new z(new r8(0.12,0.65,5,8),new n({color:3426654,roughness:0.85}));H0.position.set(o,0.52,0),f.add(H0),e.push(H0)}let l=new z(new $9(0.2,0),new _8({color:16738740}));l.position.y=2.75,f.add(h,u,l),f.position.set(_.x,0.25,_.z),J.add(f),K0.push({name:_.name,mesh:f,legs:e,heart:l,pos:new w(_.x,0.25,_.z),waypoints:_.wps.map(([o,H0])=>new w(o,0.25,H0)),wpIndex:1,stunTimer:0,cooldown:0})}let S0=[{x:-24,z:23.2,rot:0,color:13189690},{x:24,z:28.8,rot:Math.PI,color:3569064},{x:-41.5,z:8,rot:Math.PI/2,color:4099160},{x:46.5,z:-8,rot:-Math.PI/2,color:14393392}],E8=new n({color:1974308,roughness:0.8}),k8=new n({color:9225182,roughness:0.15,metalness:0.2});for(let _ of S0){let f=new q0;f.position.set(_.x,0.2,_.z),f.rotation.y=_.rot;let h=new z(new T0(4.4,1.05,2.15),new n({color:_.color,roughness:0.35,metalness:0.25}));h.position.y=0.82,h.castShadow=!0;let u=new z(new T0(2.3,0.85,1.85),k8);u.position.set(-0.2,1.72,0),u.castShadow=!0,f.add(h,u);for(let o of[-1.35,1.35])for(let H0 of[-1.05,1.05]){let I0=new z(new y0(0.42,0.42,0.28,12),E8);I0.rotation.x=Math.PI/2,I0.position.set(o,0.42,H0),f.add(I0)}J.add(f);let e=Math.abs(Math.cos(_.rot))>0.5?2.3:1.25,l=Math.abs(Math.cos(_.rot))>0.5?1.25:2.3;b9(K,_.x-e,_.x+e,_.z-l,_.z+l,2.1,"car")}let w8=new n({map:z9("bark"),roughness:0.92}),B8=new n({color:2513963,roughness:0.88}),C9=new n({color:4160818,roughness:0.88}),J0=new n({color:14478325,roughness:0.82}),c8=new n({color:3964226,roughness:0.84}),Y9=new n({color:7961983,roughness:0.92}),k9=new n({color:11885884,roughness:0.9}),P9=new a8({color:10281727,roughness:0.14,metalness:0.08,clearcoat:0.9}),T9=1337,l0=()=>{return T9=T9*16807%2147483647,(T9-1)/2147483646},L0=new n8,B9=[];for(let _=0;_<340&&B9.length<220;_++){let f=-188+l0()*192,h=-188+l0()*218;if(f>-52&&h>-26)continue;if(Math.hypot(f+118,h+128)<16)continue;if(Math.hypot(f+88,h+72)<9)continue;B9.push({x:f,z:h,scale:0.85+l0()*0.95,isOak:l0()>0.58})}let t9=B9.filter((_)=>!_.isOak).length,gJ=B9.filter((_)=>_.isOak).length,pJ=new u8(new y0(0.32,0.55,5.4,8),w8,t9),uJ=new u8(new X8(2.6,5.8,9),B8,t9),mJ=new u8(new X8(1.9,4.8,9),B8,t9);pJ.castShadow=uJ.castShadow=mJ.castShadow=!0;let lJ=new u8(new y0(0.45,0.72,5,8),w8,gJ),dJ=new u8(new y9(3.2,1),C9,gJ);lJ.castShadow=dJ.castShadow=!0;let JJ=0,T=0;for(let _ of B9){let f=N8(_.x,_.z);if(!_.isOak)L0.position.set(_.x,f+2.5*_.scale,_.z),L0.scale.setScalar(_.scale),L0.rotation.set(0,l0()*Math.PI,0),L0.updateMatrix(),pJ.setMatrixAt(JJ,L0.matrix),L0.position.set(_.x,f+6*_.scale,_.z),L0.updateMatrix(),uJ.setMatrixAt(JJ,L0.matrix),L0.position.set(_.x,f+9.2*_.scale,_.z),L0.updateMatrix(),mJ.setMatrixAt(JJ,L0.matrix),JJ++;else L0.position.set(_.x,f+2.3*_.scale,_.z),L0.scale.setScalar(_.scale),L0.rotation.set(0,l0()*Math.PI,0),L0.updateMatrix(),lJ.setMatrixAt(T,L0.matrix),L0.position.set(_.x,f+6.2*_.scale,_.z),L0.scale.set(_.scale*1.15,_.scale*0.9,_.scale*1.15),L0.updateMatrix(),dJ.setMatrixAt(T,L0.matrix),T++;b9(K,_.x-0.55*_.scale,_.x+0.55*_.scale,_.z-0.55*_.scale,_.z+0.55*_.scale,8,"tree")}J.add(pJ,uJ,mJ,lJ,dJ);let s=[];for(let _=0;_<160&&s.length<95;_++){let f=18+l0()*145,h=-188+l0()*158;if(f>z8(h)-16)continue;if(Math.hypot(f-62,h+96)<12)continue;s.push({x:f,z:h,scale:0.8+l0()*0.95})}let Q0=new u8(new y0(0.3,0.5,4.8,8),w8,s.length),U0=new u8(new X8(2.5,6.2,9),B8,s.length),i=new u8(new X8(2,4.2,9),J0,s.length);Q0.castShadow=U0.castShadow=i.castShadow=!0,s.forEach((_,f)=>{let h=N8(_.x,_.z);L0.position.set(_.x,h+2.2*_.scale,_.z),L0.scale.setScalar(_.scale),L0.rotation.set(0,l0()*Math.PI,0),L0.updateMatrix(),Q0.setMatrixAt(f,L0.matrix),L0.position.set(_.x,h+5.8*_.scale,_.z),L0.updateMatrix(),U0.setMatrixAt(f,L0.matrix),L0.position.set(_.x,h+7.4*_.scale,_.z),L0.updateMatrix(),i.setMatrixAt(f,L0.matrix),b9(K,_.x-0.5*_.scale,_.x+0.5*_.scale,_.z-0.5*_.scale,_.z+0.5*_.scale,7,"tree")}),J.add(Q0,U0,i);for(let _=0;_<24;_++){let f=26+l0()*115,h=-170+l0()*135;if(f>z8(h)-18)continue;let u=N8(f,h),e=new z(new $9(1.1+l0()*1.4,0),P9);e.scale.set(0.8,1.9,0.8),e.position.set(f,u+1.4,h),e.rotation.set((l0()-0.5)*0.3,l0()*Math.PI,(l0()-0.5)*0.3),e.castShadow=!0,J.add(e)}{let h=N8(62,-96),u=new q0;u.position.set(62,h,-96);let e=new z(new T0(9,4.6,7.5),new n({map:Z0,roughness:0.88}));e.position.y=2.3,e.castShadow=!0;let l=new z(new X8(7.2,3.6,4),J0);l.position.y=6.3,l.rotation.y=Math.PI/4,l.castShadow=!0,u.add(e,l),J.add(u),b9(K,57.4,66.6,-99.8,-92.2,5.5,"cabin");let o=54.5,H0=-90.5,I0=N8(o,H0),$0=new q0;$0.position.set(o,I0,H0);let t0=new z(new c0(1.05,14,12),J0);t0.position.y=0.9;let Z8=new z(new c0(0.75,14,12),J0);Z8.position.y=2.25;let H8=new z(new c0(0.52,14,12),J0);H8.position.y=3.28;let C8=new z(new X8(0.11,0.55,8),new n({color:15231770}));C8.rotation.x=Math.PI/2,C8.position.set(0,3.28,0.62),$0.add(t0,Z8,H8,C8),J.add($0)}let A0=[];for(let _=0;_<160&&A0.length<75;_++){let f=-182+l0()*224,h=54+l0()*130;if(f>z8(h)-18)continue;if(f>-16&&f<60&&h>48&&h<128)continue;if(Math.hypot(f+92,h-118)<18)continue;A0.push({x:f,z:h,scale:0.75+l0()*0.85,rot:l0()*Math.PI*2})}let x0=new u8(new r8(0.45,3.8,6,10),c8,A0.length),s0=new u8(new r8(0.3,1.35,5,8),c8,A0.length),r0=new u8(new r8(0.28,1.15,5,8),c8,A0.length);x0.castShadow=s0.castShadow=r0.castShadow=!0,A0.forEach((_,f)=>{let h=N8(_.x,_.z);L0.position.set(_.x,h+2.2*_.scale,_.z),L0.scale.setScalar(_.scale),L0.rotation.set(0,_.rot,0),L0.updateMatrix(),x0.setMatrixAt(f,L0.matrix);let u=Math.cos(_.rot),e=Math.sin(_.rot);L0.position.set(_.x+u*0.75*_.scale,h+2.6*_.scale,_.z-e*0.75*_.scale),L0.rotation.set(0,_.rot,-0.45),L0.updateMatrix(),s0.setMatrixAt(f,L0.matrix),L0.position.set(_.x-u*0.75*_.scale,h+2.1*_.scale,_.z+e*0.75*_.scale),L0.rotation.set(0,_.rot,0.48),L0.updateMatrix(),r0.setMatrixAt(f,L0.matrix),b9(K,_.x-0.55*_.scale,_.x+0.55*_.scale,_.z-0.55*_.scale,_.z+0.55*_.scale,4.5,"cactus")}),J.add(x0,s0,r0);let V8=[{x:-138,z:92,rx:14,h:12,rz:10},{x:-56,z:148,rx:12,h:10,rz:11},{x:-152,z:158,rx:16,h:14,rz:12}];for(let _ of V8){let f=N8(_.x,_.z),h=new z(new y0(_.rx*0.72,_.rx,_.h,8),k9);h.position.set(_.x,f+_.h/2-1,_.z),h.castShadow=!0,h.receiveShadow=!0,J.add(h),b9(K,_.x-_.rx*0.8,_.x+_.rx*0.8,_.z-_.rz*0.8,_.z+_.rz*0.8,_.h,"mesa")}{let h=N8(-76,114),u=new z(new d8(6.8,1.55,10,22,Math.PI),k9);u.position.set(-76,h+0.4,114),u.rotation.y=0.55,u.castShadow=!0,J.add(u)}for(let _=0;_<8;_++){let f=_/8*Math.PI*2,h=-92+Math.cos(f)*14.5,u=118+Math.sin(f)*14.5,e=N8(h,u),l=new q0;l.position.set(h,e,u);let o=new z(new y0(0.28,0.45,7.2,8),w8);o.position.y=3.5,o.rotation.z=0.14,o.castShadow=!0,l.add(o);for(let H0=0;H0<6;H0++){let I0=new z(new c0(0.75,8,6),C9);I0.scale.set(3.2,0.22,0.85);let $0=H0/6*Math.PI*2;I0.position.set(0.45+Math.cos($0)*1.9,6.8,Math.sin($0)*1.9),I0.rotation.y=-$0,I0.rotation.z=-0.35,l.add(I0)}J.add(l)}{let _=z8(26)-4,f=28,h=new z(new T0(28,0.35,5.2),F0);h.position.set(_+14,1.3,26),h.castShadow=!0,h.receiveShadow=!0,J.add(h);for(let u=0;u<6;u++){let e=_+2+u*4.8;for(let l of[23.8,28.2]){let o=new z(new y0(0.24,0.26,6.5,8),w8);o.position.set(e,-1.6,l),J.add(o)}}}{let _=z8(-24)-8,f=-24,h=N8(_,-24),u=new q0;u.position.set(_,h,-24);for(let o=0;o<5;o++){let H0=new z(new y0(2.2-o*0.22,2.42-o*0.22,3.2,16),new n({color:o%2===0?16119282:13187890,roughness:0.75}));H0.position.y=1.6+o*3.2,H0.castShadow=!0,u.add(H0)}let e=new z(new y0(1.15,1.15,2.2,14),t);e.position.y=17.1;let l=new z(new X8(1.6,2.1,14),new n({color:2765112}));l.position.y=19.2,u.add(e,l),J.add(u),b9(K,_-2.6,_+2.6,-26.6,-21.4,18,"lighthouse")}let F8=[14700355,3574217,15709237,3778682];for(let _=0;_<6;_++){let f=8+_*16,h=z8(f)-6.5,u=N8(h,f),e=new z(new y0(0.08,0.08,3.2,8),K8);e.position.set(h,u+1.6,f);let l=new z(new X8(2.2,0.85,12),new n({color:F8[_%F8.length],roughness:0.8}));l.position.set(h,u+3.1,f),l.castShadow=!0,J.add(e,l)}let $8=new n({color:15792124,roughness:0.8}),P8=[{x:112,z:-92,s:1.3},{x:144,z:-116,s:1.65},{x:176,z:-88,s:1.45},{x:122,z:-148,s:1.8},{x:162,z:-158,s:1.5},{x:104,z:-124,s:1.05},{x:186,z:-134,s:1.7},{x:138,z:-182,s:1.55}];for(let _ of P8){let f=new q0;f.position.set(_.x,e8,_.z);let h=new z(new X8(4.2*_.s,7.5*_.s,6),P9);h.position.y=3.2*_.s,h.castShadow=!0;let u=new z(new y0(4.6*_.s,5.2*_.s,1.3,7),$8);u.position.y=0.25;let e=new z(new X8(4.8*_.s,6.2*_.s,6),P9);e.rotation.x=Math.PI,e.position.y=-3.1*_.s,f.add(h,u,e),J.add(f),b9(K,_.x-3.8*_.s,_.x+3.8*_.s,_.z-3.8*_.s,_.z+3.8*_.s,7.5*_.s,"iceberg")}for(let[_,f]of[[128,-104],[156,-138]]){let h=N8(_,f),u=new z(new d8(5.5,1.15,8,18,Math.PI),P9);u.position.set(_,h+0.3,f),u.rotation.y=_*0.1,J.add(u)}let S8=new n({color:6454420,roughness:0.4}),o8=new n({color:16249567,roughness:0.35,metalness:0.1});for(let _=0;_<4;_++){let f=new q0,h=new z(new c0(0.62,12,10),S8);h.scale.set(0.85,0.85,2.5);let u=new z(new T0(1.4,0.14,0.65),S8);u.position.z=-1.65;let e=new z(new X8(0.08,1.95,8),o8);e.rotation.x=Math.PI/2,e.position.set(0,0.08,2.35),f.add(h,u,e),J.add(f),W.push({kind:"narwhal",mesh:f,tail:u,centerX:128+_*18,centerZ:-94-_*22,radius:10+_*2.5,depth:-2.4-_%2*1.3,speed:0.36+_*0.05,phase:_*1.7})}let T8=[15885183,15900491,12084960,4575669,16240980,16734876].map((_)=>new n({color:_,roughness:0.68}));for(let _=0;_<68;_++){let f=-58+l0()*98,h=z8(f)+10+l0()*48,u=N8(h,f),e=T8[_%T8.length];if(_%3===0){let l=new q0;l.position.set(h,u,f);for(let o=0;o<4;o++){let H0=new z(new y0(0.12,0.24,1.5+l0()*1.1,6),e);H0.position.set((o-1.5)*0.28,0.8,(o%2-0.5)*0.28),H0.rotation.z=(o-1.5)*0.26,H0.rotation.x=(o%2-0.5)*0.22,l.add(H0)}J.add(l)}else{let l=new z(new y9(0.72+l0()*1.05,0),e);l.scale.set(1.15,1.3,1.05),l.position.set(h,u+0.5,f),J.add(l)}}let U8=new n({color:14271208,roughness:0.62}),K9=new n({color:16777215,emissive:7403007,emissiveIntensity:0.7,roughness:0.12});for(let _=0;_<5;_++){let f=-42+_*19,h=z8(f)+22+_%3*12,u=N8(h,f),e=new q0;e.position.set(h,u+0.35,f);let l=new z(new c0(1.1,12,8,0,Math.PI*2,Math.PI*0.5,Math.PI*0.5),U8),o=new z(new c0(1.1,12,8,0,Math.PI*2,0,Math.PI*0.5),U8);o.position.set(0,0.32,-0.55),o.rotation.x=-0.68;let H0=new z(new c0(0.36,12,10),K9);H0.position.y=0.25,e.add(l,o,H0),J.add(e)}{let h=N8(112,24),u=new q0;u.position.set(112,h+0.55,24);let e=new z(new T0(2.4,1.2,1.5),F0),l=new z(new c0(0.85,10,8),new n({color:16765509,emissive:10052864,emissiveIntensity:0.4,metalness:0.7,roughness:0.2}));l.scale.set(1.1,0.55,0.7),l.position.y=0.65,u.add(e,l),J.add(u)}let v8=new n({color:3897930,roughness:0.55}),I9=new n({color:7252072,roughness:0.65});for(let _=0;_<5;_++){let f=new q0,h=new z(new c0(0.68,12,10),v8);h.scale.set(1,0.48,1.28);let u=new z(new c0(0.24,10,8),I9);u.position.set(0,0.02,0.92);let e=new z(new T0(0.92,0.1,0.34),I9);e.position.set(0.68,-0.05,0.22);let l=new z(new T0(0.92,0.1,0.34),I9);l.position.set(-0.68,-0.05,0.22),f.add(h,u,e,l),J.add(f);let o=-40+_*18;W.push({kind:"turtle",mesh:f,finL:e,finR:l,centerX:z8(o)+28+_%2*14,centerZ:o,radius:8+_*1.8,depth:-1.8-_%3*0.9,speed:0.32+_*0.04,phase:_*1.3})}let R6=new n({color:2001492,roughness:0.78}),A9=new n({color:3715947,roughness:0.75}),f6=new n({color:3694157,roughness:0.9});for(let _=0;_<62;_++){let f=48+l0()*78,h=z8(f)+12+l0()*50,u=N8(h,f),e=4.2+l0()*2.6,l=new q0;l.position.set(h,u,f);let o=new z(new y0(0.08,0.15,e,6),R6);o.position.y=e/2,l.add(o);for(let H0=0;H0<3;H0++){let I0=new z(new c0(0.32,6,5),A9);I0.scale.set(2,0.3,0.7),I0.position.set((H0%2===0?1:-1)*0.42,e*(0.35+H0*0.25),0),I0.rotation.z=H0%2===0?0.35:-0.35,l.add(I0)}J.add(l),Y.push({group:l,phase:h*0.15+f*0.12})}for(let[_,f]of[[108,68],[126,98],[104,116]]){let h=N8(_,f),u=new z(new d8(4.8,1.05,8,18,Math.PI),f6);u.position.set(_,h+0.25,f),u.rotation.y=f*0.05,J.add(u)}let h8=new n({color:2507865,roughness:0.45}),w9=new n({color:14412272,roughness:0.55});for(let _=0;_<4;_++){let f=new q0,h=new z(new X8(0.85,1.8,4),h8);h.rotation.x=Math.PI/2,h.scale.set(1.2,0.26,1);let u=new z(new T0(1.5,0.09,1.15),h8);u.position.set(0.95,0,-0.05);let e=new z(new T0(1.5,0.09,1.15),h8);e.position.set(-0.95,0,-0.05);let l=new z(new c0(0.55,8,6),w9);l.scale.set(1.2,0.16,1.3),l.position.y=-0.08;let o=new z(new y0(0.03,0.07,2.2,5),h8);o.rotation.x=Math.PI/2,o.position.z=-1.75,f.add(h,u,e,l,o),J.add(f);let H0=58+_*20;W.push({kind:"manta",mesh:f,finL:u,finR:e,centerX:z8(H0)+32+_%2*16,centerZ:H0,radius:11+_*2,depth:-2.6-_%2*1.2,speed:0.38+_*0.04,phase:_*1.6})}{let h=N8(132,162),u=new n({color:5519394,roughness:0.92}),e=new n({color:3876116,roughness:0.95}),l=new n({color:14274488,roughness:0.9,side:l8}),o=new n({color:3093819,roughness:0.55,metalness:0.7}),H0=new n({color:16765503,emissive:10053632,emissiveIntensity:0.45,metalness:0.8,roughness:0.2}),I0=new q0;I0.position.set(132,h+0.5,162),I0.rotation.set(0.14,-0.45,0.22);let $0=new z(new T0(7.2,3.2,19.5),u);$0.position.y=1.6;let t0=new z(new X8(4.2,6.2,4),u);t0.rotation.x=Math.PI/2,t0.rotation.y=Math.PI/4,t0.position.set(0,1.8,12.2);let Z8=new z(new T0(6.8,3.4,5.2),e);Z8.position.set(0,4.4,-7.2),I0.add($0,t0,Z8);for(let _6=-3;_6<=3;_6++)for(let KJ of[-1,1]){let KK=new z(new T0(0.35,3.6,0.45),e);KK.position.set(KJ*3.65,3.2,_6*2.4),KK.rotation.z=KJ*-0.18,I0.add(KK)}let H8=new z(new y0(0.32,0.48,12.5,8),e);H8.position.set(0,8.2,1.5),H8.rotation.z=-0.12;let C8=new z(new y0(0.18,0.18,8.8,6),e);C8.rotation.z=Math.PI/2+0.15,C8.position.set(0.4,9.8,1.5);let q9=new z(new n9(7.8,4.2),l);q9.position.set(0.5,7.8,1.7);let J6=new z(new y0(0.28,0.4,7.2,8),e);J6.position.set(0,5.5,-5.2),J6.rotation.x=0.25,I0.add(H8,C8,q9,J6);for(let _6=0;_6<5;_6++){let KJ=new z(new y0(0.55,0.55,1.25,10),u);KJ.position.set(-4.8+_6*2.2,0.65,8.5+_6%2*3.4),KJ.rotation.z=0.9,I0.add(KJ)}let cJ=new z(new d8(1.1,0.18,6,12,Math.PI),o);cJ.position.set(5.4,0.9,7.2),cJ.rotation.z=Math.PI;let QK=new z(new c0(2,12,8),H0);QK.scale.set(1.2,0.45,1.1),QK.position.set(0,3.3,2.5),I0.add(cJ,QK),J.add(I0)}let X9=new n({color:4940661,roughness:0.35,metalness:0.12}),G9=new n({color:14476522,roughness:0.45});for(let _=0;_<4;_++){let f=new q0,h=new z(new c0(0.55,12,10),X9);h.scale.set(0.82,0.78,2.7);let u=new z(new c0(0.48,10,8),G9);u.scale.set(0.75,0.5,2.2),u.position.y=-0.18;let e=new z(new X8(0.28,0.95,4),X9);e.position.set(0,0.62,0.15),e.rotation.x=-0.35;let l=new z(new X8(0.35,1.25,4),X9);l.position.set(0,0.12,-1.75),l.rotation.x=-Math.PI/2;let o=new z(new T0(1,0.08,0.42),X9);o.position.set(0.55,-0.15,0.35);let H0=new z(new T0(1,0.08,0.42),X9);H0.position.set(-0.55,-0.15,0.35),f.add(h,u,e,l,o,H0),J.add(f),W.push({kind:"shark",mesh:f,tail:l,centerX:132+(_%2===0?-10:12),centerZ:162+(_<2?-12:12),radius:13+_*3.2,depth:-2.4-_%2*1.4,speed:0.48+_*0.06,phase:_*1.57})}let Z9=new n({color:1975600,roughness:0.95}),y6=new n({color:16734751,emissive:16727040,emissiveIntensity:1.4,roughness:0.3}),e9=new _8({color:9369599,transparent:!0,opacity:0.72}),HY=[[164,-36],[182,-12],[168,12],[188,42],[170,68],[186,92],[164,112],[176,-48]];for(let[_,f]of HY){let h=N8(_,f),u=new z(new y0(0.95,2.2,4.8,8),Z9);u.position.set(_,h+2.1,f);let e=new z(new y0(0.72,0.72,0.5,8),y6);e.position.set(_,h+4.45,f),J.add(u,e);for(let l=0;l<4;l++){let o=new z(new c0(0.18+l%2*0.09,6,5),e9);o.position.set(_+(l-1.5)*0.28,h+5+l*1.6,f),J.add(o),U.push({mesh:o,baseX:_,baseY:h+4.6,baseZ:f,offset:l*1.8,maxRise:7.5})}}let k7=[new n({color:4126719,emissive:1493224,emissiveIntensity:1.1,roughness:0.3}),new n({color:12737791,emissive:9447656,emissiveIntensity:1.1,roughness:0.3}),new n({color:16731602,emissive:14228638,emissiveIntensity:1,roughness:0.3}),new n({color:5439405,emissive:1625204,emissiveIntensity:1,roughness:0.3})];for(let _=0;_<28;_++){let f=-54+l0()*174,h=z8(f)+68+l0()*48,u=N8(h,f),e=k7[_%k7.length],l=new q0;l.position.set(h,u,f);let o=new z(new y0(0.16,0.26,1.8+l0()*1.6,6),Z9);o.position.y=1;let H0=new z(new c0(0.95+l0()*0.75,10,8,0,Math.PI*2,0,Math.PI*0.55),e);H0.position.y=1.8,l.add(o,H0),J.add(l)}{let h=N8(176,30),u=new n({color:4549501,roughness:0.7}),e=new n({color:5437439,emissive:2152703,emissiveIntensity:1.3}),l=new q0;l.position.set(176,h,30);for(let H0 of[-1,1]){let I0=new z(new y0(0.85,1.05,7.2,10),u);I0.position.set(H0*4.2,3.6,0);let $0=new z(new d8(0.95,0.12,6,14),e);$0.rotation.x=Math.PI/2,$0.position.set(H0*4.2,4.5,0),l.add(I0,$0)}let o=new z(new d8(4.2,0.78,8,20,Math.PI),u);o.position.set(0,6.9,0),l.add(o),J.add(l)}for(let _=0;_<10;_++){let f=new q0,h=k7[_%k7.length].clone();h.transparent=!0,h.opacity=0.78;let u=new z(new c0(0.68,12,8,0,Math.PI*2,0,Math.PI*0.55),h);f.add(u);for(let o=0;o<4;o++){let H0=o/4*Math.PI*2,I0=new z(new y0(0.035,0.015,1.45,5),h);I0.position.set(Math.cos(H0)*0.34,-0.72,Math.sin(H0)*0.34),f.add(I0)}let e=-46+_*18,l=z8(e)+74+_%3*15;J.add(f),W.push({kind:"jellyfish",mesh:f,centerX:l,centerZ:e,radius:4.5,depth:-4.8-_%3*1.4,speed:0.28+_%3*0.08,phase:_*1.2})}let H$=new n({color:2761784,roughness:0.65}),NY=new _8({color:6488063});for(let _=0;_<4;_++){let f=new q0,h=new z(new c0(0.55,10,8),H$);h.scale.set(0.95,0.9,1.35);let u=new z(new y0(0.03,0.03,0.85,5),H$);u.position.set(0,0.55,0.55),u.rotation.x=0.72;let e=new z(new c0(0.18,8,6),NY);e.position.set(0,0.72,0.95),f.add(h,u,e);let l=-24+_*38;J.add(f),W.push({kind:"angler",mesh:f,centerX:z8(l)+84+_%2*14,centerZ:l,radius:9,depth:-7.5-_%2*1.5,speed:0.34,phase:_*1.9})}let N$=[16747576,4114152,16769090,15883384,7397512].map((_)=>new n({color:_,roughness:0.35,metalness:0.15}));for(let _=0;_<30;_++){let f=new q0,h=N$[_%N$.length],u=new z(new c0(0.32,10,8),h);u.scale.set(0.55,0.85,1.7);let e=new z(new X8(0.28,0.45,5),h);e.rotation.x=Math.PI/2,e.position.z=-0.58,f.add(u,e);let l=-52+_%8*26,o=z8(l)+18+_%4*12,H0=5+_%5*2.5,I0=-1.9-_%4*0.9;J.add(f),$.push({mesh:f,centerX:o,centerZ:l,radius:H0,depth:I0,speed:0.45+_%5*0.16,phase:_*1.1})}{let h=N8(-420,-400),u=new n({color:16734746,emissive:16726784,emissiveIntensity:1.5,roughness:0.25}),e=new z(new f9(32,28),u);e.rotation.x=-Math.PI/2,e.position.set(-420,h+0.6,-400),J.add(e);let l=[];for(let I0=0;I0<64;I0++){let $0=-610+l0()*380,t0=-610+l0()*395;if(Math.hypot($0- -420,t0- -400)<36)continue;l.push({x:$0,z:t0,s:1.2+l0()*2.6,r:l0()*Math.PI})}let o=new u8(new X8(2.6,12,6),Z9,l.length),H0=new u8(new y9(1.1,0),y6,Math.min(20,l.length));l.forEach((I0,$0)=>{let t0=N8(I0.x,I0.z);if(L0.position.set(I0.x,t0+5.2*I0.s,I0.z),L0.scale.set(I0.s,I0.s,I0.s),L0.rotation.set(0,I0.r,0),L0.updateMatrix(),o.setMatrixAt($0,L0.matrix),$0<20)L0.position.set(I0.x+2.8,t0+0.8,I0.z),L0.scale.setScalar(1+$0%3*0.45),L0.updateMatrix(),H0.setMatrixAt($0,L0.matrix)}),J.add(o,H0)}{let _=new n({color:1472570,roughness:0.85}),f=[];for(let $0=0;$0<150;$0++){let t0=-610+l0()*370,Z8=-180+l0()*320;if(Math.hypot(t0+410,Z8+20)<28)continue;f.push({x:t0,z:Z8,s:1.25+l0()*1.35,r:l0()*Math.PI})}let h=new u8(new y0(0.55,0.95,11,7),w8,f.length),u=new u8(new y9(4.8,1),_,f.length);f.forEach(($0,t0)=>{let Z8=N8($0.x,$0.z);L0.position.set($0.x,Z8+5.2*$0.s,$0.z),L0.scale.setScalar($0.s),L0.rotation.set(0,$0.r,0),L0.updateMatrix(),h.setMatrixAt(t0,L0.matrix),L0.position.set($0.x,Z8+11.2*$0.s,$0.z),L0.scale.set($0.s*1.25,$0.s*0.65,$0.s*1.25),L0.updateMatrix(),u.setMatrixAt(t0,L0.matrix)}),J.add(h,u);let e=-410,l=-20,o=N8(e,l),H0=new n({color:7042402,roughness:0.92}),I0=new q0;I0.position.set(e,o,l);for(let $0=0;$0<4;$0++){let t0=24-$0*5,Z8=new z(new T0(t0,3.2,t0),H0);Z8.position.y=1.6+$0*3.1,I0.add(Z8)}J.add(I0)}{let _=new n({color:15920089,roughness:0.85}),f=new n({color:15087942,emissive:6032404,emissiveIntensity:0.35,roughness:0.55}),h=new n({color:4585448,emissive:1489092,emissiveIntensity:0.9,roughness:0.35}),u=[];for(let Z8=0;Z8<110;Z8++){let H8=-200+l0()*200,C8=-610+l0()*375;u.push({x:H8,z:C8,s:1.1+l0()*2.1,glow:Z8%3===0})}let e=u.filter((Z8)=>!Z8.glow).length,l=u.length-e,o=new u8(new y0(0.65,1.05,6.4,8),_,u.length),H0=new u8(new c0(3.4,12,8,0,Math.PI*2,0,Math.PI*0.55),f,e),I0=new u8(new c0(3.2,12,8,0,Math.PI*2,0,Math.PI*0.55),h,l),$0=0,t0=0;u.forEach((Z8,H8)=>{let C8=N8(Z8.x,Z8.z);if(L0.position.set(Z8.x,C8+3*Z8.s,Z8.z),L0.scale.setScalar(Z8.s),L0.rotation.set(0,0,0),L0.updateMatrix(),o.setMatrixAt(H8,L0.matrix),L0.position.set(Z8.x,C8+6.1*Z8.s,Z8.z),L0.updateMatrix(),Z8.glow)I0.setMatrixAt(t0++,L0.matrix);else H0.setMatrixAt($0++,L0.matrix)}),J.add(o,H0,I0)}{let _=new n({color:6458418,roughness:0.88}),f=[];for(let l=0;l<95;l++){let o=-610+l0()*385,H0=165+l0()*445;f.push({x:o,z:H0,s:1+l0()*1.15,r:l0()*Math.PI})}let h=new u8(new y0(0.35,0.58,7.2,7),w8,f.length),u=new u8(new y0(4.8,2.8,1.15,9),_,f.length),e=new u8(new X8(1.5,4.4,7),k9,28);f.forEach((l,o)=>{let H0=N8(l.x,l.z);if(L0.position.set(l.x,H0+3.4*l.s,l.z),L0.scale.setScalar(l.s),L0.rotation.set(0,l.r,0.08),L0.updateMatrix(),h.setMatrixAt(o,L0.matrix),L0.position.set(l.x,H0+7.1*l.s,l.z),L0.rotation.set(0,l.r,0),L0.updateMatrix(),u.setMatrixAt(o,L0.matrix),o<28)L0.position.set(l.x+6.5,H0+2,l.z-4.5),L0.scale.setScalar(0.8+o%3*0.35),L0.updateMatrix(),e.setMatrixAt(o,L0.matrix)}),J.add(h,u,e)}{let _=new n({color:16754377,roughness:0.78}),f=new n({color:5190700,roughness:0.9}),h=new n({color:14034984,roughness:0.55}),u=[];for(let H8=0;H8<120;H8++){let C8=-200+l0()*320,q9=292+l0()*320;if(C8>z8(q9)-24)continue;if(Math.hypot(C8+50,q9-465)<26)continue;u.push({x:C8,z:q9,s:1+l0()*1.1,r:l0()*Math.PI})}let e=new u8(new y0(0.38,0.62,5.8,7),f,u.length),l=new u8(new y9(3.8,1),_,u.length);u.forEach((H8,C8)=>{let q9=N8(H8.x,H8.z);L0.position.set(H8.x,q9+2.8*H8.s,H8.z),L0.scale.setScalar(H8.s),L0.rotation.set(0,H8.r,0),L0.updateMatrix(),e.setMatrixAt(C8,L0.matrix),L0.position.set(H8.x,q9+6.4*H8.s,H8.z),L0.scale.set(H8.s*1.25,H8.s*0.85,H8.s*1.25),L0.updateMatrix(),l.setMatrixAt(C8,L0.matrix)}),J.add(e,l);let o=-50,H0=438,I0=N8(o,H0),$0=new q0;$0.position.set(o,I0,H0);for(let H8 of[-1,1]){let C8=new z(new y0(0.55,0.68,10.5,10),h);C8.position.set(H8*4.2,5.25,0),$0.add(C8)}let t0=new z(new T0(12.2,1,1.1),h);t0.position.y=10.4;let Z8=new z(new T0(9.6,0.72,0.8),h);Z8.position.y=8.4,$0.add(t0,Z8),J.add($0)}{let _=new a8({color:12082431,emissive:6428856,emissiveIntensity:0.75,roughness:0.14,clearcoat:1}),f=new a8({color:5436159,emissive:1088696,emissiveIntensity:0.75,roughness:0.14,clearcoat:1}),h=[];for(let H0=0;H0<88;H0++){let I0=18+l0()*130,$0=-610+l0()*345;if(I0>z8($0)-22)continue;h.push({x:I0,z:$0,s:1.1+l0()*2.4,tilt:(l0()-0.5)*0.45,cyan:H0%2===0})}let u=h.filter((H0)=>!H0.cyan),e=h.filter((H0)=>H0.cyan),l=new u8(new $9(1.8,0),_,u.length),o=new u8(new $9(1.8,0),f,e.length);u.forEach((H0,I0)=>{let $0=N8(H0.x,H0.z);L0.position.set(H0.x,$0+2.8*H0.s,H0.z),L0.scale.set(H0.s*0.75,H0.s*2.2,H0.s*0.75),L0.rotation.set(H0.tilt,I0,H0.tilt*0.7),L0.updateMatrix(),l.setMatrixAt(I0,L0.matrix)}),e.forEach((H0,I0)=>{let $0=N8(H0.x,H0.z);L0.position.set(H0.x,$0+2.8*H0.s,H0.z),L0.scale.set(H0.s*0.75,H0.s*2.2,H0.s*0.75),L0.rotation.set(-H0.tilt,I0,H0.tilt*0.7),L0.updateMatrix(),o.setMatrixAt(I0,L0.matrix)}),J.add(l,o)}{for(let[e,l,o]of[[240,-280,2.8],[380,-340,3.4],[520,-290,3.1],[290,-460,3.6],[460,-510,3.2]]){let H0=new q0;H0.position.set(e,e8,l);let I0=new z(new X8(5.5*o,9.5*o,6),P9);I0.position.y=4.2*o;let $0=new z(new y0(6*o,6.8*o,1.8,7),$8);$0.position.y=0.4,H0.add(I0,$0),J.add(H0)}let _=310,f=440,h=N8(_,f),u=new z(new T0(9.5,4.2,24),F0);u.position.set(_,h+2.2,f),u.rotation.set(0.15,0.45,-0.2),J.add(u);for(let[e,l]of[[420,-80],[490,30],[440,160],[540,240],[470,-140]]){let o=N8(e,l),H0=new z(new y0(1.4,3.2,7.2,8),Z9);H0.position.set(e,o+3.4,l);let I0=new z(new y0(1.05,1.05,0.65,8),y6);I0.position.set(e,o+7.1,l),J.add(H0,I0)}}for(let _=0;_<50;_++){let f=-220+l0()*340,h=-220+l0()*440;if(f>-52&&f<54&&h>-24&&h<44)continue;if(f>-16&&f<60&&h>48&&h<128)continue;if(f>z8(h)-6)continue;let u=N8(f,h),e=0.8+l0()*1.7,l=new z(new y9(e,0),Y9);l.scale.set(1.2,0.72,1),l.position.set(f,u+e*0.45,h),l.rotation.set(l0(),l0(),l0()),l.castShadow=!0,l.receiveShadow=!0,J.add(l)}let E$=new w(-118,N8(-118,-128),-128),QJ=new q0;QJ.position.copy(E$);let G$=new n({color:9407102,roughness:0.85});for(let _ of[-1,1]){let f=new z(new y0(0.9,1.25,8.5,10),G$);f.position.set(_*4.5,4.25,0),f.castShadow=!0,QJ.add(f)}let aQ=new z(new d8(4.5,0.85,10,24,Math.PI),G$);aQ.position.set(0,8,0),aQ.castShadow=!0,QJ.add(aQ);let D$=new _8({color:5173936,transparent:!0,opacity:0.14,side:l8}),V$=new z(new f9(4.2,24),D$);V$.position.set(0,4.6,0),QJ.add(V$);let tQ=new z(new y0(0.55,2.2,70,12,1,!0),new _8({color:16769642,transparent:!0,opacity:0,side:l8,depthWrite:!1}));tQ.position.set(0,35,0),QJ.add(tQ),J.add(QJ);let EY=[{id:"street",label:"Little Street Key",biome:"Little Streets",x:30,z:26,underwater:!1},{id:"forest",label:"Big Forest Relic",biome:"Big Forest",x:-88,z:-72,underwater:!1},{id:"snow",label:"Snow Peak Crystal",biome:"Snow Places",x:64,z:-84,underwater:!1},{id:"desert",label:"Desert Oasis Emblem",biome:"Golden Desert",x:-86,z:105,underwater:!1},{id:"ocean",label:"Coral Reef Pearl (Aquatic Only!)",biome:"Vibrant Coral Reef",x:205,z:24,underwater:!0},{id:"shipwreck",label:"Sunken Pirate Crown (Shipwreck Lagoon!)",biome:"Shipwreck Lagoon",x:310,z:440,underwater:!0},{id:"abyss",label:"Abyssal Star Pearl (Bioluminescent Abyss!)",biome:"Bioluminescent Abyss",x:440,z:30,underwater:!0},{id:"volcano",label:"Volcanic Magma Core",biome:"Volcanic Caldera",x:-375,z:-380,underwater:!1},{id:"jungle",label:"Jungle Temple Idol",biome:"Tropical Rainforest",x:-410,z:-42,underwater:!1},{id:"mushroom",label:"Glowing Spore Crown",biome:"Mushroom Highlands",x:-105,z:-380,underwater:!1},{id:"savanna",label:"Savanna Sun Relic",biome:"Golden Savanna",x:-390,z:340,underwater:!1},{id:"sakura",label:"Sakura Blossom Charm",biome:"Cherry Blossom Valley",x:-50,z:438,underwater:!1},{id:"crystal",label:"Crystal Peak Prism",biome:"Crystal Cavern Peaks",x:85,z:-390,underwater:!1}],F$=new n({color:16766533,emissive:14254592,emissiveIntensity:0.55,metalness:0.78,roughness:0.2}),O$=new a8({color:10418175,emissive:2009289,emissiveIntensity:0.65,roughness:0.08,clearcoat:1}),GY=EY.map((_)=>{let f=new q0,h=N8(_.x,_.z)+(_.underwater?1.8:1.65);f.position.set(_.x,h,_.z);let u=new z(_.underwater?new c0(0.68,18,14):new $9(0.75,0),_.underwater?O$:F$),e=new z(new d8(1.12,0.09,8,24),_.underwater?O$:F$),l=new z(new y0(0.16,0.55,16,10,1,!0),new _8({color:_.underwater?6483711:16768870,transparent:!0,opacity:0.24,side:l8,depthWrite:!1}));l.position.y=8,f.add(u,e,l),J.add(f);let o={..._,mesh:f,core:u,ring:e,baseY:h,collected:!1};return H.push(o),o}),L6=new q0,P7=z9("soil");P7.repeat.set(5,3);let DY=new n({map:P7,color:7228208,roughness:0.96,side:L9}),R$=new z(new c0(6.8,20,14),DY);R$.scale.set(1.1,0.72,1.1),L6.add(R$);let eQ=new z(new f9(6.8,20),new n({map:P7,color:4927774,roughness:0.98}));eQ.rotation.x=-Math.PI/2,eQ.position.y=-0.05,L6.add(eQ);let VY=new n({color:8871740,roughness:0.9});for(let _=0;_<12;_++){let f=_/12*Math.PI*2,h=new z(new y0(0.06,0.14,2.8,6),VY);h.position.set(Math.cos(f)*4.5,2.4,Math.sin(f)*4.5),h.rotation.z=Math.cos(f)*0.45,L6.add(h)}let L$=new gQ(16764808,2.2,15);L$.position.set(0,2.2,0),L6.add(L$),L6.visible=!1,Q.add(L6);let FY=new n({map:P7,color:6045222,roughness:0.98}),OY=new _8({color:1708040});function RY(_,f){let h=N8(_,f),u=new q0;u.position.set(_,h,f);let e=new z(new d8(0.88,0.34,8,16),FY);e.rotation.x=Math.PI/2,e.position.y=0.12;let l=new z(new f9(0.76,14),OY);if(l.rotation.x=-Math.PI/2,l.position.y=0.08,u.add(e,l),J.add(u),q.push(u),q.length>24){let o=q.shift();J.remove(o)}}let JK=320,T7=new Float32Array(JK*3);for(let _=0;_<JK;_++)T7[_*3]=(Math.random()-0.5)*65,T7[_*3+1]=Math.random()*26,T7[_*3+2]=(Math.random()-0.5)*65;let w7=new i8;w7.setAttribute("position",new N9(T7,3));let z7=new wJ(w7,new c6({color:16777215,size:0.32,transparent:!0,opacity:0.85}));z7.visible=!1,J.add(z7);function LY(_,f,h,u,e){v.offset.x=f*0.035,v.offset.y=Math.sin(f*0.35)*0.08,E.position.set(h.x,0,h.z),V.rotation.y=f*0.004;let l=h.x>=-14.8&&h.x<=14.8&&h.z>=-10.8&&h.z<=8.8&&h.y<5.6;Z.visible=!l;let o=I7(h.x,h.z)&&h.y<5.6;D8.visible=!o;for(let $0 of $){let t0=f*$0.speed+$0.phase,Z8=$0.centerX+Math.cos(t0)*$0.radius,H8=$0.centerZ+Math.sin(t0)*$0.radius;$0.mesh.position.set(Z8,$0.depth+Math.sin(f*2+$0.phase)*0.3,H8),$0.mesh.rotation.y=-t0}for(let $0 of W){let t0=f*$0.speed+$0.phase;if($0.kind==="jellyfish"){let Z8=Math.sin(f*2.6+$0.phase);$0.mesh.position.set($0.centerX+Math.cos(t0)*$0.radius*0.6,$0.depth+Z8*0.85,$0.centerZ+Math.sin(t0)*$0.radius*0.6),$0.mesh.scale.set(1+Z8*0.14,1-Z8*0.12,1+Z8*0.14)}else{let Z8=$0.centerX+Math.cos(t0)*$0.radius,H8=$0.centerZ+Math.sin(t0)*$0.radius;if($0.mesh.position.set(Z8,$0.depth+Math.sin(f*1.8+$0.phase)*0.35,H8),$0.mesh.rotation.y=-t0,$0.finL&&$0.finR){let C8=Math.sin(f*($0.kind==="manta"?2.8:4.2)+$0.phase)*0.38;$0.finL.rotation.z=C8,$0.finR.rotation.z=-C8}if($0.tail)$0.tail.rotation.y=Math.sin(f*6.5+$0.phase)*0.35}}for(let $0 of Y)$0.group.rotation.z=Math.sin(f*1.4+$0.phase)*0.12,$0.group.rotation.x=Math.cos(f*1.1+$0.phase)*0.08;for(let $0 of U){let t0=(f*1.9+$0.offset)%$0.maxRise;$0.mesh.position.set($0.baseX+Math.sin(f*3+$0.offset)*0.35,$0.baseY+t0,$0.baseZ+Math.cos(f*2.5+$0.offset)*0.35)}for(let $0 of H){if($0.collected)continue;$0.mesh.position.y=$0.baseY+Math.sin(f*2.6+$0.x)*0.3,$0.core.rotation.y=f*1.8,$0.ring.rotation.x=f*1.2,$0.ring.rotation.y=f*0.9}D$.opacity=e?0.55+Math.sin(f*4)*0.16:0.12,tQ.material.opacity=e?0.3+Math.sin(f*3)*0.08:0;let H0=W$(h.x,h.z),I0=(H0==="snow"||H0==="crystal"||H0==="ocean_arctic"&&h.y>e8-0.1)&&!u;if(z7.visible=I0,I0){z7.position.set(h.x,Math.max(0,h.y-2),h.z);let $0=w7.attributes.position.array;for(let t0=0;t0<JK;t0++)if($0[t0*3+1]-=_*3.8,$0[t0*3]+=Math.sin(f+t0)*_*0.7,$0[t0*3+1]<0)$0[t0*3+1]=26;w7.attributes.position.needsUpdate=!0}if(L6.visible=u,u)L6.position.set(h.x,h.y,h.z)}function _Y(_,f,h,u,e,l){if(e)return;for(let o of K0){if(o.heart.rotation.y=f*2.4,o.cooldown>0)o.cooldown-=_;if(o.stunTimer>0){o.stunTimer-=_;continue}let H0=I7(h.x,h.z)&&!u,I0=H0&&Math.hypot(h.x-o.pos.x,h.z-o.pos.z)<16?h:o.waypoints[o.wpIndex],$0=I0.x-o.pos.x,t0=I0.z-o.pos.z,Z8=Math.hypot($0,t0);if(Z8>1.2){let H8=H0?4.8:2.8;o.pos.x=O8.clamp(o.pos.x+$0/Z8*H8*_,a9.minX+1.4,a9.maxX-1.4),o.pos.z=O8.clamp(o.pos.z+t0/Z8*H8*_,a9.minZ+1.4,a9.maxZ-1.4),o.mesh.rotation.y=Math.atan2($0,t0);let C8=Math.sin(f*7)*0.45;o.legs[0].rotation.x=C8,o.legs[1].rotation.x=-C8}else if(!H0)o.wpIndex=(o.wpIndex+1)%o.waypoints.length;if(o.mesh.position.copy(o.pos),H0&&o.cooldown<=0&&Math.hypot(h.x-o.pos.x,h.z-o.pos.z)<2.15){if(o.cooldown=6,l)l(o)}}}function BY(_,f,h){_.x=O8.clamp(_.x,-bJ,bJ),_.z=O8.clamp(_.z,-bJ,bJ);for(let u of K){if(_.y>u.height+0.35)continue;if(h&&(u.tag==="fence"||u.tag==="furniture"||u.tag==="car"||u.tag==="cactus"||u.tag==="house"))continue;let e=O8.clamp(_.x,u.minX,u.maxX),l=O8.clamp(_.z,u.minZ,u.maxZ),o=_.x-e,H0=_.z-l,I0=o*o+H0*H0;if(I0<f*f){let $0=Math.sqrt(I0);if($0>0.0001){let t0=f-$0;_.x+=o/$0*t0,_.z+=H0/$0*t0}else{let t0=Math.abs(_.x-u.minX),Z8=Math.abs(u.maxX-_.x),H8=Math.abs(_.z-u.minZ),C8=Math.abs(u.maxZ-_.z),q9=Math.min(t0,Z8,H8,C8);if(q9===t0)_.x=u.minX-f;else if(q9===Z8)_.x=u.maxX+f;else if(q9===H8)_.z=u.minZ-f;else _.z=u.maxZ+f}}}}return{colliders:K,tokens:GY,sanctuaryPos:E$,cottages:h0,mainAdoptionAdopters:K0,setMainAdoptionKennelOpen:Y0,isMainAdoptionKennelOpen:()=>V0,updateMainAdoptionAdopters:_Y,spawnBurrowMound:RY,resolveCollisions:BY,update:LY,getTerrainHeight:N8,getWaterDepthAt:oH,getBiomeAt:W$,getCoastlineX:z8}}var y8={minX:-12,maxX:56,minZ:52,maxZ:124,enclosureMinX:15,enclosureMaxX:29,enclosureMinZ:86,enclosureMaxZ:98,dropPos:new w(22,0.5,92),exitPos:new w(22,0.5,50)},rU=[{id:"lion_savanna",name:"\uD83E\uDD81 Lion Savanna Habitat",minX:-10,maxX:12,minZ:56,maxZ:84,floorColor:13215829,mapColor:"#d4b35b",animals:[{animalId:"lion",x:-3,z:66},{animalId:"lion",x:5,z:76}]},{id:"cougar_canyon",name:"\uD83D\uDC06 Cougar Canyon Habitat",minX:32,maxX:54,minZ:56,maxZ:84,floorColor:12088916,mapColor:"#c27e5a",animals:[{animalId:"cougar",x:40,z:66},{animalId:"cougar",x:46,z:77}]},{id:"python_jungle",name:"\uD83D\uDC0D Giant Python Jungle Pit",minX:-10,maxX:12,minZ:92,maxZ:120,floorColor:3897924,mapColor:"#3f8a4b",animals:[{animalId:"python",x:-3,z:102},{animalId:"python",x:5,z:112}]},{id:"dragon_ice",name:"\uD83D\uDC09 Dragon & Arctic Sanctuary",minX:32,maxX:54,minZ:92,maxZ:120,floorColor:11917803,mapColor:"#a6d6f0",animals:[{animalId:"dragon",x:43,z:106},{animalId:"fox",x:38,z:114}]}];function hJ(J,Q){return J>=y8.minX&&J<=y8.maxX&&Q>=y8.minZ&&Q<=y8.maxZ}function aU(J,Q,K,Z,$,W=J){let Y=z9("wood"),U=Q.colliders,H=new q0;J.add(H);let q=new n({color:10198684,roughness:0.88}),N=new n({color:2896440,roughness:0.42,metalness:0.72}),X=new n({color:14273464,roughness:0.85}),E=new n({color:2911817,roughness:0.78}),V=new n({color:15250732,roughness:0.6}),F=N8(22,88),O=new z(new T0(68.5,0.28,72.5),q);O.position.set(22,F+0.06,88),O.receiveShadow=!0,H.add(O);let G=new z(new T0(13.8,0.3,11.8),new n({color:6461000,roughness:0.94}));G.position.set(22,F+0.1,92),G.receiveShadow=!0,H.add(G);for(let p of[-1,1]){let _0=new z(new T0(1.7,7.2,1.7),X);_0.position.set(22+p*4.4,F+3.6,52),_0.castShadow=!0,H.add(_0)}let D=new z(new T0(11.4,1.6,1.1),E);D.position.set(22,F+7.4,52),D.castShadow=!0,H.add(D);function B(p,_0,v0,k0,D0=5.8,g0=!1,o0="zoo_wall"){let Q8=Math.hypot(v0-p,k0-_0),x=(p+v0)/2,V0=(_0+k0)/2,Y0=-Math.atan2(k0-_0,v0-p);if(g0){let K0=new q0;K0.position.set(x,F,V0),K0.rotation.y=Y0;let z0=new z(new T0(Q8,0.18,0.18),N);z0.position.y=D0;let S0=new z(new T0(Q8,0.28,0.24),q);S0.position.y=0.14,K0.add(z0,S0);let E8=Math.max(2,Math.floor(Q8/0.95));for(let k8=0;k8<=E8;k8++){let w8=-Q8/2+k8/E8*Q8,B8=new z(new y0(0.055,0.055,D0,6),N);B8.position.set(w8,D0/2,0),K0.add(B8)}H.add(K0)}else{let K0=new z(new T0(Q8,D0,0.78),X);if(K0.position.set(x,F+D0/2,V0),K0.rotation.y=Y0,K0.castShadow=!0,K0.receiveShadow=!0,H.add(K0),D0>=5){let z0=new z(new T0(Q8,0.22,0.22),N);z0.position.set(x,F+D0+0.35,V0),z0.rotation.y=Y0,H.add(z0)}}U.push({minX:Math.min(p,v0)-0.42,maxX:Math.max(p,v0)+0.42,minZ:Math.min(_0,k0)-0.42,maxZ:Math.max(_0,k0)+0.42,height:D0,tag:o0})}B(-12,52,18.4,52,6.2,!1,"zoo_wall"),B(25.6,52,56,52,6.2,!1,"zoo_wall"),B(-12,124,56,124,6.2,!1,"zoo_wall"),B(-12,52,-12,124,6.2,!1,"zoo_wall"),B(56,52,56,124,6.2,!1,"zoo_wall"),B(13.5,74,24.5,74,3.8,!1,"zoo_wall"),B(19.5,63,30.5,63,3.8,!1,"zoo_wall"),B(15,86,20.1,86,3.4,!0,"fence"),B(23.9,86,29,86,3.4,!0,"fence"),B(15,98,29,98,3.4,!0,"fence"),B(15,86,15,98,3.4,!0,"fence"),B(29,86,29,98,3.4,!0,"fence");let R=new z(new T0(3.6,3.1,0.28),new n({map:Y,color:11893565,roughness:0.8}));R.position.set(22,F+1.55,86),R.castShadow=!0,H.add(R);let I={minX:20.1,maxX:23.9,minZ:85.7,maxZ:86.3,height:3.3,tag:"fence"};U.push(I);let L=new q0;L.position.set(22,F,52);let M=new z(new T0(6.8,4.6,0.36),N);M.position.y=2.3;let P=new z(new T0(6.4,0.45,0.42),V);P.position.y=2.3,L.add(M,P),H.add(L);let v={minX:18.4,maxX:25.6,minZ:51.6,maxZ:52.4,height:4.8,tag:"fence"};U.push(v);let A=!1,C=2,b=!1,c=3;function g(p){if(A=p,C=p?0:2,R.visible=!p,I.height=p?-10:3.3,!p)b=!1,c=3,L.visible=!0,v.height=4.8}function m(p,_0=4.2){if(!A&&Math.hypot(p.x-22,p.z-86)<_0){if(C--,C<=0)return A=!0,R.visible=!1,I.height=-10,{broken:!0,which:"inner",remaining:0};return{broken:!1,which:"inner",remaining:C}}if(!b&&Math.hypot(p.x-22,p.z-52)<_0+1){if(c--,c<=0)return b=!0,L.visible=!1,v.height=-10,{broken:!0,which:"outer",remaining:0};return{broken:!1,which:"outer",remaining:c}}return null}let a=[],Z0=new n({color:8025709,roughness:0.92}),N0=new a8({color:10281727,roughness:0.16,clearcoat:0.9}),d=new n({color:3897912,roughness:0.88}),r=new n({color:7031598,roughness:0.92});for(let p of rU){let _0=p.maxX-p.minX,v0=p.maxZ-p.minZ,k0=(p.minX+p.maxX)/2,D0=(p.minZ+p.maxZ)/2,g0=new z(new T0(_0,0.28,v0),new n({color:p.floorColor,roughness:0.93}));g0.position.set(k0,F+0.1,D0),g0.receiveShadow=!0,H.add(g0);let Q8=k0<22?p.maxX:p.minX;if(B(p.minX,p.minZ,p.maxX,p.minZ,1.5,!0,"fence"),B(p.minX,p.maxZ,p.maxX,p.maxZ,1.5,!0,"fence"),B(Q8,p.minZ,Q8,D0-4.2,1.5,!0,"fence"),B(Q8,D0+4.2,Q8,p.maxZ,1.5,!0,"fence"),p.id==="lion_savanna"){let x=new z(new y9(2.8,0),Z0);x.scale.set(1.5,0.75,1.2),x.position.set(k0-2.5,F+1.2,D0);let V0=new z(new y0(0.28,0.42,4.4,7),r);V0.position.set(k0+3.2,F+2.2,D0-5.5);let Y0=new z(new y0(3.4,2.2,0.9,9),d);Y0.position.set(k0+3.2,F+4.5,D0-5.5),H.add(x,V0,Y0)}else if(p.id==="cougar_canyon")for(let[x,V0,Y0]of[[k0+2,D0-4,2.2],[k0-2,D0+5,1.9]]){let K0=new z(new y0(Y0*0.7,Y0,3.2,7),new n({color:11557691,roughness:0.9}));K0.position.set(x,F+1.6,V0),H.add(K0)}else if(p.id==="python_jungle"){let x=new z(new f9(4.2,18),new n({color:2255186,roughness:0.25}));x.rotation.x=-Math.PI/2,x.position.set(k0,F+0.26,D0);let V0=new z(new y0(0.42,0.48,5.2,8),r);V0.rotation.z=Math.PI/2,V0.position.set(k0-2,F+0.55,D0-6),H.add(x,V0)}else if(p.id==="dragon_ice")for(let[x,V0]of[[k0+3,D0-5],[k0-2,D0+6],[k0+4,D0+4]]){let Y0=new z(new X8(1.5,4.6,6),N0);Y0.position.set(x,F+2.3,V0),H.add(Y0)}for(let x of p.animals){let V0=V6(x.animalId),Y0=F6(x.animalId);Y0.root.position.set(x.x,F+0.22,x.z);let K0=new z(new X8(0.22,0.55,6),new _8({color:16726843}));K0.rotation.x=Math.PI,K0.position.y=2.35,K0.visible=!1,Y0.root.add(K0),H.add(Y0.root),a.push({habitat:p,animalId:x.animalId,spec:V0,rig:Y0,aggroDot:K0,home:new w(x.x,F+0.22,x.z),pos:new w(x.x,F+0.22,x.z),yaw:Math.random()*Math.PI*2,wanderTimer:1.5,attackCooldown:0,attackAnim:0,stunTimer:0,alerted:!1})}}function M0(p,_0,v0=4.5){let k0=0;for(let D0 of a)if(Math.hypot(D0.pos.x-p.x,D0.pos.z-p.z)<=_0)D0.stunTimer=Math.max(D0.stunTimer,v0),D0.alerted=!1,D0.aggroDot.visible=!1,k0++;return k0}let K8=[],W8=[{x:13.5,z:58,sweepCenterX:22,sweepCenterZ:59,sweepAmpX:8,sweepAmpZ:3,speed:0.78,phase:0},{x:30.5,z:78,sweepCenterX:22,sweepCenterZ:79,sweepAmpX:8,sweepAmpZ:3.2,speed:0.72,phase:2.8}],y=new _8({color:16773258,transparent:!0,opacity:0.22,side:l8,depthWrite:!1}),F0=new _8({color:16771430,transparent:!0,opacity:0.48,depthWrite:!1}),u0=new n({color:16777215,emissive:16770672,emissiveIntensity:1.8});for(let p of W8){let _0=new q0;_0.position.set(p.x,F,p.z);for(let Q8 of[-0.9,0.9])for(let x of[-0.9,0.9]){let V0=new z(new y0(0.11,0.14,8.6,6),N);V0.position.set(Q8,4.3,x),_0.add(V0)}let v0=new z(new T0(2.6,0.3,2.6),N);v0.position.y=8.6,_0.add(v0);let k0=new z(new y0(0.42,0.55,0.9,10),u0);k0.position.y=9.2,_0.add(k0),H.add(_0);let D0=new X8(4,1,16,1,!0);D0.translate(0,-0.5,0),D0.rotateX(-Math.PI/2);let g0=new z(D0,y.clone());g0.position.set(p.x,F+9.2,p.z),J.add(g0);let o0=new z(new f9(3.85,22),F0.clone());o0.rotation.x=-Math.PI/2,o0.position.set(p.sweepCenterX,F+0.25,p.sweepCenterZ),J.add(o0),K8.push({...p,origin:new w(p.x,F+9.2,p.z),target:new w(p.sweepCenterX,F+0.25,p.sweepCenterZ),radius:3.8,beamMesh:g0,spotDisc:o0,head:k0})}let f0=[];function B0(p){let _0=new q0,v0=new _8({color:1118481});if(p==="mouse"||p==="vole"){let D0=new n({color:p==="vole"?14541803:9404012,roughness:0.92}),g0=new n({color:15114667,roughness:0.7}),o0=new z(new c0(0.22,12,10),D0);o0.scale.set(0.85,0.78,1.35),o0.position.y=0.2,o0.castShadow=!0;let Q8=new z(new c0(0.14,10,8),D0);Q8.scale.set(0.9,0.85,1.25),Q8.position.set(0,0.24,0.26);let x=new z(new c0(0.035,8,6),g0);x.position.set(0,0.23,0.43);for(let Y0 of[-1,1]){let K0=new z(new c0(0.07,8,6),g0);K0.scale.set(1,1,0.35),K0.position.set(Y0*0.11,0.35,0.2);let z0=new z(new c0(0.025,6,6),v0);z0.position.set(Y0*0.075,0.27,0.35),_0.add(K0,z0)}let V0=new z(new y0(0.015,0.025,0.48,6),g0);V0.rotation.x=Math.PI/2-0.15,V0.position.set(0,0.16,-0.45),_0.add(o0,Q8,x,V0)}else if(p==="lizard"){let k0=new n({color:7252047,roughness:0.6}),D0=new n({color:14264385,roughness:0.7}),g0=new z(new r8(0.12,0.42,6,10),k0);g0.rotation.x=Math.PI/2,g0.position.y=0.14,g0.castShadow=!0;let o0=new z(new X8(0.12,0.26,8),D0);o0.rotation.x=Math.PI/2,o0.position.set(0,0.16,0.4);let Q8=new z(new X8(0.08,0.65,7),k0);Q8.rotation.x=-Math.PI/2,Q8.position.set(0,0.12,-0.55),_0.add(g0,o0,Q8);for(let x of[-1,1])for(let V0 of[-0.14,0.14]){let Y0=new z(new r8(0.03,0.16,4,6),k0);Y0.rotation.z=x*1.1,Y0.position.set(x*0.16,0.09,V0),_0.add(Y0)}}else if(p==="crab"){let k0=new n({color:14240564,roughness:0.45}),D0=new z(new c0(0.24,12,10),k0);D0.scale.set(1.25,0.55,0.95),D0.position.y=0.18,D0.castShadow=!0,_0.add(D0);for(let g0 of[-1,1]){let o0=new z(new c0(0.1,8,6),k0);o0.scale.set(0.85,0.7,1.35),o0.position.set(g0*0.28,0.2,0.24);let Q8=new z(new c0(0.03,6,6),v0);Q8.position.set(g0*0.11,0.34,0.18),_0.add(o0,Q8)}}else{let k0=new n({color:10904370,roughness:0.9}),D0=new n({color:15127740,roughness:0.92}),g0=new z(new r8(0.16,0.28,6,10),k0);g0.rotation.x=Math.PI/2,g0.position.y=0.25,g0.castShadow=!0;let o0=new z(new c0(0.13,10,8),k0);o0.position.set(0,0.34,0.28);let Q8=new z(new c0(0.15,10,8),D0);Q8.scale.set(0.8,1.85,0.9),Q8.position.set(0,0.48,-0.28),Q8.rotation.x=-0.35,_0.add(g0,o0,Q8)}return _0}[{kind:"mouse",x:-16,z:-14},{kind:"mouse",x:16,z:16},{kind:"squirrel",x:-28,z:-16},{kind:"squirrel",x:-58,z:-48},{kind:"squirrel",x:-96,z:-60},{kind:"squirrel",x:-128,z:-92},{kind:"mouse",x:-72,z:-106},{kind:"squirrel",x:-45,z:-85},{kind:"vole",x:42,z:-55},{kind:"vole",x:75,z:-72},{kind:"vole",x:54,z:-115},{kind:"vole",x:92,z:-102},{kind:"lizard",x:-55,z:75},{kind:"lizard",x:-88,z:96},{kind:"lizard",x:-115,z:122},{kind:"lizard",x:-65,z:132},{kind:"crab",x:z8(10)-5,z:10},{kind:"crab",x:z8(42)-5,z:42},{kind:"crab",x:z8(-14)-5,z:-14},{kind:"crab",x:z8(68)-5,z:68}].forEach((p,_0)=>{let v0=B0(p.kind),k0=N8(p.x,p.z);v0.position.set(p.x,k0,p.z),J.add(v0),f0.push({id:_0,kind:p.kind,mesh:v0,home:new w(p.x,k0,p.z),pos:new w(p.x,k0,p.z),angle:_0*1.4,speed:p.kind==="lizard"?5.8:p.kind==="squirrel"?5.2:4.2,alive:!0,respawnTimer:0,wanderTimer:1+_0%3})});let q8=new q0;W.add(q8);let i0=new z(new c0(12,18,14),new _8({color:16773288})),X0=new z(new c0(9.5,18,14),new _8({color:15134463}));q8.add(i0,X0);let C0=450,S=new Float32Array(C0*3);for(let p=0;p<C0;p++){let _0=Math.random()*Math.PI*2,v0=Math.acos(0.15+Math.random()*0.85),k0=340;S[p*3]=340*Math.sin(v0)*Math.cos(_0),S[p*3+1]=340*Math.cos(v0),S[p*3+2]=340*Math.sin(v0)*Math.sin(_0)}let n0=new i8;n0.setAttribute("position",new N9(S,3));let m0=new c6({color:16777215,size:2.2,transparent:!0,opacity:0}),Y8=new wJ(n0,m0);W.add(Y8);let w0=null;W.traverse((p)=>{if(p.isMesh&&p.material&&p.material.uniforms&&p.material.uniforms.topColor)w0=p.material});let R8=new d0(2652361),j0=new d0(13494520),W0=new d0(3817594),j=new d0(15895890),k=new d0(593956),t=new d0(1780042),O0=new d0,R0=new d0,E0=new d0,J8=0.16,b0=95,h0=0;function D8(p,_0,v0,k0,D0,g0=!1,o0=!0,Q8=!1,x=null,V0=null){if(!g0)J8=(J8+p/b0)%1,h0+=p;let Y0=J8*Math.PI*2,K0=Math.sin(Y0),z0=Math.cos(Y0);i0.position.set(z0*260,K0*240,-90),X0.position.set(-z0*260,-K0*240,90),i0.visible=K0>-0.15,X0.visible=K0<0.2;let S0=O8.clamp((K0+0.18)/0.55,0,1),E8=Math.exp(-Math.pow(K0/0.22,2)),k8=1-S0;if(O0.copy(k).lerp(R8,S0),O0.lerp(W0,E8*0.55),R0.copy(t).lerp(j0,S0),R0.lerp(j,E8*0.85),w0)w0.uniforms.topColor.value.copy(O0),w0.uniforms.horizonColor.value.copy(R0),w0.uniforms.bottomColor.value.copy(R0).multiplyScalar(0.75);if(m0.opacity=O8.clamp((k8-0.35)*1.4,0,0.95),Y8.rotation.y=h0*0.004,K0>=-0.05)K.position.set(z0*90,Math.max(18,K0*110),40),K.color.setHex(16774365).lerp(new d0(16751705),E8*0.7),K.intensity=0.5+S0*1.45;else K.position.set(-z0*85,Math.max(22,-K0*100),-35),K.color.setHex(8956646),K.intensity=0.55;Z.intensity=0.32+S0*0.55,$.intensity=0.22+S0*0.16,E0.copy(R0);let w8="☀️ Day";if(K0<-0.12)w8="\uD83C\uDF19 Night";else if(K0<0.22&&z0>0)w8="\uD83C\uDF05 Dawn";else if(K0<0.22&&z0<=0)w8="\uD83C\uDF07 Sunset";let B8=!1;if(!o0)return{dayTime:J8,daylight:S0,nightFactor:k8,phaseLabel:w8,fogColor:E0,spottedBySpotlight:!1};let C9=0.18+k8*0.22;for(let J0 of K8){let c8=J0.sweepCenterX+Math.sin(h0*J0.speed+J0.phase)*J0.sweepAmpX,Y9=J0.sweepCenterZ+Math.cos(h0*J0.speed*0.75+J0.phase)*J0.sweepAmpZ;J0.target.set(c8,F+0.24,Y9),J0.spotDisc.position.copy(J0.target);let k9=J0.origin.distanceTo(J0.target);if(J0.beamMesh.position.copy(J0.origin),J0.beamMesh.lookAt(J0.target),J0.beamMesh.scale.set(1,1,k9),J0.beamMesh.material.opacity=C9,J0.spotDisc.material.opacity=0.35+k8*0.35,J0.head.lookAt(J0.target),!g0&&!k0&&!D0&&!Q8&&hJ(v0.x,v0.z)&&v0.y<F+7.5)if(Math.hypot(v0.x-c8,v0.z-Y9)<J0.radius)B8=!0,J0.spotDisc.material.color.setHex(16726072),J0.beamMesh.material.color.setHex(16732754);else J0.spotDisc.material.color.setHex(16771430),J0.beamMesh.material.color.setHex(16773258);else J0.spotDisc.material.color.setHex(16771430),J0.beamMesh.material.color.setHex(16773258)}if(g0)return{dayTime:J8,daylight:S0,nightFactor:k8,phaseLabel:w8,fogColor:E0,spottedBySpotlight:!1};for(let J0 of f0){if(!J0.alive){if(J0.respawnTimer-=p,J0.respawnTimer<=0)J0.alive=!0,J0.pos.copy(J0.home),J0.mesh.visible=!0;continue}let c8=Math.hypot(v0.x-J0.pos.x,v0.z-J0.pos.z),Y9=J0.speed*0.45;if(c8<9.5&&!k0)J0.angle=Math.atan2(J0.pos.x-v0.x,J0.pos.z-v0.z),Y9=J0.speed;else if(J0.wanderTimer-=p,J0.wanderTimer<=0){J0.wanderTimer=1.4+Math.random()*2.5;let L0=Math.hypot(J0.pos.x-J0.home.x,J0.pos.z-J0.home.z)>14;J0.angle=L0?Math.atan2(J0.home.x-J0.pos.x,J0.home.z-J0.pos.z):J0.angle+(Math.random()-0.5)*2.2}let k9=J0.pos.x+Math.sin(J0.angle)*Y9*p,P9=J0.pos.z+Math.cos(J0.angle)*Y9*p;if(k9<z8(P9)-1.5)J0.pos.x=k9,J0.pos.z=P9;else J0.angle+=Math.PI*0.8;let T9=N8(J0.pos.x,J0.pos.z),l0=Math.abs(Math.sin(h0*14+J0.id))*(J0.kind==="squirrel"||J0.kind==="vole"?0.2:0.06);J0.pos.y=T9,J0.mesh.position.set(J0.pos.x,T9+l0,J0.pos.z),J0.mesh.rotation.y=J0.angle}for(let J0 of a){if(J0.attackCooldown>0)J0.attackCooldown-=p;if(J0.attackAnim>0)J0.attackAnim=Math.max(0,J0.attackAnim-p);if(J0.stunTimer>0){J0.stunTimer-=p,J0.aggroDot.visible=!1,u9(J0.rig,{time:h0,speedRatio:0,isGrounded:!0,isFlying:!1,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0.6,animalId:J0.animalId});continue}let c8=J0.habitat,Y9=!k0&&!D0&&v0.y<F+5.5&&v0.x>=c8.minX-1&&v0.x<=c8.maxX+1&&v0.z>=c8.minZ-1&&v0.z<=c8.maxZ+1,k9=Math.hypot(v0.x-J0.pos.x,v0.z-J0.pos.z),P9=!Q8&&Y9&&k9<18,T9=0.45;if(P9){if(!J0.alerted&&V0)V0(J0);J0.alerted=!0,J0.aggroDot.visible=!0,J0.aggroDot.position.y=2.35+Math.sin(h0*10)*0.14;let l0=v0.x-J0.pos.x,L0=v0.z-J0.pos.z,B9=Math.max(0.01,Math.hypot(l0,L0));J0.yaw=Math.atan2(l0,L0);let t9=Math.min(9.4,J0.spec.speed*0.82);if(B9>1.7)J0.pos.x=O8.clamp(J0.pos.x+l0/B9*t9*p,c8.minX+1.2,c8.maxX-1.2),J0.pos.z=O8.clamp(J0.pos.z+L0/B9*t9*p,c8.minZ+1.2,c8.maxZ-1.2),T9=1;else T9=0.2;if(B9<2.25&&J0.attackCooldown<=0){if(J0.attackCooldown=2.2,J0.attackAnim=0.45,x)x(J0)}}else{if(J0.alerted=!1,J0.aggroDot.visible=!1,J0.wanderTimer-=p,J0.wanderTimer<=0){J0.wanderTimer=1.8+Math.random()*2.5;let l0=Math.hypot(J0.pos.x-J0.home.x,J0.pos.z-J0.home.z)>7;J0.yaw=l0?Math.atan2(J0.home.x-J0.pos.x,J0.home.z-J0.pos.z):J0.yaw+(Math.random()-0.5)*2.4}J0.pos.x=O8.clamp(J0.pos.x+Math.sin(J0.yaw)*3.1*p,c8.minX+1.5,c8.maxX-1.5),J0.pos.z=O8.clamp(J0.pos.z+Math.cos(J0.yaw)*3.1*p,c8.minZ+1.5,c8.maxZ-1.5),T9=0.42}J0.pos.y=F+0.22,J0.rig.root.position.copy(J0.pos),J0.rig.root.rotation.y=J0.yaw,u9(J0.rig,{time:h0+J0.home.x,speedRatio:T9,isGrounded:!0,isFlying:!1,isUnderwater:!1,isBurrowed:!1,attackTimer:J0.attackAnim,specialTimer:0,ragdollTimer:0,animalId:J0.animalId})}return{dayTime:J8,daylight:S0,nightFactor:k8,phaseLabel:w8,fogColor:E0,spottedBySpotlight:B8}}return{spotlights:K8,preyList:f0,habitats:rU,zooAnimals:a,setEnclosureGateOpen:g,damageGates:m,stunZooAnimals:M0,isEnclosureGateOpen:()=>A,update:D8,setDayTime:(p)=>{J8=p%1}}}var v6=260,E9={minX:-16,maxX:16,minZ:-14,maxZ:12,kennelPos:new w(-8,0.35,-6),doorX:0,doorZ:12};function A7(J,Q){return J>=E9.minX&&J<=E9.maxX&&Q>=E9.minZ&&Q<=E9.maxZ}function tU(J){let Q=new q0;Q.visible=!1,J.add(Q);let K=[],Z=new q0;Q.add(Z);let $=z9("asphalt");$.repeat.set(64,64);let W=z9("floor");W.repeat.set(6,5),z9("brick").repeat.set(4,3);let U=new z(new n9(v6*2.4,v6*2.4),new n({map:$,color:4541010,roughness:0.9}));U.rotation.x=-Math.PI/2,U.receiveShadow=!0,Q.add(U);let H=new n({color:12501703,roughness:0.86}),q=new n({color:16108613,roughness:0.65}),N=new n({color:16119282,roughness:0.7});for(let X0 of[-140,-86,-32,22,74,130,185])for(let C0=-230;C0<=230;C0+=14){let S=new z(new T0(5.5,0.04,0.48),q);S.position.set(C0,0.03,X0),Q.add(S)}for(let X0 of[-165,-108,-52,52,108,165])for(let C0=-230;C0<=230;C0+=14){let S=new z(new T0(0.48,0.04,5.5),q);S.position.set(X0,0.03,C0),Q.add(S)}for(let X0=-3;X0<=3;X0++){let C0=new z(new T0(0.75,0.05,8.2),N);C0.position.set(X0*1.35,0.04,22),Q.add(C0)}let X=new z(new T0(36,0.2,30),H);X.position.set(0,0.1,-1),X.receiveShadow=!0,Q.add(X);let E=new z(new T0(32,0.24,26),new n({map:W,color:15130064,roughness:0.68}));E.position.set(0,0.16,-1),E.receiveShadow=!0,Q.add(E);let V=new n({color:15789027,roughness:0.82}),F=new n({color:3573432,roughness:0.65}),O=new n({color:3884111,metalness:0.72,roughness:0.35});function G(X0,C0,S,n0,m0=5.4,Y8=V,w0="wall"){let R8=Math.hypot(S-X0,n0-C0),j0=new z(new T0(R8,m0,0.55),Y8);j0.position.set((X0+S)/2,m0/2+0.18,(C0+n0)/2),j0.rotation.y=-Math.atan2(n0-C0,S-X0),j0.castShadow=!0,j0.receiveShadow=!0,Q.add(j0),K.push({minX:Math.min(X0,S)-0.35,maxX:Math.max(X0,S)+0.35,minZ:Math.min(C0,n0)-0.35,maxZ:Math.max(C0,n0)+0.35,height:m0,tag:w0})}G(-16,12,-3.2,12),G(3.2,12,16,12),G(-16,-14,6,-14),G(10,-14,16,-14),G(-16,-14,-16,12),G(16,-14,16,12);let D=new z(new T0(11,1.8,0.6),F);D.position.set(0,6.2,12.2),Q.add(D);let B=new z(new T0(33.4,0.5,27.4),new n({color:3889523,roughness:0.78}));B.position.set(0,5.75,-1),Z.add(B),G(-13,-11,-3,-11,2.5,O,"fence"),G(-13,-11,-13,-1,2.5,O,"fence"),G(-3,-11,-3,-1,2.5,O,"fence"),G(-13,-1,-9.8,-1,2.5,O,"fence"),G(-6.2,-1,-3,-1,2.5,O,"fence");let R=new z(new T0(3.6,2.4,0.25),new n({color:14261048,roughness:0.6}));R.position.set(-8,1.38,-1),Q.add(R);let I={minX:-9.9,maxX:-6.1,minZ:-1.35,maxZ:-0.65,height:2.5,tag:"fence"};K.push(I);let L=!1;function M(X0){L=X0,R.visible=!X0,I.height=X0?-10:2.5}let P=new z(new T0(6.5,1.3,1.6),new n({color:9068347,roughness:0.72}));P.position.set(8.5,0.9,5.5),P.castShadow=!0,Q.add(P),K.push({minX:5.1,maxX:11.9,minZ:4.5,maxZ:6.5,height:1.4,tag:"furniture"});let v=[],A=[],C=[6385794,4937832,8095894,9206638,5399930,7306636];[[-82,-62,22,42,20],[-82,-6,22,54,22],[-82,48,24,38,22],[-82,102,22,48,20],[-26,-62,22,48,20],[26,-62,24,58,22],[82,-62,24,52,22],[82,-6,22,46,20],[82,48,22,62,24],[82,102,24,40,20],[-26,102,24,44,20],[26,102,22,52,22],[-136,-114,24,62,22],[-136,-58,24,72,22],[-136,0,24,58,22],[-136,56,24,64,22],[-136,112,24,54,22],[136,-114,24,66,22],[136,-58,24,78,22],[136,0,24,60,22],[136,56,24,68,22],[136,112,24,52,22],[-82,-114,22,56,20],[-26,-114,24,68,20],[26,-114,24,74,22],[82,-114,24,58,22],[-82,158,24,52,20],[-26,158,24,60,22],[26,158,24,64,22],[82,158,24,48,20],[-196,-114,26,82,24],[-196,-28,26,74,24],[-196,58,26,68,24],[-196,148,26,62,24],[196,-114,26,86,24],[196,-28,26,76,24],[196,58,26,72,24],[196,148,26,64,24],[-82,-172,24,70,22],[82,-172,24,72,22]].forEach(([X0,C0,S,n0,m0],Y8)=>{let w0=C[Y8%C.length],R8=new z(new T0(S,n0,m0),new n({color:w0,roughness:0.55,metalness:0.25}));R8.position.set(X0,n0/2,C0),R8.castShadow=!0,R8.receiveShadow=!0,Q.add(R8);let j0=new z(new T0(S+6,0.22,m0+6),H);j0.position.set(X0,0.11,C0),j0.receiveShadow=!0,Q.add(j0);let W0=new n({color:11196144,emissive:16770206,emissiveIntensity:0.25,roughness:0.2,metalness:0.3});v.push(W0);let j=Math.floor(n0/6.5);for(let k=1;k<j;k++){let t=new z(new T0(S+0.25,2.2,m0+0.25),W0);t.position.set(X0,k*6.2,C0),Q.add(t)}A.push({x:X0,z:C0,w:S,d:m0}),K.push({minX:X0-S/2,maxX:X0+S/2,minZ:C0-m0/2,maxZ:C0+m0/2,height:n0,tag:"building"})});let c=new w(0,0,48),g=new z(new y0(16,16.5,0.25,28),H);g.position.set(0,0.12,48),g.receiveShadow=!0,Q.add(g);let m=new z(new d8(6.8,0.65,10,28),new n({color:14212320,roughness:0.65}));m.rotation.x=Math.PI/2,m.position.set(0,0.65,48),Q.add(m);let a=new z(new y0(6.6,6.6,0.45,24),new a8({color:2536153,roughness:0.12,transparent:!0,opacity:0.8}));a.position.set(0,0.55,48),Q.add(a);let Z0=new z(new y0(0.65,1.2,4.2,12),new n({color:13686492,roughness:0.55}));Z0.position.set(0,2.2,48),Q.add(Z0);let N0=new n({color:2370096,metalness:0.7,roughness:0.4}),d=new n({color:16774084,emissive:16765546,emissiveIntensity:1.2});for(let X0 of[-42,-20,20,42])for(let C0 of[17,27,-27]){let S=new z(new y0(0.14,0.18,7.2,8),N0);S.position.set(X0,3.6,C0);let n0=new z(new c0(0.45,8,8),d);n0.position.set(X0,7.3,C0),Q.add(S,n0)}let r=[{x:-24,z:24.5,w:4.6,h:1.6,d:2.2,color:15908388},{x:26,z:19.5,w:4.6,h:1.6,d:2.2,color:15908388},{x:-49.5,z:4,w:2.6,h:3,d:9.2,color:3044792},{x:54.5,z:42,w:2.6,h:3,d:9.2,color:13187892}];for(let X0 of r){let C0=new z(new T0(X0.w,X0.h,X0.d),new n({color:X0.color,roughness:0.38,metalness:0.22}));C0.position.set(X0.x,X0.h/2+0.45,X0.z),C0.castShadow=!0,Q.add(C0),K.push({minX:X0.x-X0.w/2,maxX:X0.x+X0.w/2,minZ:X0.z-X0.d/2,maxZ:X0.z+X0.d/2,height:X0.h+0.5,tag:"car"})}let M0=[];function K8(X0){let C0=new q0,S=new n({color:15777436,roughness:0.72}),n0=new n({color:X0,roughness:0.8}),m0=new n({color:3820131,roughness:0.85}),Y8=[];for(let W0 of[-1,1]){let j=new q0;j.position.set(W0*0.18,0.92,0);let k=new z(new r8(0.11,0.65,6,8),m0);k.position.y=-0.38,j.add(k),C0.add(j),Y8.push(j)}let w0=new z(new r8(0.28,0.58,6,10),n0);w0.position.y=1.4,w0.castShadow=!0;let R8=new z(new c0(0.24,12,10),S);R8.position.y=2.06;let j0=new z(new $9(0.2,0),new _8({color:16740020}));return j0.position.y=2.75,C0.add(w0,R8,j0),{root:C0,legs:Y8,heart:j0}}let W8=[{name:"Pet Adopter (Maya)",shirt:14904220,start:new w(4,0.2,6),patrol:[new w(4,0.2,6),new w(-2,0.2,4),new w(2,0.2,-6)]},{name:"Pet Adopter (Sam)",shirt:5417080,start:new w(-4,0.2,18),patrol:[new w(-12,0.2,18),new w(12,0.2,18),new w(0,0.2,34)]}];for(let X0 of W8){let C0=K8(X0.shirt);C0.root.position.copy(X0.start),Q.add(C0.root),M0.push({...X0,rig:C0,pos:X0.start.clone(),wpIndex:1,stunTimer:0,iceTimer:0,iceMesh:null})}let y=[];[{kind:"pigeon",x:8,z:42},{kind:"pigeon",x:-10,z:54},{kind:"mouse",x:-34,z:14},{kind:"mouse",x:34,z:-18},{kind:"pigeon",x:18,z:62},{kind:"mouse",x:-42,z:-42}].forEach((X0,C0)=>{let S=new q0,n0=new n({color:X0.kind==="pigeon"?9280166:8023133,roughness:0.85}),m0=new z(new c0(0.22,10,8),n0);m0.scale.set(0.85,0.85,1.35),m0.position.y=0.22;let Y8=new z(new c0(0.13,8,8),n0);Y8.position.set(0,0.34,0.24),S.add(m0,Y8),S.position.set(X0.x,0.1,X0.z),Q.add(S),y.push({id:100+C0,kind:X0.kind,mesh:S,home:new w(X0.x,0.1,X0.z),pos:new w(X0.x,0.1,X0.z),angle:C0*1.5,speed:4.8,alive:!0,respawnTimer:0,wanderTimer:1.5})});let u0=new n({color:16766533,emissive:14254592,emissiveIntensity:0.55,metalness:0.78,roughness:0.2}),f0=[{id:"city_plaza",label:"City Plaza Key",x:0,z:62},{id:"city_alley",label:"Skyscraper Emblem",x:-52,z:-48},{id:"city_east",label:"Downtown Badge",x:52,z:32}].map((X0)=>{let C0=new q0;C0.position.set(X0.x,1.8,X0.z);let S=new z(new $9(0.75,0),u0),n0=new z(new d8(1.12,0.09,8,24),u0);return C0.add(S,n0),Q.add(C0),{...X0,mesh:C0,core:S,ring:n0,baseY:1.8,collected:!1,underwater:!1}});function B0(){return 0.15}function e0(X0,C0){if(Math.hypot(X0-c.x,C0-c.z)<6.4)return 1.1;return 0}function q8(X0,C0,S){X0.x=O8.clamp(X0.x,-v6,v6),X0.z=O8.clamp(X0.z,-v6,v6);for(let n0 of K){if(X0.y>n0.height+0.35)continue;if(S&&(n0.tag==="fence"||n0.tag==="furniture"||n0.tag==="car"))continue;let m0=O8.clamp(X0.x,n0.minX,n0.maxX),Y8=O8.clamp(X0.z,n0.minZ,n0.maxZ),w0=X0.x-m0,R8=X0.z-Y8,j0=w0*w0+R8*R8;if(j0<C0*C0){let W0=Math.sqrt(j0);if(W0>0.0001)X0.x+=w0/W0*(C0-W0),X0.z+=R8/W0*(C0-W0);else X0.z=n0.maxZ+C0}}}function i0(X0,C0,S,n0,m0,Y8,w0,R8){if(!Q.visible)return;Z.visible=!(A7(S.x,S.z)&&S.y<5.8);let j0=0.15+n0*1.1;for(let W0 of v)W0.emissiveIntensity=j0;for(let W0 of f0){if(W0.collected)continue;W0.mesh.position.y=W0.baseY+Math.sin(C0*2.6+W0.x)*0.28,W0.core.rotation.y=C0*1.8,W0.ring.rotation.x=C0*1.2}if(m0)return;for(let W0 of M0){if(W0.rig.heart.rotation.y=C0*3,W0.stunTimer>0){W0.stunTimer-=X0;continue}if(W0.iceTimer>0){if(W0.iceTimer-=X0,W0.iceTimer<=0&&W0.iceMesh)W0.rig.root.remove(W0.iceMesh),W0.iceMesh=null;continue}let j=Math.hypot(S.x-W0.pos.x,S.z-W0.pos.z),k;if(!Y8&&j<17&&S.y<5.5){if(k=S,Math.random()<0.008&&R8)R8(`\uD83D\uDC96 ${W0.name}: "Aww, what a cute animal! I'm adopting you!"`)}else if(k=W0.patrol[W0.wpIndex],Math.hypot(k.x-W0.pos.x,k.z-W0.pos.z)<1.8)W0.wpIndex=(W0.wpIndex+1)%W0.patrol.length,k=W0.patrol[W0.wpIndex];let t=k.x-W0.pos.x,O0=k.z-W0.pos.z,R0=Math.hypot(t,O0);if(R0>0.6){let E0=k===S?6:4.2;W0.pos.x+=t/R0*E0*X0,W0.pos.z+=O0/R0*E0*X0,q8(W0.pos,0.6,!1),W0.rig.root.rotation.y=Math.atan2(t,O0);let J8=Math.sin(C0*8)*0.55;W0.rig.legs[0].rotation.x=J8,W0.rig.legs[1].rotation.x=-J8}if(W0.rig.root.position.copy(W0.pos),!Y8&&j<1.95&&S.y<2.2){if(w0)w0(W0)}}for(let W0 of y){if(!W0.alive){if(W0.respawnTimer-=X0,W0.respawnTimer<=0)W0.alive=!0,W0.pos.copy(W0.home),W0.mesh.visible=!0;continue}if(Math.hypot(S.x-W0.pos.x,S.z-W0.pos.z)<9&&!Y8)W0.angle=Math.atan2(W0.pos.x-S.x,W0.pos.z-S.z);else if(W0.wanderTimer-=X0,W0.wanderTimer<=0)W0.wanderTimer=1.6+Math.random()*2,W0.angle+=(Math.random()-0.5)*2.4;W0.pos.x+=Math.sin(W0.angle)*W0.speed*X0,W0.pos.z+=Math.cos(W0.angle)*W0.speed*X0,q8(W0.pos,0.4,!1),W0.mesh.position.set(W0.pos.x,0.16+Math.abs(Math.sin(C0*14+W0.id))*0.12,W0.pos.z),W0.mesh.rotation.y=W0.angle}}return{root:Q,colliders:K,buildings:A,adopters:M0,cityPrey:y,cityTokens:f0,fountainPos:c,setKennelOpen:M,isKennelOpen:()=>L,getTerrainHeight:B0,getWaterDepthAt:e0,resolveCollisions:q8,update:i0}}var rH=["Come back inside!","Bath time!!","Hey! Get back here!","Who left the door open?!","Treats are inside!"],aH=["Target sighted! Firing dart!","Back to the Zoo you go!","Hold still—tranq dart!","Escaped animal spotted!"];function tH({shirtColor:J,pantsColor:Q,hatColor:K,isZookeeper:Z=!1,isHunter:$=!1}){let W=new q0,Y=new n({color:15448469,roughness:0.72}),U=new n({color:J,roughness:0.8}),H=new n({color:Q,roughness:0.85}),q=new n({color:2761760,roughness:0.78}),N=new n({color:K,roughness:0.82}),X=new q0;W.add(X);let E=[];for(let A of[-1,1]){let C=new q0;C.position.set(A*0.2,0.95,0);let b=new z(new r8(0.125,0.68,6,10),H);b.position.y=-0.4,b.castShadow=!0;let c=new z(new c0(0.14,10,8),q);c.scale.set(0.95,0.55,1.45),c.position.set(0,-0.84,0.08),C.add(b,c),X.add(C),E.push(C)}let V=new z(new r8(0.32,0.62,8,14),U);V.position.y=1.42,V.scale.set(1.05,1,0.78),V.castShadow=!0,X.add(V);let F=[];for(let A of[-1,1]){let C=new q0;C.position.set(A*0.42,1.72,0);let b=new z(new r8(0.1,0.55,6,10),U);b.position.y=-0.28,b.castShadow=!0;let c=new z(new c0(0.095,8,8),Y);c.position.y=-0.62,C.add(b,c),X.add(C),F.push(C)}let O=new q0;O.position.set(0,2.1,0);let G=new z(new c0(0.26,14,12),Y);G.castShadow=!0,O.add(G);let D=new _8({color:1710102});for(let A of[-1,1]){let C=new z(new c0(0.035,8,6),D);C.position.set(A*0.095,0.03,0.235),O.add(C)}let B=new z(new y0(0.39,0.42,0.07,14),N);B.position.y=0.16;let R=new z(new c0(0.27,12,10,0,Math.PI*2,0,Math.PI/2),N);R.position.y=0.17,O.add(B,R),X.add(O);let I=null;if(Z){let A=new q0;A.position.set(0,-0.58,0.22);let C=new n({color:2765112,metalness:0.7,roughness:0.35}),b=new z(new T0(0.1,0.14,0.42),new n({color:7029795})),c=new z(new y0(0.04,0.045,0.72,8),C);c.rotation.x=Math.PI/2,c.position.set(0,0.05,0.38);let g=new z(new y0(0.035,0.035,0.28,8),C);g.rotation.x=Math.PI/2,g.position.set(0,0.13,0.18);let m=new z(new y0(0.04,0.04,0.18,8),new n({color:3794374,emissive:1481860,emissiveIntensity:0.8}));m.position.set(0,-0.06,0.28),A.add(b,c,g,m),F[1].add(A),I=new n8,I.position.set(0,0.05,0.78),A.add(I)}else{let A=new z(new y0(0.032,0.032,$?1.45:1.05,6),new n({color:$?4861464:9067314}));A.rotation.x=Math.PI/3,A.position.set(0,-0.6,0.42);let C=new z(new d8($?0.42:0.28,0.032,8,16),new n({color:$?9401428:14410472}));if(C.position.set(0,-0.26,$?1.12:0.92),F[1].add(A,C),$){let b=new z(new X8(0.42,0.72,10,1,!0),new n({color:12100482,wireframe:!0,side:l8}));b.rotation.x=-Math.PI/2,b.position.set(0,-0.26,1.45),F[1].add(b)}}let L=new q0;L.position.y=2.65;let M=new _8({color:16769090});for(let A=0;A<4;A++){let C=A/4*Math.PI*2,b=new z(new $9(0.11,0),M);b.position.set(Math.cos(C)*0.45,0,Math.sin(C)*0.45),L.add(b)}L.visible=!1,W.add(L);let P=new z(new T0(1.35,2.55,1.35),new a8({color:9237247,roughness:0.08,metalness:0.05,transparent:!0,opacity:0.52,clearcoat:1}));P.position.y=1.28,P.visible=!1,W.add(P);let v=new z(new X8(0.16,0.44,6),new _8({color:Z?3011280:$?10246692:16731195}));return v.rotation.x=Math.PI,v.position.y=2.88,v.visible=!1,W.add(v),{root:W,body:X,legs:E,arms:F,head:O,stunGroup:L,iceBlock:P,alertDot:v,gunTip:I}}var eH=["Got my capture net ready!","Into the net—off to the Pet Shelter!","You won't outrun my brown uniform!","Caught a wild one—driving to the City!"];function eU(J,Q){let K=[],Z=[],$=[{server:"wildlands",role:"owner",name:"Owner (Mom)",shirtColor:13195852,pantsColor:3494000,hatColor:15124366,speed:6.2,visionRange:14,waypoints:[new w(6,0,4),new w(6,0,-5),new w(-4,0,-5),new w(-4,0,2)]},{server:"wildlands",role:"owner",name:"Owner (Dad)",shirtColor:3962536,pantsColor:4541010,hatColor:2902894,speed:6.8,visionRange:18,waypoints:[new w(-14,0,18),new w(16,0,18),new w(16,0,30),new w(-14,0,30)]},{server:"wildlands",role:"zookeeper",subRole:"guard",name:"Zoo Guard (West)",shirtColor:10390616,pantsColor:5195310,hatColor:7562041,speed:6.4,visionRange:26,waypoints:[new w(-4,0,48),new w(20,0,48),new w(20,0,42),new w(-4,0,42)]},{server:"wildlands",role:"zookeeper",subRole:"guard",name:"Zoo Guard (East)",shirtColor:11048030,pantsColor:6049843,hatColor:8219711,speed:6.4,visionRange:26,waypoints:[new w(24,0,48),new w(52,0,48),new w(52,0,42),new w(24,0,42)]},{server:"wildlands",role:"zookeeper",subRole:"searcher",name:"Zoo Animal Searcher 1",shirtColor:12100460,pantsColor:7036219,hatColor:9403466,speed:6.6,visionRange:26,waypoints:[new w(-75,0,26),new w(65,0,26),new w(65,0,-28),new w(-75,0,-28)]},{server:"wildlands",role:"zookeeper",subRole:"searcher",name:"Zoo Animal Searcher 2",shirtColor:11574372,pantsColor:6378806,hatColor:8745795,speed:6.8,visionRange:26,waypoints:[new w(-90,0,-55),new w(75,0,-55),new w(95,0,55),new w(-55,0,46)]},{server:"wildlands",role:"hunter",name:"Hunter 1 (Brown Uniform)",shirtColor:7029286,pantsColor:4663830,hatColor:5386520,speed:7.3,visionRange:24,waypoints:[new w(-125,0,-24),new w(-155,0,-78),new w(-85,0,-95),new w(-75,0,-30)]},{server:"wildlands",role:"hunter",name:"Hunter 2 (Brown Uniform)",shirtColor:7226664,pantsColor:4335124,hatColor:5518106,speed:7.3,visionRange:24,waypoints:[new w(-115,0,88),new w(-55,0,96),new w(-68,0,148),new w(-135,0,128)]}];for(let O of $){let G=tH({shirtColor:O.shirtColor,pantsColor:O.pantsColor,hatColor:O.hatColor,isZookeeper:O.role==="zookeeper",isHunter:O.role==="hunter"}),D=O.waypoints[0].clone();D.y=O.server==="wildlands"?N8(D.x,D.z):0.15,G.root.position.copy(D),G.root.visible=O.server==="wildlands",J.add(G.root),K.push({...O,rig:G,pos:D,wpIndex:1,yaw:0,alerted:!1,stunTimer:0,iceTimer:0,shootCooldown:0.8,grabCooldown:0,lastSpeechTime:-10})}let W=new n({color:13620958,metalness:0.8,roughness:0.2}),Y=new n({color:3339732,emissive:1484942,emissiveIntensity:1.1}),U=new n({color:16731227,emissive:11016232,emissiveIntensity:0.5});function H(O,G,D){let B=new q0,R=new z(new y0(0.045,0.045,0.44,8),Y);R.rotation.x=Math.PI/2;let I=new z(new X8(0.03,0.18,6),W);I.rotation.x=Math.PI/2,I.position.z=0.28;let L=new z(new X8(0.09,0.18,6),U);L.rotation.x=-Math.PI/2,L.position.z=-0.26,B.add(R,I,L),B.position.copy(O);let M=G.clone().sub(O);if(M.lengthSq()<0.01)M.set(0,0,1);if(M.normalize(),B.lookAt(O.clone().add(M)),J.add(B),Z.push({mesh:B,pos:O.clone(),vel:M.multiplyScalar(28),life:2.2}),D)D()}let q="wildlands";function N(O){q=O,V();for(let G of K)G.rig.root.visible=G.server===O,G.alerted=!1,G.rig.alertDot.visible=!1}function X(O,G,D=4.2){let B=0;for(let R of K){if(R.server!==q)continue;if(Math.hypot(R.pos.x-O.x,R.pos.z-O.z)<=G){R.stunTimer=Math.max(R.stunTimer,D);let L=R.pos.x-O.x,M=R.pos.z-O.z,P=Math.max(0.01,Math.hypot(L,M));R.pos.x+=L/P*2.5,R.pos.z+=M/P*2.5,B++}}return B}function E(O,G,D=8){let B=0;for(let R of K){if(R.server!==q)continue;if(Math.hypot(R.pos.x-O.x,R.pos.z-O.z)<=G)R.iceTimer=Math.max(R.iceTimer,D),R.rig.iceBlock.visible=!0,B++}return B}function V(){while(Z.length>0){let O=Z.pop();J.remove(O.mesh)}}function F(O,G,{playerPos:D,playerBurrowed:B,playerUnderwater:R,playerCrouching:I=!1,playerInZoo:L=!1,hasEscapedZoo:M=!1,momHoldingPlayer:P=!1,packMembers:v=[],babies:A=[],stealthFactor:C,owlSlowFactor:b,decoyPos:c,ragdollActive:g,timeFrozen:m=!1,activeWorld:a=Q,onOwnerCatch:Z0,onHunterCatch:N0,onDartHit:d,onPackmateDartHit:r,onBabyDartHit:M0,onDartFired:K8,onSpeech:W8}){if(m)return;for(let y of K){if(y.server!==q)continue;if(y.grabCooldown>0)y.grabCooldown-=O;if(y.shootCooldown>0)y.shootCooldown-=O;if(y.iceTimer>0){if(y.iceTimer-=O,y.rig.iceBlock.visible=!0,y.rig.alertDot.visible=!1,y.iceTimer<=0)y.rig.iceBlock.visible=!1;continue}else y.rig.iceBlock.visible=!1;if(y.stunTimer>0){y.stunTimer-=O,y.rig.stunGroup.visible=!0,y.rig.stunGroup.rotation.y=G*5.2,y.rig.alertDot.visible=!1,y.rig.body.rotation.x=0.22,y.rig.body.rotation.z=Math.sin(G*12)*0.14;continue}if(y.rig.stunGroup.visible=!1,y.rig.body.rotation.x=0,y.rig.body.rotation.z=0,y.name==="Owner (Mom)"&&P){y.rig.arms[0].rotation.x=-1.15,y.rig.arms[1].rotation.x=-1.15,y.rig.legs[0].rotation.x=0,y.rig.legs[1].rotation.x=0,y.rig.alertDot.visible=!0;continue}let F0=y.role==="zookeeper"&&(L||!M),u0=B||R||I||g||F0||P,f0=Math.hypot(D.x-y.pos.x,D.z-y.pos.z),B0=y.visionRange*C,e0=D.y>y.pos.y+13,q8=null,i0=null;if(c&&Math.hypot(c.x-y.pos.x,c.z-y.pos.z)<28)q8=c,y.alerted=!0;else if(!u0&&!e0&&f0<B0){if(q8=D,!y.alerted&&G-y.lastSpeechTime>6.5){y.lastSpeechTime=G;let W0=y.role==="zookeeper"?aH:y.role==="hunter"?eH:rH,j=W0[Math.floor(Math.random()*W0.length)];if(W8)W8(y.name,j,y.role)}y.alerted=!0}else if(y.role==="zookeeper"&&M){let W0=y.visionRange*0.9;for(let j of v){if(j.ragdollTimer>0)continue;let k=Math.hypot(j.pos.x-y.pos.x,j.pos.z-y.pos.z);if(k<W0)W0=k,i0=j.pos}for(let j of A){if(j.ragdollTimer>0)continue;let k=Math.hypot(j.pos.x-y.pos.x,j.pos.z-y.pos.z);if(k<W0)W0=k,i0=j.pos}if(i0)q8=i0,y.alerted=!0;else y.alerted=!1}else y.alerted=!1;if(y.rig.alertDot.visible=y.alerted,y.alerted)y.rig.alertDot.position.y=2.88+Math.sin(G*9)*0.12;let X0=y.speed*(y.alerted?1.08:0.62)*b,C0=q8;if(!C0){if(C0=y.waypoints[y.wpIndex],Math.hypot(C0.x-y.pos.x,C0.z-y.pos.z)<1.8)y.wpIndex=(y.wpIndex+1)%y.waypoints.length,C0=y.waypoints[y.wpIndex]}let S=C0.x-y.pos.x,n0=C0.z-y.pos.z,m0=Math.hypot(S,n0);if(m0>0.2)y.yaw=Math.atan2(S,n0),y.rig.root.rotation.y=y.yaw;let Y8=!1,w0=q8===D&&M&&!L&&!I&&f0<y.visionRange,R8=!!i0&&q8===i0&&M&&m0<y.visionRange;if(y.role==="zookeeper"&&y.alerted&&(w0||R8)){if(Y8=!0,y.rig.arms[1].rotation.x=-Math.PI/2+0.12,m0<12)X0*=0.35;if(y.shootCooldown<=0){y.shootCooldown=2.35;let W0=new w;if(y.rig.gunTip)y.rig.gunTip.getWorldPosition(W0);else W0.set(y.pos.x,y.pos.y+1.65,y.pos.z);let j=q8.clone().add(new w(0,0.55,0));H(W0,j,K8)}}else y.rig.arms[1].rotation.x*=0.85;if(m0>1.2){if(y.pos.x+=S/m0*X0*O,y.pos.z+=n0/m0*X0*O,a.resolveCollisions(y.pos,0.65,!1),q==="wildlands"){let W0=Q.getCoastlineX(y.pos.z);if(y.pos.x>W0-2.5)y.pos.x=W0-2.5}}y.pos.y=q==="wildlands"?N8(y.pos.x,y.pos.z):0.15,y.rig.root.position.copy(y.pos);let j0=Math.sin(G*(y.alerted?10:6.2))*(m0>1.2?0.6:0);if(y.rig.legs[0].rotation.x=j0,y.rig.legs[1].rotation.x=-j0,y.rig.arms[0].rotation.x=-j0*0.7,!Y8)y.rig.arms[1].rotation.x=j0*0.7;if(y.role==="owner"&&!u0&&y.grabCooldown<=0&&f0<2.05&&Math.abs(D.y-y.pos.y)<1.8){if(y.grabCooldown=2.6,Z0)Z0(y)}if(y.role==="hunter"&&!u0&&y.grabCooldown<=0&&f0<2.35&&Math.abs(D.y-y.pos.y)<2){if(y.grabCooldown=5,N0)N0(y)}}for(let y=Z.length-1;y>=0;y--){let F0=Z[y];F0.life-=O,F0.pos.addScaledVector(F0.vel,O),F0.mesh.position.copy(F0.pos);let u0=q==="wildlands"?N8(F0.pos.x,F0.pos.z):0.15;if(F0.life<=0||F0.pos.y<u0){J.remove(F0.mesh),Z.splice(y,1);continue}let f0=!1;if(!B&&!R&&!I&&!g&&!P){let B0=Math.hypot(F0.pos.x-D.x,F0.pos.z-D.z),e0=Math.abs(F0.pos.y-(D.y+0.6));if(B0<1.05&&e0<1.05){if(f0=!0,d)d()}}if(!f0)for(let B0 of v){if(B0.ragdollTimer>0)continue;if(Math.hypot(F0.pos.x-B0.pos.x,F0.pos.z-B0.pos.z)<1.15&&Math.abs(F0.pos.y-(B0.pos.y+0.6))<1.2){if(B0.ragdollTimer=60,f0=!0,r)r(B0);break}}if(!f0)for(let B0 of A){if(B0.ragdollTimer>0)continue;if(Math.hypot(F0.pos.x-B0.pos.x,F0.pos.z-B0.pos.z)<1.05&&Math.abs(F0.pos.y-(B0.pos.y+0.45))<1.15){if(B0.ragdollTimer=60,f0=!0,M0)M0(B0);break}}if(f0)J.remove(F0.mesh),Z.splice(y,1)}}return{npcs:K,darts:Z,setActiveServer:N,stunNearby:X,freezeNearby:E,clearDarts:V,update:F}}var O6=[{id:"house",name:"Owner's House",server:"wildlands",icon:"\uD83C\uDFE0"},{id:"neighborhood",name:"Little Streets",server:"wildlands",icon:"\uD83D\uDEE3️"},{id:"forest",name:"Big Forest",server:"wildlands",icon:"\uD83C\uDF32"},{id:"snow",name:"Snow Places",server:"wildlands",icon:"❄️"},{id:"desert",name:"Golden Desert",server:"wildlands",icon:"\uD83C\uDFDC️"},{id:"volcano",name:"Volcanic Caldera",server:"wildlands",icon:"\uD83C\uDF0B"},{id:"jungle",name:"Tropical Rainforest",server:"wildlands",icon:"\uD83C\uDF34"},{id:"mushroom",name:"Mushroom Highlands",server:"wildlands",icon:"\uD83C\uDF44"},{id:"savanna",name:"Golden Savanna",server:"wildlands",icon:"\uD83E\uDD92"},{id:"sakura",name:"Cherry Blossom Valley",server:"wildlands",icon:"\uD83C\uDF38"},{id:"crystal",name:"Crystal Cavern Peaks",server:"wildlands",icon:"\uD83D\uDD2E"},{id:"ocean",name:"Ocean Biomes",server:"wildlands",icon:"\uD83C\uDF0A"},{id:"city",name:"Big City Server",server:"city",icon:"\uD83C\uDFD9️"}];function JY(J,Q,K){let Z=!1,$="Wild Legends",W=[],Y=[],U=new Set,H=[],q=[{animalId:"fox",server:"wildlands",x:-18,z:18},{animalId:"dog",server:"wildlands",x:18,z:22},{animalId:"cat",server:"wildlands",x:-24,z:-12},{animalId:"red_panda",server:"wildlands",x:-58,z:-38},{animalId:"lion",server:"wildlands",x:-72,z:72},{animalId:"cougar",server:"wildlands",x:44,z:-56},{animalId:"falcon",server:"wildlands",x:-32,z:-48},{animalId:"hedgehog",server:"wildlands",x:26,z:14},{animalId:"dragon",server:"wildlands",x:56,z:-76},{animalId:"bat",server:"city",x:-20,z:26},{animalId:"crow",server:"city",x:22,z:36},{animalId:"otter",server:"wildlands",x:64,z:18},{animalId:"seal",server:"wildlands",x:76,z:-64},{animalId:"snake",server:"wildlands",x:70,z:76}],N=new _8({color:6550974});q.forEach((I,L)=>{let M=V6(I.animalId),P=F6(I.animalId),v=I.server==="wildlands"?N8(I.x,I.z):0.15;P.root.position.set(I.x,v,I.z);let A=new z(new $9(0.24,0),N);A.position.y=2,P.root.add(A),(I.server==="city"?K:Q).add(P.root),Y.push({id:`wild_${L}`,animalId:I.animalId,spec:M,rig:P,beacon:A,server:I.server,home:new w(I.x,v,I.z),pos:new w(I.x,v,I.z),yaw:L*1.1,wanderTimer:1.5+L%3,recruited:!1})});function X(I){return Z=!0,$=I&&I.trim()?I.trim().slice(0,26):"Wild Legends",$}function E(I,L,M){if(!Z)return null;if(W.length>=6)return null;let P=V6(I),v=F6(I),A=W.length/6*Math.PI*2,C=L.clone().add(new w(Math.cos(A)*2.4,0.1,Math.sin(A)*2.4));v.root.position.copy(C);let b=new z(new d8(0.32,0.045,6,16),new _8({color:16768853}));b.rotation.x=Math.PI/2,b.position.y=1.9,v.root.add(b),J.add(v.root);let c={id:`pack_${Date.now()}_${W.length}`,animalId:I,spec:P,rig:v,packRing:b,pos:C,yaw:0,attackCd:0,attackAnim:0,sparringCd:3.5+Math.random()*4,ragdollTimer:0,followMode:"follow",modeTimer:8+Math.random()*6,roamTarget:C.clone(),server:M};return W.push(c),c}function V(I,L,M=16){let P=null,v=M;for(let A of Y){if(A.recruited||A.server!==L)continue;let C=Math.hypot(A.pos.x-I.x,A.pos.z-I.z);if(C<v)v=C,P=A}return P}function F(I,L){if(!Z||!I||I.recruited||W.length>=6)return null;return I.recruited=!0,I.rig.root.visible=!1,E(I.animalId,I.pos,L)}function O(I,L,M){if(U.has(I))return!1;U.add(I);let P=new q0;P.position.copy(L);let v=new z(new y0(0.09,0.12,6.2,8),new n({color:16769126,metalness:0.75,roughness:0.25}));v.position.y=3.1,v.castShadow=!0;let A=new z(new T0(2.6,1.45,0.12),new n({color:3067023,emissive:1474648,emissiveIntensity:0.55}));A.position.set(1.3,5.2,0);let C=new z(new $9(0.45,0),new _8({color:16769618}));return C.position.set(0,6.45,0),P.add(v,A,C),(M==="city"?K:Q).add(P),H.push(P),!0}function G(I){W.forEach((L,M)=>{if(L.ragdollTimer>0)return;let P=M/Math.max(1,W.length)*Math.PI*2;L.pos.set(I.x+Math.cos(P)*2.4,I.y,I.z+Math.sin(P)*2.4),L.rig.root.position.copy(L.pos)})}function D(I){let L=0;return W.forEach((M,P)=>{if(M.ragdollTimer>0){let v=P/Math.max(1,W.length)*Math.PI*2;M.pos.set(I.x+Math.cos(v)*2.6,I.y,I.z+Math.sin(v)*2.6),M.rig.root.position.copy(M.pos),L++}}),L}function B(){Z=!1,$="Wild Legends",U.clear();while(W.length>0){let I=W.pop();J.remove(I.rig.root)}while(H.length>0){let I=H.pop();if(I.parent)I.parent.remove(I)}for(let I of Y)I.recruited=!1,I.rig.root.visible=!0,I.pos.copy(I.home)}function R(I,L,{playerPos:M,playerYaw:P,isFlying:v,isUnderwater:A,isBurrowed:C,activeServer:b,activeWorld:c,npcs:g,adopters:m,timeFrozen:a,onPackAttackEnemy:Z0,onFriendlyFireShield:N0}){if(!a)for(let d of Y){if(d.recruited||d.server!==b)continue;if(d.beacon.rotation.y=L*2.4,d.beacon.position.y=2+Math.sin(L*3.2+d.home.x)*0.22,d.wanderTimer-=I,d.wanderTimer<=0){d.wanderTimer=2+Math.random()*2.6;let M0=Math.hypot(d.pos.x-d.home.x,d.pos.z-d.home.z)>12;d.yaw=M0?Math.atan2(d.home.x-d.pos.x,d.home.z-d.pos.z):d.yaw+(Math.random()-0.5)*2.2}d.pos.x+=Math.sin(d.yaw)*3.4*I,d.pos.z+=Math.cos(d.yaw)*3.4*I,c.resolveCollisions(d.pos,0.6,!1);let r=c.getTerrainHeight(d.pos.x,d.pos.z);d.pos.y=Math.max(r,e8),d.rig.root.position.copy(d.pos),d.rig.root.rotation.y=d.yaw,u9(d.rig,{time:L+d.home.x,speedRatio:0.55,isGrounded:!d.spec.canFly,isFlying:d.spec.canFly,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:d.animalId})}for(let d=0;d<W.length;d++){let r=W[d];if(r.packRing.rotation.z=L*2.5,r.attackCd>0)r.attackCd-=I;if(r.attackAnim>0)r.attackAnim=Math.max(0,r.attackAnim-I);if(r.sparringCd>0)r.sparringCd-=I;if(r.ragdollTimer>0){if(!a)r.ragdollTimer=Math.max(0,r.ragdollTimer-I);r.packRing.material.color.setHex(16732754);let S=c.getTerrainHeight(r.pos.x,r.pos.z);r.pos.y=Math.max(S,e8),r.rig.root.position.copy(r.pos),u9(r.rig,{time:L+d,speedRatio:0,isGrounded:!0,isFlying:!1,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:r.ragdollTimer,animalId:r.animalId});continue}if(r.packRing.material.color.setHex(16768853),r.modeTimer-=I,r.modeTimer<=0)if(r.followMode==="follow"){r.followMode="roam",r.modeTimer=7+Math.random()*8;let S=Math.random()*Math.PI*2,n0=10+Math.random()*18;r.roamTarget=new w(r.pos.x+Math.cos(S)*n0,r.pos.y,r.pos.z+Math.sin(S)*n0)}else r.followMode="follow",r.modeTimer=9+Math.random()*8;let M0=null,K8=16;if(!C){for(let S of g){if(S.server!==b||S.stunTimer>0.4||S.iceTimer>0)continue;let n0=Math.hypot(S.pos.x-r.pos.x,S.pos.z-r.pos.z);if(n0<K8)K8=n0,M0=S}if(b==="city"&&m)for(let S of m){if(S.stunTimer>0.4||S.iceTimer>0)continue;let n0=Math.hypot(S.pos.x-r.pos.x,S.pos.z-r.pos.z);if(n0<K8)K8=n0,M0=S}}let W8,y=2.6;if(M0)W8=M0.pos,y=1.6;else if(r.followMode==="roam"&&r.roamTarget){if(W8=r.roamTarget,y=1.4,Math.hypot(W8.x-r.pos.x,W8.z-r.pos.z)<2.2){let S=Math.random()*Math.PI*2;r.roamTarget.set(r.pos.x+Math.cos(S)*14,r.pos.y,r.pos.z+Math.sin(S)*14)}}else{let S=P+Math.PI+(d-(W.length-1)/2)*0.75;W8=new w(M.x+Math.sin(S)*(3.2+d%2*1.4),M.y,M.z+Math.cos(S)*(3.2+d%2*1.4)),y=0.8}let F0=W8.x-r.pos.x,u0=W8.z-r.pos.z,f0=Math.hypot(F0,u0),B0=0;if(f0>y){let S=Math.min(f0-y,(r.followMode==="roam"&&!M0?r.spec.speed*0.55:r.spec.speed*1.05+f0*0.25)*I);r.pos.x+=F0/f0*S,r.pos.z+=u0/f0*S,c.resolveCollisions(r.pos,0.55,!1);let m0=Math.atan2(F0,u0)-r.yaw;while(m0>Math.PI)m0-=Math.PI*2;while(m0<-Math.PI)m0+=Math.PI*2;r.yaw+=m0*Math.min(1,10*I),B0=r.followMode==="roam"&&!M0?0.55:1}if(M0&&f0<2.8&&r.attackCd<=0){if(r.attackCd=1.8,r.attackAnim=0.45,M0.stunTimer=Math.max(M0.stunTimer||0,4),Z0)Z0(r,M0)}let e0=Math.hypot(r.pos.x-M.x,r.pos.z-M.z);if(!M0&&e0<2.6&&r.sparringCd<=0&&r.attackCd<=0){if(r.sparringCd=14+Math.random()*10,r.attackAnim=0.42,N0)N0(r)}let q8=c.getTerrainHeight(r.pos.x,r.pos.z),i0=v&&r.spec.canFly&&r.followMode==="follow"||r.spec.canFly&&f0>9,X0=A&&r.spec.canDiveUnderwater&&r.followMode==="follow",C0=i0?Math.max(q8+1.5,M.y+0.5+Math.sin(L*3+d)*0.4):X0?Math.max(q8+0.5,M.y):Math.max(q8,e8);r.pos.y=O8.lerp(r.pos.y,C0,Math.min(1,8*I)),r.rig.root.position.copy(r.pos),r.rig.root.rotation.y=r.yaw,u9(r.rig,{time:L+d*0.7,speedRatio:B0,isGrounded:!i0,isFlying:i0,isUnderwater:X0,isBurrowed:!1,attackTimer:r.attackAnim,specialTimer:0,ragdollTimer:0,animalId:r.animalId})}}return{members:W,wildNpcs:Y,conqueredZones:U,isPackStarted:()=>Z,getPackName:()=>$,startPack:X,addPackMember:E,findNearestRecruitableWildNpc:V,recruitWildNpc:F,plantConquestFlag:O,teleportPackTo:G,moveTranquilizedToZoo:D,resetAll:B,update:R}}function U$(J,Q,K="world"){if(!J)return;let Z=J.getContext("2d"),$=J.width,W=J.height;if(Z.clearRect(0,0,$,W),Q.activeServer==="city"&&K!=="house"){QN(Z,$,W,Q,K);return}if(K==="house"){JN(Z,$,W,Q);return}let Y=K==="mini"?185:bJ+10,U=K==="mini"?Q.playerPos.x:0,H=K==="mini"?Q.playerPos.z:0,q=(G)=>((G-U)/(Y*2)+0.5)*$,N=(G)=>((G-H)/(Y*2)+0.5)*W,X=$/(Y*2);Z.fillStyle="#2d5c2c",Z.fillRect(0,0,$,W),Z.fillStyle="#382a2c",Z.fillRect(q(-660),N(-660),450*X,470*X),Z.fillStyle="#ff571a",Z.beginPath(),Z.arc(q(-420),N(-400),Math.max(4,34*X),0,Math.PI*2),Z.fill(),Z.fillStyle="#146632",Z.fillRect(q(-660),N(-190),440*X,340*X),Z.fillStyle="#5c4273",Z.fillRect(q(-210),N(-660),220*X,440*X),Z.fillStyle="#dcebf7",Z.fillRect(q(10),N(-250),220*X,228*X),Z.fillStyle="#b49ce8",Z.fillRect(q(10),N(-660),220*X,410*X),Z.fillStyle="#c49642",Z.fillRect(q(-660),N(150),450*X,510*X),Z.fillStyle="#dfae60",Z.fillRect(q(-210),N(38),420*X,242*X),Z.fillStyle="#99cc7a",Z.fillRect(q(-210),N(280),420*X,380*X),Z.fillStyle="rgba(255, 166, 201, 0.55)",Z.fillRect(q(-210),N(280),420*X,380*X),Z.fillStyle="#2ea8d4",Z.beginPath(),Z.arc(q(-50),N(465),Math.max(4,18*X),0,Math.PI*2),Z.fill(),Z.fillStyle="#5a9c46",Z.fillRect(q(-62),N(-26),124*X,70*X),Z.fillStyle="#26a0c4",Z.beginPath(),Z.arc(q(-92),N(118),Math.max(3.5,13*X),0,Math.PI*2),Z.fill(),Z.fillStyle="#e7cf93",Z.beginPath(),Z.moveTo($,0);for(let G=-660;G<=660;G+=24)Z.lineTo(q(z8(G)-16),N(G));Z.lineTo($,W),Z.closePath(),Z.fill(),Z.save(),Z.beginPath(),Z.moveTo($,0);for(let G=-660;G<=660;G+=20)Z.lineTo(q(z8(G)+1),N(G));Z.lineTo($,W),Z.closePath(),Z.clip(),Z.fillStyle="#1fa8c4",Z.fillRect(0,N(-210),$,305*X),Z.fillStyle="#167a63",Z.fillRect(0,N(95),$,245*X),Z.fillStyle="#7ac5e0",Z.fillRect(0,N(-660),$,450*X),Z.fillStyle="#208088",Z.fillRect(0,N(340),$,320*X),Z.fillStyle="#0c2345",Z.beginPath(),Z.moveTo($,N(-210));for(let G=-210;G<=340;G+=24)Z.lineTo(q(z8(G)+200),N(G));Z.lineTo($,N(340)),Z.closePath(),Z.fill(),Z.fillStyle="#eef8ff";for(let[G,D]of[[240,-280],[380,-340],[520,-290],[290,-460],[460,-510]])Z.beginPath(),Z.arc(q(G),N(D),Math.max(3,14*X),0,Math.PI*2),Z.fill();Z.fillStyle="#7a4b26",Z.fillRect(q(298),N(428),Math.max(5,22*X),Math.max(7,30*X)),Z.fillStyle="#4ef7ff";for(let[G,D]of[[420,-80],[490,30],[440,160],[540,240],[470,-140]])Z.beginPath(),Z.arc(q(G),N(D),Math.max(2.5,8*X),0,Math.PI*2),Z.fill();Z.restore(),Z.fillStyle="#9c6e44";let E=z8(26)-4;Z.fillRect(q(E),N(23.5),28*X,Math.max(2.5,5*X)),Z.fillStyle="#474c54",Z.fillRect(q(-112),N(21.4),232*X,Math.max(2.5,9.4*X)),Z.fillRect(q(-93),N(-38.4),186*X,Math.max(2.2,8.8*X)),Z.fillRect(q(-48.4),N(-50),Math.max(2.2,8.8*X),108*X),Z.fillRect(q(-100.3),N(-38),Math.max(2.2,8.6*X),96*X),Z.fillRect(q(39.6),N(-46),Math.max(2.2,8.8*X),96*X),Z.fillRect(q(91.7),N(-50),Math.max(2.2,8.6*X),108*X),Z.fillStyle="#2e8bc0",Z.fillRect(q(-102),N(42),32*X,26*X),Z.strokeStyle="#ffffff",Z.lineWidth=1.2,Z.strokeRect(q(-102),N(42),32*X,26*X),Z.fillStyle="#d4b48c";for(let G of Q.world.cottages)Z.fillRect(q(G.x-G.w/2),N(G.z-G.d/2),Math.max(2.2,G.w*X),Math.max(2.2,G.d*X));if(Z.fillStyle="#f4ead8",Z.strokeStyle="#73452c",Z.lineWidth=Math.max(1.2,0.8*X),Z.fillRect(q(-14),N(-10),28*X,18*X),Z.strokeRect(q(-14),N(-10),28*X,18*X),Z.beginPath(),Z.moveTo(q(-14),N(-1)),Z.lineTo(q(14),N(-1)),Z.moveTo(q(0),N(-10)),Z.lineTo(q(0),N(8)),Z.stroke(),Z.fillStyle="rgba(130,136,134,0.88)",Z.fillRect(q(y8.minX),N(y8.minZ),(y8.maxX-y8.minX)*X,(y8.maxZ-y8.minZ)*X),Z.strokeStyle="#2c6e49",Z.lineWidth=2,Z.strokeRect(q(y8.minX),N(y8.minZ),(y8.maxX-y8.minX)*X,(y8.maxZ-y8.minZ)*X),Q.zoo.habitats)for(let G of Q.zoo.habitats)Z.fillStyle=G.mapColor,Z.fillRect(q(G.minX),N(G.minZ),(G.maxX-G.minX)*X,(G.maxZ-G.minZ)*X),Z.strokeStyle="rgba(40,40,40,0.55)",Z.lineWidth=1,Z.strokeRect(q(G.minX),N(G.minZ),(G.maxX-G.minX)*X,(G.maxZ-G.minZ)*X);if(Q.zoo.zooAnimals){Z.fillStyle="#ff6b2b";for(let G of Q.zoo.zooAnimals)Z.beginPath(),Z.arc(q(G.pos.x),N(G.pos.z),K==="mini"?2.6:3.2,0,Math.PI*2),Z.fill()}Z.fillStyle="#5e9145",Z.fillRect(q(y8.enclosureMinX),N(y8.enclosureMinZ),(y8.enclosureMaxX-y8.enclosureMinX)*X,(y8.enclosureMaxZ-y8.enclosureMinZ)*X);for(let G of Q.zoo.spotlights)Z.fillStyle="rgba(255, 232, 95, 0.55)",Z.beginPath(),Z.arc(q(G.target.x),N(G.target.z),Math.max(3,G.radius*X),0,Math.PI*2),Z.fill();let V=Q.world.sanctuaryPos;if(Z.fillStyle=Q.sanctuaryUnlocked?"#4ef2b0":"#a8b5b0",Z.beginPath(),Z.arc(q(V.x),N(V.z),K==="mini"?5:7,0,Math.PI*2),Z.fill(),Z.strokeStyle="#ffffff",Z.lineWidth=1.6,Z.stroke(),Q.nestPos)Z.fillStyle="#ff9be0",Z.beginPath(),Z.arc(q(Q.nestPos.x),N(Q.nestPos.z),K==="mini"?4.8:6.5,0,Math.PI*2),Z.fill(),Z.strokeStyle="#4a1b39",Z.lineWidth=1.6,Z.stroke();Z.fillStyle="#a8ff78";for(let G of Q.zoo.preyList){if(!G.alive)continue;Z.beginPath(),Z.arc(q(G.pos.x),N(G.pos.z),K==="mini"?2.2:2.8,0,Math.PI*2),Z.fill()}for(let G of Q.world.tokens){if(G.collected)continue;Z.fillStyle=G.underwater?"#5cf2ff":"#ffd845",Z.beginPath(),Z.arc(q(G.x),N(G.z),K==="mini"?4.2:5.5,0,Math.PI*2),Z.fill(),Z.strokeStyle="#1b1b1b",Z.lineWidth=1.2,Z.stroke()}for(let G of Q.npcs){if(G.server!=="wildlands")continue;Z.fillStyle=G.role==="zookeeper"?"#2df2d0":G.role==="hunter"?"#9c5a24":"#ff4d4d",Z.beginPath(),Z.arc(q(G.pos.x),N(G.pos.z),K==="mini"?3.8:4.6,0,Math.PI*2),Z.fill(),Z.strokeStyle="#111",Z.lineWidth=1,Z.stroke()}if(K==="world"){Z.font="700 12px system-ui, -apple-system, sans-serif",Z.textAlign="center";let G=[{text:"\uD83C\uDFE0 HOUSE",x:0,z:-12,col:"#fff5e0"},{text:"\uD83C\uDF32 BIG FOREST",x:-125,z:-95,col:"#eefbe8"},{text:"✨ SANCTUARY",x:-118,z:-160,col:"#7affcb"},{text:"❄️ SNOW PLACES",x:75,z:-135,col:"#eef8ff"},{text:"\uD83C\uDFDC️ GOLDEN DESERT",x:-105,z:185,col:"#ffe9b8"},{text:"\uD83E\uDD81 MAX-SEC ZOO",x:22,z:138,col:"#ffe878"},{text:"\uD83C\uDF0B VOLCANIC CALDERA",x:-420,z:-435,col:"#ffb38a"},{text:"\uD83C\uDF34 TROPICAL JUNGLE",x:-430,z:-20,col:"#a8ffbf"},{text:"\uD83C\uDF44 MUSHROOM HIGHLANDS",x:-100,z:-430,col:"#f5ccff"},{text:"\uD83D\uDD2E CRYSTAL PEAKS",x:85,z:-445,col:"#d8c4ff"},{text:"\uD83E\uDD92 GOLDEN SAVANNA",x:-425,z:390,col:"#ffebb0"},{text:"\uD83C\uDF38 CHERRY BLOSSOM",x:-50,z:495,col:"#ffd1e8"},{text:"\uD83E\uDDCA ARCTIC SEA",x:410,z:-420,col:"#e8fbff"},{text:"\uD83E\uDEB8 CORAL REEF",x:260,z:-55,col:"#b8fffa"},{text:"\uD83C\uDF3F KELP FOREST",x:265,z:215,col:"#a8ffcf"},{text:"\uD83C\uDFF4‍☠️ SHIPWRECK LAGOON",x:400,z:495,col:"#ffe399"},{text:"\uD83C\uDF0C ABYSS TRENCH",x:500,z:65,col:"#70f7ff"}];for(let D of G){Z.fillStyle="rgba(10,16,22,0.68)";let B=Z.measureText(D.text),R=q(D.x),I=N(D.z);Z.fillRect(R-B.width/2-5,I-10,B.width+10,15),Z.fillStyle=D.col,Z.fillText(D.text,R,I+1)}}let F=q(Q.playerPos.x),O=N(Q.playerPos.z);Z.save(),Z.translate(F,O),Z.rotate(-Q.playerYaw+Math.PI),Z.fillStyle=Q.isBurrowed?"#d98a4a":Q.isUnderwater?"#4df2ff":Q.isCrouching?"#c084fc":"#ffffff",Z.strokeStyle="#111820",Z.lineWidth=2,Z.beginPath(),Z.moveTo(0,-8),Z.lineTo(6,6),Z.lineTo(0,3),Z.lineTo(-6,6),Z.closePath(),Z.fill(),Z.stroke(),Z.restore()}function JN(J,Q,K,Z){let H=(F)=>(F- -26)/52*Q,q=(F)=>(F- -24)/56*K,N=Q/52,X=K/56;J.fillStyle="#5c9c47",J.fillRect(0,0,Q,K),J.fillStyle="#40454d",J.fillRect(0,q(21.4),Q,9.2*X),J.strokeStyle="#f2ca46",J.lineWidth=2,J.setLineDash([10,10]),J.beginPath(),J.moveTo(0,q(26)),J.lineTo(Q,q(26)),J.stroke(),J.setLineDash([]),J.strokeStyle="#7c5330",J.lineWidth=4,J.strokeRect(H(-24),q(-22),48*N,36*X),J.fillStyle="#ad7e52",J.fillRect(H(-4),q(8),8*N,3.6*X),J.fillRect(H(3),q(-13.4),8*N,3.4*X),J.fillStyle="#dcb98e",J.fillRect(H(-14),q(-10),28*N,18*X),J.fillStyle="rgba(180,82,61,0.18)",J.fillRect(H(-14),q(-1),14*N,9*X),J.fillStyle="rgba(215,230,238,0.35)",J.fillRect(H(0),q(-1),14*N,9*X),J.fillStyle="rgba(92,124,158,0.22)",J.fillRect(H(-14),q(-10),14*N,9*X),J.fillStyle="rgba(82,158,88,0.22)",J.fillRect(H(0),q(-10),14*N,9*X),J.fillStyle="#3f657d",J.fillRect(H(-11.8),q(1),2*N,4.8*X),J.fillStyle="#7c5332",J.fillRect(H(-8.3),q(2),1.8*N,2.8*X),J.fillStyle="#d98a4a",J.beginPath(),J.arc(H(-5.8),q(6.2),1.15*N,0,Math.PI*2),J.fill(),J.fillStyle="#5c7c9e",J.fillRect(H(-12.6),q(-7.7),4.8*N,3.8*X),J.fillStyle="#8f623d",J.fillRect(H(5),q(2.7),3.6*N,2.2*X),J.strokeStyle="#36261a",J.lineWidth=5;let E=[[-14,8,-2.2,8],[2.2,8,14,8],[-14,-10,4.5,-10],[9.5,-10,14,-10],[-14,-10,-14,1.5],[-14,4.5,-14,8],[14,-10,14,8],[-14,-1,-7.5,-1],[-3.5,-1,4.5,-1],[8.5,-1,14,-1],[0,-10,0,-5.5],[0,-2,0,2.2],[0,5.5,0,8]];for(let[F,O,G,D]of E)J.beginPath(),J.moveTo(H(F),q(O)),J.lineTo(H(G),q(D)),J.stroke();J.font="700 13px system-ui, -apple-system, sans-serif",J.textAlign="center";let V=[["LIVING ROOM",-7,3.2,"#2d1c10"],["\uD83D\uDECF️ PET BED",-5.8,6.6,"#5c2d0c"],["KITCHEN",7,3.6,"#1f2d38"],["BEDROOM",-7,-5.4,"#1c2a3a"],["SUNROOM",7,-5.4,"#1b3b1e"],["\uD83D\uDEAA FRONT DOOR",0,9.8,"#ffffff"],["\uD83D\uDEAA BACK PATIO",7,-11.8,"#ffffff"],["\uD83D\uDC3E PET FLAP",-16.8,3,"#ffffff"],["\uD83D\uDEE3️ LITTLE STREET",0,26.5,"#ffe066"]];for(let[F,O,G,D]of V)J.fillStyle=D,J.fillText(F,H(O),q(G));for(let F of Z.npcs){if(F.pos.x<-26||F.pos.x>26||F.pos.z<-24||F.pos.z>32)continue;J.fillStyle=F.role==="zookeeper"?"#2df2d0":"#ff4d4d",J.beginPath(),J.arc(H(F.pos.x),q(F.pos.z),6,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.lineWidth=1.5,J.stroke()}if(Z.playerPos.x>=-26&&Z.playerPos.x<=26&&Z.playerPos.z>=-24&&Z.playerPos.z<=32)J.save(),J.translate(H(Z.playerPos.x),q(Z.playerPos.z)),J.rotate(-Z.playerYaw+Math.PI),J.fillStyle="#ffffff",J.strokeStyle="#111",J.lineWidth=2,J.beginPath(),J.moveTo(0,-10),J.lineTo(7,7),J.lineTo(0,4),J.lineTo(-7,7),J.closePath(),J.fill(),J.stroke(),J.restore()}function QN(J,Q,K,Z,$){let W=$==="mini"?75:v6+5,Y=$==="mini"?Z.playerPos.x:0,U=$==="mini"?Z.playerPos.z:0,H=(X)=>((X-Y)/(W*2)+0.5)*Q,q=(X)=>((X-U)/(W*2)+0.5)*K,N=Q/(W*2);J.fillStyle="#383d45",J.fillRect(0,0,Q,K),J.strokeStyle="#f2ca46",J.lineWidth=Math.max(1,N*0.6),J.setLineDash([5,5]);for(let X of[22,-32,74])J.beginPath(),J.moveTo(H(-125),q(X)),J.lineTo(H(125),q(X)),J.stroke();for(let X of[-52,52])J.beginPath(),J.moveTo(H(X),q(-125)),J.lineTo(H(X),q(125)),J.stroke();J.setLineDash([]),J.fillStyle="#68788a",J.strokeStyle="#252c36",J.lineWidth=1.5;for(let X of Z.cityServer.buildings)J.fillRect(H(X.x-X.w/2),q(X.z-X.d/2),X.w*N,X.d*N),J.strokeRect(H(X.x-X.w/2),q(X.z-X.d/2),X.w*N,X.d*N);J.fillStyle="#aeb4ba",J.beginPath(),J.arc(H(0),q(48),16*N,0,Math.PI*2),J.fill(),J.fillStyle="#26b2d9",J.beginPath(),J.arc(H(0),q(48),6.8*N,0,Math.PI*2),J.fill(),J.fillStyle="#f0ebe3",J.strokeStyle="#3686b8",J.lineWidth=2.2,J.fillRect(H(E9.minX),q(E9.minZ),(E9.maxX-E9.minX)*N,(E9.maxZ-E9.minZ)*N),J.strokeRect(H(E9.minX),q(E9.minZ),(E9.maxX-E9.minX)*N,(E9.maxZ-E9.minZ)*N);for(let X of Z.cityServer.cityTokens){if(X.collected)continue;J.fillStyle="#ffd845",J.beginPath(),J.arc(H(X.x),q(X.z),$==="mini"?4.2:5.5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.lineWidth=1.2,J.stroke()}J.fillStyle="#a8ff78";for(let X of Z.cityServer.cityPrey){if(!X.alive)continue;J.beginPath(),J.arc(H(X.pos.x),q(X.pos.z),2.5,0,Math.PI*2),J.fill()}for(let X of Z.cityServer.adopters)J.fillStyle="#ff6eb4",J.beginPath(),J.arc(H(X.pos.x),q(X.pos.z),$==="mini"?4:5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.stroke();for(let X of Z.npcs){if(X.server!=="city")continue;J.fillStyle=X.role==="zookeeper"?"#2df2d0":"#9c5a24",J.beginPath(),J.arc(H(X.pos.x),q(X.pos.z),$==="mini"?4:5,0,Math.PI*2),J.fill(),J.strokeStyle="#111",J.stroke()}if($==="world"){J.font="700 13px system-ui, -apple-system, sans-serif",J.textAlign="center";let X=[["\uD83C\uDFE5 PET SHELTER",0,-1,"#1d4d6e"],["⛲ CENTRAL PLAZA FOUNTAIN",0,56,"#dff8ff"],["\uD83C\uDFD9️ WEST SKYSCRAPERS",-82,18,"#ffffff"],["\uD83C\uDFD9️ EAST SKYSCRAPERS",82,18,"#ffffff"],["\uD83D\uDE95 DOWNTOWN AVENUE",0,24,"#ffe878"]];for(let[E,V,F,O]of X){J.fillStyle="rgba(10,16,22,0.58)";let G=J.measureText(E);J.fillRect(H(V)-G.width/2-5,q(F)-11,G.width+10,16),J.fillStyle=O,J.fillText(E,H(V),q(F)+1)}}J.save(),J.translate(H(Z.playerPos.x),q(Z.playerPos.z)),J.rotate(-Z.playerYaw+Math.PI),J.fillStyle="#ffffff",J.strokeStyle="#111",J.lineWidth=2,J.beginPath(),J.moveTo(0,-8),J.lineTo(6,6),J.lineTo(0,3),J.lineTo(-6,6),J.closePath(),J.fill(),J.stroke(),J.restore()}class QY{constructor(){this.ctx=null,this.muted=!1}ensureContext(){if(this.muted)return null;if(!this.ctx&&typeof window!=="undefined"){let J=window.AudioContext||window.webkitAudioContext;if(J)this.ctx=new J}if(this.ctx&&this.ctx.state==="suspended")this.ctx.resume().catch(()=>{});return this.ctx}tone(J,Q,K,Z="sine",$=0.14){let W=this.ensureContext();if(!W)return;let Y=W.currentTime,U=W.createOscillator(),H=W.createGain();U.type=Z,U.frequency.setValueAtTime(J,Y),U.frequency.exponentialRampToValueAtTime(Math.max(20,Q),Y+K),H.gain.setValueAtTime(0.001,Y),H.gain.linearRampToValueAtTime($,Y+0.02),H.gain.exponentialRampToValueAtTime(0.001,Y+K),U.connect(H),H.connect(W.destination),U.start(Y),U.stop(Y+K+0.02)}playAttack(){this.tone(360,110,0.22,"sawtooth",0.13),this.tone(540,220,0.14,"triangle",0.1)}playSpecial(){this.tone(280,740,0.28,"triangle",0.14),setTimeout(()=>this.tone(480,960,0.22,"sine",0.1),80)}playBurrow(J=!0){if(J)this.tone(180,62,0.34,"triangle",0.18);else this.tone(80,260,0.26,"triangle",0.16)}playSplash(){this.tone(310,130,0.3,"sine",0.16),this.tone(520,190,0.24,"triangle",0.09)}playDartShoot(){this.tone(920,280,0.12,"sawtooth",0.1)}playTranquilized(){this.tone(440,95,0.65,"sine",0.18),setTimeout(()=>this.tone(220,65,0.55,"triangle",0.14),160)}playAlarm(){this.tone(720,520,0.22,"square",0.12),setTimeout(()=>this.tone(760,540,0.24,"square",0.12),240)}playToken(){this.tone(523,659,0.18,"triangle",0.14),setTimeout(()=>this.tone(659,880,0.24,"triangle",0.14),110),setTimeout(()=>this.tone(880,1046,0.32,"sine",0.15),220)}playPreyCatch(){this.tone(420,680,0.15,"triangle",0.12)}playHurt(){this.tone(260,105,0.28,"sawtooth",0.15)}playVictory(){[523,659,784,1046].forEach((J,Q)=>{setTimeout(()=>this.tone(J,J*1.02,0.36,"triangle",0.15),Q*130)})}toggleMute(){return this.muted=!this.muted,this.muted}}var M8=new QY;class Y${constructor(J,Q){this.canvas=J,this.ui=Q,this.mode="select",this.activeServer="wildlands",this.selectedAnimalId="otter",this.spec=V6(this.selectedAnimalId),this.renderer=new $$({canvas:J,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=$Q,this.renderer.toneMapping=EQ,this.renderer.toneMappingExposure=1.08,this.scene=new wQ,this.scene.fog=new D7(13494520,0.002),this.camera=new R9(56,window.innerWidth/window.innerHeight,0.15,1250),this.hemiLight=new xQ(14283007,6057542,0.85),this.scene.add(this.hemiLight),this.ambientLight=new mQ(16777215,0.32),this.scene.add(this.ambientLight),this.sunLight=new uQ(16774365,1.85),this.sunLight.position.set(55,85,45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;let K=95;this.sunLight.shadow.camera.left=-K,this.sunLight.shadow.camera.right=K,this.sunLight.shadow.camera.top=K,this.sunLight.shadow.camera.bottom=-K,this.sunLight.shadow.bias=-0.0005,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.wildlandsGroup=new q0,this.scene.add(this.wildlandsGroup),this.world=oU(this.wildlandsGroup,this.scene),this.zoo=aU(this.wildlandsGroup,this.world,this.sunLight,this.hemiLight,this.ambientLight,this.scene),this.cityServer=tU(this.scene),this.npcManager=eU(this.scene,this.world),this.packManager=JY(this.scene,this.wildlandsGroup,this.cityServer.root),this.packOpen=!1,this.pedestal=new q0;let Z=new z(new y0(1.75,2.05,0.45,24),new n({color:6263880,roughness:0.9}));Z.position.y=-0.22,Z.receiveShadow=!0,this.pedestal.add(Z),this.pedestal.position.set(-5.8,0.25,6.2),this.scene.add(this.pedestal),this.captureNetMesh=new z(new c0(1.25,10,8),new n({color:12757896,wireframe:!0})),this.captureNetMesh.visible=!1,this.scene.add(this.captureNetMesh),this.playerPos=new w(-5.8,0.25,6.2),this.playerVel=new w,this.playerYaw=Math.PI,this.isGrounded=!0,this.isFlying=!1,this.isUnderwater=!1,this.isBurrowed=!1,this.isCrouching=!1,this.hearts=3,this.maxHearts=3,this.tokensCollected=0,this.tokensNeeded=3,this.preyCaught=0,this.stunnedCount=0,this.escapedZooCount=0,this.wasInZoo=!1,this.hasEscapedZoo=!1,this.wasInShelter=!1,this.wasInMainAdoption=!1,this.momGrabbed=!1,this.momRef=null,this.freeRoamAfterWin=!1,this.attackCooldown=0,this.attackAnimTimer=0,this.specialCooldown=0,this.specialActiveTimer=0,this.invulnTimer=0,this.speedBoostTimer=0,this.ragdollTimer=0,this.zooRagdollCompleted=!1,this.blackoutTimer=0,this.blackoutAction=null,this.spotlightLockout=0,this.drownTimer=0,this.timeStopTimer=0,this.hamsterPowerCooldown=0,this.decoyMesh=null,this.decoyPos=null,this.decoyTimer=0,this.scentLine=null,this.projectiles=[],this.particles=[],this.shockwaves=[],this.nestPos=null,this.nestMesh=null,this.nestServer="wildlands",this.babies=[],this.camYaw=Math.PI,this.camPitch=0.34,this.camDist=7.4,this.isDraggingCam=!1,this.lastMouseX=0,this.lastMouseY=0,this.touchCamId=null,this.keys={},this.joyX=0,this.joyY=0,this.holdFlyUp=!1,this.holdFlyDown=!1,this.mapOpen=!1,this.mapMode="world",this.playerRig=null,this.setAnimal(this.selectedAnimalId),this.clock=new lQ,this.elapsed=0,this.hudTick=0,this.bindEvents(),this.animate=this.animate.bind(this),requestAnimationFrame(this.animate)}setAnimal(J){if(this.selectedAnimalId=J,this.spec=V6(J),this.playerRig)this.scene.remove(this.playerRig.root);if(this.playerRig=F6(J),this.playerRig.root.position.copy(this.playerPos),this.scene.add(this.playerRig.root),!this.spec.canDiveUnderwater&&this.isUnderwater)this.exitUnderwater();if(!this.spec.canBurrow&&this.isBurrowed)this.toggleBurrow(!0);if(!this.spec.canFly&&this.isFlying)this.isFlying=!1;if(this.ui.onAnimalChanged)this.ui.onAnimalChanged(this.spec)}startGame(){this.mode="playing",this.pedestal.visible=!1,this.hearts=this.maxHearts,this.tokensCollected=0,this.preyCaught=0,this.stunnedCount=0,this.freeRoamAfterWin=!1,this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.ragdollTimer=0,this.blackoutTimer=0,this.blackoutAction=null,this.drownTimer=0,this.timeStopTimer=0,this.hamsterPowerCooldown=0,this.captureNetMesh.visible=!1,this.attackCooldown=0,this.specialCooldown=0,this.specialActiveTimer=0,this.invulnTimer=1.5;for(let J of this.world.tokens)J.collected=!1,J.mesh.visible=!0;for(let J of this.cityServer.cityTokens)J.collected=!1,J.mesh.visible=!0;if(this.zoo.setEnclosureGateOpen(!1),this.cityServer.setKennelOpen(!1),this.npcManager.clearDarts(),this.nestMesh)this.scene.remove(this.nestMesh),this.nestMesh=null,this.nestPos=null;while(this.babies.length>0){let J=this.babies.pop();this.scene.remove(J.rig.root)}this.packManager.resetAll(),this.switchServer("wildlands",new w(-5.8,0.24,5.2),!0),this.playerVel.set(0,0,0),this.playerYaw=0,this.camYaw=0.25,this.camPitch=0.34,this.wasInZoo=!1,this.hasEscapedZoo=!1,this.wasInShelter=!1,this.wasInMainAdoption=!1,this.momGrabbed=!1,this.momRef=null,this.isCrouching=!1,this.zooRagdollCompleted=!1,this.ui.onToast("\uD83D\uDC3E Escaping your Owner's House! Watch out for Mom (she won't let go unless you Freeze Time!), 2 Brown-Uniform Hunters & 17 huge biomes!","info"),this.ui.onModeChanged("playing")}getActiveWorld(){return this.activeServer==="city"?this.cityServer:this.world}switchServer(J,Q=null,K=!1){if(this.activeServer=J,this.wildlandsGroup.visible=J==="wildlands",this.cityServer.root.visible=J==="city",this.npcManager.setActiveServer(J),this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.momGrabbed=!1,this.momRef=null,this.drownTimer=0,this.nestMesh)this.nestMesh.visible=this.nestServer===J;if(Q)this.playerPos.copy(Q);else if(J==="city")this.playerPos.set(0,0.2,32);else this.playerPos.set(0,0.2,26);if(this.playerVel.set(0,0,0),this.babies.forEach((Z,$)=>{Z.pos.copy(this.playerPos).add(new w(($+1)*1.1,0,1.2)),Z.rig.root.position.copy(Z.pos)}),this.packManager.teleportPackTo(this.playerPos),!K)if(J==="city")this.ui.onToast("\uD83C\uDFD9️ Connected to BIG CITY SERVER! Far from the forest — explore skyscrapers, Plaza Fountain & Pet Shelter!","info");else this.ui.onToast("\uD83C\uDF32 Connected to WILDLANDS SERVER! House, Little Streets, Big Forest, Snow, Desert, Ocean & City Zoo!","info")}returnToSelect(){this.mode="select",this.switchServer("wildlands",new w(-5.8,0.25,6.2),!0),this.pedestal.visible=!0,this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.ragdollTimer=0,this.captureNetMesh.visible=!1,this.playerRig.root.position.copy(this.playerPos),this.ui.onModeChanged("select")}continueFreeRoam(){this.freeRoamAfterWin=!0,this.mode="playing",this.ui.onModeChanged("playing"),this.ui.onToast("\uD83C\uDF0D Free Roam active! Keep exploring Wildlands & Big City Server, or switch animals anytime.","success")}triggerAttack(){if(this.mode!=="playing"||this.attackCooldown>0||this.ragdollTimer>0||this.blackoutTimer>0||this.momGrabbed)return;this.attackCooldown=this.spec.attackCooldown,this.attackAnimTimer=0.45,M8.playAttack();let J=new w(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw)),Q=this.playerPos.clone().addScaledVector(J,1.8),K=this.spec.id==="lion"?11:this.spec.id==="dog"||this.spec.id==="owl"||this.spec.id==="rabbit"||this.spec.id==="bat"||this.spec.id==="crow"||this.spec.id==="hedgehog"?8.8:this.spec.id==="dragon"?7.5:4.8,Z=this.spec.id==="dragon"?16734751:this.spec.id==="bat"?10841087:this.spec.id==="lion"?16764733:this.spec.id==="hedgehog"?14267266:this.spec.id==="hummingbird"?3012008:this.spec.id==="crow"?6057858:this.spec.id==="snake"||this.spec.id==="python"?4584056:this.spec.id==="otter"?5104383:this.spec.id==="owl"?12759295:16758853;if(this.spawnShockwave(this.playerPos,K,Z),this.spawnParticles(Q,Z,14,4.8),this.spec.id==="hamster")for(let q=-1;q<=1;q++){let N=this.playerYaw+q*0.14,X=new w(Math.sin(N),0.08,Math.cos(N)).normalize(),E=new z(new X8(0.11,0.28,6),new n({color:3880238}));E.position.copy(this.playerPos).add(new w(0,0.5,0)),this.scene.add(E),this.projectiles.push({mesh:E,pos:E.position.clone(),vel:X.multiplyScalar(24),life:1.4,kind:"stun"})}else if(this.spec.id==="dragon")for(let q=-1;q<=1;q++){let N=this.playerYaw+q*0.12,X=new w(Math.sin(N),-0.04,Math.cos(N)).normalize(),E=new z(new c0(0.32,10,8),new _8({color:q===0?16768322:16734751}));E.position.copy(this.playerPos).add(new w(0,1,0)),this.scene.add(E),this.projectiles.push({mesh:E,pos:E.position.clone(),vel:X.multiplyScalar(28),life:1.8,kind:"fire"})}else if(this.spec.id==="hedgehog")for(let q=0;q<10;q++){let N=q/10*Math.PI*2,X=new w(Math.sin(N),0.06,Math.cos(N)).normalize(),E=new z(new X8(0.065,0.45,5),new n({color:q%2===0?6045222:15260358}));E.rotation.x=Math.PI/2,E.position.copy(this.playerPos).add(new w(0,0.45,0)),this.scene.add(E),this.projectiles.push({mesh:E,pos:E.position.clone(),vel:X.multiplyScalar(22),life:0.9,kind:"stun"})}if(this.spec.id==="cat"||this.spec.id==="fox"||this.spec.id==="snake"||this.spec.id==="python"||this.spec.id==="falcon"||this.spec.id==="cougar"||this.spec.id==="hummingbird"||this.spec.id==="crow"){let q=this.spec.id==="cougar"||this.spec.id==="hummingbird"?15:11;this.playerVel.x+=J.x*q,this.playerVel.z+=J.z*q}let $=this.spec.id==="lion"||this.spec.id==="python"||this.spec.id==="dragon"?6:this.spec.id==="snake"||this.spec.id==="owl"||this.spec.id==="bat"||this.spec.id==="hedgehog"?5.5:4.2,W=this.npcManager.stunNearby(Q,K,$),Y=0,U=this.activeServer==="city"?this.cityServer.adopters:this.world.mainAdoptionAdopters;for(let q of U)if(Math.hypot(q.pos.x-Q.x,q.pos.z-Q.z)<=K)q.stunTimer=Math.max(q.stunTimer,$),Y++;let H=this.activeServer==="wildlands"?this.zoo.stunZooAnimals(Q,K,$):0;if(W+Y+H>0)this.stunnedCount+=W+Y+H,this.ui.onToast(`\uD83D\uDCA5 ${this.spec.attackName}! Stunned ${W+Y+H} enemy${W+Y+H>1?" enemies":""}!`,"success");if(this.activeServer==="wildlands"){let q=this.zoo.damageGates(this.playerPos,5.5);if(q){let X=q.which==="inner"?86:52;if(this.spawnParticles(new w(22,1.8,X),q.which==="inner"?11893565:16769126,20,6),q.broken)if(q.which==="inner")this.ui.onToast("\uD83D\uDD13 Smashed the Inner Zoo Cage Gate! Watch out for 6 Spotlights & hostile Zoo Habitats — reach the North Exit Gate!","success");else this.ui.onToast("\uD83D\uDD13 BROKE THE HEAVY OUTER ZOO GATE!! Press Crouch (C) before walking out so Zookeepers won't shoot you!","success");else this.ui.onToast(`\uD83D\uDD28 ${q.which==="inner"?"Inner Zoo Gate":"Heavy Outer Security Gate"} cracked! (${q.remaining} more hit${q.remaining>1?"s":""} to break!)`,"info")}if(!this.world.isMainAdoptionKennelOpen()&&Math.hypot(this.playerPos.x+94,this.playerPos.z-53)<5.5)this.world.setMainAdoptionKennelOpen(!0),this.spawnParticles(new w(-94,1.4,53),14261048,20,6),this.ui.onToast("\uD83D\uDD13 Smashed open the Pet Adoption Kennel! Sprint right out the North door into the Main World!","success")}if(this.activeServer==="city"&&!this.cityServer.isKennelOpen()&&Math.hypot(this.playerPos.x+8,this.playerPos.z+1)<5.5)this.cityServer.setKennelOpen(!0),this.spawnParticles(new w(-8,1.4,-1),14261048,20,6),this.ui.onToast("\uD83D\uDD13 Broke open the Pet Shelter Kennel! Sprint past the Adopters out into the Big City!","success");this.tryCatchPrey(Q,K*0.72)}triggerTimeStop(){if(this.mode!=="playing")return;if(!this.spec.canFreezeTime){this.ui.onToast(`\uD83D\uDEAB ${this.spec.name} cannot Freeze Time! (Most animals — 15 of 19 — have Freeze Time!)`,"warn");return}if(this.hamsterPowerCooldown>0)return;if(this.timeStopTimer=7,this.hamsterPowerCooldown=2.5,M8.playSpecial(),this.spawnShockwave(this.playerPos,30,7272447),this.momGrabbed)this.momGrabbed=!1,this.momRef=null,this.invulnTimer=3.5,this.playerVel.set(Math.sin(this.playerYaw)*10,5.5,Math.cos(this.playerYaw)*10),this.ui.onToast("⏱️ TIME FROZEN (7s)!! You broke free from Mom's grip — RUN!!","success");else this.ui.onToast(`⏱️ TIME FROZEN (7s)!! ${this.spec.name} stopped the whole world!`,"success")}triggerHamsterFire(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=0.8,this.attackAnimTimer=0.45,M8.playAttack();for(let J=-2;J<=2;J++){let Q=this.playerYaw+J*0.1,K=new w(Math.sin(Q),0.02,Math.cos(Q)).normalize(),Z=new z(new c0(0.32,10,8),new _8({color:J%2===0?16731162:16765503}));Z.position.copy(this.playerPos).add(new w(0,0.55,0)),this.scene.add(Z),this.projectiles.push({mesh:Z,pos:Z.position.clone(),vel:K.multiplyScalar(28),life:1.7,kind:"fire"})}if(this.activeServer==="city"&&!this.cityServer.isKennelOpen()&&Math.hypot(this.playerPos.x+8,this.playerPos.z+1)<8)this.cityServer.setKennelOpen(!0);if(this.activeServer==="wildlands"&&!this.zoo.isEnclosureGateOpen()&&Math.hypot(this.playerPos.x-29,this.playerPos.z-64)<8)this.zoo.setEnclosureGateOpen(!0);this.spawnParticles(this.playerPos,16736799,18,5),this.ui.onToast("\uD83D\uDD25 HAMSTER FIRE BREATH! Scorching blazing fireballs!","success")}triggerHamsterWater(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=0.8,this.attackAnimTimer=0.45,M8.playSplash();for(let J=-2;J<=2;J++){let Q=this.playerYaw+J*0.09,K=new w(Math.sin(Q),0.03,Math.cos(Q)).normalize(),Z=new z(new c0(0.3,10,8),new _8({color:J%2===0?2537707:9369087}));Z.position.copy(this.playerPos).add(new w(0,0.55,0)),this.scene.add(Z),this.projectiles.push({mesh:Z,pos:Z.position.clone(),vel:K.multiplyScalar(30),life:1.5,kind:"water"})}this.spawnShockwave(this.playerPos,9.5,4580095),this.npcManager.stunNearby(this.playerPos,9.5,5),this.ui.onToast("\uD83D\uDCA7 HAMSTER WATER BREATH! High-pressure hydro torrent!","info")}triggerHamsterFreeze(){if(this.mode!=="playing"||!this.spec.isCosmicHamster||this.hamsterPowerCooldown>0)return;this.hamsterPowerCooldown=1.2,this.attackAnimTimer=0.45,M8.playSpecial(),this.spawnShockwave(this.playerPos,16,10286847),this.spawnParticles(this.playerPos,12122623,26,6);let J=this.npcManager.freezeNearby(this.playerPos,16,8.5),Q=0;if(this.activeServer==="city"){for(let K of this.cityServer.adopters)if(Math.hypot(K.pos.x-this.playerPos.x,K.pos.z-this.playerPos.z)<=16){if(K.iceTimer=8.5,!K.iceMesh){let Z=new z(new T0(1.3,2.5,1.3),new a8({color:9237247,transparent:!0,opacity:0.55,roughness:0.1}));Z.position.y=1.25,K.rig.root.add(Z),K.iceMesh=Z}Q++}}for(let K=-1;K<=1;K++){let Z=this.playerYaw+K*0.14,$=new w(Math.sin(Z),0.02,Math.cos(Z)).normalize(),W=new z(new $9(0.32,0),new _8({color:10418431}));W.position.copy(this.playerPos).add(new w(0,0.55,0)),this.scene.add(W),this.projectiles.push({mesh:W,pos:W.position.clone(),vel:$.multiplyScalar(28),life:1.6,kind:"ice"})}this.ui.onToast(`❄️ HAMSTER ICE FREEZE! Froze ${J+Q} target${J+Q===1?"":"s"} in solid 3D ice!`,"success")}tryCatchPrey(J,Q){let K=this.activeServer==="city"?this.cityServer.cityPrey:this.zoo.preyList;for(let Z of K){if(!Z.alive)continue;if(Math.hypot(Z.pos.x-J.x,Z.pos.z-J.z)<Q){if(Z.alive=!1,Z.mesh.visible=!1,Z.respawnTimer=22,this.preyCaught++,this.speedBoostTimer=Math.max(this.speedBoostTimer,3.5),this.hearts<this.maxHearts)this.hearts++;M8.playPreyCatch(),this.spawnParticles(Z.pos,10223477,14,4),this.ui.onToast(`\uD83C\uDF56 Caught a 3D ${Z.kind}! +Speed Boost & Heart restored!`,"success");break}}}triggerSpecial(){if(this.mode!=="playing"||this.specialCooldown>0||this.ragdollTimer>0||this.blackoutTimer>0)return;if(this.momGrabbed){this.ui.onToast(this.spec.canFreezeTime?"\uD83D\uDC69 Mom has you tight! Only Freeze Time (T) can break free!":"\uD83D\uDC69 Mom grabbed you! You cannot get out!","warn");return}if(this.spec.id==="otter"){if(this.getActiveWorld().getWaterDepthAt(this.playerPos.x,this.playerPos.z)>0.25||this.isUnderwater){this.toggleUnderwaterDive(),this.specialCooldown=this.spec.specialCooldown;return}this.specialCooldown=3.2,this.specialActiveTimer=2.5,this.speedBoostTimer=2.5,M8.playSpecial(),this.spawnParticles(this.playerPos,6022399,14,4),this.ui.onToast("\uD83E\uDDA6 Otter Aqua-Dash! Head East to the Ocean or SW Oasis to Dive Underwater!","info");return}this.specialCooldown=this.spec.specialCooldown,M8.playSpecial();let J=new w(Math.sin(this.playerYaw),0,Math.cos(this.playerYaw));switch(this.spec.id){case"seal":this.specialActiveTimer=3.4,this.speedBoostTimer=3.4,this.playerVel.x=J.x*22,this.playerVel.z=J.z*22,this.spawnParticles(this.playerPos,13102335,18,5),this.ui.onToast("\uD83E\uDDAD Belly Hydro-Slide! Blasting forward!","info");break;case"snake":case"python":this.specialActiveTimer=3.8,this.speedBoostTimer=3.8,this.playerVel.x=J.x*22,this.playerVel.z=J.z*22,this.spawnParticles(this.playerPos,this.spec.id==="python"?14264389:4584056,16,4.5),this.ui.onToast(`\uD83D\uDC0D ${this.spec.specialName}! Blazing slither speed on land & underwater!`,"info");break;case"red_panda":this.isGrounded=!1,this.playerVel.y=16.8,this.playerVel.x+=J.x*11,this.playerVel.z+=J.z*11,this.spawnParticles(this.playerPos,15891771,16,5),this.ui.onToast("\uD83E\uDD9D Canopy Vault! Soaring right over fences & guards!","info");break;case"cat":this.specialActiveTimer=6,this.spawnParticles(this.playerPos,10089067,12,3),this.ui.onToast("\uD83D\uDC08 Shadow Prowl active (6s)! Owners, Zookeepers & Hunters barely notice you.","info");break;case"dog":this.specialActiveTimer=5.5,this.speedBoostTimer=5.5,this.updateDogScentTrail(),this.spawnParticles(this.playerPos,16765514,18,5),this.ui.onToast("\uD83D\uDC15 Scent Sprint! Follow the golden trail toward the nearest Escape Token!","info");break;case"hamster":this.specialActiveTimer=4.5,this.speedBoostTimer=4.5,this.spawnParticles(this.playerPos,16107642,16,4.5),this.ui.onToast("\uD83D\uDC39 Cosmic Turbo Fur-Ball! Try Space to FLY, V to Swim Underwater, or T/1/2/3 Super-Powers!","info");break;case"hedgehog":this.specialActiveTimer=4.2,this.speedBoostTimer=4.2,this.playerVel.x=J.x*26,this.playerVel.z=J.z*26,this.spawnShockwave(this.playerPos,6.5,14267266),this.spawnParticles(this.playerPos,15260358,20,6),this.npcManager.stunNearby(this.playerPos,6.5,4.5),this.ui.onToast("\uD83E\uDD94 SUPERSONIC SPIN-DASH! Blazing spiny hedgehog roll!","success");break;case"falcon":this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,12.5),this.playerVel.x+=J.x*22,this.playerVel.z+=J.z*22,this.speedBoostTimer=3,this.spawnParticles(this.playerPos,11066623,18,6),this.ui.onToast("\uD83E\uDD85 Skyward Jet-Gust! Hold Space to fly even higher!","info");break;case"owl":this.specialActiveTimer=6,this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,9.5),this.spawnParticles(this.playerPos,15261951,16,4),this.ui.onToast("\uD83E\uDD89 Silent Night Glide (6s)! Pursuers slowed & stealth boosted!","info");break;case"dragon":this.isFlying=!0,this.isGrounded=!1,this.specialActiveTimer=4,this.speedBoostTimer=4,this.playerVel.y=Math.max(this.playerVel.y,14.5),this.playerVel.x+=J.x*24,this.playerVel.z+=J.z*24,this.spawnShockwave(this.playerPos,10,16734751),this.spawnParticles(this.playerPos,16758832,26,7),this.npcManager.stunNearby(this.playerPos,10,5),this.ui.onToast("\uD83D\uDC09 Inferno Sky Roar! Soaring skyward in a blazing firestorm!","success");break;case"bat":this.isFlying=!0,this.isGrounded=!1,this.specialActiveTimer=6,this.speedBoostTimer=4,this.playerVel.y=Math.max(this.playerVel.y,10.5),this.playerVel.x+=J.x*16,this.playerVel.z+=J.z*16,this.spawnParticles(this.playerPos,10185727,18,5),this.ui.onToast("\uD83E\uDD87 Midnight Swoop (6s)! Silent night stealth flight active!","info");break;case"hummingbird":this.isFlying=!0,this.isGrounded=!1,this.speedBoostTimer=3,this.playerVel.y=Math.max(this.playerVel.y,9),this.playerVel.x=J.x*28,this.playerVel.z=J.z*28,this.spawnParticles(this.playerPos,3012008,18,6),this.ui.onToast("\uD83D\uDC26 Hyper-Hover Zip! Blur-speed aerial dash!","info");break;case"crow":this.isFlying=!0,this.isGrounded=!1,this.speedBoostTimer=3.5,this.playerVel.y=Math.max(this.playerVel.y,11.5),this.playerVel.x+=J.x*22,this.playerVel.z+=J.z*22,this.spawnShockwave(this.playerPos,8,6057858),this.spawnParticles(this.playerPos,2963272,18,5.5),this.npcManager.stunNearby(this.playerPos,8,3.5),this.ui.onToast("\uD83D\uDC26‍⬛ Shadow Flock Dive! Confused nearby guards & rocketed skyward!","info");break;case"cougar":this.isGrounded=!1,this.playerVel.y=18.2,this.playerVel.x+=J.x*18,this.playerVel.z+=J.z*18,this.speedBoostTimer=3.2,this.spawnParticles(this.playerPos,14262630,18,5.5),this.ui.onToast("\uD83D\uDC06 Mountain Ambush Leap! Clearing fences & zoo walls in one bound!","info");break;case"lion":this.specialActiveTimer=4.5,this.speedBoostTimer=4.5,this.playerVel.x=J.x*24,this.playerVel.z=J.z*24,this.spawnShockwave(this.playerPos,9,16764733),this.spawnParticles(this.playerPos,16764733,22,6),this.npcManager.stunNearby(this.playerPos,9,4.5),this.ui.onToast("\uD83E\uDD81 Savanna Charge! Unstoppable royal stampede!","success");break;case"fox":this.specialActiveTimer=5.5,this.speedBoostTimer=4,this.spawnFoxDecoy(),this.ui.onToast("\uD83E\uDD8A Phantom Decoy deployed! Pursuers are lured to your illusion!","info");break;case"rabbit":this.isGrounded=!1,this.playerVel.y=18.5,this.playerVel.x+=J.x*14,this.playerVel.z+=J.z*14,this.speedBoostTimer=3.2,this.spawnParticles(this.playerPos,16777215,18,5),this.ui.onToast("\uD83D\uDC07 Super Zig-Zag Hop! Massive vertical bound!","info");break}}toggleCrouch(J=!1){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0||this.momGrabbed)return;if(this.isCrouching||J){if(!this.isCrouching)return;if(this.isCrouching=!1,!J)this.ui.onToast("\uD83D\uDC3E Stood back up! Spotlights & guards can see you again.","info");return}if(this.isBurrowed||this.isUnderwater||this.isFlying){this.ui.onToast("⬇️ Crouch works on the ground — land or surface first!","info");return}this.isCrouching=!0,this.ui.onToast("\uD83E\uDD2B Crouching low! Spotlights, Zookeepers, Owners & Hunters won't see or capture you!","success")}toggleBurrow(J=!1){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0||this.momGrabbed)return;let Q=this.getActiveWorld();if(this.isBurrowed||J){if(!this.isBurrowed)return;this.isBurrowed=!1;let K=Q.getTerrainHeight(this.playerPos.x,this.playerPos.z);if(this.playerPos.y=Math.max(K,e8+0.1)+0.2,this.playerVel.y=7.5,this.activeServer==="wildlands")this.world.spawnBurrowMound(this.playerPos.x,this.playerPos.z);if(this.spawnParticles(this.playerPos,7228208,22,5.5),M8.playBurrow(!1),this.npcManager.stunNearby(this.playerPos,4.2,3)>0)this.ui.onToast("\uD83D\uDC3E Popped out of the earth & startled a nearby guard!","success");else this.ui.onToast("\uD83C\uDF3F Surfaced back above ground!","info");return}if(!this.spec.canBurrow){this.ui.onToast(`\uD83D\uDEAB Only land animals can burrow underground! (${this.spec.name} cannot burrow)`,"warn");return}if(this.isUnderwater||Q.getWaterDepthAt(this.playerPos.x,this.playerPos.z)>0.2){this.ui.onToast("\uD83C\uDF0A You need solid ground (soil/grass/sand/snow) to burrow!","warn");return}if(!this.isGrounded&&this.playerPos.y>Q.getTerrainHeight(this.playerPos.x,this.playerPos.z)+1.5){this.ui.onToast("⬇️ Land on the ground first to burrow underground!","warn");return}if(this.isBurrowed=!0,this.isFlying=!1,this.isCrouching=!1,this.activeServer==="wildlands")this.world.spawnBurrowMound(this.playerPos.x,this.playerPos.z);this.spawnParticles(this.playerPos,6044964,24,5.5),this.playerPos.y=Q.getTerrainHeight(this.playerPos.x,this.playerPos.z)-2.6,M8.playBurrow(!0),this.ui.onToast("\uD83D\uDD73️ Burrowed underground! Stay under as long as you want — invisible to owners, hunters, darts & spotlights!","success")}toggleUnderwaterDive(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0||this.momGrabbed)return;if(!this.spec.canDiveUnderwater){this.ui.onToast("\uD83D\uDEAB Only aquatic animals (Otter, Seal, Snakes, Python) & Cosmic Hamster can go underwater!","warn");return}if(this.isBurrowed){this.ui.onToast("\uD83D\uDD73️ Surface from your burrow first before swimming!","warn");return}let J=this.getActiveWorld(),Q=J.getWaterDepthAt(this.playerPos.x,this.playerPos.z);if(this.isUnderwater){this.exitUnderwater();return}if(Q<0.25){this.ui.onToast("\uD83C\uDF0A Wade into the Ocean (East), Desert Oasis (SW), or City Fountain first to dive underwater!","info");return}this.isUnderwater=!0,this.isCrouching=!1,this.playerPos.y=Math.max(J.getTerrainHeight(this.playerPos.x,this.playerPos.z)+0.4,e8-2.2),this.spawnParticles(this.playerPos,8058111,22,5),M8.playSplash(),this.ui.onToast(`\uD83C\uDF0A Breathing underwater as ${this.spec.name}! Explore 5 Ocean Biomes: Arctic Sea, Coral Reef, Kelp Forest, Shipwreck Lagoon & Bioluminescent Abyss!`,"success")}exitUnderwater(){this.isUnderwater=!1,this.playerPos.y=(this.activeServer==="city"?0.6:e8)+0.35,this.playerVel.y=6.5,M8.playSplash(),this.spawnParticles(this.playerPos,12122367,18,5)}triggerJump(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0||this.momGrabbed)return;if(this.spec.canFly){this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=Math.max(this.playerVel.y,9.5);return}if(this.isGrounded&&!this.isBurrowed&&!this.isUnderwater)this.playerVel.y=this.spec.jumpForce*(this.spec.id==="cat"&&this.specialActiveTimer>0?1.25:1),this.isGrounded=!1}buildOrHatchNest(){if(this.mode!=="playing"||this.ragdollTimer>0||this.blackoutTimer>0||this.momGrabbed)return;if(this.isBurrowed||this.isUnderwater){this.ui.onToast("\uD83C\uDF3F Return to dry ground above surface to build a Nest or hatch Babies!","warn");return}if(this.activeServer==="wildlands"&&hJ(this.playerPos.x,this.playerPos.z)){this.ui.onToast("\uD83E\uDD81 Escape the City Zoo first before building your Nest!","warn");return}if(this.activeServer==="city"&&A7(this.playerPos.x,this.playerPos.z)){this.ui.onToast("\uD83C\uDFE5 Escape the Pet Shelter first before building your Nest!","warn");return}let J=this.getActiveWorld(),Q=this.nestPos&&this.nestServer===this.activeServer&&Math.hypot(this.playerPos.x-this.nestPos.x,this.playerPos.z-this.nestPos.z)<7;if(!this.nestPos||!Q&&this.babies.length===0){if(this.nestMesh)this.scene.remove(this.nestMesh);let W=J.getTerrainHeight(this.playerPos.x,this.playerPos.z);this.nestPos=new w(this.playerPos.x,W,this.playerPos.z),this.nestServer=this.activeServer;let Y=new q0;Y.position.copy(this.nestPos);let U=new n({color:7030570,roughness:0.94}),H=new n({color:6067782,roughness:0.92}),q=new n({color:16248800,roughness:0.35}),N=new z(new d8(1.18,0.34,10,22),U);N.rotation.x=Math.PI/2,N.position.y=0.24,N.castShadow=!0,N.receiveShadow=!0,Y.add(N);for(let E=0;E<12;E++){let V=E/12*Math.PI*2,F=new z(new y0(0.04,0.05,0.95,5),U);F.position.set(Math.cos(V)*1.15,0.28,Math.sin(V)*1.15),F.rotation.z=Math.PI/2-0.15,F.rotation.y=V+0.5,Y.add(F)}let X=new z(new y0(0.95,1.05,0.18,18),H);X.position.y=0.12,X.receiveShadow=!0,Y.add(X);for(let[E,V]of[[-0.28,0.18],[0.28,0.12],[0,-0.26]]){let F=new z(new c0(0.18,12,10),q);F.scale.set(0.85,1.18,0.85),F.position.set(E,0.32,V),Y.add(F)}this.scene.add(Y),this.nestMesh=Y,M8.playToken(),this.spawnParticles(this.nestPos,16757734,20,4.5),this.ui.onToast('\uD83E\uDEBA Built a cozy 3D Nest! Press "Have Baby" (N) right here to hatch adorable 3D babies!',"success");return}if(!Q){let W=J.getTerrainHeight(this.playerPos.x,this.playerPos.z);this.nestPos.set(this.playerPos.x,W,this.playerPos.z),this.nestServer=this.activeServer,this.nestMesh.visible=!0,this.nestMesh.position.copy(this.nestPos),this.spawnParticles(this.nestPos,16757734,16,4),M8.playToken(),this.ui.onToast("\uD83E\uDEBA Moved your 3D Nest here! Press (N) again to hatch another baby!","info");return}if(this.babies.length>=5){this.ui.onToast("\uD83D\uDC96 Your family is full (5 adorable 3D babies)! Bring them 3D prey to make them cheer!","info"),this.spawnParticles(this.nestPos,16743096,18,5);return}let K=F6(this.spec.id);K.root.scale.multiplyScalar(0.5);let Z=this.babies.length/5*Math.PI*2,$=this.nestPos.clone().add(new w(Math.cos(Z)*1.1,0.1,Math.sin(Z)*1.1));K.root.position.copy($),this.scene.add(K.root),this.babies.push({rig:K,animalId:this.spec.id,spec:this.spec,pos:$,yaw:this.playerYaw,ragdollTimer:0,followMode:"follow",modeTimer:7+Math.random()*8,roamTarget:$.clone()}),M8.playVictory(),this.spawnParticles($,16745928,24,5.5),this.ui.onToast(`\uD83D\uDC23 A baby ${this.spec.name} was born! (${this.babies.length}/5) They'll explore with you — and wander on their own too!`,"success")}updateBabies(J,Q=!1){let K=this.getActiveWorld();for(let Z=0;Z<this.babies.length;Z++){let $=this.babies[Z];if($.ragdollTimer>0){if(!Q)$.ragdollTimer=Math.max(0,$.ragdollTimer-J);let O=K.getTerrainHeight($.pos.x,$.pos.z);$.pos.y=Math.max(O,e8),$.rig.root.position.copy($.pos),u9($.rig,{time:this.elapsed+Z,speedRatio:0,isGrounded:!0,isFlying:!1,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:$.ragdollTimer,animalId:$.animalId});continue}if(Q)continue;if($.modeTimer-=J,$.modeTimer<=0)if($.followMode==="follow"){$.followMode="roam",$.modeTimer=6+Math.random()*8;let O=Math.random()*Math.PI*2,G=8+Math.random()*14;$.roamTarget=new w($.pos.x+Math.cos(O)*G,$.pos.y,$.pos.z+Math.sin(O)*G)}else $.followMode="follow",$.modeTimer=8+Math.random()*8;let W;if($.followMode==="roam"&&$.roamTarget){if(W=$.roamTarget,Math.hypot(W.x-$.pos.x,W.z-$.pos.z)<2){let O=Math.random()*Math.PI*2;$.roamTarget.set($.pos.x+Math.cos(O)*10,$.pos.y,$.pos.z+Math.sin(O)*10)}}else if((this.isBurrowed||this.activeServer==="wildlands"&&hJ(this.playerPos.x,this.playerPos.z))&&this.nestPos&&this.nestServer===this.activeServer){let O=Z/Math.max(1,this.babies.length)*Math.PI*2;W=this.nestPos.clone().add(new w(Math.cos(O)*0.9,0.1,Math.sin(O)*0.9))}else if(Z===0)W=this.playerPos.clone();else W=this.babies[Z-1].pos.clone();let Y=W.x-$.pos.x,U=W.z-$.pos.z,H=Math.hypot(Y,U),q=$.followMode==="roam"?1.2:Z===0?2.1:1.5,N=0;if(H>q){let O=$.followMode==="roam"?$.spec.speed*0.52:$.spec.speed*1.05+H*0.25,G=Math.min(H-q,O*J);$.pos.x+=Y/H*G,$.pos.z+=U/H*G;let B=Math.atan2(Y,U)-$.yaw;while(B>Math.PI)B-=Math.PI*2;while(B<-Math.PI)B+=Math.PI*2;$.yaw+=B*Math.min(1,10*J),N=$.followMode==="roam"?0.55:0.95}let X=K.getTerrainHeight($.pos.x,$.pos.z),E=this.isUnderwater&&$.spec.canDiveUnderwater&&$.followMode==="follow",V=this.isFlying&&$.spec.canFly&&$.followMode==="follow",F=V?Math.max(X+0.5,this.playerPos.y-0.3+Math.sin(this.elapsed*3+Z)*0.35):E?Math.max(X+0.4,this.playerPos.y):Math.max(X,e8);$.pos.y=O8.lerp($.pos.y,F,Math.min(1,8*J)),$.rig.root.position.copy($.pos),$.rig.root.rotation.y=$.yaw,u9($.rig,{time:this.elapsed*1.35+Z*0.8,speedRatio:N,isGrounded:!V,isFlying:V,isUnderwater:E,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:$.animalId})}}triggerTranquilizedToZoo(J="dart"){if(this.blackoutTimer>0)return;if(this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.momGrabbed=!1,this.momRef=null,this.drownTimer=0,this.ragdollTimer=this.zooRagdollCompleted?0:2.6,this.blackoutTimer=2.6,this.blackoutAction="zoo",this.spotlightLockout=5.5,this.npcManager.clearDarts(),J==="spotlight")M8.playAlarm(),this.ui.onBlackout(!0,"\uD83D\uDEA8 SPOTTED BY ZOO SPOTLIGHT!","Guards caught you and put you right back inside the Zoo Enclosure...");else M8.playTranquilized(),this.ui.onBlackout(!0,"\uD83D\uDC89 TRANQUILIZED BY ZOOKEEPER!",this.zooRagdollCompleted?"Everything fades to black... Waking up inside the City Zoo (no more ragdoll)...":"Everything fades to black... Waking up inside the City Zoo as a ragdoll for 5 seconds...")}triggerHunterCapture(J){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.momGrabbed=!1,this.momRef=null,this.drownTimer=0,this.ragdollTimer=3.2,this.blackoutTimer=2.9,this.blackoutAction="shelter",this.npcManager.clearDarts(),this.captureNetMesh.visible=!0,this.captureNetMesh.position.copy(this.playerPos).add(new w(0,0.5,0)),M8.playAlarm(),this.ui.onBlackout(!0,"\uD83D\uDD78️ CAUGHT IN THE HUNTER'S NET!",`${J.name} trapped you in a net and brought you to the Town Pet Adoption Center (connected to the Main World)...`)}triggerAdoptedByHuman(J){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.momGrabbed=!1,this.momRef=null,this.drownTimer=0,this.blackoutTimer=2.5,this.blackoutAction="adopted",M8.playToken(),this.ui.onBlackout(!0,`\uD83D\uDC96 ADOPTED BY ${J.name.toUpperCase()}!`,"Someone adopted you from the Pet Adoption Center and brought you to a house... Try to escape all over again!")}triggerDrown(){if(this.blackoutTimer>0)return;this.isBurrowed=!1,this.isUnderwater=!1,this.isFlying=!1,this.isCrouching=!1,this.momGrabbed=!1,this.momRef=null,this.drownTimer=0,this.blackoutTimer=2.2,this.blackoutAction="drown",M8.playSplash(),M8.playHurt(),this.ui.onBlackout(!0,"\uD83C\uDF0A YOU DROWNED IN WATER!",`${this.spec.name} is a land animal and stayed in water for over 5 seconds! Respawning safely on dry land...`)}completeBlackoutAction(){let J=this.blackoutAction;if(this.blackoutAction=null,this.captureNetMesh.visible=!1,this.ui.onBlackout(!1,"",""),J==="zoo"){if(this.activeServer!=="wildlands")this.switchServer("wildlands",null,!0);let Q=this.world.getTerrainHeight(y8.dropPos.x,y8.dropPos.z);this.playerPos.set(y8.dropPos.x,Q+1.8,y8.dropPos.z),this.playerVel.set((Math.random()-0.5)*4,2.5,(Math.random()-0.5)*4),this.zoo.setEnclosureGateOpen(!1),this.wasInZoo=!0;let K=this.packManager.moveTranquilizedToZoo(y8.dropPos),Z=0;this.babies.forEach((W,Y)=>{if(W.ragdollTimer>0)W.pos.set(y8.dropPos.x+(Y-1)*1.4,Q+0.3,y8.dropPos.z+2.2),W.rig.root.position.copy(W.pos),Z++});let $=K+Z>0?` (${K+Z} tranquilized companion${K+Z>1?"s":""} are here in the zoo with you!)`:"";if(this.zooRagdollCompleted)this.ragdollTimer=0,this.ui.onToast(`\uD83E\uDD81 Woke up on your feet in the CITY ZOO (no more ragdoll)! Zookeepers won't shoot inside — Crouch (C) when you walk out!${$}`,"info");else this.ragdollTimer=5,this.ui.onToast(`\uD83E\uDD81 Woke up in the CITY ZOO as a ragdoll for 5s! Zookeepers won't shoot inside — Crouch (C) to sneak out!${$}`,"warn")}else if(J==="shelter"){if(this.activeServer!=="wildlands")this.switchServer("wildlands",null,!0);this.playerPos.copy(a9.kennelPos),this.playerVel.set(0,0,0),this.world.setMainAdoptionKennelOpen(!1),this.wasInMainAdoption=!0,this.ragdollTimer=0.8,this.ui.onToast("\uD83C\uDFE5 You are in the Town PET ADOPTION CENTER (connected to the Main World)! Break the kennel & escape out the North door!","warn")}else if(J==="adopted")this.switchServer("wildlands",new w(-5.8,0.24,5.2),!0),this.hearts=this.maxHearts,this.invulnTimer=2.5,this.ui.onToast("\uD83C\uDFE0 You got adopted and brought back to the House! Make another daring escape!","info");else if(J==="drown"){if(this.activeServer==="city")this.playerPos.set(0,0.24,30);else if(this.nestPos&&this.nestServer==="wildlands")this.playerPos.copy(this.nestPos).add(new w(0,0.4,0));else this.playerPos.set(-5.8,0.24,5.2);this.playerVel.set(0,0,0),this.invulnTimer=2.2,this.ui.onToast("\uD83D\uDCA8 Respawned safely on dry land! Stay out of deep water (or pick an aquatic animal / Cosmic Hamster)!","info")}}spawnFoxDecoy(){if(this.decoyMesh)this.scene.remove(this.decoyMesh);let J=F6("fox");J.root.traverse((Q)=>{if(Q.isMesh&&Q.material)Q.material=Q.material.clone(),Q.material.transparent=!0,Q.material.opacity=0.65}),J.root.position.copy(this.playerPos),J.root.rotation.y=this.playerYaw,this.scene.add(J.root),this.decoyMesh=J.root,this.decoyPos=this.playerPos.clone(),this.decoyTimer=6}updateDogScentTrail(){if(this.scentLine)this.scene.remove(this.scentLine),this.scentLine=null;let J=this.activeServer==="city"?this.cityServer.cityTokens:this.world.tokens,Q=null,K=1/0;for(let U of J){if(U.collected||U.underwater&&!this.spec.canDiveUnderwater)continue;let H=Math.hypot(U.x-this.playerPos.x,U.z-this.playerPos.z);if(H<K)K=H,Q=new w(U.x,U.baseY,U.z)}if(!Q)Q=this.activeServer==="city"?new w(0,2,48):this.world.sanctuaryPos.clone().add(new w(0,2,0));let Z=this.getActiveWorld(),$=[];for(let U=0;U<=16;U++){let H=this.playerPos.clone().lerp(Q,U/16);H.y=Math.max(Z.getTerrainHeight(H.x,H.z)+1.1,H.y),$.push(H)}let W=new i8().setFromPoints($),Y=new F7({color:16769090,transparent:!0,opacity:0.9});this.scentLine=new zQ(W,Y),this.scene.add(this.scentLine)}spawnParticles(J,Q,K=12,Z=4){let $=new c0(0.11,6,5),W=new _8({color:Q});for(let Y=0;Y<K;Y++){let U=new z($,W);U.position.copy(J).add(new w(0,0.4,0));let H=Math.random()*Math.PI*2,q=new w(Math.cos(H)*Z*(0.4+Math.random()),Z*(0.4+Math.random()*0.8),Math.sin(H)*Z*(0.4+Math.random()));this.scene.add(U),this.particles.push({mesh:U,vel:q,life:0.55+Math.random()*0.35})}}spawnShockwave(J,Q,K){let Z=new z(new L7(0.35,0.65,28),new _8({color:K,side:l8,transparent:!0,opacity:0.85}));Z.rotation.x=-Math.PI/2,Z.position.set(J.x,J.y+0.35,J.z),this.scene.add(Z),this.shockwaves.push({mesh:Z,maxRadius:Q,life:0.42,maxLife:0.42})}handleZooHabitatAttack(J){if(this.mode!=="playing"||this.invulnTimer>0||this.ragdollTimer>0||this.blackoutTimer>0)return;this.invulnTimer=2,this.hearts=Math.max(0,this.hearts-1),M8.playHurt(),this.spawnParticles(this.playerPos,16731469,16,5);let Q=this.playerPos.x-J.pos.x,K=this.playerPos.z-J.pos.z,Z=Math.max(0.01,Math.hypot(Q,K));if(this.playerVel.x=Q/Z*15,this.playerVel.z=K/Z*15,this.playerVel.y=6.2,this.hearts<=0)this.mode="lost",this.ui.onModeChanged("lost");else this.ui.onToast(`\uD83D\uDCA2 Territorial Zoo ${J.spec.name} attacked you inside ${J.habitat.name}! (${this.hearts} hearts left — Attack back or run!)`,"warn")}animate(){requestAnimationFrame(this.animate);let J=Math.min(this.clock.getDelta(),0.05);if(this.elapsed+=J,this.timeStopTimer>0)this.timeStopTimer=Math.max(0,this.timeStopTimer-J);if(this.hamsterPowerCooldown>0)this.hamsterPowerCooldown=Math.max(0,this.hamsterPowerCooldown-J);let Q=this.timeStopTimer>0,K=this.tokensCollected>=this.tokensNeeded,Z=this.activeServer==="wildlands";if(Z)this.world.update(Q?0:J,this.elapsed,this.playerPos,this.isBurrowed,K);else this.world.update(0,this.elapsed,this.playerPos,this.isBurrowed,K);let $=this.zoo.update(J,this.elapsed,this.playerPos,this.isBurrowed,this.isUnderwater,Q,Z,this.isCrouching,(Y)=>this.handleZooHabitatAttack(Y),(Y)=>this.ui.onSpeech(`⚠️ Territorial Zoo ${Y.spec.name} spotted you in ${Y.habitat.name}!`)),W=this.isBurrowed||this.isUnderwater||this.isCrouching||this.ragdollTimer>0||this.blackoutTimer>0||this.momGrabbed;if(Z&&this.mode==="playing")this.world.updateMainAdoptionAdopters(J,this.elapsed,this.playerPos,W,Q,(Y)=>this.triggerAdoptedByHuman(Y));if(!Z&&this.mode==="playing")this.cityServer.update(J,this.elapsed,this.playerPos,$.nightFactor,Q,W,(Y)=>this.triggerAdoptedByHuman(Y),(Y)=>this.ui.onSpeech(Y));if(this.isUnderwater){let Y=this.activeServer==="wildlands"?this.world.getBiomeAt(this.playerPos.x,this.playerPos.z):"ocean_reef";if(Y==="ocean_arctic")this.scene.fog.color.setHex(2059141),this.scene.fog.density=0.028;else if(Y==="ocean_kelp")this.scene.fog.color.setHex(1337688),this.scene.fog.density=0.032;else if(Y==="ocean_shipwreck")this.scene.fog.color.setHex(1733240),this.scene.fog.density=0.03;else if(Y==="ocean_abyss")this.scene.fog.color.setHex(597307),this.scene.fog.density=0.038;else this.scene.fog.color.setHex(1412264),this.scene.fog.density=0.026}else if(this.isBurrowed)this.scene.fog.color.setHex(3547668),this.scene.fog.density=0.065;else if(Q)this.scene.fog.color.setHex(4882088),this.scene.fog.density=0.0055;else this.scene.fog.color.copy($.fogColor),this.scene.fog.density=0.002;if(this.mode==="select"){this.playerRig.root.position.set(-5.8,0.25,6.2),this.playerRig.root.rotation.y=this.elapsed*0.72,u9(this.playerRig,{time:this.elapsed,speedRatio:0.35,isGrounded:!this.spec.canFly,isFlying:this.spec.canFly,isUnderwater:!1,isBurrowed:!1,attackTimer:0,specialTimer:0,ragdollTimer:0,animalId:this.spec.id});let Y=0.45;this.camera.position.set(-5.8+Math.sin(Y)*3.7,1.85,6.2+Math.cos(Y)*3.7),this.camera.lookAt(-5.8,0.92,6.2),this.renderer.render(this.scene,this.camera);return}if(this.blackoutTimer>0){if(this.blackoutTimer-=J,this.blackoutTimer<=0&&this.blackoutAction)this.completeBlackoutAction()}if(this.mode==="playing")this.updatePlaying(J,$,K,Q);if(this.updateFX(J),this.sunLight.target.position.set(this.playerPos.x,0,this.playerPos.z),this.renderer.render(this.scene,this.camera),this.hudTick+=J,this.hudTick>=0.065){this.hudTick=0;let U=this.getActiveWorld().getWaterDepthAt(this.playerPos.x,this.playerPos.z),H="";if(this.activeServer==="city")H=A7(this.playerPos.x,this.playerPos.z)?"\uD83C\uDFE5 Big City · Pet Shelter":"\uD83C\uDFD9️ Big City Server";else{let N=this.world.getBiomeAt(this.playerPos.x,this.playerPos.z);H=hJ(this.playerPos.x,this.playerPos.z)?"\uD83E\uDD81 Max-Sec City Zoo":I7(this.playerPos.x,this.playerPos.z)?"\uD83C\uDFE5 Town Pet Adoption Center":iU(N)}let q={spec:this.spec,activeServer:this.activeServer,hearts:this.hearts,maxHearts:this.maxHearts,tokensCollected:this.tokensCollected,tokensNeeded:this.tokensNeeded,preyCaught:this.preyCaught,babyCount:this.babies.length,packStarted:this.packManager.isPackStarted(),packName:this.packManager.getPackName(),packCount:this.packManager.members.length,conquestCount:this.packManager.conqueredZones.size,conquestTotal:O6.length,hasNest:!!this.nestPos,nearNest:!!this.nestPos&&this.nestServer===this.activeServer&&Math.hypot(this.playerPos.x-this.nestPos.x,this.playerPos.z-this.nestPos.z)<7,nestPos:this.nestServer===this.activeServer?this.nestPos:null,biomeLabel:H,dayPhase:$.phaseLabel,isBurrowed:this.isBurrowed,isUnderwater:this.isUnderwater,isFlying:this.isFlying,isCrouching:this.isCrouching,momGrabbed:this.momGrabbed,canFreezeTime:!!this.spec.canFreezeTime,timeFreezeCd:this.hamsterPowerCooldown,isRagdoll:this.ragdollTimer>0,ragdollTimer:this.ragdollTimer,drownTimer:this.drownTimer,timeStopTimer:this.timeStopTimer,nearWater:U>0.25,attackCd:this.attackCooldown,specialCd:this.specialCooldown,sanctuaryUnlocked:K,playerPos:this.playerPos,playerYaw:this.playerYaw,world:this.world,zoo:this.zoo,cityServer:this.cityServer,npcs:this.npcManager.npcs};if(this.ui.onHudUpdate)this.ui.onHudUpdate(q);if(this.ui.miniMapCanvas)U$(this.ui.miniMapCanvas,q,"mini");if(this.mapOpen&&this.ui.fullMapCanvas)U$(this.ui.fullMapCanvas,q,this.mapMode)}}togglePackModal(J){if(this.packOpen=J!==void 0?J:!this.packOpen,this.ui.onPackToggle)this.ui.onPackToggle(this.packOpen);if(this.packOpen&&this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}getPackSummary(){let J=this.packManager.findNearestRecruitableWildNpc(this.playerPos,this.activeServer,18);return{started:this.packManager.isPackStarted(),name:this.packManager.getPackName(),members:this.packManager.members.map((Q)=>({name:Q.spec.name,icon:Q.spec.icon})),conquered:Array.from(this.packManager.conqueredZones),zones:O6,nearbyWild:J?{name:J.spec.name,icon:J.spec.icon}:null}}startPack(J){let Q=this.packManager.startPack(J);if(M8.playVictory(),this.spawnShockwave(this.playerPos,10,6550974),this.ui.onToast(`\uD83D\uDC3A Pack "${Q}" started! Invite NPC animals & conquer all 6 territories together!`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}inviteNearbyToPack(){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first before inviting animals!","warn");return}let J=this.packManager.findNearestRecruitableWildNpc(this.playerPos,this.activeServer,20);if(!J){this.ui.onToast("\uD83D\uDC3E No roaming wild NPC right next to you — pick any animal below to invite right now!","info");return}let Q=this.packManager.recruitWildNpc(J,this.activeServer);if(!Q){this.ui.onToast("\uD83D\uDC3A Your Pack is already at full strength (6/6 members)!","info");return}if(M8.playToken(),this.spawnParticles(Q.pos,6550974,20,5),this.ui.onToast(`\uD83D\uDC3A ${Q.spec.icon} ${Q.spec.name} joined "${this.packManager.getPackName()}"! (0 friendly-fire damage!)`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}inviteSpeciesToPack(J){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first!","warn");return}let Q=this.packManager.addPackMember(J,this.playerPos,this.activeServer);if(!Q){this.ui.onToast("\uD83D\uDC3A Your Pack is already full (6/6 allies)!","info");return}if(M8.playToken(),this.spawnParticles(Q.pos,16769126,20,5),this.ui.onToast(`\uD83D\uDC3A Invited ${Q.spec.icon} ${Q.spec.name} to your Pack! Ready to conquer together!`,"success"),this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}conquerCurrentZone(){if(!this.packManager.isPackStarted()){this.ui.onToast("\uD83D\uDC3A Start a Pack first to conquer territories!","warn");return}if(this.packManager.members.length===0){this.ui.onToast("\uD83D\uDC3E Invite at least 1 animal into your Pack to conquer territories together!","warn");return}let J="neighborhood";if(this.activeServer==="city")J="city";else{let Y=this.world.getBiomeAt(this.playerPos.x,this.playerPos.z);if(sU(Y)||Y==="beach")J="ocean";else if(O6.some((U)=>U.id===Y))J=Y;else J="neighborhood"}let Q=O6.find((Y)=>Y.id===J)||O6[0],K=this.getActiveWorld(),Z=new w(this.playerPos.x,Math.max(e8,K.getTerrainHeight(this.playerPos.x,this.playerPos.z)),this.playerPos.z);if(!this.packManager.plantConquestFlag(J,Z,this.activeServer)){this.ui.onToast(`\uD83D\uDEA9 Your Pack already conquered ${Q.name}! Travel to another biome or Big City Server!`,"info");return}this.npcManager.stunNearby(this.playerPos,14,5.5),this.spawnShockwave(this.playerPos,16,16769126),this.spawnParticles(Z,6550974,30,7),M8.playVictory();let W=this.packManager.conqueredZones.size;if(W>=O6.length)this.ui.onToast(`\uD83D\uDC51 WORLD CONQUERED!! "${this.packManager.getPackName()}" rules ALL ${O6.length} territories!`,"success");else this.ui.onToast(`\uD83D\uDEA9 CONQUERED ${Q.name}! (${W}/${O6.length} Territories ruled by "${this.packManager.getPackName()}")`,"success");if(this.ui.onPackRefresh)this.ui.onPackRefresh(this.getPackSummary())}updatePlaying(J,Q,K,Z){let $=this.getActiveWorld();if(this.attackCooldown>0)this.attackCooldown=Math.max(0,this.attackCooldown-J);if(this.attackAnimTimer>0)this.attackAnimTimer=Math.max(0,this.attackAnimTimer-J);if(this.specialCooldown>0)this.specialCooldown=Math.max(0,this.specialCooldown-J);if(this.specialActiveTimer>0){if(this.specialActiveTimer=Math.max(0,this.specialActiveTimer-J),this.specialActiveTimer<=0&&this.scentLine)this.scene.remove(this.scentLine),this.scentLine=null}if(this.invulnTimer>0)this.invulnTimer-=J;if(this.speedBoostTimer>0)this.speedBoostTimer-=J;if(this.spotlightLockout>0)this.spotlightLockout-=J;if(this.ragdollTimer>0){if(this.ragdollTimer=Math.max(0,this.ragdollTimer-J),this.ragdollTimer<=0&&this.wasInZoo&&!this.zooRagdollCompleted&&this.blackoutTimer<=0)this.zooRagdollCompleted=!0,this.ui.onToast("\uD83D\uDC3E Woke up after 5s of ragdoll! You will no longer become ragdoll in the zoo — press Crouch (C) to sneak past guards!","success")}if(this.decoyTimer>0){if(this.decoyTimer-=J,this.decoyTimer<=0&&this.decoyMesh)this.scene.remove(this.decoyMesh),this.decoyMesh=null,this.decoyPos=null}if(this.keys.KeyQ)this.camYaw+=2.1*J;if(this.keys.KeyR)this.camYaw-=2.1*J;let W=0,Y=0;if(this.ragdollTimer<=0&&this.blackoutTimer<=0&&!this.packOpen&&!this.momGrabbed){if(this.keys.KeyW||this.keys.ArrowUp)Y-=1;if(this.keys.KeyS||this.keys.ArrowDown)Y+=1;if(this.keys.KeyA||this.keys.ArrowLeft)W-=1;if(this.keys.KeyD||this.keys.ArrowRight)W+=1;if(Math.abs(this.joyX)>0.08||Math.abs(this.joyY)>0.08)W+=this.joyX,Y+=this.joyY}let U=Math.hypot(W,Y),H=Math.min(1,U),q=0;if(this.isFlying||this.isBurrowed||this.isUnderwater)this.isCrouching=!1;let N=this.spec.speed*(this.speedBoostTimer>0?1.55:1)*(this.isBurrowed?0.92:1)*(this.isUnderwater?1.2:1)*(this.isFlying?1.38:1)*(this.isCrouching?0.58:1);if(U>0.05){let L=Math.sin(this.camYaw),M=Math.cos(this.camYaw),P=(W*M+Y*L)/U,v=(-W*L+Y*M)/U;this.playerVel.x=O8.lerp(this.playerVel.x,P*N*H,10*J),this.playerVel.z=O8.lerp(this.playerVel.z,v*N*H,10*J);let C=Math.atan2(P,v)-this.playerYaw;while(C>Math.PI)C-=Math.PI*2;while(C<-Math.PI)C+=Math.PI*2;this.playerYaw+=C*Math.min(1,12*J),q=Math.hypot(this.playerVel.x,this.playerVel.z)/this.spec.speed}else{let L=this.ragdollTimer>0?3.2:8.5;this.playerVel.x*=Math.max(0,1-L*J),this.playerVel.z*=Math.max(0,1-L*J),q=Math.hypot(this.playerVel.x,this.playerVel.z)/this.spec.speed}if(this.isBurrowed){if(this.drownTimer=0,this.playerPos.x+=this.playerVel.x*J,this.playerPos.z+=this.playerVel.z*J,$.resolveCollisions(this.playerPos,0.55,!0),this.activeServer==="wildlands"){let L=this.world.getCoastlineX(this.playerPos.z);if(this.playerPos.x>L-3)this.playerPos.x=L-3}if(this.playerPos.y=$.getTerrainHeight(this.playerPos.x,this.playerPos.z)-2.6,U>0.1&&Math.random()<0.25)this.spawnParticles(this.playerPos,6899499,1,2.2)}else if(this.isUnderwater){this.drownTimer=0;let L=0;if(this.keys.Space||this.holdFlyUp)L+=6.5;if(this.keys.ShiftLeft||this.keys.ShiftRight||this.keys.KeyC||this.holdFlyDown)L-=6.5;this.playerPos.x+=this.playerVel.x*J,this.playerPos.z+=this.playerVel.z*J,this.playerPos.y+=L*J,$.resolveCollisions(this.playerPos,0.55,!1);let M=$.getTerrainHeight(this.playerPos.x,this.playerPos.z);if($.getWaterDepthAt(this.playerPos.x,this.playerPos.z)<0.2)this.exitUnderwater();else this.playerPos.y=O8.clamp(this.playerPos.y,M+0.55,e8-0.55);if(Math.random()<0.22)this.spawnParticles(this.playerPos,10287103,1,1.8)}else{if(this.spec.canFly&&(this.keys.Space||this.holdFlyUp)&&this.ragdollTimer<=0&&!this.packOpen)this.isFlying=!0,this.isGrounded=!1,this.playerVel.y=O8.lerp(this.playerVel.y,9.2,7*J);else if(this.isFlying&&this.spec.canFly)if(this.keys.ShiftLeft||this.keys.ShiftRight||this.keys.KeyC||this.holdFlyDown)this.playerVel.y=O8.lerp(this.playerVel.y,-9.5,8*J);else this.playerVel.y=O8.lerp(this.playerVel.y,-1.6,5*J);else this.playerVel.y-=28*J;this.playerPos.x+=this.playerVel.x*J,this.playerPos.y+=this.playerVel.y*J,this.playerPos.z+=this.playerVel.z*J,$.resolveCollisions(this.playerPos,0.58,!1);let L=$.getTerrainHeight(this.playerPos.x,this.playerPos.z),M=$.getWaterDepthAt(this.playerPos.x,this.playerPos.z),P=this.activeServer==="city"?0.55:e8,v=M>0.15?P-0.15:L;if(this.playerPos.y<=v)this.playerPos.y=v,this.playerVel.y=0,this.isGrounded=!0,this.isFlying=!1;else this.isGrounded=!1;if(this.playerPos.y>46)this.playerPos.y=46;if(M>0.12&&this.playerPos.y<=P+0.45&&!this.isFlying&&!this.spec.canDiveUnderwater){if(this.drownTimer+=J,Math.random()<0.28)this.spawnParticles(this.playerPos,11073279,1,2.5);if(this.drownTimer>=5)this.triggerDrown()}else this.drownTimer=Math.max(0,this.drownTimer-J*2.5);if(this.speedBoostTimer>0||this.specialActiveTimer>0)this.tryCatchPrey(this.playerPos,1.8)}if(this.momGrabbed&&this.momRef){let L=this.momRef.yaw||0;this.playerPos.set(this.momRef.pos.x+Math.sin(L)*0.95,this.momRef.pos.y+1.18,this.momRef.pos.z+Math.cos(L)*0.95),this.playerVel.set(0,0,0)}this.updateBabies(J,Z),this.packManager.update(J,this.elapsed,{playerPos:this.playerPos,playerYaw:this.playerYaw,isFlying:this.isFlying,isUnderwater:this.isUnderwater,isBurrowed:this.isBurrowed,activeServer:this.activeServer,activeWorld:$,npcs:this.npcManager.npcs,adopters:this.activeServer==="city"?this.cityServer.adopters:this.world.mainAdoptionAdopters,timeFrozen:Z,onPackAttackEnemy:(L,M)=>{this.spawnParticles(M.pos,16769126,12,4.5),this.spawnShockwave(M.pos,4.5,6550974),M8.playAttack(),this.ui.onSpeech(`\uD83D\uDC3A Packmate ${L.spec.name} stunned ${M.name||"guard"}!`)},onFriendlyFireShield:(L)=>{this.spawnParticles(this.playerPos,6550974,8,3.2),this.ui.onSpeech(`\uD83D\uDEE1️ ${L.spec.name} (Pack Member) swiped nearby — 0 damage taken!`)}});let X=this.activeServer==="wildlands"&&hJ(this.playerPos.x,this.playerPos.z);if(X)this.wasInZoo=!0;else if(this.activeServer==="wildlands"&&this.wasInZoo)this.wasInZoo=!1,this.hasEscapedZoo=!0,this.escapedZooCount++,this.ui.onToast("\uD83C\uDF89 YOU ESCAPED THE CITY ZOO!! Watch out — the 2 Zoo Guards & 2 Searchers will now shoot darts unless you Crouch (C)!","success"),M8.playToken();if(this.activeServer==="wildlands"&&this.wasInMainAdoption&&!I7(this.playerPos.x,this.playerPos.z))this.wasInMainAdoption=!1,this.ui.onToast("\uD83C\uDF89 YOU ESCAPED THE PET ADOPTION CENTER RIGHT INTO THE MAIN WORLD!!","success"),M8.playToken();if(this.activeServer==="city"&&this.wasInShelter&&!A7(this.playerPos.x,this.playerPos.z))this.wasInShelter=!1,this.ui.onToast("\uD83C\uDF89 YOU ESCAPED THE BIG CITY PET SHELTER!! Explore the 4x Bigger City or switch back to Wildlands!","success"),M8.playToken();if(this.activeServer==="wildlands"&&Q.spottedBySpotlight&&!this.isCrouching&&this.spotlightLockout<=0&&this.blackoutTimer<=0)this.triggerTranquilizedToZoo("spotlight");let E=this.spec.id==="cat"&&this.specialActiveTimer>0?0.24:(this.spec.id==="owl"||this.spec.id==="bat")&&this.specialActiveTimer>0?0.3:1,V=this.spec.id==="owl"&&this.specialActiveTimer>0?0.45:1;this.npcManager.update(J,this.elapsed,{playerPos:this.playerPos,playerBurrowed:this.isBurrowed,playerUnderwater:this.isUnderwater,playerCrouching:this.isCrouching,playerInZoo:X,hasEscapedZoo:this.hasEscapedZoo,momHoldingPlayer:this.momGrabbed,packMembers:this.packManager.members,babies:this.babies,stealthFactor:E,owlSlowFactor:V,decoyPos:this.decoyPos,ragdollActive:this.ragdollTimer>0||this.blackoutTimer>0,timeFrozen:Z,activeWorld:$,onDartFired:()=>M8.playDartShoot(),onDartHit:()=>{if(this.invulnTimer>0)return;this.triggerTranquilizedToZoo("dart")},onPackmateDartHit:(L)=>{M8.playTranquilized(),this.spawnParticles(L.pos,3011280,14,4),this.ui.onToast(`\uD83D\uDC89 Packmate ${L.spec.name} got hit by a tranquilizer dart! Ragdolled right there for 1 minute!`,"warn")},onBabyDartHit:(L)=>{M8.playTranquilized(),this.spawnParticles(L.pos,3011280,12,3.5),this.ui.onToast(`\uD83D\uDC89 Baby ${L.spec.name} got hit by a tranquilizer dart! Ragdolled right there for 1 minute!`,"warn")},onHunterCatch:(L)=>{if(this.invulnTimer>0)return;this.triggerHunterCapture(L)},onOwnerCatch:(L)=>{if(this.invulnTimer>0||this.momGrabbed)return;if(L.name==="Owner (Mom)"){this.momGrabbed=!0,this.momRef=L,this.isCrouching=!1,this.isFlying=!1,this.isBurrowed=!1,M8.playAlarm(),this.spawnParticles(this.playerPos,16739210,18,4.5),this.ui.onToast(this.spec.canFreezeTime?"\uD83D\uDC69 MOM GRABBED YOU! You cannot get out! Press ⏱️ Freeze Time (T) to break free!":"\uD83D\uDC69 MOM GRABBED YOU! You cannot get out! (Pick a time-freezing animal or Restart!)","warn");return}this.invulnTimer=2.4,this.hearts=Math.max(0,this.hearts-1),M8.playHurt(),this.spawnParticles(this.playerPos,16731469,16,5);let M=this.playerPos.x-L.pos.x,P=this.playerPos.z-L.pos.z,v=Math.max(0.01,Math.hypot(M,P));if(this.playerVel.x=M/v*14,this.playerVel.z=P/v*14,this.playerVel.y=6.5,this.hearts<=0)this.mode="lost",this.ui.onModeChanged("lost");else this.ui.onToast(`\uD83D\uDC94 ${L.name} grabbed you! (${this.hearts} hearts left — Attack or Burrow to escape!)`,"warn")},onSpeech:(L,M,P)=>{let v=P==="zookeeper"?"\uD83D\uDD2B":P==="hunter"?"\uD83D\uDD78️":"\uD83C\uDFE0";this.ui.onSpeech(`${v} ${L}: "${M}"`)}});let F=this.activeServer==="city"?this.cityServer.cityTokens:this.world.tokens;for(let L of F){if(L.collected)continue;if(L.underwater&&!this.isUnderwater)continue;let M=Math.hypot(this.playerPos.x-L.x,this.playerPos.z-L.z),P=Math.abs(this.playerPos.y-L.baseY);if(M<2.8&&P<3.4)if(L.collected=!0,L.mesh.visible=!1,this.tokensCollected++,M8.playToken(),this.spawnParticles(new w(L.x,L.baseY,L.z),16769093,24,6),this.tokensCollected===this.tokensNeeded)this.ui.onToast(`✨ Collected ${L.label}! Wild Freedom Sanctuary is UNLOCKED in the Big Forest (Wildlands NW)!`,"success");else this.ui.onToast(`⭐ Collected ${L.label}! (${this.tokensCollected}/${this.tokensNeeded} needed for Freedom)`,"success")}if(this.activeServer==="wildlands"&&K&&!this.freeRoamAfterWin){if(Math.hypot(this.playerPos.x-this.world.sanctuaryPos.x,this.playerPos.z-this.world.sanctuaryPos.z)<5.5)this.mode="won",M8.playVictory(),this.ui.onModeChanged("won")}this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,u9(this.playerRig,{time:this.elapsed,speedRatio:q,isGrounded:this.isGrounded,isFlying:this.isFlying,isUnderwater:this.isUnderwater,isBurrowed:this.isBurrowed,isCrouching:this.isCrouching,attackTimer:this.attackAnimTimer,specialTimer:this.specialActiveTimer,ragdollTimer:this.ragdollTimer,animalId:this.spec.id});let O=this.isBurrowed?4.3:this.isUnderwater?6.2:this.camDist,G=this.isBurrowed?0.25:this.camPitch,D=this.playerPos.x+Math.sin(this.camYaw)*Math.cos(G)*O,B=this.playerPos.y+1.15+Math.sin(G)*O,R=this.playerPos.z+Math.cos(this.camYaw)*Math.cos(G)*O,I=B;if(!this.isBurrowed&&!this.isUnderwater){let L=$.getTerrainHeight(D,R);I=Math.max(B,L+0.9)}this.camera.position.lerp(new w(D,I,R),Math.min(1,10*J)),this.camera.lookAt(this.playerPos.x,this.playerPos.y+0.72,this.playerPos.z)}updateFX(J){for(let Q=this.projectiles.length-1;Q>=0;Q--){let K=this.projectiles[Q];K.life-=J,K.pos.addScaledVector(K.vel,J),K.mesh.position.copy(K.pos);let Z=K.kind==="ice"?this.npcManager.freezeNearby(K.pos,2.5,8.5):this.npcManager.stunNearby(K.pos,2.2,K.kind==="fire"?5.5:4.4);if(Z>0||K.life<=0){if(Z>0)this.spawnParticles(K.pos,K.kind==="ice"?10287103:K.kind==="water"?4577791:16756272,12,4.5);this.scene.remove(K.mesh),this.projectiles.splice(Q,1)}}for(let Q=this.particles.length-1;Q>=0;Q--){let K=this.particles[Q];if(K.life-=J,K.vel.y-=11*J,K.mesh.position.addScaledVector(K.vel,J),K.mesh.scale.setScalar(Math.max(0.01,K.life*1.4)),K.life<=0)this.scene.remove(K.mesh),this.particles.splice(Q,1)}for(let Q=this.shockwaves.length-1;Q>=0;Q--){let K=this.shockwaves[Q];K.life-=J;let Z=1-K.life/K.maxLife,$=0.5+Z*K.maxRadius;if(K.mesh.scale.setScalar($),K.mesh.material.opacity=(1-Z)*0.85,K.life<=0)this.scene.remove(K.mesh),this.shockwaves.splice(Q,1)}}toggleTimeOfDay(){this.zoo.setDayTime(this.lastNightToggle?0.22:0.74),this.lastNightToggle=!this.lastNightToggle}toggleMap(J,Q){if(this.mapOpen=J!==void 0?J:!this.mapOpen,Q)this.mapMode=Q;if(this.ui.onMapToggle)this.ui.onMapToggle(this.mapOpen,this.mapMode)}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",(Q)=>{if(document.activeElement&&document.activeElement.tagName==="INPUT")return;if(this.keys[Q.code]=!0,this.mode!=="playing")return;if(Q.code==="KeyP"){this.togglePackModal();return}if(this.packOpen)return;if(Q.code==="Space"&&!this.spec.canFly)this.triggerJump();if(Q.code==="KeyF")this.triggerAttack();if(Q.code==="KeyE")this.triggerSpecial();if(Q.code==="KeyB")this.toggleBurrow();if(Q.code==="KeyC"&&!this.isFlying&&!this.isUnderwater)this.toggleCrouch();if(Q.code==="KeyV"||Q.code==="KeyU")this.toggleUnderwaterDive();if(Q.code==="KeyN")this.buildOrHatchNest();if(Q.code==="KeyM")this.toggleMap();if(Q.code==="KeyT")this.triggerTimeStop();if(Q.code==="Digit1")this.triggerHamsterFire();if(Q.code==="Digit2")this.triggerHamsterWater();if(Q.code==="Digit3")this.triggerHamsterFreeze()}),window.addEventListener("keyup",(Q)=>{this.keys[Q.code]=!1}),this.canvas.addEventListener("pointerdown",(Q)=>{if(this.mode!=="playing")return;if(Q.button===2){this.triggerSpecial();return}if(this.touchCamId===null)this.touchCamId=Q.pointerId,this.isDraggingCam=!0,this.lastMouseX=Q.clientX,this.lastMouseY=Q.clientY}),window.addEventListener("pointermove",(Q)=>{if(!this.isDraggingCam||Q.pointerId!==this.touchCamId)return;let K=Q.clientX-this.lastMouseX,Z=Q.clientY-this.lastMouseY;this.lastMouseX=Q.clientX,this.lastMouseY=Q.clientY,this.camYaw-=K*0.0068,this.camPitch=O8.clamp(this.camPitch+Z*0.0052,0.08,1.15)});let J=(Q)=>{if(Q.pointerId===this.touchCamId)this.touchCamId=null,this.isDraggingCam=!1};window.addEventListener("pointerup",J),window.addEventListener("pointercancel",J),this.canvas.addEventListener("wheel",(Q)=>{this.camDist=O8.clamp(this.camDist+Q.deltaY*0.005,3.8,14)}),this.canvas.addEventListener("contextmenu",(Q)=>Q.preventDefault())}}var G0=(J)=>document.getElementById(J),KN=G0("game-canvas"),ZN=G0("minimap-canvas"),$N=G0("fullmap-canvas"),WN=G0("select-overlay"),UN=G0("hud-overlay"),YN=G0("win-overlay"),XN=G0("lose-overlay"),KY=G0("map-modal"),ZY=G0("pack-modal"),qN=G0("blackout-overlay"),$Y=null,WY=null;function X$(J,Q="info"){let K=G0("toast-banner");K.textContent=J,K.className=`toast-banner visible ${Q}`,clearTimeout($Y),$Y=setTimeout(()=>K.classList.remove("visible"),4600)}function HN(J){let Q=G0("speech-banner");Q.textContent=J,Q.classList.add("visible"),clearTimeout(WY),WY=setTimeout(()=>Q.classList.remove("visible"),3400)}function UY(J){G0("sel-icon").textContent=J.icon,G0("sel-name").textContent=J.name,G0("sel-tag").textContent=J.tag,G0("sel-summary").textContent=J.summary,G0("sel-attack-name").textContent=J.attackName,G0("sel-attack-desc").textContent=J.attackDesc,G0("sel-special-name").textContent=J.specialName,G0("sel-special-desc").textContent=J.specialDesc;let Q=[];if(J.canDiveUnderwater)Q.push('<span class="pill aqua">\uD83C\uDF0A Can Dive Underwater</span>');else Q.push('<span class="pill muted">\uD83D\uDEAB No Underwater Diving</span>');if(J.canBurrow)Q.push('<span class="pill earth">\uD83D\uDD73️ Can Burrow Underground</span>');else Q.push('<span class="pill muted">\uD83D\uDEAB No Burrowing</span>');if(J.canFly)Q.push('<span class="pill sky">\uD83E\uDEBD Can Fly</span>');if(J.canFreezeTime)Q.push('<span class="pill aqua">⏱️ Can Freeze Time (T)</span>');G0("sel-traits").innerHTML=Q.join("")}var G8=new Y$(KN,{miniMapCanvas:ZN,fullMapCanvas:$N,onAnimalChanged:(J)=>{UY(J),document.querySelectorAll(".animal-card").forEach((Q)=>{Q.classList.toggle("active",Q.dataset.id===J.id)}),G0("hud-animal-icon").textContent=J.icon,G0("hud-animal-name").textContent=J.name,G0("btn-attack-label").textContent=J.attackName,G0("btn-special-label").textContent=J.specialName,G0("btn-freeze-time").classList.toggle("locked",!J.canFreezeTime),G0("btn-dive").classList.toggle("locked",!J.canDiveUnderwater),G0("btn-burrow").classList.toggle("locked",!J.canBurrow),G0("fly-controls").classList.toggle("hidden",!J.canFly),G0("hamster-power-bar").classList.toggle("hidden",!J.isCosmicHamster)},onModeChanged:(J)=>{if(WN.classList.toggle("hidden",J!=="select"),UN.classList.toggle("hidden",J!=="playing"),YN.classList.toggle("hidden",J!=="won"),XN.classList.toggle("hidden",J!=="lost"),J!=="playing")KY.classList.add("hidden"),ZY.classList.add("hidden")},onToast:X$,onSpeech:HN,onBlackout:(J,Q,K)=>{G0("blackout-title").textContent=Q,G0("blackout-sub").textContent=K,qN.classList.toggle("hidden",!J)},onMapToggle:(J,Q)=>{KY.classList.toggle("hidden",!J),G0("tab-world-map").classList.toggle("active",Q==="world"),G0("tab-house-map").classList.toggle("active",Q==="house")},onPackToggle:(J)=>{ZY.classList.toggle("hidden",!J)},onPackRefresh:(J)=>{if(G0("pack-modal-title").textContent=J.started?`\uD83D\uDC3A Pack: ${J.name}`:"\uD83D\uDC3A Animal Pack & World Conquest",G0("pack-start-section").classList.toggle("hidden",J.started),G0("pack-active-section").classList.toggle("hidden",!J.started),!J.started)return;G0("pack-member-count").textContent=`${J.members.length}`,G0("pack-conquest-count").textContent=`${J.conquered.length}/${J.zones.length}`;let Q=G0("btn-invite-nearby");Q.textContent=J.nearbyWild?`➕ Invite Nearby ${J.nearbyWild.icon} ${J.nearbyWild.name}`:"➕ Invite Nearby Wild NPC";let K=G0("pack-member-list");K.innerHTML=J.members.length?J.members.map(($)=>`<span class="pack-member-chip">${$.icon} ${$.name}</span>`).join(""):'<span class="pack-desc" style="margin:0">No pack members yet — invite animals below!</span>';let Z=G0("conquest-zone-list");Z.innerHTML=J.zones.map(($)=>{let W=J.conquered.includes($.id);return`<div class="zone-chip${W?" conquered":""}">${W?"✅":"⬜"} ${$.icon} ${$.name}</div>`}).join("")},onHudUpdate:(J)=>{G0("hud-hearts").textContent="❤️".repeat(J.hearts)+"\uD83D\uDDA4".repeat(Math.max(0,J.maxHearts-J.hearts)),G0("hud-tokens").textContent=`${J.tokensCollected}/${J.tokensNeeded}`,G0("hud-prey").textContent=`${J.preyCaught}`,G0("hud-babies").textContent=`${J.babyCount||0}`,G0("hud-pack").textContent=`${J.packCount||0}`,G0("hud-conquest").textContent=`${J.conquestCount||0}/${J.conquestTotal||13}`,G0("btn-pack-label").textContent=J.packStarted?`Pack (${J.packCount})`:"Start Pack",G0("hud-biome").textContent=J.biomeLabel,G0("hud-dayphase").textContent=J.dayPhase,G0("btn-server-switch").textContent=J.activeServer==="city"?"\uD83C\uDF32 Wildlands Server":"\uD83C\uDFD9️ Big City Server";let Q=J.drownTimer>0.08;if(G0("drown-banner").classList.toggle("hidden",!Q),Q){let W=Math.max(0,5-J.drownTimer);G0("drown-text").textContent=`\uD83C\uDF0A DROWNING IN ${W.toFixed(1)}s! Get back to dry land!`,G0("drown-fill").style.width=`${Math.min(100,J.drownTimer/5*100)}%`}let K=J.timeStopTimer>0;if(G0("timestop-banner").classList.toggle("hidden",!K),K)G0("timestop-banner").textContent=`⏱️ TIME FROZEN (${J.timeStopTimer.toFixed(1)}s)!!`;let Z=!!J.momGrabbed;if(G0("mom-grab-banner").classList.toggle("hidden",!Z),G0("btn-mom-freeze").classList.toggle("hidden",!J.canFreezeTime),!J.hasNest)G0("btn-nest-icon").textContent="\uD83E\uDEBA",G0("btn-nest-label").textContent="Build Nest";else if(J.nearNest)G0("btn-nest-icon").textContent="\uD83D\uDC23",G0("btn-nest-label").textContent=`Have Baby (${J.babyCount}/5)`;else G0("btn-nest-icon").textContent="\uD83E\uDEBA",G0("btn-nest-label").textContent="Move Nest";G0("touch-jump-icon").textContent=J.spec.canFly?"\uD83E\uDEBD":"⬆️",G0("touch-jump-label").textContent=J.spec.canFly?"Hold Fly":"Jump";let $=G0("hud-status-pill");if(Z)$.textContent=J.canFreezeTime?"\uD83D\uDC69 GRABBED BY MOM (Press T to Freeze Time!)":"\uD83D\uDC69 GRABBED BY MOM (Cannot Get Out!)",$.className="status-pill danger";else if(J.isRagdoll)$.textContent=`\uD83D\uDCAB RAGDOLL (Waking up in ${Math.max(0,J.ragdollTimer||0).toFixed(1)}s)`,$.className="status-pill danger";else if(K)$.textContent=`⏱️ TIME FROZEN (${J.timeStopTimer.toFixed(1)}s)`,$.className="status-pill aqua";else if(J.isBurrowed)$.textContent="\uD83D\uDD73️ UNDERGROUND (Stay as long as you want)",$.className="status-pill earth";else if(J.isUnderwater)$.textContent="\uD83C\uDF0A UNDERWATER (Breathing Underwater)",$.className="status-pill aqua";else if(J.isCrouching)$.textContent="\uD83E\uDD2B CROUCHING (Hidden — Won't Be Seen or Captured!)",$.className="status-pill stealth";else if(J.isFlying)$.textContent="\uD83E\uDEBD FLYING HIGH",$.className="status-pill sky";else if(J.sanctuaryUnlocked)$.textContent="✨ FREEDOM SANCTUARY OPEN (Wildlands NW)",$.className="status-pill gold";else $.textContent="\uD83D\uDC3E ESCAPING",$.className="status-pill";G0("btn-attack-cd").textContent=J.attackCd>0?`${J.attackCd.toFixed(1)}s`:"F",G0("btn-special-cd").textContent=J.specialCd>0?`${J.specialCd.toFixed(1)}s`:"E",G0("btn-freeze-time-cd").textContent=J.timeFreezeCd>0?`${J.timeFreezeCd.toFixed(1)}s`:"T",G0("btn-freeze-time").classList.toggle("active-toggle",K),G0("btn-crouch-label").textContent=J.isCrouching?"Stand Up":"Crouch",G0("btn-crouch").classList.toggle("active-toggle",!!J.isCrouching),G0("btn-burrow-label").textContent=J.isBurrowed?"Surface Up":"Burrow",G0("btn-burrow").classList.toggle("active-toggle",J.isBurrowed),G0("btn-dive-label").textContent=J.isUnderwater?"Surface":"Dive Underwater",G0("btn-dive").classList.toggle("active-toggle",J.isUnderwater)}}),NN=G0("animal-grid"),EN=G0("pack-recruit-grid");for(let J of e6){let Q=document.createElement("button");Q.className=`animal-card${J.id===G8.selectedAnimalId?" active":""}${J.isModAnimal?" mod-card":""}`,Q.dataset.id=J.id,Q.innerHTML=`
    <span class="card-icon">${J.icon}</span>
    <span class="card-name">${J.name}</span>
    <span class="card-tag">${J.tag}</span>
  `,Q.addEventListener("click",()=>G8.setAnimal(J.id)),NN.appendChild(Q);let K=document.createElement("button");K.className="pack-recruit-btn",K.innerHTML=`<span>${J.icon}</span><span>${J.name}</span>`,K.addEventListener("click",()=>G8.inviteSpeciesToPack(J.id)),EN.appendChild(K)}G0("btn-play").addEventListener("click",()=>G8.startGame());G0("btn-switch-animal").addEventListener("click",()=>G8.returnToSelect());G0("btn-attack").addEventListener("click",()=>G8.triggerAttack());G0("btn-special").addEventListener("click",()=>G8.triggerSpecial());G0("btn-freeze-time").addEventListener("click",()=>G8.triggerTimeStop());G0("btn-mom-freeze").addEventListener("click",()=>G8.triggerTimeStop());G0("btn-mom-restart").addEventListener("click",()=>G8.startGame());G0("btn-crouch").addEventListener("click",()=>G8.toggleCrouch());G0("btn-burrow").addEventListener("click",()=>G8.toggleBurrow());G0("btn-dive").addEventListener("click",()=>G8.toggleUnderwaterDive());G0("btn-nest").addEventListener("click",()=>G8.buildOrHatchNest());G0("btn-pack").addEventListener("click",()=>G8.togglePackModal(!0));G0("btn-close-pack").addEventListener("click",()=>G8.togglePackModal(!1));G0("btn-start-pack").addEventListener("click",()=>G8.startPack(G0("pack-name-input").value));G0("btn-invite-nearby").addEventListener("click",()=>G8.inviteNearbyToPack());G0("btn-conquer-zone").addEventListener("click",()=>G8.conquerCurrentZone());G0("btn-map").addEventListener("click",()=>G8.toggleMap(!0,"world"));G0("minimap-wrap").addEventListener("click",()=>G8.toggleMap(!0,"world"));G0("btn-close-map").addEventListener("click",()=>G8.toggleMap(!1));G0("tab-world-map").addEventListener("click",()=>G8.toggleMap(!0,"world"));G0("tab-house-map").addEventListener("click",()=>G8.toggleMap(!0,"house"));G0("btn-server-switch").addEventListener("click",()=>{let J=G8.activeServer==="city"?"wildlands":"city";G8.switchServer(J)});G0("btn-ham-time").addEventListener("click",()=>G8.triggerTimeStop());G0("btn-ham-fire").addEventListener("click",()=>G8.triggerHamsterFire());G0("btn-ham-water").addEventListener("click",()=>G8.triggerHamsterWater());G0("btn-ham-freeze").addEventListener("click",()=>G8.triggerHamsterFreeze());G0("btn-time-toggle").addEventListener("click",()=>{G8.toggleTimeOfDay(),X$("\uD83C\uDF17 Switched Day / Night phase!","info")});var M7=!0;G0("btn-touch-toggle").addEventListener("click",()=>{M7=!M7,G0("touch-joystick-wrap").classList.toggle("hidden",!M7),G0("touch-right-pad").classList.toggle("hidden",!M7),X$(M7?"\uD83D\uDCF1 Touchscreen controls enabled!":"⌨️ Touchscreen joystick hidden.","info")});G0("btn-mute").addEventListener("click",()=>{let J=M8.toggleMute();G0("btn-mute").textContent=J?"\uD83D\uDD07":"\uD83D\uDD0A"});var q$=(J,Q,K)=>{J.addEventListener("pointerdown",(Z)=>{Z.preventDefault(),Q()}),J.addEventListener("pointerup",K),J.addEventListener("pointercancel",K),J.addEventListener("pointerleave",K)};q$(G0("btn-fly-up"),()=>{G8.holdFlyUp=!0},()=>{G8.holdFlyUp=!1});q$(G0("btn-fly-down"),()=>{G8.holdFlyDown=!0},()=>{G8.holdFlyDown=!1});q$(G0("btn-touch-jump"),()=>{if(G8.triggerJump(),G8.spec.canFly)G8.holdFlyUp=!0},()=>{G8.holdFlyUp=!1});var xJ=G0("touch-joystick-base"),YY=G0("touch-joystick-knob"),rQ=null,C7=42;function XY(J,Q){let K=xJ.getBoundingClientRect(),Z=K.left+K.width/2,$=K.top+K.height/2,W=J-Z,Y=Q-$,U=Math.hypot(W,Y);if(U>C7)W=W/U*C7,Y=Y/U*C7;YY.style.transform=`translate(${W}px, ${Y}px)`,G8.joyX=W/C7,G8.joyY=Y/C7}function qY(){rQ=null,YY.style.transform="translate(0px, 0px)",G8.joyX=0,G8.joyY=0}xJ.addEventListener("pointerdown",(J)=>{J.preventDefault(),rQ=J.pointerId,xJ.setPointerCapture(J.pointerId),XY(J.clientX,J.clientY)});xJ.addEventListener("pointermove",(J)=>{if(J.pointerId!==rQ)return;J.preventDefault(),XY(J.clientX,J.clientY)});xJ.addEventListener("pointerup",(J)=>{if(J.pointerId!==rQ)return;qY()});xJ.addEventListener("pointercancel",qY);G0("btn-freeroam").addEventListener("click",()=>G8.continueFreeRoam());G0("btn-win-restart").addEventListener("click",()=>G8.returnToSelect());G0("btn-lose-retry").addEventListener("click",()=>G8.startGame());G0("btn-lose-switch").addEventListener("click",()=>G8.returnToSelect());UY(G8.spec);
