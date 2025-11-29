function showSection(id, el) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');

  setTimeout(() => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  }, 60);
}

window.addEventListener('DOMContentLoaded', () => {
  showSection('client', document.getElementById('link-client'));
});
