const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.textContent = open ? '×' : '☰';
  menu.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.textContent = '☰';
  menu.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Keep appointment dates from being selected in the past.
const dateField = document.querySelector('[name="date"]');
const today = new Date();
dateField.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];

// Service cards take visitors straight to the booking form with the service selected.
document.querySelectorAll('.services article a').forEach(link => {
  link.addEventListener('click', () => {
    const heading = link.closest('article').querySelector('h3').textContent.toLowerCase();
    const select = document.querySelector('[name="service"]');
    const match = [...select.options].find(option => option.textContent.toLowerCase().includes(heading.split(' ')[0]));
    if (match) select.value = match.value;
  });
});

// Product enquiry buttons open WhatsApp with the selected product name.
document.querySelectorAll('.products article button').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.closest('article').querySelector('h3').textContent;
    const message = `Hello Luxe & Luster! I would like to enquire about ${product}. Please share the available options and prices.`;
    window.open(`https://wa.me/254792769273?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
});

// Tap a gallery image to view it larger; close with the close button, backdrop or Escape.
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const closeLightbox = () => { lightbox.hidden = true; document.body.classList.remove('lightbox-open'); };
document.querySelectorAll('.gallerygrid img, .service-photo-grid img').forEach(img => {
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', `View larger image: ${img.alt}`);
  const show = () => { lightboxImage.src = img.src; lightboxImage.alt = img.alt; lightbox.hidden = false; document.body.classList.add('lightbox-open'); };
  img.addEventListener('click', show);
  img.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); show(); } });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

// Appointment requests are prepared in WhatsApp. The salon confirms the booking by replying.
document.getElementById('bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const details = Object.fromEntries(new FormData(form));
  const message = `Hello Luxe & Luster! I'd like to request an appointment.\nName: ${details.name}\nPhone: ${details.phone}\nEmail: ${details.email || 'Not provided'}\nService: ${details.service}\nDate: ${details.date}\nTime: ${details.time}\nNotes: ${details.notes || 'None'}`;
  document.getElementById('message').textContent = 'WhatsApp is opening with your request. Please press Send to submit it. Your appointment is confirmed once the salon replies.';
  window.open(`https://wa.me/254792769273?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
