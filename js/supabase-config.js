/*
 * S3 Prints - Supabase Configuration
 * Fill in your project URL and anon key from:
 * Supabase Dashboard > Project Settings > API
 */

var SUPABASE_URL = 'YOUR_SUPABASE_URL';   // e.g. https://abcxyz.supabase.co
var SUPABASE_KEY = 'YOUR_SUPABASE_ANON_KEY';

/*
 * Save enquiry to Supabase
 * Called after successful Formspree submission
 */
function saveEnquiryToSupabase(formData) {
  if (SUPABASE_URL === 'YOUR_SUPABASE_URL') return; // Not configured yet

  var payload = {
    name:          formData.get('name')          || '',
    email:         formData.get('_replyto')       || '',
    phone:         formData.get('phone')          || '',
    company:       formData.get('company')        || '',
    product:       formData.get('product')        || '',
    quantity:      formData.get('quantity')       || '',
    required_date: formData.get('required_date')  || '',
    message:       formData.get('message')        || '',
    status:        'new'
  };

  fetch(SUPABASE_URL + '/rest/v1/enquiries', {
    method: 'POST',
    headers: {
      'Content-Type':  'application/json',
      'apikey':        SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Prefer':        'return=minimal'
    },
    body: JSON.stringify(payload)
  }).catch(function(err) {
    console.warn('Supabase save failed:', err);
  });
}
