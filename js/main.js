(function () {
  'use strict';

  var data = window.PORTFOLIO_DATA || {};
  var FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function toFa(value) {
    return String(value).replace(/\d/g, function (digit) {
      return FA_DIGITS[Number(digit)];
    });
  }

  function pad2(value) {
    return toFa(String(value).padStart(2, '0'));
  }

  function qs(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function renderServices() {
    var grid = qs('#servicesGrid');
    if (!grid || !Array.isArray(data.services)) return;

    grid.innerHTML = data.services.map(function (service, index) {
      return [
        '<article class="service-card reveal" style="--reveal-delay:' + (index * 0.07).toFixed(2) + 's">',
        '  <span class="service-card__num">' + pad2(index + 1) + '</span>',
        '  <div class="service-card__icon"><i class="' + service.icon + '"></i></div>',
        '  <h3>' + service.title + '</h3>',
        '  <p>' + service.text + '</p>',
        '  <span class="service-card__tag">' + service.tag + '</span>',
        '</article>'
      ].join('');
    }).join('');
  }

  function renderSkills() {
    var grid = qs('#skillsGrid');
    if (!grid || !Array.isArray(data.skills)) return;

    grid.innerHTML = data.skills.map(function (group) {
      var pills = group.items.map(function (item) {
        return '<span class="skill-pill"><i class="bi bi-check2"></i>' + item + '</span>';
      }).join('');

      return [
        '<article class="skill-card skill-card--' + group.key + ' reveal">',
        '  <div class="skill-card__head">',
        '    <span class="skill-card__icon"><i class="' + group.icon + '"></i></span>',
        '    <div>',
        '      <h3>' + group.title + '</h3>',
        '      <span class="skill-card__note">' + group.note + '</span>',
        '    </div>',
        '    <span class="skill-card__count">' + toFa(group.items.length) + ' مورد</span>',
        '  </div>',
        '  <div class="skill-pills">' + pills + '</div>',
        '</article>'
      ].join('');
    }).join('');
  }

  function renderExperience() {
    var timeline = qs('#timeline');
    if (!timeline || !Array.isArray(data.experience)) return;

    timeline.innerHTML = data.experience.map(function (item, index) {
      var points = item.points.map(function (point) {
        return '<li>' + point + '</li>';
      }).join('');

      return [
        '<article class="timeline-item reveal" style="--reveal-delay:' + (index * 0.08).toFixed(2) + 's">',
        '  <span class="timeline-item__dot"><i class="' + item.icon + '"></i></span>',
        '  <div class="timeline-card">',
        '    <div class="timeline-card__top">',
        '      <div>',
        '        <h3>' + item.role + '</h3>',
        '        <span class="timeline-card__role-en">' + item.roleEn + '</span>',
        '      </div>',
        '      <span class="timeline-card__org"><i class="bi bi-building"></i>' + item.org + '</span>',
        '    </div>',
        '    <ul class="timeline-points">' + points + '</ul>',
        '  </div>',
        '</article>'
      ].join('');
    }).join('');
  }

  function techList(tech) {
    return tech.map(function (item) {
      return '<span>' + item + '</span>';
    }).join('');
  }

  function renderProjects() {
    if (!Array.isArray(data.projects)) return;

    var featuredHost = qs('#featuredProject');
    var grid = qs('#projectsGrid');
    var featured = data.projects.filter(function (project) { return project.featured; })[0];
    var rest = data.projects.filter(function (project) { return !project.featured; });

    if (featuredHost && featured) {
      featuredHost.innerHTML = [
        '<a class="project-featured reveal" href="' + featured.url + '" target="_blank" rel="noopener noreferrer" aria-label="مشاهده وب‌سایت ' + featured.title + '">',
        '  <div class="project-featured__body">',
        '    <span class="project-cat">' + featured.category + '</span>',
        '    <h3>' + featured.title + '</h3>',
        '    <p>' + featured.desc + '</p>',
        '    <div class="project-tech">' + techList(featured.tech) + '</div>',
        '    <span class="project-link">مشاهده وب‌سایت <i class="bi bi-arrow-up-right"></i></span>',
        '  </div>',
        '  <div class="project-featured__media">',
        '    <span class="project-featured__badge">' + featured.domain + '</span>',
        '    <img src="' + featured.image + '" alt="نمایی از پروژه ' + featured.title + '" loading="lazy" decoding="async" width="1200" height="750">',
        '  </div>',
        '</a>'
      ].join('');
    }

    if (grid && rest.length) {
      grid.innerHTML = rest.map(function (project, index) {
        return [
          '<a class="project-card reveal" href="' + project.url + '" target="_blank" rel="noopener noreferrer" aria-label="مشاهده وب‌سایت ' + project.title + '" style="--reveal-delay:' + (index * 0.06).toFixed(2) + 's">',
          '  <div class="project-card__media">',
          '    <img src="' + project.image + '" alt="نمایی از پروژه ' + project.title + '" loading="lazy" decoding="async" width="1200" height="750">',
          '    <span class="project-card__domain">' + project.domain + '</span>',
          '  </div>',
          '  <div class="project-card__body">',
          '    <span class="project-cat">' + project.category + '</span>',
          '    <h3>' + project.title + '</h3>',
          '    <p>' + project.desc + '</p>',
          '    <div class="project-tech">' + techList(project.tech) + '</div>',
          '    <span class="project-link">مشاهده وب‌سایت <i class="bi bi-arrow-up-right"></i></span>',
          '  </div>',
          '</a>'
        ].join('');
      }).join('');
    }
  }

  function renderCourses() {
    var grid = qs('#coursesGrid');
    if (!grid || !Array.isArray(data.courses)) return;

    grid.innerHTML = data.courses.map(function (course, index) {
      return [
        '<article class="course-card reveal" style="--reveal-delay:' + (index * 0.07).toFixed(2) + 's">',
        '  <div class="course-card__top">',
        '    <span class="course-card__icon"><i class="' + course.icon + '"></i></span>',
        '    <span class="course-card__platform">' + course.platform + '</span>',
        '  </div>',
        '  <h3>' + course.title + '</h3>',
        '  <p>' + course.desc + '</p>',
        '  <a class="course-card__link" href="' + course.url + '" target="_blank" rel="noopener noreferrer">مشاهده در تاپ‌لرن <i class="bi bi-arrow-up-right"></i></a>',
        '</article>'
      ].join('');
    }).join('');
  }

  function renderContacts() {
    var list = qs('#contactList');
    if (!list || !Array.isArray(data.contacts)) return;

    list.innerHTML = data.contacts.map(function (contact) {
      var bodyTag = contact.href ? 'a' : 'div';
      var href = contact.href ? ' href="' + contact.href + '"' : '';
      var copy = contact.copy
        ? '<button class="contact-item__copy" type="button" data-copy="' + contact.copy + '" aria-label="کپی ' + contact.label + '"><i class="bi bi-copy"></i></button>'
        : '';

      return [
        '<div class="contact-item">',
        '  <span class="contact-item__icon"><i class="' + contact.icon + '"></i></span>',
        '  <' + bodyTag + ' class="contact-item__body"' + href + '>',
        '    <span class="contact-item__label">' + contact.label + '</span>',
        '    <span class="contact-item__value">' + contact.value + '</span>',
        '  </' + bodyTag + '>',
        copy,
        '</div>'
      ].join('');
    }).join('');
  }

  function renderAll() {
    renderServices();
    renderSkills();
    renderExperience();
    renderProjects();
    renderCourses();
    renderContacts();
  }

  /* ---------------------------------------------------------------------- */
  /* Toast                                                                  */
  /* ---------------------------------------------------------------------- */
  var toastEl = qs('#toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  /* ---------------------------------------------------------------------- */
  /* Header, progress bar, back-to-top                                      */
  /* ---------------------------------------------------------------------- */
  var header = qs('#siteHeader');
  var progress = qs('#scrollProgress');
  var toTop = qs('#toTop');
  var navLinks = qsa('.nav__link');
  var sections = navLinks.map(function (link) {
    return qs(link.getAttribute('href'));
  }).filter(Boolean);

  function getHeaderHeight() {
    var raw = getComputedStyle(document.documentElement).getPropertyValue('--header-h');
    var parsed = parseInt(raw, 10);
    return isNaN(parsed) ? 80 : parsed;
  }

  function updateActiveNav() {
    if (!sections.length) return;

    var offset = getHeaderHeight() + 90;
    var scrollPosition = window.scrollY + offset;
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPosition) {
        current = section;
      }
    });

    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
    if (atBottom) {
      current = sections[sections.length - 1];
    }

    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + current.id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;

    if (header) {
      header.classList.toggle('scrolled', y > 12);
    }

    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (y / max) * 100 : 0;
      progress.style.width = pct + '%';
    }

    if (toTop) {
      toTop.classList.toggle('is-visible', y > 520);
    }

    updateActiveNav();
  }

  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        onScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  /* ---------------------------------------------------------------------- */
  /* Mobile menu                                                            */
  /* ---------------------------------------------------------------------- */
  var navToggle = qs('#navToggle');
  var mobileMenu = qs('#mobileMenu');
  var menuOpen = false;

  function setMenu(open) {
    if (!navToggle || !mobileMenu) return;
    menuOpen = open;
    navToggle.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
    mobileMenu.setAttribute('aria-hidden', String(!open));
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      setMenu(!menuOpen);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenu(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && menuOpen) {
        setMenu(false);
      }
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Smooth in-page scrolling                                               */
  /* ---------------------------------------------------------------------- */
  function scrollToTarget(target) {
    if (!target) return;
    var top = target.getBoundingClientRect().top + window.scrollY - getHeaderHeight() - 18;
    window.scrollTo({
      top: top < 0 ? 0 : top,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  }

  document.addEventListener('click', function (event) {
    var placeholder = event.target.closest('[data-placeholder]');
    if (placeholder) {
      event.preventDefault();
      showToast(placeholder.getAttribute('data-placeholder') || 'این بخش به‌زودی تکمیل می‌شود.');
      return;
    }

    var link = event.target.closest('a[href^="#"]');
    if (!link) return;

    var href = link.getAttribute('href');
    if (!href || href.length < 2) return;

    var target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();

    var wasMenuOpen = menuOpen;
    if (wasMenuOpen) {
      setMenu(false);
    }

    window.setTimeout(function () {
      scrollToTarget(target);
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    }, wasMenuOpen ? 130 : 0);
  });

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Reveal on scroll                                                       */
  /* ---------------------------------------------------------------------- */
  function initReveal() {
    var elements = qsa('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ---------------------------------------------------------------------- */
  /* Copy to clipboard                                                      */
  /* ---------------------------------------------------------------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise(function (resolve, reject) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();

      try {
        document.execCommand('copy');
        document.body.removeChild(textarea);
        resolve();
      } catch (error) {
        document.body.removeChild(textarea);
        reject(error);
      }
    });
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-copy]');
    if (!button) return;

    var value = button.getAttribute('data-copy');
    copyText(value).then(function () {
      showToast('کپی شد: ' + value);
    }).catch(function () {
      showToast('کپی انجام نشد؛ لطفاً به‌صورت دستی انتخاب کنید.');
    });
  });

  /* ---------------------------------------------------------------------- */
  /* Contact form (static — opens the user's mail app)                      */
  /* ---------------------------------------------------------------------- */
  var form = qs('#contactForm');
  var formStatus = qs('#formStatus');

  if (form && formStatus) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      formStatus.classList.remove('is-error');

      var formData = new FormData(form);
      var name = String(formData.get('name') || '').trim();
      var email = String(formData.get('email') || '').trim();
      var subject = String(formData.get('subject') || '').trim();
      var message = String(formData.get('message') || '').trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !subject || !message || !emailPattern.test(email)) {
        formStatus.textContent = 'لطفاً همه فیلدها را با اطلاعات معتبر تکمیل کنید.';
        formStatus.classList.add('is-error');
        return;
      }

      var body = 'نام: ' + name + '\nایمیل: ' + email + '\n\n' + message;
      var mailto = 'mailto:montazer.ahmad63@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      formStatus.innerHTML = 'در حال باز کردن برنامه ایمیل... اگر باز نشد، '
        + '<a href="' + mailto + '">اینجا کلیک کنید</a>.';
      window.location.href = mailto;
      showToast('برنامه ایمیل باز می‌شود.');
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Footer year (Persian calendar)                                         */
  /* ---------------------------------------------------------------------- */
  function setPersianYear() {
    var yearEl = qs('#year');
    if (!yearEl) return;
    try {
      var year = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(new Date());
      yearEl.textContent = year;
    } catch (error) {
      /* keep the static fallback */
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Boot                                                                   */
  /* ---------------------------------------------------------------------- */
  renderAll();
  initReveal();
  setPersianYear();
  onScroll();
})();
