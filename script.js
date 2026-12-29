const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰'}));
function closeModal(modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modal.querySelectorAll('video').forEach(v=>v.pause());document.body.classList.remove('no-scroll')}
document.querySelectorAll('[data-modal]').forEach(trigger=>trigger.addEventListener('click',()=>{const modal=document.getElementById(trigger.dataset.modal);if(!modal)return;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll')}));
document.querySelectorAll('.modal').forEach(modal=>{modal.querySelector('.modal-close')?.addEventListener('click',()=>closeModal(modal));modal.addEventListener('click',e=>{if(e.target===modal)closeModal(modal)})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal.open').forEach(closeModal)});

document.querySelectorAll('.recommendation-card-clickable').forEach(card=>{
  card.addEventListener('keydown',event=>{
    if(event.target!==card)return;
    if(event.key==='Enter'||event.key===' '){
      event.preventDefault();
      document.getElementById(card.dataset.modal)?.classList.add('open');
      const modal=document.getElementById(card.dataset.modal);
      modal?.setAttribute('aria-hidden','false');
      document.body.classList.add('no-scroll');
    }
  });
});
