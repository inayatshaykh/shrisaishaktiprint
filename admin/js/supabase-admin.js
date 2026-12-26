/* =============================================
   S3 Prints — Supabase Admin Client
   ============================================= */

var SB_URL = 'https://afjqtzupqkrgbrvsxifp.supabase.co';
var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFmanF0enVwcWtyZ2JydnN4aWZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyNDM2NTgsImV4cCI6MjExMzgxOTY1OH0.mDnwwCIFrxCXCNosMFyoJutS1PlIST80kvC-JVwnW2Y';

var SB_HEADERS = {
  'Content-Type':  'application/json',
  'apikey':        SB_KEY,
  'Authorization': 'Bearer ' + SB_KEY,
  'Prefer':        'return=representation'
};

/* ---- Generic helpers ---- */
function sbGet(table, params) {
  var url = SB_URL + '/rest/v1/' + table;
  if (params) url += '?' + params;
  return fetch(url, { headers: SB_HEADERS }).then(function(r) { return r.json(); });
}

function sbPost(table, body) {
  return fetch(SB_URL + '/rest/v1/' + table, {
    method: 'POST',
    headers: SB_HEADERS,
    body: JSON.stringify(body)
  }).then(function(r) { return r.ok ? r.json() : r.text().then(function(t){ throw new Error(t); }); });
}

function sbPatch(table, id, body) {
  return fetch(SB_URL + '/rest/v1/' + table + '?id=eq.' + id, {
    method: 'PATCH',
    headers: SB_HEADERS,
    body: JSON.stringify(body)
  }).then(function(r) { return r.ok ? r.json() : r.text().then(function(t){ throw new Error(t); }); });
}

function sbDelete(table, id) {
  return fetch(SB_URL + '/rest/v1/' + table + '?id=eq.' + id, {
    method: 'DELETE',
    headers: SB_HEADERS
  }).then(function(r) { if (!r.ok) throw new Error('Delete failed'); });
}

/* ---- Enquiries ---- */
var DB = {
  getEnquiries: function(status) {
    var params = 'order=created_at.desc';
    if (status && status !== 'all') params += '&status=eq.' + status;
    return sbGet('enquiries', params);
  },
  updateEnquiryStatus: function(id, status) {
    return sbPatch('enquiries', id, { status: status });
  },
  deleteEnquiry: function(id) {
    return sbDelete('enquiries', id);
  },
  countEnquiries: function() {
    return fetch(SB_URL + '/rest/v1/enquiries?select=id,status', {
      headers: Object.assign({}, SB_HEADERS, { 'Prefer': 'count=exact' })
    }).then(function(r) { return r.json(); });
  },

  /* ---- Products ---- */
  getProducts: function() { return sbGet('products', 'order=display_order.asc'); },
  saveProduct: function(p) {
    if (p.id && p._existing) {
      var id = p.id; delete p._existing;
      return sbPatch('products', id, p);
    }
    delete p._existing;
    return sbPost('products', p);
  },
  deleteProduct: function(id) { return sbDelete('products', id); },
  toggleProduct: function(id, active) { return sbPatch('products', id, { active: active }); },

  /* ---- Categories ---- */
  getCategories: function() { return sbGet('categories', 'order=display_order.asc'); },
  saveCategory: function(c) {
    if (c._existing) {
      var id = c.id; delete c._existing;
      return sbPatch('categories', id, c);
    }
    delete c._existing;
    return sbPost('categories', c);
  },
  deleteCategory: function(id) { return sbDelete('categories', id); },

  /* ---- Clients ---- */
  getClients: function() { return sbGet('clients', 'order=name.asc'); },
  saveClient: function(c) {
    if (c._existing) {
      var id = c.id; delete c._existing;
      return sbPatch('clients', id, c);
    }
    delete c._existing;
    return sbPost('clients', c);
  },
  deleteClient: function(id) { return sbDelete('clients', id); },
  toggleClient: function(id, active) { return sbPatch('clients', id, { active: active }); }
};
