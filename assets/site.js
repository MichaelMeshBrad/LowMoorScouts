document.documentElement.classList.add('js');
const menu=document.querySelector('.menu'), nav=document.getElementById('nav-links');
if(menu&&nav){function close(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){close();menu.focus()}})}
// Clear, accessible fallback when an existing image is unavailable.
for(const img of document.images){function fallback(){const parent=img.parentElement;if(parent.classList.contains('photo-slot')){parent.hidden=true;return}if(parent.classList.contains('media-missing'))return;parent.classList.add('media-missing');if(parent.classList.contains('brand'))return;const note=document.createElement('span');note.className='media-note';note.setAttribute('aria-hidden','true');note.textContent=(parent.classList.contains('section-logo')||parent.classList.contains('section-brand-panel'))?img.alt.replace(' logo',''):'HQ photograph temporarily unavailable';parent.append(note)}img.addEventListener('error',fallback);if(img.complete&&img.naturalWidth===0)fallback()}

// February 2027: retire the temporary timetable notice (UK winter time = UTC).
if(Date.now()>=Date.UTC(2027,1,1)){document.querySelectorAll("[data-january-times]").forEach(el=>el.remove())}
