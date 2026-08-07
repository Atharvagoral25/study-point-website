  // Hero slider
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('#heroDots button');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let current = 0;
  let autoTimer;

  function goToSlide(i){
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }
  function startAuto(){ autoTimer = setInterval(() => goToSlide(current + 1), 3000); }
  function resetAuto(){ clearInterval(autoTimer); startAuto(); }

  dots.forEach(dot => {
    dot.addEventListener('click', () => { goToSlide(parseInt(dot.dataset.goto, 10)); resetAuto(); });
  });
  nextBtn.addEventListener('click', () => { goToSlide(current + 1); resetAuto(); });
  prevBtn.addEventListener('click', () => { goToSlide(current - 1); resetAuto(); });

  const heroSlider = document.getElementById('heroSlider');
  heroSlider.addEventListener('mouseenter', () => clearInterval(autoTimer));
  heroSlider.addEventListener('mouseleave', startAuto);
  startAuto();

  // Mobile nav toggle
  const burger = document.getElementById('burger');
  const navLinks = document.querySelector('.nav-links');
  burger.addEventListener('click', () => {
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '64px';
    navLinks.style.right = '24px';
    navLinks.style.background = '#fff';
    navLinks.style.border = '1px solid #E2E8F0';
    navLinks.style.borderRadius = '10px';
    navLinks.style.padding = '16px 22px';
    navLinks.style.gap = '14px';
    navLinks.style.boxShadow = '0 10px 30px rgba(15,23,42,0.12)';
  });

  // Contact form -> redirect to WhatsApp with prefilled enquiry
  const WHATSAPP_NUMBER = "919876543210"; // TODO: replace with your institute's WhatsApp number (country code + number, no + or spaces)

  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const classInterest = document.getElementById('classInterest').value.trim();
    const message = document.getElementById('message').value.trim();

    if(!name || !phone){
      note.textContent = "Please fill in your name and phone number first.";
      note.style.color = '#DC2626';
      note.style.fontWeight = '600';
      return;
    }

    let text = `Hi, I'm ${name} (${phone}).`;
    if(classInterest) text += ` I'm interested in: ${classInterest}.`;
    if(message) text += ` ${message}`;
    text += " I'd like to book a free demo class.";

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    note.textContent = "Opening WhatsApp...";
    note.style.color = '#16a34a';
    note.style.fontWeight = '600';

    window.open(waUrl, '_blank');
    form.reset();
  });
