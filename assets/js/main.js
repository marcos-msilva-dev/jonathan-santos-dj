(() => {
  'use strict';

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const body = document.body;
  const header = $('[data-header]');
  const scrollProgress = $('[data-scroll-progress]');
  const heroImage = $('.hero-media img');
  const whatsappFloat = $('.whatsapp-float');

  /* ----------------------------------------------------------
     Ano no rodapé
     ---------------------------------------------------------- */
  $$('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ----------------------------------------------------------
     Cabeçalho, progresso e botão flutuante
     ---------------------------------------------------------- */
  let contactVisible = false;
  const contactSection = $('#contato');

  if (contactSection && 'IntersectionObserver' in window) {
    const contactObserver = new IntersectionObserver(
      (entries) => {
        contactVisible = entries.some((entry) => entry.isIntersecting);
        updateFloatingButton();
      },
      { rootMargin: '0px 0px -20% 0px', threshold: 0.02 }
    );
    contactObserver.observe(contactSection);
  }

  function updateFloatingButton() {
    if (!whatsappFloat) return;
    const shouldShow = window.scrollY > window.innerHeight * 0.55 && !contactVisible;
    whatsappFloat.classList.toggle('is-visible', shouldShow);
  }

  let scrollTicking = false;

  function updateOnScroll() {
    const y = window.scrollY;

    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }

    if (scrollProgress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(Math.max(y / scrollable, 0), 1) : 0;
      scrollProgress.style.setProperty('--progress', progress.toFixed(4));
    }

    updateFloatingButton();

    if (heroImage && !prefersReducedMotion.matches && window.innerWidth >= 900) {
      const shift = Math.min(y * 0.05, 36);
      heroImage.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.025)`;
    } else if (heroImage) {
      heroImage.style.transform = '';
    }

    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateOnScroll);
      scrollTicking = true;
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateOnScroll();

  /* ----------------------------------------------------------
     Menu móvel
     ---------------------------------------------------------- */
  const menu = $('#mobile-menu');
  const menuToggle = $('.menu-toggle');
  const menuLabel = $('[data-menu-label]');
  const menuLinks = menu ? $$('a, button', menu) : [];
  let lastFocusedElement = null;

  function isMenuOpen() {
    return body.classList.contains('menu-open');
  }

  function setMenu(open) {
    if (!menu || !menuToggle || open === isMenuOpen()) return;

    body.classList.toggle('menu-open', open);
    menu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.setAttribute('aria-hidden', String(!open));

    if (menuLabel) {
      menuLabel.textContent = open ? 'Fechar' : 'Menu';
    }

    if (open) {
      lastFocusedElement = document.activeElement;
      menu.removeAttribute('inert');
      window.setTimeout(() => {
        if (menuLinks[0]) menuLinks[0].focus();
      }, 120);
    } else {
      menu.setAttribute('inert', '');
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      setMenu(!isMenuOpen());
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!isMenuOpen()) return;

      if (event.key === 'Escape') {
        setMenu(false);
        menuToggle.focus();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusables = [menuToggle, ...menuLinks].filter(
        (el) => el && !el.hasAttribute('disabled') && el.offsetParent !== null
      );

      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !focusables.includes(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !focusables.includes(active))) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && isMenuOpen()) {
        setMenu(false);
      }
    });
  }

  /* ----------------------------------------------------------
     Link ativo na navegação
     ---------------------------------------------------------- */
  const desktopLinks = $$('.nav-desktop a');
  const trackedSections = desktopLinks
    .map((link) => {
      const target = link.getAttribute('href');
      return target && target.startsWith('#') ? document.querySelector(target) : null;
    })
    .filter(Boolean);

  if (desktopLinks.length && trackedSections.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          desktopLinks.forEach((link) => {
            const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
            if (isCurrent) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ----------------------------------------------------------
     Revelações no scroll
     ---------------------------------------------------------- */
  const revealElements = $$('[data-reveal]');

  if (prefersReducedMotion.matches) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else if ('IntersectionObserver' in window) {
    revealElements.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const siblings = Array.from(parent.children).filter((child) =>
        child.hasAttribute('data-reveal')
      );
      const index = siblings.indexOf(el);
      if (index > 0) {
        el.style.setProperty('--delay', `${Math.min(index * 70, 350)}ms`);
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ----------------------------------------------------------
     Galeria — carregamento ao se aproximar da seção
     ---------------------------------------------------------- */
  const gallerySection = $('.section--gallery');
   const galleryImages = $$('.photo-wall img');

  if (gallerySection && galleryImages.length) {
    const loadGallery = () => {
      galleryImages.forEach((img) => {
        img.loading = 'eager';
      });
    };

    if ('IntersectionObserver' in window) {
      const galleryObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            loadGallery();
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: '700px 0px' }
      );
      galleryObserver.observe(gallerySection);
    } else {
      loadGallery();
    }
  }

  /* Prova social — fotos lançadas para a tela durante o scroll */
  const photoWall = $('.photo-wall');
  const stackStage = $('.photo-wall__stage', photoWall);
  const stackPhotos = $$('.instant-photo', photoWall);

  if (photoWall && stackStage && stackPhotos.length) {
    const reduced = prefersReducedMotion.matches;
    const startAngles = [-30, 25, -22, 32, -18, 28];
    const directions = [-1, 1, -1, 1, -1, 1];
    let frame = null;

    const setHeight = () => {
      if (reduced) return;
      const step = window.innerWidth < 700 ? 0.48 : 0.4;
      photoWall.style.height = `${window.innerHeight * (1 + (stackPhotos.length - 1) * step)}px`;
    };

    const renderStack = () => {
      frame = null;
      if (reduced) return;

      const travel = Math.max(1, photoWall.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -photoWall.getBoundingClientRect().top / travel));
      const sequence = progress * stackPhotos.length;
      const mobile = window.innerWidth < 700;

      stackPhotos.forEach((photo, index) => {
        const distance = sequence - index;
        const entered = Math.max(0, Math.min(1, distance));
        const ease = entered * entered * (3 - 2 * entered);
        const direction = directions[index % directions.length];
        const startX = direction * (window.innerWidth * 1.05 + (index % 3) * 32);
        const startY = ((index % 3) - 1) * window.innerHeight * 0.34;
        const finalX = ((index * 37) % 9 - 4) * (mobile ? 11 : 38);
        const finalY = ((index * 23) % 9 - 4) * (mobile ? 18 : 32);
        const startRotation = startAngles[index % startAngles.length];
        const finalRotation = ((index * 17) % 15 - 7) * (mobile ? 0.85 : 1.15);
        const finalScale = 0.91 + ((index * 13) % 8) * 0.012;
        const x = startX + (finalX - startX) * ease;
        const y = startY + (finalY - startY) * ease;
        const rotation = startRotation + (finalRotation - startRotation) * ease;
        const scale = 0.78 + (finalScale - 0.78) * ease;

        photo.style.zIndex = `${index + 1}`;
        photo.style.opacity = `${ease}`;
        photo.style.transform =
          `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) rotate(${rotation}deg) scale(${scale})`;
      });
    };

    const requestStackRender = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(renderStack);
    };

    setHeight();
    if (reduced) {
      photoWall.classList.add('photo-wall--static');
      stackPhotos.forEach((photo, index) => {
        photo.style.opacity = '1';
        photo.style.zIndex = `${index + 1}`;
        const x = ((index * 37) % 9 - 4) * 8;
        const y = ((index * 23) % 9 - 4) * 10;
        const rotation = ((index * 17) % 15 - 7) * 0.8;
        photo.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) rotate(${rotation}deg) scale(.96)`;
      });
    } else {
      window.addEventListener('scroll', requestStackRender, { passive: true });
      window.addEventListener('resize', () => {
        setHeight();
        requestStackRender();
      }, { passive: true });
      requestStackRender();
    }
  }

  /* ----------------------------------------------------------
     Inclinação sutil dos cards (apenas ponteiro fino)
     ---------------------------------------------------------- */
  const canTilt =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !prefersReducedMotion.matches;

  if (canTilt) {
    $$('[data-tilt]').forEach((card) => {
      let bounds = null;

      const reset = () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        bounds = null;
      };

      card.addEventListener('pointerenter', () => {
        bounds = card.getBoundingClientRect();
      });

      card.addEventListener('pointermove', (event) => {
        if (!bounds) bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const rotateX = (0.5 - y) * 2.4;
        const rotateY = (x - 0.5) * 2.4;
        card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
      });

      card.addEventListener('pointerleave', reset);
      card.addEventListener('pointercancel', reset);
    });
  }

  /* ----------------------------------------------------------
     Adicionais — troca de fotos (toque, clique e hover)
     ---------------------------------------------------------- */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Mantém os cards principais completos no desktop e compactos no celular. */
  const packDetails = $$('.pack-card__more');
  if (packDetails.length) {
    const syncPackDetails = (event) => {
      const compact = event ? event.matches : window.matchMedia('(max-width: 899px)').matches;
      packDetails.forEach((details) => {
        if (compact) details.removeAttribute('open');
        else details.setAttribute('open', '');
      });
    };
    const compactQuery = window.matchMedia('(max-width: 899px)');
    syncPackDetails(compactQuery);
    compactQuery.addEventListener?.('change', syncPackDetails);
  }

  /* Mantém as três opções do Pacote 03 com a mesma altura no mobile. */
  const tierCards = $$('.pack-tier__grid .tier-card');
  if (tierCards.length) {
    const equalizeTierCards = () => {
      tierCards.forEach((card) => {
        card.style.minHeight = '';
      });
      if (window.innerWidth >= 900) return;
      const height = Math.max(...tierCards.map((card) => card.getBoundingClientRect().height));
      tierCards.forEach((card) => {
        card.style.minHeight = `${Math.ceil(height)}px`;
      });
    };
    equalizeTierCards();
    window.addEventListener('resize', equalizeTierCards, { passive: true });
  }

  $$('.pack-card__more, .tier-card__details').forEach((details) => {
    const card = details.closest('.pack-card, .tier-card');
    if (!card) return;
    const syncExpandedState = () => card.classList.toggle('is-expanded', details.open);
    syncExpandedState();
    details.addEventListener('toggle', syncExpandedState);
  });

  $$('[data-addon-gallery]').forEach((card) => {
    const photos = $$('.addon-card__photo', card);
    const counter = $('.addon-card__counter', card);
    const next = $('.addon-card__next', card);
    if (photos.length < 2) return;

    let current = 0;
    let hovering = false;

    const show = (index) => {
      const active = ((index % photos.length) + photos.length) % photos.length;
      photos.forEach((photo, i) => photo.classList.toggle('is-active', i === active));
      if (counter) counter.textContent = `${active + 1} / ${photos.length}`;
    };

    if (next) {
      next.addEventListener('click', (event) => {
        event.stopPropagation();
        current = (current + 1) % photos.length;
        show(hovering ? current + 1 : current);
      });
    }

    const media = $('.addon-card__media', card);
    if (media && canHover) {
      media.addEventListener('pointerenter', () => {
        hovering = true;
        show(current + 1);
      });
      media.addEventListener('pointerleave', () => {
        hovering = false;
        show(current);
      });
    }

    if (media) {
      let touchX = null;
      media.addEventListener('touchstart', (event) => {
        if (event.target.closest('.addon-card__next')) return;
        touchX = event.changedTouches[0].clientX;
      }, { passive: true });
      media.addEventListener('touchend', (event) => {
        if (touchX === null) return;
        const dx = event.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) > 40) {
          current = (current + (dx < 0 ? 1 : photos.length - 1)) % photos.length;
          show(current);
        }
      }, { passive: true });
    }
  });

  /* Imagens — abrir em tela cheia */
  const zoomImages = $$('#pacotes img, .photo-wall img');
  if (zoomImages.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'image-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Imagem ampliada');
    lightbox.innerHTML = `
      <button class="image-lightbox__close" type="button" aria-label="Fechar imagem ampliada">
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="m4 4 10 10M14 4 4 14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        </svg>
      </button>
      <figure class="image-lightbox__figure">
        <img class="image-lightbox__image" alt="">
      </figure>`;
    body.append(lightbox);

    const lightboxImage = $('.image-lightbox__image', lightbox);
    const closeButton = $('.image-lightbox__close', lightbox);
    let lastFocused = null;

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      body.classList.remove('lightbox-open');
      if (lastFocused) lastFocused.focus({ preventScroll: true });
    };

    const openLightbox = (image) => {
      lastFocused = image;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      body.classList.add('lightbox-open');
      closeButton.focus({ preventScroll: true });
    };

    zoomImages.forEach((image) => {
      image.setAttribute('tabindex', '0');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', 'Abrir imagem em tela cheia');
      image.addEventListener('click', () => openLightbox(image));
      image.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openLightbox(image);
      });
    });

    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* ----------------------------------------------------------
     Formulário — encaminha para o WhatsApp
     ---------------------------------------------------------- */
  const form = $('#contact-form');
  const formStatus = $('#form-status');
  const dateInput = $('#data');
  const whatsappNumber = '5565984153104';

  if (dateInput) {
    const now = new Date();
    const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    dateInput.min = localToday;
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      form.querySelectorAll('[required]').forEach((field) => {
        if (!field.value.trim()) {
          field.setAttribute('aria-invalid', 'true');
        } else {
          field.removeAttribute('aria-invalid');
        }
      });

      if (!form.checkValidity()) {
        form.reportValidity();
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get('nome') || '').trim();
      const eventType = String(data.get('tipo') || '').trim();
      const eventDate = String(data.get('data') || '').trim();
      const packageChoice = String(data.get('pacote') || 'Ainda não sei').trim();
      const details = String(data.get('mensagem') || '').trim();

      let message = `Olá, Jonathan! Meu nome é ${name}.\n\nGostaria de consultar a disponibilidade para ${eventType.toLowerCase()}.`;

      if (eventDate) {
        const formattedDate = eventDate.split('-').reverse().join('/');
        message += ` A data prevista é ${formattedDate}.`;
      }

      message += `\n\nPacote de interesse: ${packageChoice}.`;

      if (details) {
        message += `\n\nSobre o evento: ${details}`;
      }

      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      if (formStatus) {
        formStatus.textContent = 'Abrindo o WhatsApp com sua mensagem...';
      }

      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      if (formStatus) {
        window.setTimeout(() => {
          formStatus.innerHTML = `Se o WhatsApp não abrir, <a href="${url}" target="_blank" rel="noopener noreferrer">clique aqui para continuar</a>.`;
        }, 1200);
      }
    });

    form.addEventListener('input', (event) => {
      const field = event.target;
      if (field.matches('input, select, textarea')) {
        field.removeAttribute('aria-invalid');
      }
    });

    form.addEventListener('change', (event) => {
      const field = event.target;
      if (field.matches('input, select, textarea')) {
        field.removeAttribute('aria-invalid');
      }
    });
  }
})();
