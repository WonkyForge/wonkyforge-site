// WonkyForge contact form: Google Apps Script web app.
// The website posts the form here, and this emails Mark.
// The email address is NOT in this file (the code is public). Notes go to
// the Google account that owns the script, or to TO_EMAIL in Project
// Settings > Script Properties if that is set.

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Spam trap: real people never fill the hidden "website" box.
  if (p.website) return reply_('ok');

  var name = clean_(p.name, 100);
  var email = clean_(p.email, 200);
  var message = clean_(p.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply_('missing');
  }

  // Simple limit: at most 20 notes an hour, so a bot can't flood the inbox.
  var cache = CacheService.getScriptCache();
  var count = Number(cache.get('count') || 0);
  if (count >= 20) return reply_('busy');
  cache.put('count', String(count + 1), 3600);

  var to = PropertiesService.getScriptProperties().getProperty('TO_EMAIL') ||
    Session.getEffectiveUser().getEmail();
  MailApp.sendEmail({
    to: to,
    replyTo: email,
    subject: 'WonkyForge note from ' + name,
    body: message + '\n\n---\nFrom: ' + name + ' <' + email + '>\nSent from the contact form on wonkyforge.com'
  });
  return reply_('ok');
}

function clean_(v, max) {
  return String(v || '').trim().slice(0, max);
}

function reply_(status) {
  return ContentService.createTextOutput(JSON.stringify({ status: status }))
    .setMimeType(ContentService.MimeType.JSON);
}
