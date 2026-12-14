import {boot} from '/assets/medal/medal.js';
function captions(){
  var j=document.getElementById('journey'); if(!j) return;
  var r=j.getBoundingClientRect();
  var p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)));
  var i=p<.34?0:p<.67?1:2;
  document.querySelectorAll('#journey .cap').forEach(function(c,k){c.classList.toggle('show',k===i)});
  document.querySelectorAll('#journey .rail s').forEach(function(c,k){c.classList.toggle('on',k===i)});
}
addEventListener('scroll',captions,{passive:true});addEventListener('resize',captions);
new MutationObserver(captions).observe(document.getElementById('app'),{childList:true});
captions();
function capable(){
  try{var c=document.createElement('canvas');if(!(c.getContext('webgl2')||c.getContext('webgl')))return false;}catch(e){return false}
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return false;
  if((navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2))return false;
  if(navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||'')))return false;
  return true;
}
var q=new URLSearchParams(location.search);
if(!capable()&&!q.has('force3d')){document.documentElement.classList.add('nogl')}
else{
  var go=function(){boot('/assets/medal/emblem.svg').catch(function(e){console.error(e);document.documentElement.classList.add('nogl')})};
  if(q.has('still'))go();else (document.readyState==='complete'?setTimeout(go,300):addEventListener('load',function(){setTimeout(go,300)},{once:true}));
}
