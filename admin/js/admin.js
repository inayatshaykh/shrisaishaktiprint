/*
 * SHRI SAI SHAKTI PRINT - Admin Panel JS
 * All clean ASCII, no emoji, no special chars
 */

// Auth guard
var adminUser = JSON.parse(sessionStorage.getItem('sssp_admin') || 'null');
if (!adminUser) window.location.href = 'login.html';

// Helpers
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}
function fmt(str) {
  if (!str) return '';
  var d = new Date(str);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Toast
var toastEl = document.getElementById('toast');
function showToast(msg, type) {
  toastEl.textContent = msg;
  toastEl.className = 'toast show' + (type ? ' ' + type : '');
  setTimeout(function() { toastEl.className = 'toast'; }, 3000);
}

// Modal open/close
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(function(overlay) {
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

// ==================================================
// NAVIGATION
// ==================================================
document.getElementById('admin-name').textContent = adminUser.name;
document.getElementById('admin-initials').textContent = adminUser.name
  .split(' ').map(function(n) { return n[0]; }).join('').toUpperCase().substr(0, 2);

var PAGE_TITLES = {
  dashboard:  'Dashboard',
  carousel:   'Carousel / Banner',
  categories: 'Categories',
  products:   'Products',
  clients:    'Our Clients',
  enquiries:  'Enquiries',
  users:      'Users',
  settings:   'Site Settings'
};

function navigate(page) {
  document.querySelectorAll('.admin-page').forEach(function(p) { p.classList.remove('active'); });
  document.querySelectorAll('.nav-link').forEach(function(l) { l.classList.remove('active'); });

  var pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');

  var navEl = document.querySelector('.nav-link[data-page="' + page + '"]');
  if (navEl) navEl.classList.add('active');

  document.getElementById('page-title').textContent = PAGE_TITLES[page] || page;
  window.scrollTo(0, 0);

  var renders = {
    dashboard:  renderDashboard,
    carousel:   renderCarousel,
    categories: renderCategories,
    products:   renderProducts,
    clients:    renderClients,
    enquiries:  renderEnquiries,
    users:      renderUsers,
    settings:   renderSettings
  };
  if (renders[page]) renders[page]();
}

document.querySelectorAll('.nav-link').forEach(function(link) {
  link.addEventListener('click', function() { navigate(this.dataset.page); });
});

document.getElementById('logout-btn').addEventListener('click', function() {
  sessionStorage.removeItem('sssp_admin');
  window.location.href = 'login.html';
});

// ==================================================
// DASHBOARD
// ==================================================
function renderDashboard() {
  var d = dbLoad();
  var newEnq = d.enquiries.filter(function(e) { return e.status === 'new'; }).length;

  document.getElementById('stat-products').textContent   = d.products.filter(function(p) { return p.active; }).length;
  document.getElementById('stat-categories').textContent = d.categories.length;
  document.getElementById('stat-clients').textContent    = d.clients.filter(function(c) { return c.active; }).length;
  document.getElementById('stat-enquiries').textContent  = newEnq;
  document.querySelector('.nav-badge').textContent = newEnq;

  var list = document.getElementById('recent-enquiries');
  var recent = d.enquiries.slice().reverse().slice(0, 5);
  list.innerHTML = recent.map(function(e) {
    var badgeColor = e.status === 'new' ? 'red' : e.status === 'replied' ? 'blue' : 'gray';
    return '<div class="enquiry-mini">' +
      '<div>' +
        '<div class="name">' + esc(e.name) + ' <span class="badge badge-' + badgeColor + '">' + esc(e.status) + '</span></div>' +
        '<div class="detail">' + esc(e.product) + ' &middot; ' + esc(e.company || 'Individual') + ' &middot; ' + fmt(e.created) + '</div>' +
      '</div>' +
    '</div>';
  }).join('') || '<p style="color:#94a3b8;font-size:0.85rem;">No enquiries yet.</p>';
}

// ==================================================
// CAROUSEL
// ==================================================
var previewIdx = 0;
var previewTimer = null;

function renderCarousel() {
  var d = dbLoad();
  var wrap = document.getElementById('carousel-list');

  if (!d.carousel || !d.carousel.length) {
    wrap.innerHTML = '<div style="text-align:center;padding:3rem;color:#94a3b8;border:2px dashed #e2e8f0;border-radius:10px;">No slides yet. Click <strong>+ Add Slide</strong> to begin.</div>';
    document.getElementById('carousel-preview-wrap').style.display = 'none';
    return;
  }

  wrap.innerHTML = d.carousel.map(function(s, i) {
    return '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:1rem;">' +
      // Image strip
      '<div style="height:140px;background:#f0f2f5;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;">' +
        (s.image
          ? '<img src="' + esc(s.image) + '" alt="" style="width:100%;height:100%;object-fit:cover;" />'
          : '<span style="color:#94a3b8;font-size:0.85rem;">No image</span>') +
        '<div style="position:absolute;top:0.5rem;left:0.5rem;background:rgba(0,0,0,0.5);color:#fff;font-size:0.7rem;font-weight:700;padding:0.2rem 0.5rem;border-radius:4px;">Slide ' + (i + 1) + '</div>' +
      '</div>' +
      // Content row
      '<div style="padding:0.9rem 1rem;display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">' +
        '<div style="flex:1;min-width:200px;">' +
          '<div style="font-weight:700;font-size:0.9rem;color:#1a1a2e;">' + esc(s.heading) + '</div>' +
          '<div style="font-size:0.78rem;color:#64748b;margin-top:0.15rem;">' + esc((s.subtext || '').substring(0, 60)) + (s.subtext && s.subtext.length > 60 ? '...' : '') + '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:0.4rem;">' +
          '<span style="font-size:0.75rem;color:#64748b;">Show</span>' +
          '<label class="toggle"><input type="checkbox" ' + (s.active ? 'checked' : '') + ' onchange="toggleSlide(' + i + ',this.checked)" /><span class="toggle-slider"></span></label>' +
        '</div>' +
        '<button class="btn btn-sm btn-ghost" onclick="editSlide(' + i + ')">Edit</button>' +
        '<button class="btn btn-sm btn-ghost" onclick="moveSlide(' + i + ',-1)" ' + (i === 0 ? 'disabled' : '') + '>&#8593;</button>' +
        '<button class="btn btn-sm btn-ghost" onclick="moveSlide(' + i + ',1)"  ' + (i === d.carousel.length - 1 ? 'disabled' : '') + '>&#8595;</button>' +
        '<button class="btn btn-sm btn-danger" onclick="deleteSlide(' + i + ')" ' + (d.carousel.length <= 1 ? 'disabled' : '') + '>Delete</button>' +
      '</div>' +
    '</div>';
  }).join('');

  document.getElementById('carousel-preview-wrap').style.display = 'block';
  refreshPreview();
}

// Slide toggle / move / delete
function toggleSlide(i, val) {
  var d = dbLoad();
  d.carousel[i].active = val;
  dbSave(d);
  refreshPreview();
  showToast(val ? 'Slide visible' : 'Slide hidden');
}

function moveSlide(i, dir) {
  var d = dbLoad();
  var j = i + dir;
  if (j < 0 || j >= d.carousel.length) return;
  var tmp = d.carousel[i]; d.carousel[i] = d.carousel[j]; d.carousel[j] = tmp;
  dbSave(d);
  renderCarousel();
}

function deleteSlide(i) {
  if (!confirm('Delete this slide?')) return;
  var d = dbLoad();
  if (d.carousel.length <= 1) { showToast('Need at least one slide', 'error'); return; }
  d.carousel.splice(i, 1);
  dbSave(d);
  renderCarousel();
  showToast('Slide deleted');
}

// Add slide button
document.getElementById('btn-add-slide').addEventListener('click', function() {
  openSlideModal(null);
});

// Edit slide
var editingSlideIdx = null;

function editSlide(i) {
  openSlideModal(i);
}

function openSlideModal(idx) {
  editingSlideIdx = idx;
  var d = dbLoad();

  if (idx !== null && idx >= 0) {
    var s = d.carousel[idx];
    document.getElementById('slide-heading').value  = s.heading   || '';
    document.getElementById('slide-subtext').value  = s.subtext   || '';
    document.getElementById('slide-btnlabel').value = s.buttonLabel || '';
    document.getElementById('slide-btnlink').value  = s.buttonLink  || '';
    document.getElementById('slide-img-preview').src = s.image || '';
    document.getElementById('slide-img-preview').style.display = s.image ? 'block' : 'none';
    document.getElementById('slide-current-img').textContent = s.image ? s.image : 'No image set';
    document.getElementById('modal-slide-title').textContent = 'Edit Slide';
  } else {
    document.getElementById('slide-heading').value  = '';
    document.getElementById('slide-subtext').value  = '';
    document.getElementById('slide-btnlabel').value = 'View Products';
    document.getElementById('slide-btnlink').value  = '../products.html';
    document.getElementById('slide-img-preview').src = '';
    document.getElementById('slide-img-preview').style.display = 'none';
    document.getElementById('slide-current-img').textContent = 'No image selected';
    document.getElementById('modal-slide-title').textContent = 'Add Slide';
  }
  // Clear file input
  document.getElementById('slide-image-file').value = '';
  openModal('modal-slide');
}

// Image file read as base64
document.getElementById('slide-image-file').addEventListener('change', function() {
  var file = this.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    alert('Image must be under 5 MB.');
    this.value = '';
    return;
  }
  var reader = new FileReader();
  reader.onload = function(e) {
    var preview = document.getElementById('slide-img-preview');
    preview.src = e.target.result;
    preview.style.display = 'block';
    document.getElementById('slide-current-img').textContent = file.name;
  };
  reader.readAsDataURL(file);
});

document.getElementById('btn-save-slide').addEventListener('click', function() {
  var heading  = document.getElementById('slide-heading').value.trim();
  var subtext  = document.getElementById('slide-subtext').value.trim();
  var btnLabel = document.getElementById('slide-btnlabel').value.trim();
  var btnLink  = document.getElementById('slide-btnlink').value.trim();
  var imgSrc   = document.getElementById('slide-img-preview').src;

  if (!heading) { alert('Heading is required'); return; }

  // If imgSrc is the page URL (no image chosen), preserve existing
  var d = dbLoad();
  if (editingSlideIdx !== null && editingSlideIdx >= 0) {
    var existing = d.carousel[editingSlideIdx];
    // Only update image if a new one was chosen (data: URL)
    var finalImg = (imgSrc && imgSrc.indexOf('data:') === 0) ? imgSrc : (existing.image || '');
    d.carousel[editingSlideIdx] = {
      id:          existing.id,
      heading:     heading,
      subtext:     subtext,
      buttonLabel: btnLabel || 'View Products',
      buttonLink:  btnLink  || '../products.html',
      image:       finalImg,
      active:      existing.active
    };
  } else {
    var img = (imgSrc && imgSrc.indexOf('data:') === 0) ? imgSrc : '';
    d.carousel.push({
      id:          uid(),
      heading:     heading,
      subtext:     subtext,
      buttonLabel: btnLabel || 'View Products',
      buttonLink:  btnLink  || '../products.html',
      image:       img,
      active:      true
    });
  }

  dbSave(d);
  closeModal('modal-slide');
  renderCarousel();
  showToast('Slide saved', 'success');
});

// Preview
function refreshPreview() {
  var d = dbLoad();
  var active = d.carousel.filter(function(s) { return s.active; });
  var inner  = document.getElementById('preview-inner');
  var dotsEl = document.getElementById('preview-dots');
  if (!inner) return;

  if (!active.length) {
    inner.innerHTML = '<p style="color:rgba(255,255,255,0.4);text-align:center;padding:2rem;">No active slides.</p>';
    dotsEl.innerHTML = '';
    return;
  }

  if (previewIdx >= active.length) previewIdx = 0;
  var s = active[previewIdx];

  inner.style.cssText = 'min-height:150px;position:relative;overflow:hidden;';
  inner.innerHTML =
    (s.image
      ? '<img src="' + esc(s.image) + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.35;" />'
      : '') +
    '<div style="position:relative;z-index:2;padding:1.4rem;">' +
      '<div style="color:#fff;font-size:1rem;font-weight:800;line-height:1.3;margin-bottom:0.3rem;">' + esc(s.heading) + '</div>' +
      '<div style="color:rgba(255,255,255,0.7);font-size:0.78rem;line-height:1.4;margin-bottom:0.75rem;">' + esc((s.subtext || '').substring(0, 80)) + '</div>' +
      '<span style="background:#e63946;color:#fff;padding:0.25rem 0.75rem;border-radius:4px;font-size:0.72rem;font-weight:600;">' + esc(s.buttonLabel || 'View Products') + '</span>' +
    '</div>';

  dotsEl.innerHTML = active.map(function(_, i) {
    return '<button onclick="previewGoTo(' + i + ')" style="width:8px;height:8px;border-radius:50%;border:none;cursor:pointer;padding:0;background:' + (i === previewIdx ? '#e63946' : 'rgba(255,255,255,0.35)') + ';"></button>';
  }).join('');

  if (previewTimer) clearInterval(previewTimer);
  if (active.length > 1) {
    previewTimer = setInterval(function() {
      previewIdx = (previewIdx + 1) % active.length;
      refreshPreview();
    }, 3000);
  }
}

function previewGoTo(i) { previewIdx = i; refreshPreview(); }
function previewPrev() {
  var d = dbLoad();
  var total = d.carousel.filter(function(s) { return s.active; }).length;
  previewIdx = (previewIdx - 1 + total) % total;
  refreshPreview();
}
function previewNext() {
  var d = dbLoad();
  var total = d.carousel.filter(function(s) { return s.active; }).length;
  previewIdx = (previewIdx + 1) % total;
  refreshPreview();
}

// ==================================================
// CATEGORIES
// ==================================================
var editingCatId = null;

function renderCategories() {
  var d = dbLoad();
  var tbody = document.getElementById('categories-tbody');
  tbody.innerHTML = d.categories.map(function(c) {
    var prodCount = d.products.filter(function(p) { return p.category === c.id; }).length;
    return '<tr>' +
      '<td><strong>' + esc(c.name) + '</strong></td>' +
      '<td><code style="background:#f1f5f9;padding:0.15rem 0.4rem;border-radius:4px;font-size:0.8rem;">' + esc(c.slug) + '</code></td>' +
      '<td>' + prodCount + '</td>' +
      '<td>' + c.order + '</td>' +
      '<td><div class="actions">' +
        '<button class="btn btn-sm btn-ghost" onclick="editCategory(\'' + c.id + '\')">Edit</button>' +
        '<button class="btn btn-sm btn-danger" onclick="deleteCategory(\'' + c.id + '\')">Delete</button>' +
      '</div></td>' +
    '</tr>';
  }).join('') || '<tr><td colspan="5" style="text-align:center;color:#94a3b8;padding:2rem;">No categories yet.</td></tr>';
}

function openCatModal(id) {
  editingCatId = id;
  var d = dbLoad();
  if (id) {
    var cat = d.categories.find(function(c) { return c.id === id; });
    document.getElementById('cat-name').value  = cat.name;
    document.getElementById('cat-slug').value  = cat.slug;
    document.getElementById('cat-order').value = cat.order;
    document.getElementById('modal-cat-title').textContent = 'Edit Category';
  } else {
    document.getElementById('cat-name').value  = '';
    document.getElementById('cat-slug').value  = '';
    document.getElementById('cat-order').value = '';
    document.getElementById('modal-cat-title').textContent = 'Add Category';
  }
  openModal('modal-category');
}

function editCategory(id) { openCatModal(id); }

document.getElementById('cat-name').addEventListener('input', function() {
  if (!editingCatId) {
    document.getElementById('cat-slug').value = this.value
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
});

document.getElementById('btn-add-category').addEventListener('click', function() { openCatModal(null); });

document.getElementById('btn-save-category').addEventListener('click', function() {
  var d    = dbLoad();
  var name = document.getElementById('cat-name').value.trim();
  var slug = document.getElementById('cat-slug').value.trim() || name.toLowerCase().replace(/\s+/g, '-');
  var order = parseInt(document.getElementById('cat-order').value) || d.categories.length + 1;

  if (!name) { alert('Category name is required'); return; }

  if (editingCatId) {
    var cat = d.categories.find(function(c) { return c.id === editingCatId; });
    cat.name = name; cat.slug = slug; cat.order = order;
  } else {
    d.categories.push({ id: slug, name: name, slug: slug, order: order });
  }
  d.categories.sort(function(a, b) { return a.order - b.order; });
  dbSave(d);
  closeModal('modal-category');
  renderCategories();
  showToast('Category saved', 'success');
});

function deleteCategory(id) {
  var d = dbLoad();
  if (d.products.some(function(p) { return p.category === id; })) {
    alert('Cannot delete: this category has products assigned. Remove or reassign those products first.');
    return;
  }
  if (!confirm('Delete this category?')) return;
  d.categories = d.categories.filter(function(c) { return c.id !== id; });
  dbSave(d);
  renderCategories();
  showToast('Category deleted');
}

// ==================================================
// PRODUCTS
// ==================================================
var editingProdId  = null;
var currentOptions = [];
var productFilter  = 'all';
var productSearch  = '';

function renderProducts() {
  var d = dbLoad();

  // Category filter dropdown
  var filterSel = document.getElementById('prod-cat-filter');
  filterSel.innerHTML = '<option value="all">All Categories</option>' +
    d.categories.map(function(c) {
      return '<option value="' + esc(c.id) + '"' + (productFilter === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');

  var prods = d.products.slice();
  if (productFilter !== 'all') prods = prods.filter(function(p) { return p.category === productFilter; });
  if (productSearch)           prods = prods.filter(function(p) { return p.name.toLowerCase().indexOf(productSearch.toLowerCase()) >= 0; });
  prods.sort(function(a, b) { return a.order - b.order; });

  var tbody = document.getElementById('products-tbody');
  tbody.innerHTML = prods.map(function(p) {
    var cat = d.categories.find(function(c) { return c.id === p.category; });
    return '<tr>' +
      '<td><img src="' + esc(p.image) + '" class="img-preview" alt="" onerror="this.style.opacity=\'0.2\'" /></td>' +
      '<td><strong>' + esc(p.name) + '</strong></td>' +
      '<td><span class="badge badge-blue">' + esc(cat ? cat.name : p.category) + '</span></td>' +
      '<td style="max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p.description) + '</td>' +
      '<td>' + p.order + '</td>' +
      '<td><label class="toggle"><input type="checkbox" ' + (p.active ? 'checked' : '') + ' onchange="toggleProduct(\'' + p.id + '\',this.checked)" /><span class="toggle-slider"></span></label></td>' +
      '<td><div class="actions">' +
        '<button class="btn btn-sm btn-ghost" onclick="editProduct(\'' + p.id + '\')">Edit</button>' +
        '<button class="btn btn-sm btn-danger" onclick="deleteProduct(\'' + p.id + '\')">Delete</button>' +
      '</div></td>' +
    '</tr>';
  }).join('') || '<tr><td colspan="7" style="text-align:center;color:#94a3b8;padding:2rem;">No products found.</td></tr>';
}

document.getElementById('prod-cat-filter').addEventListener('change', function() {
  productFilter = this.value; renderProducts();
});
document.getElementById('prod-search').addEventListener('input', function() {
  productSearch = this.value; renderProducts();
});

function openProductModal(id) {
  editingProdId = id;
  var d = dbLoad();

  // Fill category dropdown
  var catSel = document.getElementById('prod-category');
  catSel.innerHTML = d.categories.map(function(c) {
    return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>';
  }).join('');

  if (id) {
    var p = d.products.find(function(x) { return x.id === id; });
    document.getElementById('prod-name').value      = p.name;
    document.getElementById('prod-slug').value      = p.slug;
    catSel.value = p.category;
    document.getElementById('prod-desc').value      = p.description;
    document.getElementById('prod-image').value     = p.image;
    document.getElementById('prod-order').value     = p.order;
    document.getElementById('prod-active').checked  = p.active;
    currentOptions = p.options ? JSON.parse(JSON.stringify(p.options)) : [];
    document.getElementById('modal-prod-title').textContent = 'Edit Product';
  } else {
    document.getElementById('prod-name').value     = '';
    document.getElementById('prod-slug').value     = '';
    document.getElementById('prod-desc').value     = '';
    document.getElementById('prod-image').value    = '';
    document.getElementById('prod-order').value    = d.products.length + 1;
    document.getElementById('prod-active').checked = true;
    currentOptions = [['Material',''],['Printing',''],['Min. Order','On request']];
    document.getElementById('modal-prod-title').textContent = 'Add Product';
  }
  renderOptionsEditor();
  openModal('modal-product');
}

function renderOptionsEditor() {
  var wrap = document.getElementById('options-editor');
  wrap.innerHTML = currentOptions.map(function(row, i) {
    return '<div class="option-row">' +
      '<input type="text" placeholder="Label" value="' + esc(row[0]) + '" oninput="currentOptions[' + i + '][0]=this.value" />' +
      '<input type="text" placeholder="Value" value="' + esc(row[1]) + '" oninput="currentOptions[' + i + '][1]=this.value" />' +
      '<button class="del-row-btn" onclick="removeOption(' + i + ')" type="button">&times;</button>' +
    '</div>';
  }).join('');
}

function removeOption(i) { currentOptions.splice(i, 1); renderOptionsEditor(); }
function addOption()     { currentOptions.push(['','']); renderOptionsEditor(); }

document.getElementById('btn-add-option').addEventListener('click', addOption);
document.getElementById('btn-add-product').addEventListener('click', function() { openProductModal(null); });

document.getElementById('prod-name').addEventListener('input', function() {
  if (!editingProdId) {
    document.getElementById('prod-slug').value = this.value
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
});

document.getElementById('btn-save-product').addEventListener('click', function() {
  var d    = dbLoad();
  var name = document.getElementById('prod-name').value.trim();
  if (!name) { alert('Product name is required'); return; }

  var slug = document.getElementById('prod-slug').value.trim() ||
    name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

  var obj = {
    id:          editingProdId || slug,
    name:        name,
    slug:        slug,
    category:    document.getElementById('prod-category').value,
    description: document.getElementById('prod-desc').value.trim(),
    image:       document.getElementById('prod-image').value.trim() || ('../images/' + slug + '.svg'),
    order:       parseInt(document.getElementById('prod-order').value) || d.products.length + 1,
    active:      document.getElementById('prod-active').checked,
    options:     currentOptions.filter(function(r) { return r[0]; })
  };

  if (editingProdId) {
    var idx = d.products.findIndex(function(p) { return p.id === editingProdId; });
    d.products[idx] = obj;
  } else {
    d.products.push(obj);
  }

  dbSave(d);
  closeModal('modal-product');
  renderProducts();
  showToast('Product saved', 'success');
});

function editProduct(id)  { openProductModal(id); }

function toggleProduct(id, val) {
  var d = dbLoad();
  var p = d.products.find(function(x) { return x.id === id; });
  if (p) p.active = val;
  dbSave(d);
  showToast(val ? 'Product enabled' : 'Product disabled');
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  var d = dbLoad();
  d.products = d.products.filter(function(p) { return p.id !== id; });
  dbSave(d);
  renderProducts();
  showToast('Product deleted');
}

// ==================================================
// CLIENTS
// ==================================================
var editingClientId = null;

function renderClients() {
  var d = dbLoad();
  var tbody = document.getElementById('clients-tbody');
  tbody.innerHTML = d.clients.map(function(c) {
    return '<tr>' +
      '<td><strong>' + esc(c.name) + '</strong></td>' +
      '<td>' + esc(c.type || '') + '</td>' +
      '<td><label class="toggle"><input type="checkbox" ' + (c.active ? 'checked' : '') + ' onchange="toggleClient(\'' + c.id + '\',this.checked)" /><span class="toggle-slider"></span></label></td>' +
      '<td><div class="actions">' +
        '<button class="btn btn-sm btn-ghost" onclick="editClient(\'' + c.id + '\')">Edit</button>' +
        '<button class="btn btn-sm btn-danger" onclick="deleteClient(\'' + c.id + '\')">Delete</button>' +
      '</div></td>' +
    '</tr>';
  }).join('') || '<tr><td colspan="4" style="text-align:center;color:#94a3b8;padding:2rem;">No clients yet.</td></tr>';
}

function openClientModal(id) {
  editingClientId = id;
  var d = dbLoad();
  if (id) {
    var c = d.clients.find(function(x) { return x.id === id; });
    document.getElementById('client-name').value   = c.name;
    document.getElementById('client-type').value   = c.type || '';
    document.getElementById('client-active').checked = c.active;
    document.getElementById('modal-client-title').textContent = 'Edit Client';
  } else {
    document.getElementById('client-name').value   = '';
    document.getElementById('client-type').value   = '';
    document.getElementById('client-active').checked = true;
    document.getElementById('modal-client-title').textContent = 'Add Client';
  }
  openModal('modal-client');
}

document.getElementById('btn-add-client').addEventListener('click', function() { openClientModal(null); });

document.getElementById('btn-save-client').addEventListener('click', function() {
  var d    = dbLoad();
  var name = document.getElementById('client-name').value.trim();
  if (!name) { alert('Client name is required'); return; }

  var obj = {
    id:     editingClientId || uid(),
    name:   name,
    type:   document.getElementById('client-type').value.trim(),
    active: document.getElementById('client-active').checked
  };

  if (editingClientId) {
    var idx = d.clients.findIndex(function(c) { return c.id === editingClientId; });
    d.clients[idx] = obj;
  } else {
    d.clients.push(obj);
  }

  dbSave(d);
  closeModal('modal-client');
  renderClients();
  showToast('Client saved', 'success');
});

function editClient(id)  { openClientModal(id); }

function toggleClient(id, val) {
  var d = dbLoad();
  var c = d.clients.find(function(x) { return x.id === id; });
  if (c) c.active = val;
  dbSave(d);
  showToast(val ? 'Client shown' : 'Client hidden');
}

function deleteClient(id) {
  if (!confirm('Delete this client?')) return;
  var d = dbLoad();
  d.clients = d.clients.filter(function(c) { return c.id !== id; });
  dbSave(d);
  renderClients();
  showToast('Client deleted');
}

// ==================================================
// ENQUIRIES
// ==================================================
var enqFilter = 'all';

function renderEnquiries() {
  var d    = dbLoad();
  var enqs = d.enquiries.slice();
  if (enqFilter !== 'all') enqs = enqs.filter(function(e) { return e.status === enqFilter; });
  enqs.sort(function(a, b) { return new Date(b.created) - new Date(a.created); });

  document.getElementById('enq-count-new').textContent = d.enquiries.filter(function(e) { return e.status === 'new'; }).length;
  document.getElementById('enq-count-all').textContent = d.enquiries.length;

  var tbody = document.getElementById('enquiries-tbody');
  tbody.innerHTML = enqs.map(function(e) {
    return '<tr>' +
      '<td><strong>' + esc(e.name) + '</strong><br><span style="font-size:0.78rem;color:#64748b;">' + esc(e.email) + '</span></td>' +
      '<td>' + esc(e.phone) + '</td>' +
      '<td>' + esc(e.company || '-') + '</td>' +
      '<td>' + esc(e.product) + '</td>' +
      '<td>' + esc(e.quantity || '-') + '</td>' +
      '<td>' + fmt(e.created) + '</td>' +
      '<td><select style="padding:0.3rem 0.5rem;border:1px solid #e2e8f0;border-radius:4px;font-size:0.8rem;background:#fff;" onchange="updateEnqStatus(\'' + e.id + '\',this.value)">' +
        '<option ' + (e.status === 'new'     ? 'selected' : '') + ' value="new">New</option>' +
        '<option ' + (e.status === 'replied' ? 'selected' : '') + ' value="replied">Replied</option>' +
        '<option ' + (e.status === 'closed'  ? 'selected' : '') + ' value="closed">Closed</option>' +
      '</select></td>' +
      '<td><div class="actions">' +
        '<button class="btn btn-sm btn-ghost" onclick="viewEnquiry(\'' + e.id + '\')">View</button>' +
        '<button class="btn btn-sm btn-danger" onclick="deleteEnquiry(\'' + e.id + '\')">Delete</button>' +
      '</div></td>' +
    '</tr>';
  }).join('') || '<tr><td colspan="8" style="text-align:center;color:#94a3b8;padding:2rem;">No enquiries found.</td></tr>';
}

document.querySelectorAll('.enq-filter-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.enq-filter-btn').forEach(function(b) { b.classList.remove('btn-primary'); b.classList.add('btn-ghost'); });
    this.classList.add('btn-primary');
    this.classList.remove('btn-ghost');
    enqFilter = this.dataset.status;
    renderEnquiries();
  });
});

function updateEnqStatus(id, status) {
  var d = dbLoad();
  var e = d.enquiries.find(function(x) { return x.id === id; });
  if (e) e.status = status;
  dbSave(d);
  showToast('Status updated');
  renderDashboard();
}

function viewEnquiry(id) {
  var d = dbLoad();
  var e = d.enquiries.find(function(x) { return x.id === id; });
  if (!e) return;
  document.getElementById('enq-detail').innerHTML =
    '<table style="width:100%;font-size:0.88rem;border-collapse:collapse;">' +
    row('Name',        esc(e.name)) +
    rowAlt('Email',    '<a href="mailto:' + esc(e.email) + '" style="color:#1a5f7a;">' + esc(e.email) + '</a>') +
    row('Phone',       '<a href="tel:' + esc(e.phone) + '">' + esc(e.phone) + '</a>') +
    rowAlt('Company',  esc(e.company || '-')) +
    row('Product',     esc(e.product)) +
    rowAlt('Quantity', esc(e.quantity || '-')) +
    row('Required By', esc(e.date || '-')) +
    rowAlt('Received', fmt(e.created)) +
    row('Message',     esc(e.message || '-')) +
    '</table>';
  openModal('modal-enquiry');
}

function row(label, val) {
  return '<tr><td style="padding:0.5rem;font-weight:600;color:#64748b;width:120px;">' + label + '</td><td style="padding:0.5rem;">' + val + '</td></tr>';
}
function rowAlt(label, val) {
  return '<tr style="background:#f8fafc;"><td style="padding:0.5rem;font-weight:600;color:#64748b;width:120px;">' + label + '</td><td style="padding:0.5rem;">' + val + '</td></tr>';
}

function deleteEnquiry(id) {
  if (!confirm('Delete this enquiry?')) return;
  var d = dbLoad();
  d.enquiries = d.enquiries.filter(function(e) { return e.id !== id; });
  dbSave(d);
  renderEnquiries();
  showToast('Enquiry deleted');
}

// ==================================================
// USERS
// ==================================================
var editingUserId = null;

function renderUsers() {
  var d = dbLoad();
  var tbody = document.getElementById('users-tbody');
  tbody.innerHTML = d.users.map(function(u) {
    return '<tr>' +
      '<td><strong>' + esc(u.name) + '</strong></td>' +
      '<td>' + esc(u.email) + '</td>' +
      '<td><span class="badge badge-' + (u.role === 'admin' ? 'red' : 'blue') + '">' + esc(u.role) + '</span></td>' +
      '<td>' + fmt(u.created) + '</td>' +
      '<td><label class="toggle"><input type="checkbox" ' + (u.active ? 'checked' : '') + ' onchange="toggleUser(\'' + u.id + '\',this.checked)" /><span class="toggle-slider"></span></label></td>' +
      '<td><div class="actions">' +
        '<button class="btn btn-sm btn-ghost" onclick="editUser(\'' + u.id + '\')">Edit</button>' +
        (u.id !== adminUser.id ? '<button class="btn btn-sm btn-danger" onclick="deleteUser(\'' + u.id + '\')">Delete</button>' : '') +
      '</div></td>' +
    '</tr>';
  }).join('');
}

function openUserModal(id) {
  editingUserId = id;
  var d = dbLoad();
  document.getElementById('user-pass').placeholder = id ? 'Leave blank to keep current' : 'Set password';
  if (id) {
    var u = d.users.find(function(x) { return x.id === id; });
    document.getElementById('user-name').value  = u.name;
    document.getElementById('user-email').value = u.email;
    document.getElementById('user-role').value  = u.role;
    document.getElementById('user-pass').value  = '';
    document.getElementById('modal-user-title').textContent = 'Edit User';
  } else {
    document.getElementById('user-name').value  = '';
    document.getElementById('user-email').value = '';
    document.getElementById('user-role').value  = 'admin';
    document.getElementById('user-pass').value  = '';
    document.getElementById('modal-user-title').textContent = 'Add User';
  }
  openModal('modal-user');
}

document.getElementById('btn-add-user').addEventListener('click', function() { openUserModal(null); });

document.getElementById('btn-save-user').addEventListener('click', function() {
  var d     = dbLoad();
  var name  = document.getElementById('user-name').value.trim();
  var email = document.getElementById('user-email').value.trim().toLowerCase();
  var role  = document.getElementById('user-role').value;
  var pass  = document.getElementById('user-pass').value;

  if (!name || !email) { alert('Name and email are required'); return; }
  if (!editingUserId && !pass) { alert('Password is required for a new user'); return; }
  if (pass) localStorage.setItem('sssp_admin_pass', pass);

  var created = editingUserId
    ? d.users.find(function(u) { return u.id === editingUserId; }).created
    : new Date().toISOString().split('T')[0];

  var obj = { id: editingUserId || uid(), name: name, email: email, role: role, active: true, created: created };

  if (editingUserId) {
    var idx = d.users.findIndex(function(u) { return u.id === editingUserId; });
    d.users[idx] = obj;
  } else {
    d.users.push(obj);
  }

  dbSave(d);
  closeModal('modal-user');
  renderUsers();
  showToast('User saved', 'success');
});

function editUser(id) { openUserModal(id); }

function toggleUser(id, val) {
  if (id === adminUser.id && !val) { alert('Cannot deactivate your own account.'); renderUsers(); return; }
  var d = dbLoad();
  var u = d.users.find(function(x) { return x.id === id; });
  if (u) u.active = val;
  dbSave(d);
  showToast(val ? 'User activated' : 'User deactivated');
}

function deleteUser(id) {
  if (id === adminUser.id) { alert('Cannot delete your own account.'); return; }
  if (!confirm('Delete this user?')) return;
  var d = dbLoad();
  d.users = d.users.filter(function(u) { return u.id !== id; });
  dbSave(d);
  renderUsers();
  showToast('User deleted');
}

// ==================================================
// SETTINGS
// ==================================================
function renderSettings() {
  var d = dbLoad();
  var s = d.settings;
  document.getElementById('set-sitename').value    = s.siteName   || '';
  document.getElementById('set-tagline').value     = s.tagline    || '';
  document.getElementById('set-phone1').value      = s.phone1     || '';
  document.getElementById('set-phone2').value      = s.phone2     || '';
  document.getElementById('set-officephone').value = s.officePhone|| '';
  document.getElementById('set-email1').value      = s.email1     || '';
  document.getElementById('set-email2').value      = s.email2     || '';
  document.getElementById('set-address').value     = s.address    || '';
  document.getElementById('set-whatsapp').value    = s.whatsapp   || '';
  document.getElementById('set-ga').value          = s.gaId       || '';
  document.getElementById('set-pixel').value       = s.pixelId    || '';
  document.getElementById('set-formspree').value   = s.formspreeId|| '';
}

document.getElementById('btn-save-settings').addEventListener('click', function() {
  var d = dbLoad();
  d.settings = {
    siteName:    document.getElementById('set-sitename').value.trim(),
    tagline:     document.getElementById('set-tagline').value.trim(),
    phone1:      document.getElementById('set-phone1').value.trim(),
    phone2:      document.getElementById('set-phone2').value.trim(),
    officePhone: document.getElementById('set-officephone').value.trim(),
    email1:      document.getElementById('set-email1').value.trim(),
    email2:      document.getElementById('set-email2').value.trim(),
    address:     document.getElementById('set-address').value.trim(),
    whatsapp:    document.getElementById('set-whatsapp').value.trim(),
    gaId:        document.getElementById('set-ga').value.trim(),
    pixelId:     document.getElementById('set-pixel').value.trim(),
    formspreeId: document.getElementById('set-formspree').value.trim()
  };
  dbSave(d);
  showToast('Settings saved', 'success');
});

// ==================================================
// INIT
// ==================================================
navigate('dashboard');
