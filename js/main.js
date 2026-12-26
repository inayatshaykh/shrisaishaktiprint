/* S3 Prints — Main JS */
(function () {

  /* =============================================
     MOBILE NAV
  ============================================= */
  function initNav() {
    var burger = document.getElementById('hamburger');
    var nav    = document.getElementById('main-nav');
    if (!burger || !nav) return;

    /* Overlay appended to body */
    var overlay = document.createElement('div');
    overlay.style.cssText =
      'position:fixed;top:0;left:0;right:0;bottom:0;' +
      'background:rgba(0,0,0,0.45);z-index:8000;display:none;';
    document.body.appendChild(overlay);

    /* Close-row inside drawer */
    var closeRow = document.createElement('div');
    closeRow.style.cssText =
      'display:flex;align-items:center;justify-content:space-between;' +
      'padding:0.9rem 1.2rem;border-bottom:1px solid #eee;' +
      'position:sticky;top:0;background:#fff;z-index:1;';
    closeRow.innerHTML =
      '<span style="font-weight:800;font-size:1rem;color:#1a5f7a;">Menu</span>' +
      '<button style="background:none;border:none;font-size:1.8rem;color:#1a5f7a;' +
      'padding:0;line-height:1;cursor:pointer;" aria-label="Close">&times;</button>';
    nav.insertBefore(closeRow, nav.firstChild);
    closeRow.querySelector('button').addEventListener('click', close);

    function open() {
      nav.classList.add('open');
      burger.classList.add('open');
      burger.setAttribute('aria-expanded', 'true');
      overlay.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }

    function close() {
      nav.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      overlay.style.display = 'none';
      document.body.style.overflow = '';
      nav.querySelectorAll('.dropdown.open').forEach(function (d) {
        d.classList.remove('open');
      });
    }

    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      nav.classList.contains('open') ? close() : open();
    });

    overlay.addEventListener('click', close);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    /* Sub-menu accordion on mobile */
    nav.querySelectorAll('.dropdown > a').forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (window.innerWidth > 768) return;
        e.preventDefault();
        e.stopPropagation();
        var parent = link.parentElement;
        var isOpen = parent.classList.contains('open');
        nav.querySelectorAll('.dropdown.open').forEach(function (d) {
          if (d !== parent) d.classList.remove('open');
        });
        parent.classList.toggle('open', !isOpen);
      });
    });

    /* Close on leaf link tap */
    nav.querySelectorAll('a:not(.dropdown > a)').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.innerWidth <= 768) close();
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) close();
    });
  }

  /* =============================================
     DESKTOP MEGA-MENU
  ============================================= */
  function initMegaMenu() {
    var dds = document.querySelectorAll('nav .dropdown');
    dds.forEach(function (dd) {
      var menu = dd.querySelector('.dropdown-menu');
      var ot = null, ct = null;

      dd.addEventListener('mouseenter', function () {
        if (window.innerWidth <= 768) return;
        clearTimeout(ct);
        ot = setTimeout(function () {
          dds.forEach(function (o) {
            if (o !== dd) {
              var m = o.querySelector('.dropdown-menu');
              if (m) m.classList.remove('is-open');
            }
          });
          if (menu) menu.classList.add('is-open');
        }, 50);
      });

      function schedClose() {
        clearTimeout(ot);
        ct = setTimeout(function () {
          if (menu) menu.classList.remove('is-open');
        }, 200);
      }

      dd.addEventListener('mouseleave', schedClose);
      if (menu) {
        menu.addEventListener('mouseenter', function () { clearTimeout(ct); });
        menu.addEventListener('mouseleave', schedClose);
      }
    });

    document.addEventListener('click', function (e) {
      if (e.target.closest('#hamburger') || e.target.closest('#main-nav')) return;
      dds.forEach(function (dd) {
        var m = dd.querySelector('.dropdown-menu');
        if (m) m.classList.remove('is-open');
      });
    });
  }

  /* =============================================
     PRODUCT TABS
  ============================================= */
  function initTabs() {
    var btns  = document.querySelectorAll('.tab-btn');
    var cards = document.querySelectorAll('.product-card[data-cat]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.dataset.cat;
        cards.forEach(function (c) {
          c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none';
        });
      });
    });
  }

  /* =============================================
     SHOW ALL CLIENTS
  ============================================= */
  function initClients() {
    var btn = document.getElementById('show-all-clients');
    if (!btn) return;
    btn.addEventListener('click', function () {
      document.querySelectorAll('.client-hidden').forEach(function (el) {
        el.style.display = '';
      });
      btn.style.display = 'none';
    });
  }

  /* =============================================
     ENQUIRY FORM
  ============================================= */
  function initForm() {
    var form = document.getElementById('enquiry-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = document.getElementById('hp_name');
      if (hp && hp.value) return;
      var btn = form.querySelector('[type="submit"]');
      btn.disabled = true; btn.textContent = 'Sending...';
      fetch(form.action, {
        method: 'POST', body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          var s = document.getElementById('form-success');
          if (s) s.style.display = 'block';
          // Save to Supabase
          if (typeof saveEnquiryToSupabase === 'function') {
            saveEnquiryToSupabase({
              name:          new FormData(form).get('name')          || '',
              email:         new FormData(form).get('_replyto')       || '',
              phone:         new FormData(form).get('phone')          || '',
              company:       new FormData(form).get('company')        || '',
              product:       new FormData(form).get('product')        || '',
              quantity:      new FormData(form).get('quantity')       || '',
              required_date: new FormData(form).get('required_date')  || '',
              message:       new FormData(form).get('message')        || '',
              status:        'new'
            });
          }
        } else {
          alert('Something went wrong. Email bisht.ssprint@gmail.com');
        }
        btn.textContent = 'Send Enquiry'; btn.disabled = false;
      })
      .catch(function () {
        alert('Network error. Email bisht.ssprint@gmail.com');
        btn.textContent = 'Send Enquiry'; btn.disabled = false;
      });
    });
  }

  /* =============================================
     ACTIVE NAV LINK
  ============================================= */
  function initActiveLink() {
    var page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('/').pop().split('?')[0];
      if (href && href === page) a.classList.add('active');
    });
  }

  /* ---- Boot ---- */
  function boot() {
    initNav();
    initMegaMenu();
    initTabs();
    initClients();
    initForm();
    initActiveLink();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
