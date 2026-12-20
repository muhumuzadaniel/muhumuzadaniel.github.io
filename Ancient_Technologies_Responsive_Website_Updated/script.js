// Mobile navigation
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
  toggle.setAttribute(
    'aria-label',
    opened ? 'Close navigation' : 'Open navigation'
  );
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  });
});

// Automatic copyright year
document.getElementById('year').textContent =
  new Date().getFullYear();

// Company quotation enquiry form
document.getElementById('quote-form').addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  // Correct company email recipient
  const recipient = 'ancienttechcoltd@gmail.com';

  const subject = encodeURIComponent(
    'Website Enquiry - ' + data.get('service')
  );

  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\n' +
    'Phone: ' + data.get('phone') + '\n' +
    'Email: ' + data.get('email') + '\n' +
    'Service: ' + data.get('service') + '\n' +
    'Project Details: ' + data.get('message')
  );

  // Open email application with correct recipient
  window.location.href =
    'mailto:' + recipient +
    '?subject=' + subject +
    '&body=' + body;
});