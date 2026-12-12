document.documentElement.classList.add('js');
const menu=document.querySelector('.menu'), nav=document.getElementById('nav-links');
if(menu&&nav){function close(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){close();menu.focus()}})}
// Clear, accessible fallback when an existing image is unavailable.
for(const img of document.images){function fallback(){const parent=img.parentElement;if(parent.classList.contains('photo-slot')){parent.hidden=true;return}if(parent.classList.contains('media-missing'))return;parent.classList.add('media-missing');if(parent.classList.contains('brand'))return;const note=document.createElement('span');note.className='media-note';note.setAttribute('aria-hidden','true');note.textContent=(parent.classList.contains('section-logo')||parent.classList.contains('section-brand-panel'))?img.alt.replace(' logo',''):'HQ photograph temporarily unavailable';parent.append(note)}img.addEventListener('error',fallback);if(img.complete&&img.naturalWidth===0)fallback()}

// February 2027: retire the temporary timetable notice (UK winter time = UTC).
if(Date.now()>=Date.UTC(2027,1,1)){document.querySelectorAll("[data-january-times]").forEach(el=>el.remove())}

// Statcounter — optional page-view analytics; no request before permission.
(()=>{
 const key='lowmoor-analytics-v1', maxAge=180*24*60*60*1000;
 const settings=document.querySelector('[data-analytics-settings]');
 let preference=null, started=false;
 try { const saved=JSON.parse(localStorage.getItem(key)); if(saved && ['allow','deny'].includes(saved.choice) && Date.now()-saved.time<maxAge) preference=saved.choice; } catch(e){}
 const panel=document.createElement('section');panel.className='analytics-choice';panel.setAttribute('aria-label','Optional website analytics');panel.hidden=true;
 panel.innerHTML='<div class="wrap analytics-inner"><div><strong>Optional website analytics</strong><p>We use Statcounter to understand page views and improve our website. <a href="/privacy/">Privacy information</a></p></div><div class="analytics-actions"><button type="button" data-choice="allow">Allow analytics</button><button type="button" data-choice="deny">No thanks</button></div></div>';
 document.querySelector('.site-header').after(panel);
 function start(){if(started)return;started=true;
  window.sc_project=13182793;window.sc_invisible=1;window.sc_security="717ebac4";window.sc_client_storage="disabled";
  const script=document.createElement('script');script.src='https://www.statcounter.com/counter/counter.js';script.async=true;script.id='statcounter-tracker';document.head.append(script);
 }
 function choose(choice){const wasStarted=started;preference=choice;try{localStorage.setItem(key,JSON.stringify({choice,time:Date.now()}));}catch(e){}
 panel.hidden=true;if(choice==='allow')start();else if(wasStarted){window.location.reload();return;}
 if(settings)settings.focus({preventScroll:true});}
 panel.addEventListener('click',e=>{const choice=e.target.closest('[data-choice]');if(choice)choose(choice.dataset.choice);});
 if(settings){settings.hidden=false;settings.addEventListener('click',()=>{panel.hidden=false;panel.scrollIntoView({block:'nearest',behavior:'auto'});panel.querySelector('button').focus({preventScroll:true});});}
 if(preference==='allow')start();else if(preference===null)panel.hidden=false;
})();
