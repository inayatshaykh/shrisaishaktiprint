/* S3 Prints — Supabase Configuration */

var SUPABASE_URL = 'https://afjqtzupqkrgbrvsxifp.supabase.co';
var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFmanF0enVwcWtyZ2JydnN4aWZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyNDM2NTgsImV4cCI6MjExMzgxOTY1OH0.mDnwwCIFrxCXCNosMFyoJutS1PlIST80kvC-JVwnW2Y';

/**
 * Save enquiry to Supabase enquiries table
 * Called from main.js after form submit
 */
function saveEnquiryToSupabase(data) {
  fetch(SUPABASE_URL + '/rest/v1/enquiries', {
    method: 'POST',
    headers: {
      'Content-Type':  'application/json',
      'apikey':        SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Prefer':        'return=minimal'
    },
    body: JSON.stringify(data)
  })
  .then(function(res) {
    if (!res.ok) res.text().then(function(t){ console.warn('Supabase error:', t); });
  })
  .catch(function(err) {
    console.warn('Supabase save failed:', err);
  });
}
