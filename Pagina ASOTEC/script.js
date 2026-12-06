(() => {
  'use strict';

  /* ========================================================================
     1. Datos dinámicos para las pestañas del Hero
     ======================================================================== */
  const CONSOLE_TABS = {
    desarrollo: {
      liveStatus: 'Despliegue activo',
      eyebrow: 'Arquitectura Web & APIs',
      heading: 'Plataforma a la medida en producción',
      tag: 'v2.4 · Estable',
      metrics: [
        { label: 'Rendimiento', value: '99 / 100', meta: 'Core Web Vitals' },
        { label: 'Tiempo de carga', value: '0.8 s', meta: 'Optimizado CDN' },
        { label: 'Disponibilidad', value: '99.9%', meta: 'Monitoreo activo' },
      ],
      terminalTitle: 'pipeline / build-release.log',
      terminalBadge: 'CI/CD OK',
      lines: [
        { prefix: '$', prefixClass: 't-muted', text: ' asotec deploy --target=production' },
        { prefix: '[✓]', prefixClass: 't-cyan', text: ' Compilación modular y pruebas E2E superadas' },
        { prefix: '[✓]', prefixClass: 't-cyan', text: ' API REST + Base de datos sincronizadas (24ms)' },
        { prefix: '[→]', prefixClass: 't-blue', text: ' SSL activo · Versión lista para tus clientes' },
      ],
    },
    ia: {
      liveStatus: 'Agente IA operando',
      eyebrow: 'Automatización & Flujos Inteligentes',
      heading: 'Asistente conectado a CRM y WhatsApp',
      tag: '24/7 · En línea',
      metrics: [
        { label: 'Tiempo ahorrado', value: '142 h/mes', meta: 'Tareas operativas' },
        { label: 'Respuesta media', value: '1.4 s', meta: 'Atención inmediata' },
        { label: 'Flujos activos', value: '18', meta: 'Webhooks + IA' },
      ],
      terminalTitle: 'workflows / ai-orchestrator.log',
      terminalBadge: 'SYNC 100%',
      lines: [
        { prefix: '$', prefixClass: 't-muted', text: ' asotec workflow run --channel=whatsapp-crm' },
        { prefix: '[✓]', prefixClass: 't-cyan', text: ' Lead calificado automáticamente con contexto' },
        { prefix: '[✓]', prefixClass: 't-cyan', text: ' Cotización registrada en CRM + alerta al equipo' },
        { prefix: '[→]', prefixClass: 't-blue', text: ' 312 solicitudes procesadas hoy sin fricción' },
      ],
    },
    soporte: {
      liveStatus: 'Sistemas protegidos',
      eyebrow: 'Infraestructura & Consultoría TI',
      heading: 'Continuidad operativa y respaldo seguro',
      tag: 'SLA · Prioritario',
      metrics: [
        { label: 'Incidencias resueltas', value: '< 25 min', meta: 'Atención directa' },
        { label: 'Copias de respaldo', value: 'Diarias', meta: 'Cifrado automático' },
        { label: 'Salud de red', value: 'Óptima', meta: '0 alertas críticas' },
      ],
      terminalTitle: 'monitor / health-audit.log',
      terminalBadge: 'SEGURO',
      lines: [
        { prefix: '$', prefixClass: 't-muted', text: ' asotec audit --check=uptime,backups,security' },
        { prefix: '[✓]', prefixClass: 't-cyan', text: ' Respaldo incremental verificado sin errores' },
        { prefix: '[✓]', prefixClass: 't-cyan', text: ' Parches de seguridad y certificados al día' },
        { prefix: '[→]', prefixClass: 't-blue', text: ' Entorno estable y listo para operar sin pausas' },
      ],
    },
  };

  /* ========================================================================
     2. Navbar, scroll activo y menú hamburguesa móvil
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const desktopLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-menu__link, .mobile-menu__cta'));

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (
        menuToggle.getAttribute('aria-expanded') === 'true' &&
        navbar &&
        !navbar.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 992) {
        setMobileMenuOpen(false);
      }
    });
  }

  function updateNavbarOnScroll() {
    if (navbar) {
      navbar.classList.toggle('is-scrolled', window.scrollY > 18);
    }

    const scrollPosition = window.scrollY + 140;
    const sections = ['servicios', 'proceso', 'beneficios', 'contacto'];
    let activeId = '';

    for (const id of sections) {
      const section = document.getElementById(id);
      if (section && scrollPosition >= section.offsetTop) {
        activeId = id;
      }
    }

    desktopLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', updateNavbarOnScroll, { passive: true });
  updateNavbarOnScroll();

  /* ========================================================================
     3. Pestañas interactivas del Hero
     ======================================================================== */
  const tabButtons = Array.from(document.querySelectorAll('.console-tab'));
  const consolePanel = document.getElementById('consolePanel');
  const consoleStatusText = document.getElementById('consoleStatusText');
  const panelEyebrow = document.getElementById('panelEyebrow');
  const panelHeading = document.getElementById('panelHeading');
  const panelTag = document.getElementById('panelTag');
  const panelMetrics = document.getElementById('panelMetrics');
  const terminalTitle = document.getElementById('terminalTitle');
  const terminalBadge = document.getElementById('terminalBadge');
  const terminalCode = document.getElementById('terminalCode');

  let tabSwitchTimer = null;

  function renderConsoleTab(tabKey, buttonEl) {
    const data = CONSOLE_TABS[tabKey];
    if (!data || !consolePanel) return;

    tabButtons.forEach((btn) => {
      const isSelected = btn === buttonEl;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (buttonEl && buttonEl.id) {
      consolePanel.setAttribute('aria-labelledby', buttonEl.id);
    }

    clearTimeout(tabSwitchTimer);
    consolePanel.classList.add('is-switching');

    tabSwitchTimer = setTimeout(() => {
      if (consoleStatusText) consoleStatusText.textContent = data.liveStatus;
      if (panelEyebrow) panelEyebrow.textContent = data.eyebrow;
      if (panelHeading) panelHeading.textContent = data.heading;
      if (panelTag) panelTag.textContent = data.tag;
      if (terminalTitle) terminalTitle.textContent = data.terminalTitle;
      if (terminalBadge) terminalBadge.textContent = data.terminalBadge;

      if (panelMetrics) {
        panelMetrics.textContent = '';
        data.metrics.forEach((metric) => {
          const box = document.createElement('div');
          box.className = 'metric-box';

          const label = document.createElement('span');
          label.className = 'metric-box__label';
          label.textContent = metric.label;

          const value = document.createElement('strong');
          value.className = 'metric-box__value';
          value.textContent = metric.value;

          const meta = document.createElement('span');
          meta.className = 'metric-box__meta';
          meta.textContent = metric.meta;

          box.append(label, value, meta);
          panelMetrics.appendChild(box);
        });
      }

      if (terminalCode) {
        const codeEl = document.createElement('code');
        data.lines.forEach((line, idx) => {
          const prefixSpan = document.createElement('span');
          prefixSpan.className = line.prefixClass;
          prefixSpan.textContent = line.prefix;

          codeEl.appendChild(prefixSpan);
          codeEl.appendChild(document.createTextNode(line.text));

          if (idx < data.lines.length - 1) {
            codeEl.appendChild(document.createTextNode('\n'));
          }
        });
        terminalCode.textContent = '';
        terminalCode.appendChild(codeEl);
      }

      consolePanel.classList.remove('is-switching');
    }, 110);
  }

  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const tabKey = button.getAttribute('data-tab');
      if (tabKey) renderConsoleTab(tabKey, button);
    });

    button.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (index + direction + tabButtons.length) % tabButtons.length;
      const nextBtn = tabButtons[nextIndex];
      nextBtn.focus();
      const tabKey = nextBtn.getAttribute('data-tab');
      if (tabKey) renderConsoleTab(tabKey, nextBtn);
    });
  });

  /* ========================================================================
     4. Preselección de servicio al hacer clic desde las tarjetas
     ======================================================================== */
  const serviceSelect = document.getElementById('serviceInterest');
  const clientNameInput = document.getElementById('clientName');
  const quoteForm = document.getElementById('quoteForm');
  const formSuccess = document.getElementById('formSuccess');

  document.querySelectorAll('.service-card__link[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const selectedService = link.getAttribute('data-service');
      if (quoteForm && formSuccess && !formSuccess.hidden) {
        formSuccess.hidden = true;
        quoteForm.hidden = false;
      }
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
        clearFieldError(serviceSelect, 'serviceError');
      }
      setTimeout(() => {
        if (clientNameInput) clientNameInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  /* ========================================================================
     5. Animaciones suaves al hacer scroll (Reveal)
     ======================================================================== */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.getAttribute('data-reveal-delay') || 0);
          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     6. Botón funcional para copiar correo al portapapeles
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  const copyStatus = document.getElementById('copyStatus');
  let copyResetTimer = null;

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.top = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(tempInput);
    if (!ok) {
      throw new Error('No se pudo copiar el texto');
    }
  }

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'contacto.asotec@gmail.com';
      try {
        await copyTextToClipboard(email);
        copyEmailBtn.classList.add('is-copied');
        copyEmailLabel.textContent = '¡Copiado!';
        if (copyStatus) {
          copyStatus.textContent = `Correo ${email} copiado al portapapeles.`;
        }

        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyEmailBtn.classList.remove('is-copied');
          copyEmailLabel.textContent = 'Copiar correo';
          if (copyStatus) copyStatus.textContent = '';
        }, 2400);
      } catch (_err) {
        copyEmailLabel.textContent = 'Copia manual';
        if (copyStatus) {
          copyStatus.textContent = `No se pudo copiar automáticamente. El correo es ${email}.`;
        }
      }
    });
  }

  /* ========================================================================
     7. Validación y envío del formulario de cotización
     ======================================================================== */
  const clientEmailInput = document.getElementById('clientEmail');
  const projectMessageInput = document.getElementById('projectMessage');
  const formSuccessMessage = document.getElementById('formSuccessMessage');
  const formSuccessSummary = document.getElementById('formSuccessSummary');
  const resetFormBtn = document.getElementById('resetFormBtn');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.add('is-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function clearFieldError(inputEl, errorId) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
  }

  function validateName() {
    if (!clientNameInput) return true;
    const value = clientNameInput.value.trim();
    if (value.length < 2) {
      setFieldError(clientNameInput, 'nameError', 'Por favor ingresa tu nombre completo.');
      return false;
    }
    clearFieldError(clientNameInput, 'nameError');
    return true;
  }

  function validateEmail() {
    if (!clientEmailInput) return true;
    const value = clientEmailInput.value.trim();
    if (!value) {
      setFieldError(clientEmailInput, 'emailError', 'Ingresa un correo electrónico de contacto.');
      return false;
    }
    if (!EMAIL_REGEX.test(value)) {
      setFieldError(clientEmailInput, 'emailError', 'Ingresa un correo electrónico válido.');
      return false;
    }
    clearFieldError(clientEmailInput, 'emailError');
    return true;
  }

  function validateService() {
    if (!serviceSelect) return true;
    if (!serviceSelect.value) {
      setFieldError(serviceSelect, 'serviceError', 'Selecciona el servicio que más se ajusta a tu necesidad.');
      return false;
    }
    clearFieldError(serviceSelect, 'serviceError');
    return true;
  }

  function validateMessage() {
    if (!projectMessageInput) return true;
    const value = projectMessageInput.value.trim();
    if (value.length < 10) {
      setFieldError(
        projectMessageInput,
        'messageError',
        'Cuéntanos un poco más sobre tu proyecto (mínimo 10 caracteres).'
      );
      return false;
    }
    clearFieldError(projectMessageInput, 'messageError');
    return true;
  }

  if (clientNameInput) {
    clientNameInput.addEventListener('input', () => {
      if (clientNameInput.classList.contains('is-invalid')) validateName();
    });
  }

  if (clientEmailInput) {
    clientEmailInput.addEventListener('input', () => {
      if (clientEmailInput.classList.contains('is-invalid')) validateEmail();
    });
  }

  if (serviceSelect) {
    serviceSelect.addEventListener('change', () => {
      if (serviceSelect.classList.contains('is-invalid')) validateService();
    });
  }

  if (projectMessageInput) {
    projectMessageInput.addEventListener('input', () => {
      if (projectMessageInput.classList.contains('is-invalid')) validateMessage();
    });
  }

  if (quoteForm && formSuccess) {
    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const validName = validateName();
      const validEmail = validateEmail();
      const validService = validateService();
      const validMessage = validateMessage();

      if (!validName || !validEmail || !validService || !validMessage) {
        const firstInvalid = quoteForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = clientNameInput.value.trim();
      const email = clientEmailInput.value.trim();
      const service = serviceSelect.value;

      if (formSuccessMessage) {
        formSuccessMessage.textContent = `Gracias, ${name}. Recibimos tu solicitud y nuestro equipo de ASOTEC te responderá pronto a ${email}.`;
      }

      if (formSuccessSummary) {
        formSuccessSummary.textContent = '';
        const line1 = document.createElement('div');
        const label1 = document.createElement('strong');
        label1.textContent = 'Servicio seleccionado: ';
        line1.append(label1, document.createTextNode(service));

        const line2 = document.createElement('div');
        line2.style.marginTop = '0.35rem';
        const label2 = document.createElement('strong');
        label2.textContent = 'Correo de respuesta: ';
        line2.append(label2, document.createTextNode(email));

        formSuccessSummary.append(line1, line2);
      }

      quoteForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && quoteForm && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      quoteForm.reset();
      clearFieldError(clientNameInput, 'nameError');
      clearFieldError(clientEmailInput, 'emailError');
      clearFieldError(serviceSelect, 'serviceError');
      clearFieldError(projectMessageInput, 'messageError');
      formSuccess.hidden = true;
      quoteForm.hidden = false;
      if (clientNameInput) clientNameInput.focus();
    });
  }

  /* ========================================================================
     8. Año dinámico en el footer
     ======================================================================== */
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();
