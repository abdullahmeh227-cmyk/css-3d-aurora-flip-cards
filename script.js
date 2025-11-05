// Accessible 3D flip interaction
(function(){
  const grid = document.getElementById('grid');
  const unflipAllBtn = document.getElementById('unflipAll');

  function unflipAll(except){
    document.querySelectorAll('.card.is-flipped').forEach(card => {
      if (except && card === except) return;
      card.classList.remove('is-flipped');
      const btn = card.querySelector('.flip-btn');
      if(btn) btn.setAttribute('aria-expanded','false');
    });
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.flip-btn');
    if(!btn) return;
    const card = e.target.closest('.card');
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    if(expanded){
      card.classList.remove('is-flipped');
      btn.setAttribute('aria-expanded','false');
    } else {
      unflipAll(card);
      card.classList.add('is-flipped');
      btn.setAttribute('aria-expanded','true');
      const back = card.querySelector('.card__face--back');
      back && back.setAttribute('tabindex','-1');
      back && back.focus({preventScroll:true});
    }
  });

  grid.addEventListener('keydown', (e) => {
    const inner = e.target.closest('.card__inner');
    if(!inner) return;
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      const card = inner.closest('.card');
      const flipped = card.classList.toggle('is-flipped');
      const btn = card.querySelector('.flip-btn');
      btn && btn.setAttribute('aria-expanded', flipped ? 'true' : 'false');
    }
    if(e.key === 'Escape'){
      const card = inner.closest('.card');
      card.classList.remove('is-flipped');
      const btn = card.querySelector('.flip-btn');
      btn && btn.setAttribute('aria-expanded','false');
      btn && btn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    const clickedInside = e.target.closest('.card');
    if(!clickedInside) unflipAll();
  });

  unflipAllBtn.addEventListener('click', ()=> unflipAll());
})();
