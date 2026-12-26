# Auto-Reply + Google Sheets Setup

## What this does
1. Customer submits the enquiry form
2. Formspree emails you (bisht.ssprint@gmail.com)
3. Customer gets an auto-reply instantly
4. A row is added to your Google Sheet with all enquiry details

---

## Part 1 — Formspree Auto-Reply (Free)

Formspree's free tier supports a basic redirect but NOT auto-reply.
For auto-reply use one of these two options:

### Option A — Formspree Pro ($10/month)
1. Go to formspree.io → your form → Plugins tab
2. Click "Autoresponses"
3. Set:
   - From Name: Shri Sai Shakti Print
   - Subject: Thank you for your enquiry
   - Message: (copy the template below)
4. Save

### Option B — Free auto-reply via Google Apps Script (recommended)
Use the Google Apps Script below — completely free.

---

## Part 2 — Google Apps Script (Free Auto-Reply + Google Sheet)

### Step 1: Create a Google Sheet
1. Go to https://sheets.google.com
2. Create a new sheet named: `Enquiries - Shri Sai Shakti Print`
3. Add these headers in Row 1:
   `Timestamp | Name | Email | Phone | Company | Product | Quantity | Required By | Message`
4. Copy the Sheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/THIS_IS_THE_ID/edit`

### Step 2: Create the Apps Script
1. In the Sheet, go to Extensions > Apps Script
2. Delete the default code
3. Paste this script:

```javascript
var SHEET_NAME = 'Sheet1';
var ADMIN_EMAIL = 'bisht.ssprint@gmail.com';
var COMPANY_NAME = 'Shri Sai Shakti Print';

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    
    // 1. Save to Google Sheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    sheet.appendRow([
      new Date(),
      data.name     || '',
      data.email    || '',
      data.phone    || '',
      data.company  || '',
      data.product  || '',
      data.quantity || '',
      data.date     || '',
      data.message  || ''
    ]);
    
    // 2. Send auto-reply to customer
    if (data.email) {
      var customerSubject = 'Thank you for your enquiry - ' + COMPANY_NAME;
      var customerBody = 'Dear ' + (data.name || 'Customer') + ',\n\n' +
        'Thank you for reaching out to ' + COMPANY_NAME + '.\n\n' +
        'We have received your enquiry for: ' + (data.product || 'your requirement') + '\n\n' +
        'Our team will review your requirements and get back to you within 24 hours.\n\n' +
        'Your Enquiry Summary:\n' +
        '- Product: ' + (data.product  || '-') + '\n' +
        '- Quantity: ' + (data.quantity || '-') + '\n' +
        '- Required By: ' + (data.date  || '-') + '\n\n' +
        'If you have any urgent requirements, please call or WhatsApp us:\n' +
        'Phone: +91 9911029669\n' +
        'Email: ' + ADMIN_EMAIL + '\n\n' +
        'Best regards,\n' +
        COMPANY_NAME + '\n' +
        'E-45, 1st Floor, Sector-8, Noida';
        
      GmailApp.sendEmail(data.email, customerSubject, customerBody, {
        name: COMPANY_NAME,
        replyTo: ADMIN_EMAIL
      });
    }
    
    // 3. Notify admin
    var adminSubject = 'New Enquiry: ' + (data.product || 'General') + ' - ' + (data.name || '');
    var adminBody = 'New enquiry received:\n\n' +
      'Name: '    + (data.name     || '') + '\n' +
      'Email: '   + (data.email    || '') + '\n' +
      'Phone: '   + (data.phone    || '') + '\n' +
      'Company: ' + (data.company  || '') + '\n' +
      'Product: ' + (data.product  || '') + '\n' +
      'Quantity: '+ (data.quantity || '') + '\n' +
      'Date: '    + (data.date     || '') + '\n' +
      'Message: ' + (data.message  || '') + '\n\n' +
      'View all enquiries in your Google Sheet.';
      
    GmailApp.sendEmail(ADMIN_EMAIL, adminSubject, adminBody);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Step 3: Deploy the Script
1. Click Deploy > New Deployment
2. Type: Web App
3. Execute as: Me
4. Who has access: Anyone
5. Click Deploy
6. Copy the Web App URL — looks like:
   `https://script.google.com/macros/s/AKfycbxxxxxx/exec`

### Step 4: Add the URL to enquiry.html
Open `enquiry.html` and find this line:
```html
action="https://formspree.io/f/YOUR_FORM_ID"
```

Also open `js/main.js` and in the form submit function, add this line after the Formspree fetch succeeds:

```javascript
// Also post to Google Apps Script
fetch('YOUR_APPS_SCRIPT_URL', {
  method: 'POST',
  body: JSON.stringify({
    name:     formData.get('name'),
    email:    formData.get('_replyto'),
    phone:    formData.get('phone'),
    company:  formData.get('company'),
    product:  formData.get('product'),
    quantity: formData.get('quantity'),
    date:     formData.get('required_date'),
    message:  formData.get('message')
  }),
  headers: { 'Content-Type': 'application/json' }
});
```

---

## Auto-Reply Email Template (for Formspree Pro)

Subject: Thank you for contacting Shri Sai Shakti Print

Body:
Dear {name},

Thank you for reaching out to Shri Sai Shakti Print.

We have received your enquiry and our team will get back to you within 24 hours with pricing and availability.

For urgent requirements:
Phone: +91 9911029669
WhatsApp: +91 9911029669

Best regards,
Shri Sai Shakti Print
E-45, 1st Floor, Sector-8, Noida
