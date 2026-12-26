/**
 * S3 Prints — Hero Carousel
 * Desktop: text-left / image-right split
 * Mobile: full-bleed image with text overlay at bottom
 */
(function () {

  var SLIDE_INTERVAL = 8000;

  var SLIDES = [
    {
      tag:      'Manufacturer &amp; Wholesale Supplier',
      heading:  'Premium Hang Tags &amp; Garment Labels',
      text:     'Custom printed garment trims for apparel brands across Delhi NCR.',
      btn1:     { text: 'View All Products', href: 'products.html' },
      btn2:     { text: 'Get a Quote',       href: 'enquiry.html'  },
      img:      'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=900&h=500&fit=crop',
      bg:       '#eef6fa'
    },
    {
      tag:      'Packaging Solutions',
      heading:  'Custom Boxes, Labels &amp; Tissue Papers',
      text:     'Printed packaging for fashion brands and retailers — all from one supplier.',
      btn1:     { text: 'Explore Packaging', href: 'products.html' },
      btn2:     { text: 'Contact Us',        href: 'contact.html'  },
      img:      'https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=900&h=500&fit=crop',
      bg:       '#fdf6f0'
    },
    {
      tag:      'Quality Guaranteed',
      heading:  'Industry-Standard Printing &amp; Finishing',
      text:     'Pre-press, lamination and die cutting — all in-house. Not satisfied? We reprint free.',
      btn1:     { text: 'Our Services', href: 'services.html' },
      btn2:     { text: 'Get a Quote',  href: 'enquiry.html'  },
      img:      'https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=900&h=500&fit=crop',
      bg:       '#f5f5f5'
    }
  ];

  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  /* ---- Build HTML ---- */
  function buildSlide(s, i) {
    return '<div class="slide' + (i === 0 ? ' active' : '') + '" style="background:' + s.bg + ';">' +
      '<div class="slide-inner container">' +
        '<div class="slide-text-col">' +
          '<div class="slide-content">' +
            '<span class="tag">' + s.tag + '</span>' +
            '<h2>' + s.heading + '</h2>' +
            '<p>' + s.text + '</p>' +
            '<div class="slide-btns">' +
              '<a href="' + esc(s.btn1.href) + '" class="btn-primary">' + s.btn1.text + '</a>' +
              '<a href="' + esc(s.btn2.href) + '" class="btn-outline">' + s.btn2.text + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="slide-img-col">' +
          '<img src="' + esc(s.img) + '" alt="" loading="' + (i === 0 ? 'eager' : 'lazy') + '" />' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---- Render ---- */
  function render() {
    var wrap     = document.getElementById('hero-slides-wrap');
    var dotsWrap = document.getElementById('hero-dots');
    if (!wrap || !dotsWrap) return;

    wrap.innerHTML     = SLIDES.map(buildSlide).join('');
    /* No dots — hide controls */
    if (dotsWrap) dotsWrap.style.display = 'none';

    initSlider();
  }

  /* ---- Slider logic ---- */
  var current = 0;
  var timer   = null;

  function goTo(n) {
    var slides = document.querySelectorAll('#hero-slides-wrap .slide');
    var dots   = document.querySelectorAll('#hero-dots .dot');
    if (!slides.length) return;
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = ((n % slides.length) + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function resetTimer() {
    clearInterval(timer);
    if (document.querySelectorAll('#hero-slides-wrap .slide').length <= 1) return;
    timer = setInterval(function () { goTo(current + 1); }, SLIDE_INTERVAL);
  }

  function initSlider() {
    current = 0;
    resetTimer();
    /* Touch swipe */
    var hero = document.getElementById('hero-section');
    if (!hero) return;
    var tx = 0;
    hero.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].screenX; }, { passive: true });
    hero.addEventListener('touchend',   function (e) {
      var diff = tx - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) { goTo(diff > 0 ? current + 1 : current - 1); resetTimer(); }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }

})();
