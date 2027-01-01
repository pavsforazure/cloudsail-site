/* Monthly colour theme for pawantripathi.com
   Cycles through five palettes, one per month. Preview any with ?theme=midnight|sapphiregold|maroon|turquoise|sapphire */
(function(){
  var K=['bg','bg2','card','deep','mid1','mid2','mid3','gold','gold2','ink','mute'];
  var BASE=['#0b1430','#111d42','#0f1a3c','#050b1f','#0d1a40','#1a2a5e','#33407a','#c9a24a','#e9d7a0','#f3ead8','#bdb5a2'];
  var P={
    midnight:     BASE,
    sapphiregold: ['#0b296a','#11337e','#0e2f76','#051640','#082157','#1d4391','#3a5fae','#c9a24a','#e9d7a0','#f4efe3','#c3c9dc'],
    maroon:       ['#37090b','#4a1013','#430d10','#1f0405','#2c0709','#5c1a1d','#7a2e2e','#f2f1db','#f2f1db','#fbf9ee','#d6cfc0'],
    turquoise:    ['#021b1c','#06292a','#052425','#010f10','#031f20','#0c3a39','#1d5a55','#46cfb3','#9be6d4','#eaf7f3','#a9c7c0'],
    sapphire:     ['#0b296a','#11337e','#0e2f76','#051640','#082157','#1d4391','#3a5fae','#b4ccfd','#d6e3ff','#f2f6ff','#b9c6e4']
  };
  /* Jan to Dec */
  var CYCLE=['sapphiregold','midnight','maroon','turquoise','sapphire','sapphiregold','midnight','maroon','turquoise','sapphire','sapphiregold','midnight'];
  var q=new URLSearchParams(location.search).get('theme');
  var name=(q&&P[q])?q:CYCLE[new Date().getMonth()];
  window.ptTheme=name;
  if(name==='midnight')return;
  var T=P[name],r=document.documentElement.style;
  r.setProperty('--bg',T[0]);r.setProperty('--bg2',T[1]);r.setProperty('--card',T[2]);
  r.setProperty('--gold',T[7]);r.setProperty('--gold2',T[8]);r.setProperty('--ink',T[9]);r.setProperty('--mute',T[10]);
  function rgb(h){return parseInt(h.substr(1,2),16)+','+parseInt(h.substr(3,2),16)+','+parseInt(h.substr(5,2),16);}
  r.setProperty('--line','rgba('+rgb(T[7])+',.38)');
  /* extra shades used on some pages */
  var M={};
  for(var i=0;i<K.length;i++)M[BASE[i]]=T[i];
  M['#1c2b5e']=T[5];M['#141f47']=T[1];M['#0c1534']=T[0];M['#070e26']=T[3];M['#a8823a']=T[7];
  var RG=[[/rgba\(201,\s*162,\s*74,/g,'rgba('+rgb(T[7])+','],[/rgba\(11,\s*20,\s*48,/g,'rgba('+rgb(T[0])+',']];
  var HX=new RegExp(Object.keys(M).join('|'),'gi');
  function swap(s){if(!s)return s;s=s.replace(HX,function(m){return M[m.toLowerCase()]});for(var j=0;j<RG.length;j++)s=s.replace(RG[j][0],RG[j][1]);return s;}
  var A=['fill','stroke','stop-color','style'];
  function fix(root){
    if(root.nodeType!==1)return;
    var els=[root].concat([].slice.call(root.querySelectorAll('[fill],[stroke],[stop-color],[style],style')));
    for(var i=0;i<els.length;i++){var e=els[i];
      if(e.tagName==='STYLE'){var t=swap(e.textContent);if(t!==e.textContent)e.textContent=t;continue;}
      for(var j=0;j<A.length;j++){var v=e.getAttribute(A[j]);if(v){var n=swap(v);if(n!==v)e.setAttribute(A[j],n);}}
    }
  }
  function start(){
    fix(document.documentElement);
    new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(fix);});}).observe(document.documentElement,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
