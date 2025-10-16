// Switch sections
const links = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.getAttribute('data-section');
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(target).classList.add('active');
  });
});

// Read More toggle
const readButtons = document.querySelectorAll('.read-more');
readButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const info = btn.nextElementSibling;
    info.classList.toggle('show');
    btn.textContent = info.classList.contains('show') ? 'Hide Info' : 'Read More';
  });
});

// Prevent form reload
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Your message has been sent!');
    form.reset();
  });
}
