document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. CUSTOM CURSOR WITH INERTIA =================
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  const speed = 0.15; // Speed multiplier for inertia (lower = smoother)

  // Track mouse coordinates
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate dot tracking
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Inertial follow animation loop for outline cursor circle
  function animateCursor() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    cursorX += dx * speed;
    cursorY += dy * speed;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states for cursor
  const hoverElements = document.querySelectorAll('a, button, input, textarea, .filter-btn, [data-modal], .swatch-circle, .hue-slider, .font-size-slider');
  
  hoverElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
      cursor.classList.add('cursor-hover');
      cursorDot.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursorDot.style.backgroundColor = 'var(--secondary)';
    });
    
    elem.addEventListener('mouseleave', () => {
      cursor.classList.remove('cursor-hover');
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorDot.style.backgroundColor = 'var(--primary)';
    });
  });


  // ================= 2. STICKY NAVBAR & SCROLL ACTIVE HIGHLIGHT (SCROLLSPY) =================
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // Add border background when scrolled
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Identify current active section
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });


  // ================= 3. MOBILE MENU TOGGLE =================
  const menuBtn = document.getElementById('menu-btn');
  const navList = document.querySelector('.nav-links');

  menuBtn.addEventListener('click', () => {
    if (navList.style.display === 'flex') {
      navList.style.display = 'none';
    } else {
      navList.style.display = 'flex';
      navList.style.flexDirection = 'column';
      navList.style.position = 'absolute';
      navList.style.top = '100%';
      navList.style.left = '0';
      navList.style.width = '100%';
      navList.style.background = 'var(--bg-color)';
      navList.style.padding = '20px';
      navList.style.borderBottom = '1px solid var(--card-border)';
    }
  });


  // ================= 4. FILTERABLE PROJECTS GRID =================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active states on buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        // Animation layout fade/scale transitions
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });


  // ================= 5. INTERACTIVE DESIGN SYSTEM PLAYGROUND =================
  const hueRange = document.getElementById('hue-range');
  const hueValDisplay = document.getElementById('hue-val');
  const fontRange = document.getElementById('font-range');
  const fontValDisplay = document.getElementById('font-val');
  const previewText = document.getElementById('preview-text');

  // Hue slider updates live CSS variables
  hueRange.addEventListener('input', (e) => {
    const val = e.target.value;
    hueValDisplay.textContent = val;
    document.documentElement.style.setProperty('--primary-h', val);
  });

  // Base font size slider adapts preview component text
  fontRange.addEventListener('input', (e) => {
    const val = e.target.value;
    fontValDisplay.textContent = val;
    previewText.style.fontSize = `${val}px`;
  });


  // ================= 6. CASE STUDY MODAL TRIGGERS =================
  const modalLinks = document.querySelectorAll('[data-modal]');
  const closeButtons = document.querySelectorAll('.modal-close-btn');
  const modalOverlays = document.querySelectorAll('.modal-overlay');

  modalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = link.getAttribute('data-modal');
      const targetModal = document.getElementById(modalId);
      
      if (targetModal) {
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
      }
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modalOverlays.forEach(overlay => {
        overlay.classList.remove('active');
      });
      document.body.style.overflow = ''; // Unlock background scroll
    });
  });

  // Close modal when clicking backdrop
  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });


  // ================= 7. INTERSECTION OBSERVER FOR SKILLS ANIMATION =================
  const skillsSection = document.getElementById('skills');
  const progressFills = document.querySelectorAll('.progress-fill');

  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Trigger fill bars width transitions
        progressFills.forEach(fill => {
          const progress = fill.getAttribute('data-progress');
          fill.style.width = progress;
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }


  // ================= 8. CONTACT FORM SIMULATOR =================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Set UI loading status
    submitBtn.textContent = 'Sending Message...';
    submitBtn.disabled = true;

    // Simulate database write
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      // Show beautiful toast feedback
      formStatus.textContent = `Thank you, ${document.getElementById('form-name').value}! Your message has been sent successfully. Sriram will get back to you shortly.`;
      formStatus.className = 'form-status success';
      
      // Reset form fields
      contactForm.reset();

      // Clear toast after 5 seconds
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
    }, 1500);
  });
});
