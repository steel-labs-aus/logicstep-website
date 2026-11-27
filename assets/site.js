document.documentElement.classList.add('js');

const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if (toggle && menu) {
  function closeMenu(returnFocus = false) {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.textContent = isOpen ? 'Close' : 'Menu';
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      closeMenu(true);
    }
  });

  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 780) closeMenu();
  });
}

const form = document.querySelector('#contact-form');
const submitButton = form?.querySelector('button[type="submit"]');
const status = document.querySelector('#form-status');

if (form && submitButton && status && typeof fetch === 'function') {
  const buttonContent = submitButton.innerHTML;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = '';
    status.classList.remove('is-error');
    status.setAttribute('role', 'status');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Form submission failed');

      form.reset();
      status.textContent = 'Thanks — your enquiry has been sent. I’ll reply within one business day.';
    } catch {
      status.classList.add('is-error');
      status.setAttribute('role', 'alert');
      status.append('Your enquiry could not be sent. Please try again, or email ');
      const emailLink = document.createElement('a');
      emailLink.href = 'mailto:sam@logicstep.com.au';
      emailLink.textContent = 'sam@logicstep.com.au';
      status.append(emailLink, '.');
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = buttonContent;
      form.removeAttribute('aria-busy');
    }
  });
}
