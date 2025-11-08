(function(window, document) {
  'use strict';

  const CONFIG = {
    siteName: null,
    autoGenerateSVG: true,
    socialImagePath: '/assets/social-preview.jpg',
    svgBackgroundColor: '#8B4513',
    svgTextColor: '#FFFFFF'
  };

  function getSiteName() {
    if (CONFIG.siteName) return CONFIG.siteName;
    const title = document.title.replace(/\s*[\|\-\–]\s*.+$/, '').trim();
    if (title) return title;
    return window.location.hostname.replace(/^www\./, '').split('.')[0];
  }

  function generateSVGImage(siteName) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect fill="' + CONFIG.svgBackgroundColor + '" width="1200" height="630"/><text x="50%" y="50%" font-size="60" fill="' + CONFIG.svgTextColor + '" text-anchor="middle" font-family="Arial" font-weight="bold" dy=".3em">' + siteName + '</text></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  function setMetaTag(selector, attrName, attrValue, content) {
    let meta = document.querySelector(selector);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attrName, attrValue);
      document.head.appendChild(meta);
    }
    if (content) meta.setAttribute('content', content);
    return meta;
  }

  function updateCanonical(url) {
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }

  function updateStructuredData(origin, currentUrl) {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    scripts.forEach(function(script) {
      try {
        let data = JSON.parse(script.textContent);
        let updated = false;

        function updateUrls(obj) {
          for (let key in obj) {
            if (typeof obj[key] === 'string' && !obj[key]) {
              if (key === 'url' || key === 'item') {
                obj[key] = currentUrl;
                updated = true;
              }
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
              updateUrls(obj[key]);
            }
          }
        }

        updateUrls(data);
        if (updated) script.textContent = JSON.stringify(data, null, 2);
      } catch (e) {}
    });
  }

  function injectMetaTags() {
    const currentUrl = window.location.href;
    const currentOrigin = window.location.origin;
    const siteName = getSiteName();

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl || !ogUrl.getAttribute('content')) {
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    }

    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (!twitterUrl || !twitterUrl.getAttribute('content')) {
      setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', currentUrl);
    }

    updateCanonical(currentUrl);

    const svgImage = generateSVGImage(siteName);

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage || !ogImage.getAttribute('content')) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', svgImage);
    }

    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (!twitterImage || !twitterImage.getAttribute('content')) {
      setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', svgImage);
    }

    updateStructuredData(currentOrigin, currentUrl);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectMetaTags);
  } else {
    injectMetaTags();
  }

})(window, document);
