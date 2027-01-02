/* Table readings stay exact and static; original card count-up remains intact. */
(() => {
  // Carry the selected case into the existing contact form without submitting anything.
  const key=new URLSearchParams(location.search).get('case'), field=document.querySelector('#contact-message');
  const names={'alhashmyahh':'Al Hashmiyah','bedaya-health':'Bedaya Health','botsmsg':'Botsmsg','dr-kareem-shilwa':'Dr. Kareem Shilwa','rekaz-soft':'Rekaz Soft','right-nutritions':'Right Nutritions','sls-worldwide':'SLS Worldwide','souq-used-furniture':'Souq Used Furniture'};
  if(field && names[key] && !field.value)field.value=document.documentElement.lang==='ar'?'أود التحدث معك بشأن دراسة حالة '+names[key]+'. ':'I would like to discuss the '+names[key]+' case study. ';
})();
/* Chaty-inspired launcher, preserving the original contact destinations. */
(() => {
 const widget=document.querySelector('.review-chat-widget');if(!widget)return;
 const toggle=widget.querySelector('.review-chat-toggle'),menu=widget.querySelector('.review-chat-channels');
 function setOpen(open){toggle.setAttribute('aria-expanded',String(open));menu.hidden=!open;}
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 widget.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){event.preventDefault();setOpen(false);toggle.focus();}});
 document.addEventListener('click',event=>{if(!widget.contains(event.target))setOpen(false);});
 menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setOpen(false)));
})();

/* Review v3: an independent, scroll-aware return control. */
(() => {
 const button=document.querySelector('.review-back-to-top');if(!button)return;
 const sync=()=>{button.hidden=window.scrollY<480};
 addEventListener('scroll',sync,{passive:true});sync();
 button.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
})();
/* Selected work on About: native scrolling, responsive slides, keyboard, autoplay and pause. */
(() => {
 const carousel=document.querySelector('.review-about-carousel');if(!carousel)return;
 const track=carousel.querySelector('.about-work'),cards=[...track.querySelectorAll(':scope > article')],prev=carousel.querySelector('[data-about-prev]'),next=carousel.querySelector('[data-about-next]'),play=carousel.querySelector('[data-about-play]'),dots=carousel.querySelector('.review-about-dots'),status=carousel.querySelector('.review-about-status');
 const ar=document.documentElement.lang==='ar',reduced=matchMedia('(prefers-reduced-motion: reduce)'),rtl=getComputedStyle(track).direction==='rtl';
 let active=0,maxIndex=0,playing=!reduced.matches,visible=false,pausedHover=false,pausedFocus=false,timer,settle;
 const max=()=>Math.max(0,track.scrollWidth-track.clientWidth);
 const pos=()=>Math.abs(track.scrollLeft);
 const offset=i=>Math.min(max(),Math.abs(cards[i].offsetLeft-cards[0].offsetLeft));
 const update=()=>{const x=pos();active=Array.from({length:maxIndex+1},(_,i)=>i).reduce((a,b)=>Math.abs(offset(b)-x)<Math.abs(offset(a)-x)?b:a,0);prev.disabled=active===0;next.disabled=active===maxIndex;[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));};
 function go(i,announce=true){i=Math.max(0,Math.min(maxIndex,i));track.scrollTo({left:(rtl?-1:1)*offset(i),behavior:reduced.matches?'instant':'smooth'});if(announce)status.textContent=ar?'عرض العمل '+(i+1)+' من '+(maxIndex+1):'Showing work '+(i+1)+' of '+(maxIndex+1);}
 function configure(){maxIndex=0;while(maxIndex<cards.length-1 && offset(maxIndex)<max()-2)maxIndex++;if(dots.children.length!==maxIndex+1){dots.replaceChildren();for(let i=0;i<=maxIndex;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',(ar?'عرض العمل ':'Show work ')+(i+1));b.setAttribute('aria-controls',track.id);b.addEventListener('click',()=>go(i));dots.append(b)}}update();}
 function start(){clearInterval(timer);play.textContent=playing?play.dataset.pause:play.dataset.play;if(playing&&visible&&!pausedHover&&!pausedFocus&&!document.hidden&&!reduced.matches)timer=setInterval(()=>go(active===maxIndex?0:active+1,false),6000)}
 prev.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));play.addEventListener('click',()=>{playing=!playing;start()});
 track.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(update,100)},{passive:true});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(active+((e.key==='ArrowRight')!==rtl?1:-1))}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:maxIndex)}});
 carousel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){pausedHover=true;start()}});carousel.addEventListener('pointerleave',()=>{pausedHover=false;start()});carousel.addEventListener('focusin',()=>{pausedFocus=true;start()});carousel.addEventListener('focusout',()=>{setTimeout(()=>{pausedFocus=carousel.contains(document.activeElement);start()},0)});
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;start()},{threshold:.25}).observe(carousel);
 new ResizeObserver(configure).observe(track);document.addEventListener('visibilitychange',start);reduced.addEventListener('change',()=>{if(reduced.matches)playing=false;start()});configure();start();
})();
/* Production candidate form: native approved POST, validation only, no simulated success. */
(() => {
 const form=document.querySelector('[data-review-production-form]');if(!form)return;
 const ar=document.documentElement.lang==='ar',fields=[...form.querySelectorAll('input:not([type=hidden]):not([name=_honey]),textarea')],submit=form.querySelector('button[type=submit]'),status=form.querySelector('.review-form-status'),original=submit.innerHTML;
 function validate(e){const error=document.getElementById(e.id+'-review-error');let message='';
  if(e.validity.valueMissing)message=ar?'يرجى إكمال هذا الحقل.':'Please complete this field.';
  else if(e.validity.typeMismatch)message=e.type==='email'?(ar?'يرجى إدخال بريد إلكتروني صحيح.':'Enter a valid email address.'):(ar?'يرجى إدخال رابط صحيح.':'Enter a valid website URL.');
  else if(e.validity.tooShort||(e.minLength>0&&e.value.length>0&&e.value.length<e.minLength))message=ar?'يرجى كتابة 20 حرفًا على الأقل.':'Enter at least 20 characters.';
  else if(!e.validity.valid)message=ar?'يرجى مراجعة هذا الحقل.':'Please check this field.';
  e.setAttribute('aria-invalid',String(!!message));error.hidden=!message;error.textContent=message;return !message;
 }
 fields.forEach(e=>{const error=document.createElement('span');error.id=e.id+'-review-error';error.className='review-field-error';error.hidden=true;error.setAttribute('aria-live','polite');e.after(error);e.setAttribute('aria-describedby',error.id);e.addEventListener('blur',()=>validate(e));e.addEventListener('input',()=>{if(e.getAttribute('aria-invalid')==='true')validate(e);status.hidden=true})});
 form.addEventListener('submit',e=>{
  if(form.getAttribute('aria-busy')==='true'){e.preventDefault();return}
  const invalid=fields.filter(x=>!validate(x));
  if(invalid.length){e.preventDefault();invalid[0].focus();return;}
  form.setAttribute('aria-busy','true');submit.disabled=true;submit.textContent=ar?'جاري الإرسال…':'Sending…';status.hidden=true;
  // The native approved POST and existing external confirmation page determine real success.
 });
 addEventListener('pageshow',()=>{form.removeAttribute('aria-busy');submit.disabled=false;submit.innerHTML=original;});

})();

/* One open FAQ answer per panel, including browsers without native details grouping. */
document.querySelectorAll('.faq').forEach(panel=>{
 const items=[...panel.querySelectorAll('details')];
 items.forEach(item=>item.addEventListener('toggle',()=>{if(item.open)items.forEach(other=>{if(other!==item)other.open=false})}));
});
/* Evidence opens at its natural aspect ratio, with optional explicit zoom. */
document.querySelectorAll('dialog.image-dialog').forEach(dialog=>{
 const toggle=dialog.querySelector('.review-zoom-toggle'),viewport=dialog.querySelector('.zoom-scroll');if(!toggle||!viewport)return;
 function setZoom(on){viewport.classList.toggle('is-zoomed',on);toggle.setAttribute('aria-pressed',String(on));toggle.textContent=on?toggle.dataset.fit:toggle.dataset.zoom;viewport.scrollTo({left:0,top:0,behavior:'instant'})}
 toggle.addEventListener('click',()=>setZoom(toggle.getAttribute('aria-pressed')!=='true'));
 dialog.addEventListener('close',()=>setZoom(false));
 new MutationObserver(()=>{if(dialog.open)setZoom(false)}).observe(dialog,{attributes:true,attributeFilter:['open']});
});
