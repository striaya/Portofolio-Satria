function openTHR() {
  document.getElementById('thrModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeTHR(e) {
  if (!e || e.target === document.getElementById('thrModal')) {
    document.getElementById('thrModal').classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeTHR();
});
