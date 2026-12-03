/* Consultation popup form. Bootstrap's modal (from its bundle) opens and closes
   the dialog; this module only:
   - preselects the service from the CTA that opened it (data-track),
   - recolours the form to the chosen service's identity,
   - validates on submit, with each error shown under its own field,
   - sends to data-endpoint when one is set, then shows the confirmation. */
export function initConsult() {
  const form = document.querySelector('[data-consult-form]');
  if (!form) return;

  const modal = form.closest('.modal');
  const track = form.querySelector('[name="track"]');
  const done = modal.querySelector('[data-consult-done]');
  const doneText = modal.querySelector('[data-consult-done-text]');
  const fail = form.querySelector('[data-consult-fail]');
  const submit = form.querySelector('[type="submit"]');
  const submitLabel = submit.querySelector('[data-consult-label]');
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  // Publishing recolours the form red; marketing and "both" stay charcoal.
  const syncIdentity = () => {
    const pub = track.value === 'publishing';
    form.classList.toggle('id-publishing', pub);
    form.classList.toggle('id-marketing', !pub);
  };
  track.addEventListener('change', syncIdentity);

  const reset = () => {
    form.reset();
    form.hidden = false;
    done.hidden = true;
    fail.hidden = true;
    form.querySelectorAll('.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
    });
  };

  // Bootstrap fires these as DOM events, so no window.bootstrap is needed.
  modal.addEventListener('show.bs.modal', (e) => {
    if (!done.hidden) reset(); // a finished request starts fresh next time
    const want = e.relatedTarget?.dataset.track;
    if (want && [...track.options].some((o) => o.value === want)) track.value = want;
    syncIdentity();
  });
  modal.addEventListener('shown.bs.modal', () => {
    form.querySelector('[name="name"]').focus();
  });

  const checks = [
    ['name', (v) => v.length > 0],
    ['email', emailOk],
    ['goals', (v) => v.length > 0],
  ];

  const validate = () => {
    let first = null;
    for (const [name, ok] of checks) {
      const el = form.elements[name];
      const bad = !ok(el.value.trim());
      el.classList.toggle('is-invalid', bad);
      if (bad) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
      if (bad && !first) first = el;
    }
    if (first) first.focus();
    return !first;
  };

  // Once a field has been flagged, clear its error as soon as it is fixed.
  form.addEventListener('input', (e) => {
    const row = checks.find(([n]) => n === e.target.name);
    if (row && e.target.classList.contains('is-invalid') && row[1](e.target.value.trim())) {
      e.target.classList.remove('is-invalid');
      e.target.removeAttribute('aria-invalid');
    }
  });

  const setBusy = (busy) => {
    submit.disabled = busy;
    submitLabel.textContent = busy ? submit.dataset.sending : submit.dataset.label;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    fail.hidden = true;
    if (!validate()) return;

    const data = new FormData(form);
    const endpoint = form.dataset.endpoint;

    if (endpoint) {
      setBusy(true);
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
      } catch {
        setBusy(false);
        fail.hidden = false;
        return;
      }
      setBusy(false);
    }

    const name = String(data.get('name')).trim().split(/\s+/)[0];
    const trackLabel = track.options[track.selectedIndex].text.replace(/^[^:]+:\s*/, '').toLowerCase();
    doneText.textContent = doneText.dataset.template
      .replace('{name}', name)
      .replace('{track}', trackLabel);

    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
}
