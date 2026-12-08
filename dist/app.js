"use strict";
const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('#menu');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu');menu.classList.remove('open');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');menu.classList.toggle('open',open);});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeMenu();}});
document.querySelectorAll('[data-whatsapp]').forEach(link=>{const message=link.dataset.message||'Olá, Sonia. Conheci seu site e gostaria de saber mais sobre o atendimento psicológico online.';link.href='https://wa.me/5561999822430?text='+encodeURIComponent(message);});
document.querySelector('#year').textContent=new Date().getFullYear();
const privacyDialog=document.querySelector('#privacy-dialog');
document.querySelector('[data-open-privacy]').addEventListener('click',()=>privacyDialog.showModal());
document.querySelector('.dialog-close').addEventListener('click',()=>privacyDialog.close());
privacyDialog.addEventListener('click',event=>{if(event.target===privacyDialog){const bounds=privacyDialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)privacyDialog.close();}});

/* Progressive enhancement: entrances, copper linework and restrained depth. */
(()=>{
  const root=document.documentElement;
  const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointerPreference=window.matchMedia('(hover: hover) and (pointer: fine)');
  let reduced=motionPreference.matches;

  document.querySelectorAll('main h1,main h2').forEach(title=>{
    title.setAttribute('aria-label',title.innerText.replace(/\s+/g,' ').trim());
    let index=0;
    const split=node=>{
      [...node.childNodes].forEach(child=>{
        if(child.nodeType===Node.TEXT_NODE){
          const fragment=document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part=>{
            if(!part)return;
            if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));return;}
            const word=document.createElement('span');
            word.className='title-word';word.setAttribute('aria-hidden','true');
            const inner=document.createElement('span');inner.textContent=part;
            inner.style.setProperty('--word-index',Math.min(index++,12));
            word.append(inner);fragment.append(word);
          });
          child.replaceWith(fragment);
        }else if(child.nodeType===Node.ELEMENT_NODE&&child.tagName!=='BR')split(child);
      });
    };
    split(title);
    title.querySelectorAll('br').forEach(br=>br.setAttribute('aria-hidden','true'));
  });

  document.querySelectorAll('.orbit').forEach(orbit=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','orbit-line');svg.setAttribute('viewBox','0 0 100 100');
    svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
    const ellipse=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
    for(const [name,value] of Object.entries({cx:50,cy:50,rx:49,ry:49,pathLength:1}))ellipse.setAttribute(name,value);
    svg.append(ellipse);orbit.append(svg);
  });

  const targets=[...document.querySelectorAll('.hero-copy,.hero-visual,.recognition-copy,.recognition-visual,.section-heading,.steps article,.support-card,.approach-layout>div,.about-visual,.about-copy,.online-copy,.online-details>div,.faq details,.contact-visual,.contact-copy,.footer-top,.topic-copy,.topic-scene')];
  targets.forEach(target=>target.dataset.reveal=target.matches('.hero-visual,.recognition-visual,.about-visual,.contact-visual')?'portrait':'up');
  document.querySelectorAll('.steps,.support-grid,.online-details,.faq-list').forEach(group=>{
    [...group.children].forEach((child,index)=>child.style.setProperty('--reveal-delay',`${Math.min(index,3)*.075}s`));
  });
  let observer;
  if(!reduced&&'IntersectionObserver'in window){
    observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
    },{threshold:.08,rootMargin:'0px 0px -18px 0px'});
    root.classList.add('motion-ready');
    targets.forEach(target=>observer.observe(target));
  }else{
    targets.forEach(target=>target.classList.add('is-visible'));
    root.classList.add('motion-ready');
  }
  // Keyboard users always see an element before focus arrives in it.
  document.addEventListener('focusin',event=>{
    const target=event.target.closest('[data-reveal]');
    if(target){target.classList.add('is-visible');observer?.unobserve(target);}
  });

  const header=document.querySelector('.header');
  const progress=document.querySelector('.reading-progress');
  const ribbon=document.querySelector('.word-ribbon');
  let scheduled=false;
  function updateScroll(){
    scheduled=false;
    const y=window.scrollY;
    const distance=Math.max(root.scrollHeight-window.innerHeight,1);
    progress.style.transform=`scaleX(${Math.min(y/distance,1)})`;
    header.classList.toggle('is-scrolled',y>24);
    if(!reduced&&pointerPreference.matches)ribbon.style.setProperty('--ribbon-x',`${-Math.min(y*.018,45)}px`);
  }
  function scheduleScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}}
  window.addEventListener('scroll',scheduleScroll,{passive:true});
  window.addEventListener('resize',scheduleScroll,{passive:true});
  if('ResizeObserver'in window)new ResizeObserver(scheduleScroll).observe(document.body);
  updateScroll();

  const navLinks=[...document.querySelectorAll('#menu a[href^="#"]')];
  if('IntersectionObserver'in window){
    const activeSections=new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting);
      if(!visible.length)return;
      const id=visible[visible.length-1].target.id;
      navLinks.forEach(link=>{if(link.hash===`#${id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    },{rootMargin:'-15% 0px -55% 0px',threshold:0});
    document.querySelectorAll('section[id]').forEach(section=>activeSections.observe(section));
  }

  // The hover light is decorative and never needed to discover or use a control.
  document.querySelectorAll('.steps article,.support-card').forEach(card=>{
    let bounds,frame,pointer;
    card.addEventListener('pointerenter',()=>{bounds=card.getBoundingClientRect();});
    card.addEventListener('pointermove',event=>{
      if(reduced||!pointerPreference.matches)return;
      pointer=event;
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=null;
        if(!bounds)return;
        card.style.setProperty('--light-x',`${pointer.clientX-bounds.left}px`);
        card.style.setProperty('--light-y',`${pointer.clientY-bounds.top}px`);
      });
    });
    card.addEventListener('pointerleave',()=>{if(frame)cancelAnimationFrame(frame);frame=null;bounds=null;});
  });
  const heroVisual=document.querySelector('.hero-visual');
  let photoBounds,photoFrame,photoPointer;
  heroVisual.addEventListener('pointerenter',()=>{photoBounds=heroVisual.getBoundingClientRect();});
  heroVisual.addEventListener('pointermove',event=>{
    if(reduced||!pointerPreference.matches)return;
    photoPointer=event;
    if(photoFrame)return;
    photoFrame=requestAnimationFrame(()=>{
      photoFrame=null;if(!photoBounds)return;
      const x=(photoPointer.clientX-photoBounds.left)/photoBounds.width-.5;
      const y=(photoPointer.clientY-photoBounds.top)/photoBounds.height-.5;
      heroVisual.style.setProperty('--photo-x',`${(x*8).toFixed(1)}px`);
      heroVisual.style.setProperty('--photo-y',`${(y*6).toFixed(1)}px`);
    });
  });
  function resetPhoto(){if(photoFrame)cancelAnimationFrame(photoFrame);photoFrame=null;photoBounds=null;heroVisual.style.setProperty('--photo-x','0px');heroVisual.style.setProperty('--photo-y','0px');}
  heroVisual.addEventListener('pointerleave',resetPhoto);
  motionPreference.addEventListener('change',event=>{
    reduced=event.matches;
    if(reduced){observer?.disconnect();targets.forEach(target=>target.classList.add('is-visible'));resetPhoto();ribbon.style.removeProperty('--ribbon-x');}
  });
})();
