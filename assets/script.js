(function() {
  'use strict';

  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.header__toggle');

  if (navToggle) {
    navToggle.addEventListener('click', function() {
      const isOpen = nav.classList.contains('nav--open');
      nav.classList.toggle('nav--open');
      this.setAttribute('aria-expanded', !isOpen);
    });
  }

  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav__link');

  navLinks.forEach(function(link) {
    const linkPath = new URL(link.href).pathname;

    if (currentPath === linkPath ||
        (currentPath === '/' && linkPath.endsWith('index.html')) ||
        (currentPath.endsWith('/') && linkPath.endsWith('index.html'))) {
      link.classList.add('nav__link--active');
    }
  });

  const COOKIE_NAME = 'jfa_cookie_consent';

  function getCookie(name) {
    const value = '; ' + document.cookie;
    const parts = value.split('; ' + name + '=');
    if (parts.length === 2) return parts.pop().split(';').shift();
  }

  function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = 'expires=' + date.toUTCString();
    document.cookie = name + '=' + value + ';' + expires + ';path=/';
  }

  function createCookieConsent() {
    if (getCookie(COOKIE_NAME)) {
      return;
    }

    const banner = document.createElement('div');
    banner.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#1e293b;color:#fff;padding:1.5rem;z-index:9999;box-shadow:0 -2px 10px rgba(0,0,0,0.1)';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie consent');

    const container = document.createElement('div');
    container.style.cssText = 'max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap';

    const text = document.createElement('p');
    text.style.cssText = 'margin:0;flex:1;min-width:200px';
    text.textContent = 'We use cookies to enhance your browsing experience. By continuing to use this site, you accept our use of cookies.';

    const button = document.createElement('button');
    button.style.cssText = 'background:#8B4513;color:#fff;border:none;padding:0.75rem 1.5rem;border-radius:6px;cursor:pointer;font-weight:600;transition:background 0.3s';
    button.textContent = 'Accept';
    button.setAttribute('aria-label', 'Accept cookies');

    button.addEventListener('mouseenter', function() {
      this.style.background = '#6d350f';
    });

    button.addEventListener('mouseleave', function() {
      this.style.background = '#8B4513';
    });

    button.addEventListener('click', function() {
      setCookie(COOKIE_NAME, 'accepted', 365);
      banner.remove();
    });

    container.appendChild(text);
    container.appendChild(button);
    banner.appendChild(container);
    document.body.appendChild(banner);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createCookieConsent);
  } else {
    createCookieConsent();
  }

  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href').substring(1);

      if (!targetId) return;

      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        if (targetElement.hasAttribute('tabindex')) {
          targetElement.focus();
        } else {
          targetElement.setAttribute('tabindex', '-1');
          targetElement.focus();
        }
      }
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('nav--open')) {
      nav.classList.remove('nav--open');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    }
  });

})();
