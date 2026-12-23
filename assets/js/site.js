
var menuBtn=document.querySelector('.menu-btn'),mainNav=document.querySelector('.main-nav');
if(menuBtn&&mainNav){menuBtn.addEventListener('click',function(){var open=mainNav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open?'true':'false');});}
document.querySelectorAll('.carousel-section').forEach(function(section){
  var cards=[].slice.call(section.querySelectorAll('.ring-card')),dots=[].slice.call(section.querySelectorAll('.dot')),index=0,timer=null,startX=null;
  function offset(i){var d=i-index,n=cards.length;if(d>n/2)d-=n;if(d<-n/2)d+=n;return d;}
  function render(){cards.forEach(function(card,i){var p=offset(i),a=Math.abs(p),x=p*(window.innerWidth<760?60:76);
    card.style.transform='translateX('+x+'%) rotateY('+(-p*30)+'deg) translateZ('+(-a*150)+'px) scale('+(1-a*.06)+')';
    card.style.zIndex=String(20-a);card.style.opacity=a===2?'.45':'1';card.style.filter=a?'brightness(.78) saturate(.88)':'none';
    card.classList.toggle('is-active',p===0);});dots.forEach(function(d,i){d.classList.toggle('active',i===index);});
    var cap=section.querySelector('.ring-caption'),act=cards[index];
    if(cap&&act){cap.querySelector('small').textContent=act.dataset.tag;cap.querySelector('h3').textContent=act.dataset.title;cap.querySelector('p').textContent=act.dataset.desc;cap.querySelector('span').textContent=act.dataset.meta;}}
  function go(i){index=(i+cards.length)%cards.length;render();}
  function play(){stop();timer=setInterval(function(){go(index+1);},4500);}function stop(){if(timer)clearInterval(timer);timer=null;}
  section.querySelector('.prev').addEventListener('click',function(){go(index-1);play();});
  section.querySelector('.next').addEventListener('click',function(){go(index+1);play();});
  dots.forEach(function(d){d.addEventListener('click',function(){go(+d.dataset.go);play();});});
  cards.forEach(function(card){card.addEventListener('click',function(e){if(offset(+card.dataset.i)!==0){e.preventDefault();go(+card.dataset.i);play();}});});
  var vp=section.querySelector('.ring-viewport');
  vp.addEventListener('pointerdown',function(e){startX=e.clientX;stop();});
  vp.addEventListener('pointerup',function(e){if(startX===null)return;var dx=e.clientX-startX;if(Math.abs(dx)>42)go(index+(dx<0?1:-1));startX=null;play();});
  section.addEventListener('mouseenter',stop);section.addEventListener('mouseleave',play);
  section.addEventListener('focusin',stop);section.addEventListener('focusout',play);
  window.addEventListener('resize',render);render();play();
});
