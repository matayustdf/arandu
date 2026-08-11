document.addEventListener('DOMContentLoaded', () => {

  // --- CENTRALIZED BUSINESS DATA SYNC (data/business.js, data/services.js) ---
  // Populates any element in the DOM tagged with data-biz / data-biz-href
  // and data-service-id / data-service-field so business + services info
  // only ever needs to be edited in one place.

  function getBusinessField(field) {
    switch (field) {
      case 'name': return BUSINESS.name;
      case 'tagline': return BUSINESS.tagline;
      case 'address': return BUSINESS.address;
      case 'phone': return BUSINESS.phoneDisplay;
      case 'email': return BUSINESS.email;
      case 'hours-weekdays': return BUSINESS.hours.weekdays;
      case 'hours-saturday': return BUSINESS.hours.saturday;
      default: return null;
    }
  }

  function getBusinessHref(field) {
    switch (field) {
      case 'whatsapp':
        return buildWhatsappLink(`¡Hola ${BUSINESS.name}! Quisiera más información.`);
      case 'email':
        return `mailto:${BUSINESS.email}`;
      case 'instagram':
        return BUSINESS.instagram || '#';
      case 'facebook':
        return BUSINESS.facebook || '#';
      case 'maps':
        return BUSINESS.mapsUrl || '#';
      default:
        return null;
    }
  }

  function applyBusinessData() {
    document.querySelectorAll('[data-biz]').forEach(el => {
      const value = getBusinessField(el.getAttribute('data-biz'));
      if (value) el.textContent = value;
    });

    document.querySelectorAll('[data-biz-href]').forEach(el => {
      const href = getBusinessHref(el.getAttribute('data-biz-href'));
      if (href) el.setAttribute('href', href);
    });
  }

  function applyServiceCategoryData() {
    document.querySelectorAll('[data-service-id]').forEach(card => {
      const serviceId = card.getAttribute('data-service-id');
      const service = SERVICE_CATEGORIES.find(s => s.id === serviceId);
      if (!service) return;

      card.querySelectorAll('[data-service-field]').forEach(fieldEl => {
        const field = fieldEl.getAttribute('data-service-field');
        if (field === 'name') fieldEl.textContent = service.name;
        if (field === 'description') fieldEl.textContent = service.description;
        if (field === 'cta') fieldEl.textContent = service.ctaLabel;
      });
    });
  }

  applyBusinessData();
  applyServiceCategoryData();

  // --- HTML LANDMARK REFERENCES ---
  const mainElement = document.querySelector('main');
  const footerElement = document.querySelector('footer');
  const announcementBar = document.getElementById('announcement');

  // --- MOBILE NAVIGATION BAR ---
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = mobileNav.querySelectorAll('a');

  function toggleMobileMenu(open) {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    const shouldOpen = open !== undefined ? open : !isExpanded;

    if (shouldOpen) {
      menuBtn.setAttribute('aria-expanded', 'true');
      mobileNav.classList.add('open');
      mobileNav.removeAttribute('inert');
      // Set inert on background landmarks for focus trap
      mainElement.setAttribute('inert', '');
      footerElement.setAttribute('inert', '');
      if (announcementBar) announcementBar.setAttribute('inert', '');
      // Focus first link in mobile menu
      setTimeout(() => mobileNavLinks[0]?.focus(), 100);
    } else {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('inert', '');
      // Restore background landmark interactivity
      mainElement.removeAttribute('inert');
      footerElement.removeAttribute('inert');
      if (announcementBar) announcementBar.removeAttribute('inert');
      menuBtn.focus();
    }
  }

  menuBtn.addEventListener('click', () => toggleMobileMenu());

  // Close mobile nav on link click and scroll
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMobileMenu(false);
    });
  });

  // Close menu if pressing Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      toggleMobileMenu(false);
    }
  });

  // Scroll effect on Header shadow
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- BOOKING SYSTEM WIZARD MANAGER ---
  let currentStep = 1;
  const totalSteps = 3;
  const bookingForm = document.getElementById('booking-form');
  const steps = document.querySelectorAll('.booking-step');
  const stepIndicators = document.querySelectorAll('.step-indicator');

  function showStep(stepNum) {
    steps.forEach(step => {
      const isCurrent = parseInt(step.getAttribute('data-step')) === stepNum;
      if (isCurrent) {
        step.classList.remove('hidden');
      } else {
        step.classList.add('hidden');
      }
    });

    stepIndicators.forEach(ind => {
      const indStep = parseInt(ind.id.replace('step-ind-', ''));
      if (indStep === stepNum) {
        ind.classList.add('active');
      } else {
        ind.classList.remove('active');
      }
    });

    currentStep = stepNum;
    
    // Focus appropriate starting element for accessibility
    setTimeout(() => {
      if (stepNum === 1) {
        document.getElementById('booking-service').focus();
      } else if (stepNum === 2) {
        document.getElementById('calendar-month-year').focus();
      } else if (stepNum === 3) {
        document.getElementById('client-name').focus();
      }
    }, 100);
  }

  // --- STEP 1 LOGIC: SERVICE CATEGORIES & DYNAMIC POPULATION ---
  const categoryInputs = document.querySelectorAll('input[name="booking-category"]');
  const serviceSelect = document.getElementById('booking-service');

  function populateServices(category) {
    // Clear select options, leaving the default disabled one
    serviceSelect.innerHTML = '<option value="" disabled selected>Selecciona una opción</option>';

    const services = BOOKING_SERVICES[category] || [];
    services.forEach(service => {
      const option = document.createElement('option');
      option.value = service.id;
      option.textContent = service.name;
      serviceSelect.appendChild(option);
    });

    // Reset validations
    resetFieldError(serviceSelect);
  }

  // Initialize with the default checked category
  const checkedCategory = document.querySelector('input[name="booking-category"]:checked');
  if (checkedCategory) {
    populateServices(checkedCategory.value);
  }

  // Listen to category changes
  categoryInputs.forEach(input => {
    input.addEventListener('change', (e) => {
      populateServices(e.target.value);
    });
  });

  // Service cards quick links
  const serviceCardsCta = document.querySelectorAll('.service-cta');
  serviceCardsCta.forEach(cta => {
    cta.addEventListener('click', (e) => {
      const category = cta.getAttribute('data-category');
      const radioInput = document.getElementById(`cat-${category}`);
      if (radioInput) {
        radioInput.checked = true;
        populateServices(category);
        
        // Wait for page scroll to finish before focusing
        setTimeout(() => {
          serviceSelect.focus();
        }, 500);
      }
    });
  });

  // --- STEP 2 LOGIC: DYNAMIC CALENDAR GENERATION ---
  const calendarDaysContainer = document.getElementById('calendar-days');
  const calendarMonthYearLabel = document.getElementById('calendar-month-year');
  const prevMonthBtn = document.getElementById('prev-month');
  const nextMonthBtn = document.getElementById('next-month');
  
  const hiddenDateInput = document.getElementById('selected-date');
  const hiddenTimeInput = document.getElementById('selected-time');
  const timeSlotsContainer = document.getElementById('time-slots-container');

  let calendarDate = new Date(); // Represents current viewing calendar month
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);

  const monthsEs = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    // Set header label
    calendarMonthYearLabel.textContent = `${monthsEs[month]} ${year}`;
    calendarMonthYearLabel.setAttribute('aria-label', `Mostrando calendario de ${monthsEs[month]} de ${year}`);

    // Clear days
    calendarDaysContainer.innerHTML = '';

    // First day of the month
    const firstDay = new Date(year, month, 1).getDay();
    // Total days in the month
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Fill offset empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      const emptyDiv = document.createElement('div');
      calendarDaysContainer.appendChild(emptyDiv);
    }

    // Generate month days
    for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
      const currentDayDate = new Date(year, month, dayNum);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'calendar-day';
      button.textContent = dayNum;
      
      const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      button.setAttribute('data-date', dateString);
      button.setAttribute('aria-label', `${dayNum} de ${monthsEs[month]} de ${year}`);

      // Disable Sundays (as standard business rule - closed)
      const dayOfWeek = currentDayDate.getDay();
      if (dayOfWeek === 0) {
        button.disabled = true;
        button.setAttribute('aria-label', `${dayNum} de ${monthsEs[month]}, Domingo (Cerrado)`);
      }

      // Disable past days
      if (currentDayDate < todayDate) {
        button.disabled = true;
      }

      // Highlight today
      if (currentDayDate.getTime() === todayDate.getTime()) {
        button.classList.add('today');
        button.setAttribute('aria-label', `${dayNum} de ${monthsEs[month]} de ${year}, Hoy`);
      }

      // Restore active selection highlight if re-rendered
      if (hiddenDateInput.value === dateString) {
        button.classList.add('selected');
        button.setAttribute('aria-selected', 'true');
      }

      button.addEventListener('click', () => {
        // Toggle selected state
        document.querySelectorAll('.calendar-day').forEach(d => {
          d.classList.remove('selected');
          d.removeAttribute('aria-selected');
        });
        button.classList.add('selected');
        button.setAttribute('aria-selected', 'true');
        
        hiddenDateInput.value = dateString;
        resetFieldError(hiddenDateInput);
        
        // Populate timeslots for selected day
        populateTimeSlots(currentDayDate);
      });

      calendarDaysContainer.appendChild(button);
    }

    // Manage prev navigation state (cannot view past months)
    if (year === todayDate.getFullYear() && month === todayDate.getMonth()) {
      prevMonthBtn.disabled = true;
      prevMonthBtn.style.opacity = '0.3';
    } else {
      prevMonthBtn.disabled = false;
      prevMonthBtn.style.opacity = '1';
    }
  }

  // Nav buttons click listeners
  prevMonthBtn.addEventListener('click', () => {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
  });

  nextMonthBtn.addEventListener('click', () => {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
  });

  // Time slot generator helper (dynamic mockup)
  function populateTimeSlots(date) {
    timeSlotsContainer.innerHTML = '';
    hiddenTimeInput.value = ''; // Reset selected time

    const dayOfWeek = date.getDay();
    let slots = [];

    // Weekdays vs Saturday hours
    if (dayOfWeek === 6) { // Saturday (mornings only)
      slots = ['09:00', '10:00', '11:00', '12:00', '13:00'];
    } else { // Weekdays (Monday-Friday)
      slots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
    }

    // Render slots
    slots.forEach(slot => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'time-slot-btn';
      button.textContent = `${slot} hs`;
      button.setAttribute('aria-label', `${slot} horas`);

      // Mock random unavailable slots (e.g. 10:00 is taken, etc.)
      const isTaken = Math.random() < 0.2; // 20% chance of being booked
      if (isTaken) {
        button.disabled = true;
        button.setAttribute('aria-label', `${slot} horas (No disponible)`);
      }

      button.addEventListener('click', () => {
        document.querySelectorAll('.time-slot-btn').forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        
        hiddenTimeInput.value = slot;
        resetFieldError(hiddenTimeInput);
      });

      timeSlotsContainer.appendChild(button);
    });
  }

  // Initialize Calendar
  renderCalendar();

  // --- STEP VALIDATION LOGIC ---
  function validateStep(stepNum) {
    let isValid = true;

    if (stepNum === 1) {
      if (!serviceSelect.value) {
        showFieldError(serviceSelect);
        isValid = false;
      } else {
        resetFieldError(serviceSelect);
      }
    } 
    else if (stepNum === 2) {
      if (!hiddenDateInput.value) {
        showFieldError(hiddenDateInput);
        isValid = false;
      } else {
        resetFieldError(hiddenDateInput);
      }

      if (!hiddenTimeInput.value) {
        showFieldError(hiddenTimeInput);
        isValid = false;
      } else {
        resetFieldError(hiddenTimeInput);
      }
    } 
    else if (stepNum === 3) {
      const nameInput = document.getElementById('client-name');
      const emailInput = document.getElementById('client-email');
      const phoneInput = document.getElementById('client-phone');

      // Validate Name (regex: letter and spaces, min 3 chars)
      const namePattern = /^[\p{L}\.\- ]{3,100}$/u;
      if (!nameInput.value || !namePattern.test(nameInput.value.trim())) {
        showFieldError(nameInput);
        isValid = false;
      } else {
        resetFieldError(nameInput);
      }

      // Validate Email (native validity check)
      if (!emailInput.value || !emailInput.checkValidity()) {
        showFieldError(emailInput);
        isValid = false;
      } else {
        resetFieldError(emailInput);
      }

      // Validate Phone (at least 8 numbers/spaces/dashes)
      const phonePattern = /^[0-9\-\+ ]{8,25}$/;
      if (!phoneInput.value || !phonePattern.test(phoneInput.value.trim())) {
        showFieldError(phoneInput);
        isValid = false;
      } else {
        resetFieldError(phoneInput);
      }
    }

    return isValid;
  }

  function showFieldError(element) {
    const group = element.closest('.form-group');
    if (group) {
      group.classList.add('has-error');
      const errorSpan = group.querySelector('.error-msg');
      if (errorSpan) errorSpan.style.display = 'block';
    }
  }

  function resetFieldError(element) {
    const group = element.closest('.form-group');
    if (group) {
      group.classList.remove('has-error');
      const errorSpan = group.querySelector('.error-msg');
      if (errorSpan) errorSpan.style.display = 'none';
    }
  }

  // Real-time blur checks (Gestalt/UX Timing Matrix: Validate once done typing)
  const inputsToValidate = [
    serviceSelect,
    document.getElementById('client-name'),
    document.getElementById('client-email'),
    document.getElementById('client-phone')
  ];

  inputsToValidate.forEach(input => {
    input.addEventListener('blur', () => {
      // Validate on exit, but don't show error if field is empty (to avoid yelling on load)
      if (input.value.trim() !== '') {
        if (input === serviceSelect) {
          validateStep(1);
        } else {
          validateStep(3);
        }
      }
    });

    // UX Guidance: Clear errors immediately on typing/correcting
    input.addEventListener('input', () => {
      resetFieldError(input);
    });
  });

  // --- STEP NAVIGATION TRIGGER HANDLERS ---
  document.getElementById('btn-to-step2').addEventListener('click', () => {
    if (validateStep(1)) {
      showStep(2);
    }
  });

  document.getElementById('btn-back-to-step1').addEventListener('click', () => {
    showStep(1);
  });

  document.getElementById('btn-to-step3').addEventListener('click', () => {
    if (validateStep(2)) {
      showStep(3);
    }
  });

  document.getElementById('btn-back-to-step2').addEventListener('click', () => {
    showStep(2);
  });

  // --- DIALOG DICTATION & FORM SUBMISSION ---
  const confirmationDialog = document.getElementById('confirmation-dialog');
  const btnSendWhatsapp = document.getElementById('btn-send-whatsapp');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Intercept page reload

    if (validateStep(3)) {
      // Collect values
      const category = document.querySelector('input[name="booking-category"]:checked').value;
      const serviceId = serviceSelect.value;
      const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
      
      const dateVal = hiddenDateInput.value; // YYYY-MM-DD
      const timeVal = hiddenTimeInput.value; // HH:MM
      
      const specialistSelect = document.getElementById('booking-specialist');
      const specialistText = specialistSelect.options[specialistSelect.selectedIndex].text;

      const nameVal = document.getElementById('client-name').value.trim();
      const emailVal = document.getElementById('client-email').value.trim();
      const phoneVal = document.getElementById('client-phone').value.trim();
      const commentsVal = document.getElementById('client-comments').value.trim();

      // Format date beautifully
      const parsedDate = new Date(dateVal + 'T00:00:00');
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const formattedDate = parsedDate.toLocaleDateString('es-ES', options);

      // Generate random Reservation code
      const randomCode = 'AR-' + Math.floor(1000 + Math.random() * 9000);

      // Populate Receipt dialog
      document.getElementById('receipt-code').textContent = randomCode;
      document.getElementById('receipt-service').textContent = serviceText;
      document.getElementById('receipt-date').textContent = formattedDate;
      document.getElementById('receipt-time').textContent = `${timeVal} hs`;
      document.getElementById('receipt-name').textContent = nameVal;

      const specialistRow = document.getElementById('receipt-specialist-row');
      if (specialistSelect.value === 'cualquiera') {
        specialistRow.style.display = 'none';
      } else {
        specialistRow.style.display = 'flex';
        document.getElementById('receipt-specialist').textContent = specialistText;
      }

      // Generate WhatsApp Link using centralized business config (data/business.js)
      const whatsappMessage = `¡Hola ${BUSINESS.name}! 🌸\n\nQuiero confirmar mi reserva online:\n\n*Código:* ${randomCode}\n*Servicio:* ${serviceText}\n*Fecha:* ${formattedDate}\n*Horario:* ${timeVal} hs\n${specialistSelect.value !== 'cualquiera' ? `*Profesional:* ${specialistText}\n` : ''}*Nombre:* ${nameVal}\n*Contacto:* ${phoneVal}\n${commentsVal ? `*Notas:* ${commentsVal}\n` : ''}\n¡Muchas gracias!`;

      btnSendWhatsapp.setAttribute('href', buildWhatsappLink(whatsappMessage));

      // Lock buttons to avoid double submission
      const submitBtn = document.getElementById('btn-submit-booking');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      // Open Modal Dialog
      setTimeout(() => {
        confirmationDialog.showModal();
        
        // Restore submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Agendar Turno ✓';
      }, 600);
    }
  });

  // Reset form when Dialog closes
  confirmationDialog.addEventListener('close', () => {
    // Reset inputs
    bookingForm.reset();
    hiddenDateInput.value = '';
    hiddenTimeInput.value = '';
    timeSlotsContainer.innerHTML = '<p class="time-slots-prompt">Selecciona un día en el calendario para ver los horarios disponibles.</p>';
    
    // Clear selects
    populateServices('pilates');
    
    // Go to step 1
    showStep(1);
    
    // De-highlight any selected calendar days
    document.querySelectorAll('.calendar-day').forEach(d => {
      d.classList.remove('selected');
      d.removeAttribute('aria-selected');
    });
  });

});
