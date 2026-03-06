// mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const burger = document.getElementById('burger');
  const nav = document.getElementById('navLinks');
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  burger && burger.addEventListener('click', function(){
    if(nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });
});

// quick view (demo)
function openQuickView(btn){
  const card = btn.closest('.card');
  const img = card.querySelector('img').src;
  const title = card.querySelector('.card-title').textContent;
  const price = card.querySelector('.price').textContent;

  document.getElementById('qvImg').src = img;
  document.getElementById('qvTitle').textContent = title;
  document.querySelector('.price-large').textContent = price;

  const modal = document.getElementById('quickView');
  modal.setAttribute('aria-hidden','false');
}

function closeQuickView(){
  const modal = document.getElementById('quickView');
  modal.setAttribute('aria-hidden','true');
}
