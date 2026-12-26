/* S3 Prints — Admin Panel JS (Supabase backend) */

/* Auth guard */
var adminUser = JSON.parse(sessionStorage.getItem('sssp_admin') || 'null');
if (!adminUser) window.location.href = 'login.html';

/* Helpers */
function uid() { return Date.now().toString(36) + Math.random().toString(36).substr(2,5); }
function fmt(str) {
  if (!str) return '-';
  var d = new Date(str);
  return d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}
function esc(str) {
  return String(str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* Toast */
var toastEl = document.getElementById('toast');
function showToast(msg, type) {
  toastEl.textContent = msg;
  toastEl.className = 'toast show' + (type ? ' ' + type : '');
  setTimeout(function(){ toastEl.className = 'toast'; }, 3000);
}

/* Modal */
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(function(o){
  o.addEventListener('click', function(e){ if (e.target===o) o.classList.remove('open'); });
});

/* ============================================================
   NAVIGATION
   ============================================================ */
document.getElementById('admin-name').textContent = adminUser.name;
document.getElementById('admin-initials').textContent =
  adminUser.name.split(' ').map(function(n){return n[0];}).join('').toUpperCase().substr(0,2);

var PAGE_TITLES = {
  dashboard:'Dashboard', carousel:'Carousel / Banner', categories:'Categories',
  products:'Products', clients:'Our Clients', enquiries:'Enquiries',
  users:'Users', settings:'Site Settings'
};

function navigate(page) {
  document.querySelectorAll('.admin-page').forEach(function(p){ p.classList.remove('active'); });
  document.querySelectorAll('.nav-link').forEach(function(l){ l.classList.remove('active'); });
  var el = document.getElementById('page-'+page);
  if (el) el.classList.add('active');
  var nl = document.querySelector('.nav-link[data-page="'+page+'"]');
  if (nl) nl.classList.add('active');
  document.getElementById('page-title').textContent = PAGE_TITLES[page]||page;
  window.scrollTo(0,0);
  var renders = {
    dashboard:renderDashboard, carousel:renderCarousel, categories:renderCategories,
    products:renderProducts, clients:renderClients, enquiries:renderEnquiries,
    users:renderUsers, settings:renderSettings
  };
  if (renders[page]) renders[page]();
}

document.querySelectorAll('.nav-link').forEach(function(l){
  l.addEventListener('click', function(){ navigate(this.dataset.page); });
});
document.getElementById('logout-btn').addEventListener('click', function(){
  sessionStorage.removeItem('sssp_admin');
  window.location.href = 'login.html';
});

/* ============================================================
   DASHBOARD
   ============================================================ */
function renderDashboard() {
  Promise.all([
    DB.getEnquiries('all'),
    DB.getProducts(),
    DB.getClients(),
    DB.getCategories()
  ]).then(function(results) {
    var enqs = results[0] || [];
    var prods = results[1] || [];
    var clients = results[2] || [];
    var cats = results[3] || [];

    var newEnq = enqs.filter(function(e){ return e.status === 'new'; }).length;
    document.getElementById('stat-products').textContent   = prods.filter(function(p){ return p.active; }).length;
    document.getElementById('stat-enquiries').textContent  = newEnq;
    document.getElementById('stat-clients').textContent    = clients.filter(function(c){ return c.active; }).length;
    document.getElementById('stat-categories').textContent = cats.length;
    document.querySelector('.nav-badge').textContent = newEnq;

    var list = document.getElementById('recent-enquiries');
    var recent = enqs.slice(0,5);
    list.innerHTML = recent.map(function(e){
      var bc = e.status==='new'?'red':e.status==='replied'?'blue':'gray';
      return '<div class="enquiry-mini"><div>'+
        '<div class="name">'+esc(e.name)+' <span class="badge badge-'+bc+'">'+esc(e.status)+'</span></div>'+
        '<div class="detail">'+esc(e.product||'-')+' &middot; '+esc(e.company||'Individual')+' &middot; '+fmt(e.created_at)+'</div>'+
      '</div></div>';
    }).join('') || '<p style="color:#94a3b8;font-size:0.85rem;">No enquiries yet.</p>';
  }).catch(function(err){ showToast('Error loading dashboard: '+err.message,'error'); });
}

/* ============================================================
   ENQUIRIES
   ============================================================ */
var enqFilter = 'all';

function renderEnquiries() {
  DB.getEnquiries(enqFilter).then(function(enqs){
    enqs = enqs || [];
    DB.getEnquiries('all').then(function(all){
      all = all || [];
      document.getElementById('enq-count-new').textContent = all.filter(function(e){ return e.status==='new'; }).length;
      document.getElementById('enq-count-all').textContent = all.length;
    });

    var tbody = document.getElementById('enquiries-tbody');
    tbody.innerHTML = enqs.map(function(e){
      return '<tr>'+
        '<td><strong>'+esc(e.name)+'</strong><br><span style="font-size:0.78rem;color:#64748b;">'+esc(e.email||'')+'</span></td>'+
        '<td>'+esc(e.phone||'-')+'</td>'+
        '<td>'+esc(e.company||'-')+'</td>'+
        '<td>'+esc(e.product||'-')+'</td>'+
        '<td>'+esc(e.quantity||'-')+'</td>'+
        '<td>'+fmt(e.created_at)+'</td>'+
        '<td><select style="padding:0.3rem 0.5rem;border:1px solid #e2e8f0;border-radius:4px;font-size:0.8rem;" onchange="updateEnqStatus(\''+e.id+'\',this.value)">'+
          '<option '+(e.status==='new'?'selected':'')+' value="new">New</option>'+
          '<option '+(e.status==='replied'?'selected':'')+' value="replied">Replied</option>'+
          '<option '+(e.status==='closed'?'selected':'')+' value="closed">Closed</option>'+
        '</select></td>'+
        '<td><div class="actions">'+
          '<button class="btn btn-sm btn-ghost" onclick="viewEnquiry(\''+e.id+'\')">View</button>'+
          '<button class="btn btn-sm btn-danger" onclick="deleteEnquiry(\''+e.id+'\')">Delete</button>'+
        '</div></td>'+
      '</tr>';
    }).join('') || '<tr><td colspan="8" style="text-align:center;color:#94a3b8;padding:2rem;">No enquiries found.</td></tr>';
  }).catch(function(err){ showToast('Error: '+err.message,'error'); });
}

document.querySelectorAll('.enq-filter-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    document.querySelectorAll('.enq-filter-btn').forEach(function(b){ b.classList.remove('btn-primary'); b.classList.add('btn-ghost'); });
    this.classList.add('btn-primary'); this.classList.remove('btn-ghost');
    enqFilter = this.dataset.status;
    renderEnquiries();
  });
});

function updateEnqStatus(id, status) {
  DB.updateEnquiryStatus(id, status).then(function(){
    showToast('Status updated','success');
    document.querySelector('.nav-badge').textContent = '...';
    DB.getEnquiries('new').then(function(n){ document.querySelector('.nav-badge').textContent = (n||[]).length; });
  }).catch(function(err){ showToast('Error: '+err.message,'error'); });
}

function viewEnquiry(id) {
  DB.getEnquiries('all').then(function(enqs){
    var e = (enqs||[]).find(function(x){ return x.id===id; });
    if (!e) return;
    document.getElementById('enq-detail').innerHTML =
      '<table style="width:100%;border-collapse:collapse;font-size:0.88rem;">'+
      ['Name','Email','Phone','Company','Product','Quantity','Required Date','Message','Status'].map(function(label){
        var key = label.toLowerCase().replace(/ /g,'_').replace('required date','required_date');
        var val = e[key] || '-';
        return '<tr style="border-bottom:1px solid #f1f5f9;"><td style="padding:0.5rem 0.8rem;color:#64748b;width:38%;">'+label+'</td><td style="padding:0.5rem 0.8rem;font-weight:500;">'+esc(val)+'</td></tr>';
      }).join('')+
      '</table>';
    openModal('modal-enquiry');
  });
}

function deleteEnquiry(id) {
  if (!confirm('Delete this enquiry?')) return;
  DB.deleteEnquiry(id).then(function(){
    showToast('Deleted'); renderEnquiries();
  }).catch(function(err){ showToast('Error: '+err.message,'error'); });
}

/* ============================================================
   PRODUCTS
   ============================================================ */
var editingProdId  = null;
var currentOptions = [];
var productFilter  = 'all';
var productSearch  = '';

function renderProducts() {
  Promise.all([DB.getProducts(), DB.getCategories()]).then(function(res){
    var prods = res[0]||[], cats = res[1]||[];

    var filterSel = document.getElementById('prod-cat-filter');
    filterSel.innerHTML = '<option value="all">All Categories</option>'+
      cats.map(function(c){ return '<option value="'+esc(c.id)+'"'+(productFilter===c.id?' selected':'')+'>'+esc(c.name)+'</option>'; }).join('');

    if (productFilter!=='all') prods = prods.filter(function(p){ return p.category===productFilter; });
    if (productSearch) prods = prods.filter(function(p){ return p.name.toLowerCase().indexOf(productSearch.toLowerCase())>=0; });

    var tbody = document.getElementById('products-tbody');
    tbody.innerHTML = prods.map(function(p){
      var cat = cats.find(function(c){ return c.id===p.category; });
      return '<tr>'+
        '<td><img src="'+esc(p.image||'')+'" class="img-preview" alt="" onerror="this.style.opacity=\'0.1\'" /></td>'+
        '<td><strong>'+esc(p.name)+'</strong></td>'+
        '<td><span class="badge badge-blue">'+esc(cat?cat.name:p.category)+'</span></td>'+
        '<td style="max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(p.description)+'</td>'+
        '<td>'+p.display_order+'</td>'+
        '<td><label class="toggle"><input type="checkbox" '+(p.active?'checked':'')+' onchange="toggleProduct(\''+p.id+'\',this.checked)" /><span class="toggle-slider"></span></label></td>'+
        '<td><div class="actions">'+
          '<button class="btn btn-sm btn-ghost" onclick="editProduct(\''+p.id+'\')">Edit</button>'+
          '<button class="btn btn-sm btn-danger" onclick="deleteProduct(\''+p.id+'\')">Delete</button>'+
        '</div></td>'+
      '</tr>';
    }).join('') || '<tr><td colspan="7" style="text-align:center;color:#94a3b8;padding:2rem;">No products found.</td></tr>';
  }).catch(function(err){ showToast('Error: '+err.message,'error'); });
}

document.getElementById('prod-cat-filter').addEventListener('change', function(){ productFilter=this.value; renderProducts(); });
document.getElementById('prod-search').addEventListener('input', function(){ productSearch=this.value; renderProducts(); });

function openProductModal(id) {
  editingProdId = id;
  DB.getCategories().then(function(cats){
    cats = cats||[];
    var catSel = document.getElementById('prod-category');
    catSel.innerHTML = cats.map(function(c){ return '<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>'; }).join('');

    if (id) {
      DB.getProducts().then(function(prods){
        var p = (prods||[]).find(function(x){ return x.id===id; });
        if (!p) return;
        document.getElementById('prod-name').value     = p.name;
        document.getElementById('prod-slug').value     = p.slug||'';
        catSel.value = p.category;
        document.getElementById('prod-desc').value     = p.description||'';
        document.getElementById('prod-image').value    = p.image||'';
        document.getElementById('prod-order').value    = p.display_order||1;
        document.getElementById('prod-active').checked = p.active;
        currentOptions = p.options || [];
        document.getElementById('modal-prod-title').textContent = 'Edit Product';
        renderOptionsEditor();
        openModal('modal-product');
      });
    } else {
      document.getElementById('prod-name').value     = '';
      document.getElementById('prod-slug').value     = '';
      document.getElementById('prod-desc').value     = '';
      document.getElementById('prod-image').value    = '';
      document.getElementById('prod-order').value    = 1;
      document.getElementById('prod-active').checked = true;
      currentOptions = [['Material',''],['Printing',''],['Min. Order','On request']];
      document.getElementById('modal-prod-title').textContent = 'Add Product';
      renderOptionsEditor();
      openModal('modal-product');
    }
  });
}

function renderOptionsEditor() {
  var wrap = document.getElementById('options-editor');
  wrap.innerHTML = currentOptions.map(function(row,i){
    return '<div class="option-row">'+
      '<input type="text" placeholder="Label" value="'+esc(row[0])+'" oninput="currentOptions['+i+'][0]=this.value" />'+
      '<input type="text" placeholder="Value" value="'+esc(row[1])+'" oninput="currentOptions['+i+'][1]=this.value" />'+
      '<button class="del-row-btn" onclick="removeOption('+i+')" type="button">&times;</button>'+
    '</div>';
  }).join('');
}

function removeOption(i){ currentOptions.splice(i,1); renderOptionsEditor(); }
function addOption(){ currentOptions.push(['','']); renderOptionsEditor(); }
document.getElementById('btn-add-option').addEventListener('click', addOption);
document.getElementById('btn-add-product').addEventListener('click', function(){ openProductModal(null); });

document.getElementById('prod-name').addEventListener('input', function(){
  if (!editingProdId) document.getElementById('prod-slug').value = this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
});

document.getElementById('btn-save-product').addEventListener('click', function(){
  var name = document.getElementById('prod-name').value.trim();
  if (!name){ alert('Product name required'); return; }
  var slug = document.getElementById('prod-slug').value.trim() || name.toLowerCase().replace(/\s+/g,'-');
  var obj = {
    id: editingProdId || slug,
    name: name, slug: slug,
    category: document.getElementById('prod-category').value,
    description: document.getElementById('prod-desc').value.trim(),
    image: document.getElementById('prod-image').value.trim(),
    display_order: parseInt(document.getElementById('prod-order').value)||1,
    active: document.getElementById('prod-active').checked,
    options: currentOptions.filter(function(r){ return r[0]; }),
    _existing: !!editingProdId
  };
  DB.saveProduct(obj).then(function(){
    closeModal('modal-product'); renderProducts(); showToast('Product saved','success');
  }).catch(function(err){ showToast('Error: '+err.message,'error'); });
});

function editProduct(id){ openProductModal(id); }

function toggleProduct(id, val){
  DB.toggleProduct(id,val).then(function(){ showToast(val?'Enabled':'Disabled'); }).catch(function(err){ showToast('Error: '+err.message,'error'); });
}

function deleteProduct(id){
  if (!confirm('Delete this product?')) return;
  DB.deleteProduct(id).then(function(){ showToast('Deleted'); renderProducts(); }).catch(function(err){ showToast('Error: '+err.message,'error'); });
}

/* ============================================================
   CATEGORIES
   ============================================================ */
var editingCatId = null;

function renderCategories() {
  Promise.all([DB.getCategories(), DB.getProducts()]).then(function(res){
    var cats = res[0]||[], prods = res[1]||[];
    var tbody = document.getElementById('categories-tbody');
    tbody.innerHTML = cats.map(function(c){
      var count = prods.filter(function(p){ return p.category===c.id; }).length;
      return '<tr>'+
        '<td><strong>'+esc(c.name)+'</strong></td>'+
        '<td><code style="background:#f1f5f9;padding:0.15rem 0.4rem;border-radius:4px;font-size:0.8rem;">'+esc(c.slug||c.id)+'</code></td>'+
        '<td>'+count+'</td>'+
        '<td>'+esc(c.display_order)+'</td>'+
        '<td><div class="actions">'+
          '<button class="btn btn-sm btn-ghost" onclick="editCategory(\''+c.id+'\')">Edit</button>'+
          '<button class="btn btn-sm btn-danger" onclick="deleteCategory(\''+c.id+'\')">Delete</button>'+
        '</div></td>'+
      '</tr>';
    }).join('') || '<tr><td colspan="5" style="text-align:center;color:#94a3b8;padding:2rem;">No categories yet.</td></tr>';
  });
}

function openCatModal(id){
  editingCatId = id;
  if (id) {
    DB.getCategories().then(function(cats){
      var c = (cats||[]).find(function(x){ return x.id===id; });
      document.getElementById('cat-name').value  = c.name;
      document.getElementById('cat-slug').value  = c.slug||id;
      document.getElementById('cat-order').value = c.display_order||1;
      document.getElementById('modal-cat-title').textContent = 'Edit Category';
      openModal('modal-category');
    });
  } else {
    document.getElementById('cat-name').value  = '';
    document.getElementById('cat-slug').value  = '';
    document.getElementById('cat-order').value = '';
    document.getElementById('modal-cat-title').textContent = 'Add Category';
    openModal('modal-category');
  }
}

function editCategory(id){ openCatModal(id); }
document.getElementById('btn-add-category').addEventListener('click', function(){ openCatModal(null); });
document.getElementById('cat-name').addEventListener('input', function(){
  if (!editingCatId) document.getElementById('cat-slug').value = this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
});

document.getElementById('btn-save-category').addEventListener('click', function(){
  var name  = document.getElementById('cat-name').value.trim();
  if (!name){ alert('Name required'); return; }
  var slug  = document.getElementById('cat-slug').value.trim() || name.toLowerCase().replace(/\s+/g,'-');
  var order = parseInt(document.getElementById('cat-order').value)||1;
  DB.saveCategory({ id: editingCatId||slug, name, slug, display_order: order, _existing: !!editingCatId }).then(function(){
    closeModal('modal-category'); renderCategories(); showToast('Category saved','success');
  }).catch(function(err){ showToast('Error: '+err.message,'error'); });
});

function deleteCategory(id){
  DB.getProducts().then(function(prods){
    if ((prods||[]).some(function(p){ return p.category===id; })){
      alert('Cannot delete: products are assigned to this category.'); return;
    }
    if (!confirm('Delete this category?')) return;
    DB.deleteCategory(id).then(function(){ showToast('Deleted'); renderCategories(); }).catch(function(err){ showToast('Error: '+err.message,'error'); });
  });
}

/* ============================================================
   CLIENTS
   ============================================================ */
var editingClientId = null;

function renderClients(){
  DB.getClients().then(function(clients){
    clients = clients||[];
    var tbody = document.getElementById('clients-tbody');
    tbody.innerHTML = clients.map(function(c){
      return '<tr>'+
        '<td><strong>'+esc(c.name)+'</strong></td>'+
        '<td>'+esc(c.type||'')+'</td>'+
        '<td><label class="toggle"><input type="checkbox" '+(c.active?'checked':'')+' onchange="toggleClient(\''+c.id+'\',this.checked)" /><span class="toggle-slider"></span></label></td>'+
        '<td><div class="actions">'+
          '<button class="btn btn-sm btn-ghost" onclick="editClient(\''+c.id+'\')">Edit</button>'+
          '<button class="btn btn-sm btn-danger" onclick="deleteClient(\''+c.id+'\')">Delete</button>'+
        '</div></td>'+
      '</tr>';
    }).join('') || '<tr><td colspan="4" style="text-align:center;color:#94a3b8;padding:2rem;">No clients yet.</td></tr>';
  });
}

function openClientModal(id){
  editingClientId = id;
  if (id) {
    DB.getClients().then(function(clients){
      var c = (clients||[]).find(function(x){ return x.id===id; });
      document.getElementById('client-name').value     = c.name;
      document.getElementById('client-type').value     = c.type||'';
      document.getElementById('client-active').checked = c.active;
      document.getElementById('modal-client-title').textContent = 'Edit Client';
      openModal('modal-client');
    });
  } else {
    document.getElementById('client-name').value     = '';
    document.getElementById('client-type').value     = '';
    document.getElementById('client-active').checked = true;
    document.getElementById('modal-client-title').textContent = 'Add Client';
    openModal('modal-client');
  }
}

document.getElementById('btn-add-client').addEventListener('click', function(){ openClientModal(null); });

document.getElementById('btn-save-client').addEventListener('click', function(){
  var name = document.getElementById('client-name').value.trim();
  if (!name){ alert('Name required'); return; }
  DB.saveClient({
    id: editingClientId||uid(), name,
    type: document.getElementById('client-type').value.trim(),
    active: document.getElementById('client-active').checked,
    _existing: !!editingClientId
  }).then(function(){
    closeModal('modal-client'); renderClients(); showToast('Client saved','success');
  }).catch(function(err){ showToast('Error: '+err.message,'error'); });
});

function editClient(id){ openClientModal(id); }
function toggleClient(id,val){ DB.toggleClient(id,val).then(function(){ showToast(val?'Shown':'Hidden'); }).catch(function(err){ showToast('Error: '+err,'error'); }); }
function deleteClient(id){
  if (!confirm('Delete?')) return;
  DB.deleteClient(id).then(function(){ showToast('Deleted'); renderClients(); }).catch(function(err){ showToast('Error: '+err.message,'error'); });
}

/* ============================================================
   CAROUSEL — kept in localStorage (image storage)
   ============================================================ */
function renderCarousel(){
  var d = JSON.parse(localStorage.getItem('sssp_data')||'{"carousel":[]}');
  var wrap = document.getElementById('carousel-list');
  if (!d.carousel||!d.carousel.length){
    wrap.innerHTML = '<div style="text-align:center;padding:3rem;color:#94a3b8;border:2px dashed #e2e8f0;border-radius:10px;">No slides yet.</div>';
    document.getElementById('carousel-preview-wrap').style.display='none'; return;
  }
  wrap.innerHTML = d.carousel.map(function(s,i){
    return '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:1rem;">'+
      '<div style="height:120px;background:#f0f2f5;overflow:hidden;">'+
        (s.image?'<img src="'+esc(s.image)+'" style="width:100%;height:100%;object-fit:cover;" />':'<span style="color:#94a3b8;display:flex;align-items:center;justify-content:center;height:100%;font-size:0.85rem;">No image</span>')+
      '</div>'+
      '<div style="padding:0.9rem;display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">'+
        '<div style="flex:1;"><strong style="font-size:0.9rem;">'+esc(s.heading)+'</strong></div>'+
        '<label class="toggle"><input type="checkbox" '+(s.active?'checked':'')+' onchange="toggleSlide('+i+',this.checked)" /><span class="toggle-slider"></span></label>'+
        '<button class="btn btn-sm btn-ghost" onclick="editSlide('+i+')">Edit</button>'+
        '<button class="btn btn-sm btn-danger" onclick="deleteSlide('+i+')">Delete</button>'+
      '</div>'+
    '</div>';
  }).join('');
  document.getElementById('carousel-preview-wrap').style.display='block';
}

var editingSlideIdx=null;
document.getElementById('btn-add-slide').addEventListener('click',function(){ openSlideModal(null); });

function openSlideModal(idx){
  editingSlideIdx=idx;
  var d=JSON.parse(localStorage.getItem('sssp_data')||'{"carousel":[]}');
  if(idx!==null){
    var s=d.carousel[idx];
    document.getElementById('slide-heading').value=s.heading||'';
    document.getElementById('slide-subtext').value=s.subtext||'';
    document.getElementById('slide-btnlabel').value=s.buttonLabel||'';
    document.getElementById('slide-btnlink').value=s.buttonLink||'';
    document.getElementById('slide-img-preview').src=s.image||'';
    document.getElementById('slide-img-preview').style.display=s.image?'block':'none';
    document.getElementById('slide-current-img').textContent=s.image||'No image';
    document.getElementById('modal-slide-title').textContent='Edit Slide';
  } else {
    ['slide-heading','slide-subtext','slide-btnlabel','slide-btnlink'].forEach(function(id){ document.getElementById(id).value=''; });
    document.getElementById('slide-img-preview').style.display='none';
    document.getElementById('slide-current-img').textContent='No image selected';
    document.getElementById('modal-slide-title').textContent='Add Slide';
  }
  document.getElementById('slide-image-file').value='';
  openModal('modal-slide');
}

document.getElementById('slide-image-file').addEventListener('change',function(){
  var file=this.files[0]; if(!file) return;
  if(file.size>5*1024*1024){ alert('Max 5MB'); this.value=''; return; }
  var r=new FileReader();
  r.onload=function(e){ var p=document.getElementById('slide-img-preview'); p.src=e.target.result; p.style.display='block'; document.getElementById('slide-current-img').textContent=file.name; };
  r.readAsDataURL(file);
});

document.getElementById('btn-save-slide').addEventListener('click',function(){
  var heading=document.getElementById('slide-heading').value.trim();
  if(!heading){ alert('Heading required'); return; }
  var imgSrc=document.getElementById('slide-img-preview').src;
  var d=JSON.parse(localStorage.getItem('sssp_data')||'{"carousel":[]}');
  if(!d.carousel) d.carousel=[];
  if(editingSlideIdx!==null){
    var ex=d.carousel[editingSlideIdx];
    d.carousel[editingSlideIdx]={ id:ex.id, heading, subtext:document.getElementById('slide-subtext').value.trim(),
      buttonLabel:document.getElementById('slide-btnlabel').value.trim()||'View Products',
      buttonLink:document.getElementById('slide-btnlink').value.trim()||'../products.html',
      image:(imgSrc&&imgSrc.indexOf('data:')===0)?imgSrc:(ex.image||''), active:ex.active };
  } else {
    d.carousel.push({ id:uid(), heading, subtext:document.getElementById('slide-subtext').value.trim(),
      buttonLabel:document.getElementById('slide-btnlabel').value.trim()||'View Products',
      buttonLink:document.getElementById('slide-btnlink').value.trim()||'../products.html',
      image:(imgSrc&&imgSrc.indexOf('data:')===0)?imgSrc:'', active:true });
  }
  localStorage.setItem('sssp_data',JSON.stringify(d));
  closeModal('modal-slide'); renderCarousel(); showToast('Slide saved','success');
});

function toggleSlide(i,val){ var d=JSON.parse(localStorage.getItem('sssp_data')||'{"carousel":[]}'); d.carousel[i].active=val; localStorage.setItem('sssp_data',JSON.stringify(d)); showToast(val?'Visible':'Hidden'); }
function deleteSlide(i){ if(!confirm('Delete?')) return; var d=JSON.parse(localStorage.getItem('sssp_data')||'{"carousel":[]}'); d.carousel.splice(i,1); localStorage.setItem('sssp_data',JSON.stringify(d)); renderCarousel(); showToast('Deleted'); }
function editSlide(i){ openSlideModal(i); }

/* ============================================================
   USERS & SETTINGS — localStorage only
   ============================================================ */
function renderUsers(){
  var d=JSON.parse(localStorage.getItem('sssp_data')||'{"users":[]}');
  var tbody=document.getElementById('users-tbody');
  tbody.innerHTML=(d.users||[]).map(function(u){
    return '<tr><td>'+esc(u.name)+'</td><td>'+esc(u.email)+'</td><td>'+esc(u.role)+'</td><td>'+fmt(u.created)+'</td>'+
    '<td><label class="toggle"><input type="checkbox" '+(u.active?'checked':'')+'/><span class="toggle-slider"></span></label></td>'+
    '<td><button class="btn btn-sm btn-danger" onclick="deleteUser(\''+u.id+'\')">Delete</button></td></tr>';
  }).join('')||'<tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:2rem;">No users.</td></tr>';
}

document.getElementById('btn-add-user').addEventListener('click',function(){ openModal('modal-user'); });
document.getElementById('btn-save-user').addEventListener('click',function(){
  var name=document.getElementById('user-name').value.trim();
  var email=document.getElementById('user-email').value.trim();
  if(!name||!email){ alert('Name and email required'); return; }
  var d=JSON.parse(localStorage.getItem('sssp_data')||'{"users":[]}');
  if(!d.users) d.users=[];
  d.users.push({ id:uid(), name, email, role:document.getElementById('user-role').value, active:true, created:new Date().toISOString() });
  localStorage.setItem('sssp_data',JSON.stringify(d));
  closeModal('modal-user'); renderUsers(); showToast('User added','success');
});

function deleteUser(id){ var d=JSON.parse(localStorage.getItem('sssp_data')||'{"users":[]}'); d.users=d.users.filter(function(u){ return u.id!==id; }); localStorage.setItem('sssp_data',JSON.stringify(d)); renderUsers(); }

function renderSettings(){
  var d=JSON.parse(localStorage.getItem('sssp_settings')||'{}');
  document.getElementById('set-sitename').value=d.sitename||'S3 Prints';
  document.getElementById('set-tagline').value=d.tagline||'Premium Printing & Packaging';
  document.getElementById('set-address').value=d.address||'E-45, Sector-8, Noida';
  document.getElementById('set-phone1').value=d.phone1||'+91 99110 29669';
  document.getElementById('set-phone2').value=d.phone2||'+91 99716 92539';
  document.getElementById('set-officephone').value=d.officephone||'0120-4139491';
  document.getElementById('set-email1').value=d.email1||'bisht.ssprint@gmail.com';
  document.getElementById('set-email2').value=d.email2||'s.saishaktiprint@gmail.com';
  document.getElementById('set-whatsapp').value=d.whatsapp||'919911029669';
  document.getElementById('set-ga').value=d.ga||'';
  document.getElementById('set-pixel').value=d.pixel||'';
  document.getElementById('set-formspree').value=d.formspree||'';
}

document.getElementById('btn-save-settings').addEventListener('click',function(){
  var d={ sitename:document.getElementById('set-sitename').value, tagline:document.getElementById('set-tagline').value,
    address:document.getElementById('set-address').value, phone1:document.getElementById('set-phone1').value,
    phone2:document.getElementById('set-phone2').value, officephone:document.getElementById('set-officephone').value,
    email1:document.getElementById('set-email1').value, email2:document.getElementById('set-email2').value,
    whatsapp:document.getElementById('set-whatsapp').value, ga:document.getElementById('set-ga').value,
    pixel:document.getElementById('set-pixel').value, formspree:document.getElementById('set-formspree').value };
  localStorage.setItem('sssp_settings',JSON.stringify(d));
  showToast('Settings saved','success');
});

/* ============================================================
   BOOT
   ============================================================ */
navigate('dashboard');
