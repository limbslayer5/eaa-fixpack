const recipient = 'limbslayer5@gmail.com';
const form = document.querySelector('#inquiry');
const plan = form.elements.plan;
const store = form.elements.store;
store.addEventListener('input', () => store.setCustomValidity(''));
for (const link of document.querySelectorAll('[data-plan]')) {
  link.addEventListener('click', () => { plan.value = link.dataset.plan; });
}
form.addEventListener('submit', event => {
  event.preventDefault();
  let url;
  try {
    url = new URL(store.value);
  } catch {
    // Some browsers allow non-HTTP values through native URL input validation.
  }
  if (!url || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    store.setCustomValidity('Enter a public HTTP or HTTPS URL without credentials.');
    store.reportValidity();
    return;
  }
  // Leave query strings and fragments out of the request.
  const selected = plan.selectedOptions[0].text;
  const subject = encodeURIComponent('Storefront accessibility request — ' + selected);
  const body = encodeURIComponent('Hello,\n\nI would like to request the ' + selected +
    '.\nPublic storefront: ' + url.origin + url.pathname + '\n\nThank you.');
  const href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
  document.querySelector('#email-link').href = href;
  document.querySelector('#draft').hidden = false;
  window.location.href = href;
});

