/* Shared page behaviour for every Haus of Makers page. */
document.addEventListener('DOMContentLoaded', () => {
  // newsletter form in the footer: not connected to an email service yet
  const f = document.getElementById('news');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('nmsg').textContent = 'Thanks — signups aren’t connected yet, so nothing was sent.';
  });
});
