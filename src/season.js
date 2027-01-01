/* Seasonal touch for pawantripathi.com
   Winter Dec to Jan, Vasant Feb to Mar, Summer Apr to Jun, Monsoon Jul to Sep, Festive Oct to Nov.
   Preview any season with ?season=winter|spring|summer|monsoon|festive */
(function(){
  var qs=new URLSearchParams(location.search),q=qs.get('season');
  var now=new Date(),m=now.getMonth(),day=now.getDate();
  var byMonth=['winter','spring','spring','summer','summer','summer','monsoon','monsoon','monsoon','festive','festive','winter'];
  var S=(q&&/^(winter|spring|summer|monsoon|festive)$/.test(q))?q:byMonth[m];
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;

  function greet(){
    if(q)return {winter:'Happy New Year!',spring:'Happy Holi!',summer:'Aam season is here!',monsoon:'Chai and rain?',festive:'Happy Diwali!'}[S];
    if(S==='winter'){ if(m===11&&day>=20)return 'Merry Christmas!'; if(m===0&&day<=10)return 'Happy New Year!'; if(m===0&&day>=13&&day<=15)return 'Happy Makar Sankranti!'; return 'Stay warm!'; }
    if(S==='spring')return m===2?'Happy Holi!':'Happy Vasant!';
    if(S==='summer')return 'Aam season is here!';
    if(S==='monsoon')return 'Chai and rain?';
    return m===10&&day<=20?'Happy Diwali!':'Festive greetings!';
  }

  /* cute mascots, all original line art */
  var A={
  winter:'<svg viewBox="0 0 64 72"><g class="legs"><rect x="22" y="52" width="7" height="12" rx="3" fill="#b3262e"/><rect x="35" y="52" width="7" height="12" rx="3" fill="#b3262e"/><ellipse cx="25" cy="66" rx="6" ry="4" fill="#1d1d24"/><ellipse cx="39" cy="66" rx="6" ry="4" fill="#1d1d24"/></g><ellipse cx="32" cy="44" rx="17" ry="13" fill="#c8303a"/><rect x="15" y="44" width="34" height="5" fill="#1d1d24"/><rect x="29" y="43" width="7" height="7" rx="1" fill="#c9a24a"/><circle cx="14" cy="42" r="4.5" fill="#f3ead8"/><circle cx="50" cy="42" r="4.5" fill="#f3ead8"/><circle cx="32" cy="26" r="11" fill="#f6d3b3"/><path d="M20 27c0 12 6 17 12 17s12-5 12-17c-3 3-7 4-12 4s-9-1-12-4z" fill="#f7f1e6"/><circle cx="28" cy="25" r="1.6" fill="#2a2a33"/><circle cx="36" cy="25" r="1.6" fill="#2a2a33"/><circle cx="32" cy="29" r="2.2" fill="#e58c8c"/><path d="M19 21c2-10 9-14 17-13 6 1 10 5 12 11l-29 2z" fill="#c8303a"/><path d="M44 12c5 0 9 4 10 9" stroke="#c8303a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="55" cy="23" r="4" fill="#f7f1e6"/><rect x="18" y="19" width="29" height="5" rx="2.5" fill="#f7f1e6"/></svg>',
  spring:'<svg viewBox="0 0 64 72"><path class="tail" d="M32 50c-4 6 4 10 0 16" stroke="#e9d7a0" stroke-width="1.6" fill="none"/><g class="kite"><path d="M32 6l17 22-17 22-17-22z" fill="#f08a24"/><path d="M32 6l17 22H15z" fill="#e6457a"/><path d="M32 6v44M15 28h34" stroke="#fff4d6" stroke-width="1.2"/><circle cx="26" cy="31" r="1.8" fill="#2a2a33"/><circle cx="38" cy="31" r="1.8" fill="#2a2a33"/><path d="M28 36c2 2 6 2 8 0" stroke="#2a2a33" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="23" cy="35" r="2" fill="#ffb3c6" opacity=".8"/><circle cx="41" cy="35" r="2" fill="#ffb3c6" opacity=".8"/></g><path d="M28 60l4 3 4-3-4 6z" fill="#e6457a"/></svg>',
  summer:'<svg viewBox="0 0 64 72"><g class="legs"><path d="M26 56v9M38 56v9" stroke="#7a4b1e" stroke-width="3" stroke-linecap="round"/><ellipse cx="25" cy="66" rx="4" ry="2.5" fill="#7a4b1e"/><ellipse cx="39" cy="66" rx="4" ry="2.5" fill="#7a4b1e"/></g><path d="M32 14c14 0 20 12 20 24 0 12-9 20-20 20S12 52 12 40c0-13 7-26 20-26z" fill="#f7b733"/><path d="M14 44c3 8 10 14 18 14 8 0 15-5 18-12-7 4-27 5-36-2z" fill="#f08a24" opacity=".7"/><path d="M32 15c0-5 3-9 7-10" stroke="#5b3a16" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M36 9c6-6 15-5 17-2-3 5-11 7-17 2z" fill="#3e8e41"/><circle cx="26" cy="36" r="2" fill="#2a2a33"/><circle cx="38" cy="36" r="2" fill="#2a2a33"/><path d="M28 42c2 2.5 6 2.5 8 0" stroke="#2a2a33" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="21" cy="41" r="2.6" fill="#ff8f6b" opacity=".7"/><circle cx="43" cy="41" r="2.6" fill="#ff8f6b" opacity=".7"/></svg>',
  monsoon:'<svg viewBox="0 0 64 72"><g class="boat"><path d="M30 18v24" stroke="#5b3a16" stroke-width="2"/><path d="M12 20c2-11 34-11 36 0-4-3-8-3-12 0-4-3-8-3-12 0-4-3-8-3-12 0z" fill="#f7c948"/><path d="M8 48h48l-8 14H16z" fill="#f3ead8"/><path d="M20 48l12-12 12 12z" fill="#e8dcc2"/><circle cx="26" cy="54" r="1.8" fill="#2a2a33"/><circle cx="38" cy="54" r="1.8" fill="#2a2a33"/><path d="M29 58c2 1.6 4 1.6 6 0" stroke="#2a2a33" stroke-width="1.6" fill="none" stroke-linecap="round"/></g><path d="M4 66c6-3 10 3 16 0s10 3 16 0 10 3 16 0 8 2 8 2" stroke="#7fb3e0" stroke-width="2" fill="none"/></svg>',
  festive:'<svg viewBox="0 0 64 72"><path class="flame" d="M32 10c6 8 7 13 7 17a7 7 0 01-14 0c0-4 1-9 7-17z" fill="#ffb627"/><path class="flame" d="M32 18c3 4 3.5 7 3.5 9a3.5 3.5 0 01-7 0c0-2 .5-5 3.5-9z" fill="#fff1b8"/><path d="M8 38c4 0 8 2 24 2s20-2 24-2c-2 14-11 24-24 24S10 52 8 38z" fill="#c2552d"/><path d="M8 38c4 0 8 2 24 2s20-2 24-2c-1 3-10 6-24 6S9 41 8 38z" fill="#e07a3f"/><path d="M14 50h36" stroke="#c9a24a" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="26" cy="51" r="1.8" fill="#2a1a12"/><circle cx="38" cy="51" r="1.8" fill="#2a1a12"/><path d="M29 55c2 1.6 4 1.6 6 0" stroke="#2a1a12" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>'
  };

  var css=document.createElement('style');
  css.textContent=
  '.pt-mascot{position:absolute;right:max(12px,calc((100% - 1180px)/2 + 14px));bottom:-14px;width:46px;height:52px;z-index:11;cursor:pointer;background:none;border:0;padding:0;-webkit-tap-highlight-color:transparent}'+
  '.pt-mascot svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}'+
  '.pt-mascot .bub{position:absolute;right:0;top:calc(100% + 6px);white-space:nowrap;font:500 13px Jost,sans-serif;color:#0b1430;background:#e9d7a0;padding:6px 10px;border-radius:12px;opacity:0;transform:translateY(-4px);transition:.25s;pointer-events:none}'+
  '.pt-mascot .bub:before{content:"";position:absolute;right:16px;top:-5px;border:5px solid transparent;border-top:0;border-bottom-color:#e9d7a0}'+
  '.pt-mascot.say .bub{opacity:1;transform:none}'+
  '@media(min-width:621px){body.pt-has-mascot header nav{margin-right:58px}}'+
  '@media(max-width:620px){.pt-mascot{bottom:auto;top:12px;right:14px}}'+
  (still?'':
  '.pt-mascot .legs{transform-origin:32px 52px;animation:ptSwing 2.4s ease-in-out infinite}'+
  '.pt-mascot .kite{transform-origin:32px 50px;animation:ptSway 3s ease-in-out infinite}'+
  '.pt-mascot .tail{animation:ptSway 2s ease-in-out infinite;transform-origin:32px 50px}'+
  '.pt-mascot .boat{animation:ptBob 2.6s ease-in-out infinite}'+
  '.pt-mascot .flame{transform-origin:32px 30px;animation:ptFlick .9s ease-in-out infinite alternate}'+
  '@keyframes ptSwing{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}'+
  '@keyframes ptSway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}'+
  '@keyframes ptBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(2px) rotate(2deg)}}'+
  '@keyframes ptFlick{from{transform:scale(1,1)}to{transform:scale(.9,1.08)}}');
  document.head.appendChild(css);

  var h=document.querySelector('header');
  if(h){
    var b=document.createElement('button');
    b.className='pt-mascot';b.type='button';b.setAttribute('aria-label','Seasonal greeting');
    b.innerHTML=A[S]+'<span class="bub">'+greet()+'</span>';
    var t;b.addEventListener('click',function(){b.classList.add('say');clearTimeout(t);t=setTimeout(function(){b.classList.remove('say')},2600);});
    h.appendChild(b);document.body.classList.add('pt-has-mascot');
    if(!sessionStorage.getItem('ptGreeted')){setTimeout(function(){b.click();try{sessionStorage.setItem('ptGreeted','1')}catch(e){}},1400);}
  }

  /* gentle background effects */
  if(S==='summer'){
    var g=document.createElement('div');g.setAttribute('aria-hidden','true');
    g.style.cssText='position:fixed;top:-20vmax;right:-20vmax;width:60vmax;height:60vmax;border-radius:50%;pointer-events:none;z-index:0;background:radial-gradient(circle,rgba(247,183,51,.16),rgba(247,183,51,0) 65%)';
    document.body.appendChild(g);return;
  }
  if(still)return;
  var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
  c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5';
  document.body.appendChild(c);
  var x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),P=[];
  function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  size();addEventListener('resize',size);
  var small=W<600,R=Math.random;
  var cfg={winter:small?28:55,spring:small?12:22,monsoon:small?40:80,festive:small?14:26}[S];
  var petal=['rgba(255,179,198,','rgba(240,138,36,','rgba(233,215,160,'];
  function make(top){var p={x:R()*W,y:top?-10:R()*H,w:R()*6.28,o:.25+R()*.45};
    if(S==='winter'){p.r=.6+R()*1.8;p.s=.25+R()*.6;}
    if(S==='spring'){p.r=3+R()*3;p.s=.4+R()*.6;p.a=R()*6.28;p.c=petal[(R()*3)|0];}
    if(S==='monsoon'){p.l=8+R()*10;p.s=6+R()*4;p.o=.12+R()*.18;}
    if(S==='festive'){p.r=1+R()*2;p.s=.15+R()*.35;p.y=top?H+10:p.y;}
    return p;}
  for(var i=0;i<cfg;i++)P.push(make(false));
  function tick(){
    if(!document.hidden){
      x.clearRect(0,0,W,H);
      for(var i=0;i<P.length;i++){var p=P[i];p.w+=.012;
        if(S==='winter'){p.y+=p.s;p.x+=Math.sin(p.w)*.3;if(p.y>H+4)P[i]=make(true);
          x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fillStyle='rgba(243,234,216,'+p.o+')';x.fill();}
        else if(S==='spring'){p.y+=p.s;p.x+=Math.sin(p.w)*.7;p.a+=.02;if(p.y>H+8)P[i]=make(true);
          x.save();x.translate(p.x,p.y);x.rotate(p.a);x.beginPath();x.ellipse(0,0,p.r,p.r*.55,0,0,6.28);x.fillStyle=p.c+p.o+')';x.fill();x.restore();}
        else if(S==='monsoon'){p.y+=p.s;p.x-=p.s*.18;if(p.y>H+20)P[i]=make(true);
          x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+p.l*.18,p.y-p.l);x.strokeStyle='rgba(180,205,235,'+p.o+')';x.lineWidth=1;x.stroke();}
        else if(S==='festive'){p.y-=p.s;p.x+=Math.sin(p.w)*.25;if(p.y<-10)P[i]=make(true);
          var f=p.o*(.7+.3*Math.sin(p.w*6));x.beginPath();x.arc(p.x,p.y,p.r*3,0,6.28);x.fillStyle='rgba(255,182,39,'+f*.18+')';x.fill();
          x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fillStyle='rgba(255,214,120,'+f+')';x.fill();}
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
})();
