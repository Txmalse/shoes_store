// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const burger = document.getElementById('burger');
  const nav = document.getElementById('navLinks');
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  if (burger) {
    burger.addEventListener('click', function(){
      if(nav.style.display === 'flex') nav.style.display = 'none';
      else nav.style.display = 'flex';
    });
  }
});

// Quick view (demo)
function openQuickView(btn){
  const card = btn.closest('.card');
  if (!card) return;
  const imgEl = card.querySelector('img');
  const titleEl = card.querySelector('.card-title');
  const priceEl = card.querySelector('.price');
  const img = imgEl ? imgEl.src : '';
  const title = titleEl ? titleEl.textContent : '';
  const price = priceEl ? priceEl.textContent : '';

  const qvImg = document.getElementById('qvImg');
  const qvTitle = document.getElementById('qvTitle');
  const qvPrice = document.querySelector('.price-large');
  if (qvImg) qvImg.src = img;
  if (qvTitle) qvTitle.textContent = title;
  if (qvPrice) qvPrice.textContent = price;

  const modal = document.getElementById('quickView');
  if (modal) modal.setAttribute('aria-hidden','false');
}

function closeQuickView(){
  const modal = document.getElementById('quickView');
  if (modal) modal.setAttribute('aria-hidden','true');
}

// Expose functions globally so inline onclick in HTML can access them
window.openQuickView = openQuickView;
window.closeQuickView = closeQuickView;
