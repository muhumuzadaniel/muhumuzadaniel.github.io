const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
  toggle.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Website enquiry - ' + data.get('service'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\\nPhone: ' + data.get('phone') +
    '\\nEmail: ' + data.get('email') + '\\nService: ' + data.get('service') +
    '\\nProject details: ' + data.get('message')
  );
  window.location.href = 'mailto:ancienttechcoltd@gmail.com?subject=' + subject + '&body=' + body;
});