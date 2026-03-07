/**
 * Forms Module
 * Handles form validation, submission, and interactions
 */

export function initForms() {
    document.querySelectorAll('form[data-validate]').forEach(form => initFormValidation(form));
    document.querySelectorAll('form[data-ajax]').forEach(form => initAjaxForm(form));
    initCharacterCounters();
    initPasswordToggles();
}

function initFormValidation(form) {
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });

    form.addEventListener('submit', (e) => {
        let isValid = true;
        inputs.forEach(input => { if (!validateField(input)) isValid = false; });
        if (!isValid) {
            e.preventDefault();
            const firstInvalid = form.querySelector('.error');
            if (firstInvalid) firstInvalid.focus();
        }
    });
}

function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.required;

    let isValid = true;
    let errorMessage = '';

    if (required && !value) {
        isValid = false;
        errorMessage = 'Field ini wajib diisi';
    }

    if (isValid && value && type === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            isValid = false;
            errorMessage = 'Email tidak valid';
        }
    }

    if (!isValid) showFieldError(field, errorMessage);
    else clearFieldError(field);

    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    const formGroup = field.closest('.form-group') || field.parentElement;
    let errorEl = formGroup.querySelector('.form-error');
    if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'form-error';
        formGroup.appendChild(errorEl);
    }
    errorEl.textContent = message;
    errorEl.style.display = 'flex';
}

function clearFieldError(field) {
    field.classList.remove('error');
    const formGroup = field.closest('.form-group') || field.parentElement;
    const errorEl = formGroup.querySelector('.form-error');
    if (errorEl) errorEl.style.display = 'none';
}

function initAjaxForm(form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('[type="submit"]');
        const originalText = submitBtn?.innerHTML;

        let isValid = true;
        form.querySelectorAll('input, textarea, select').forEach(input => {
            if (!validateField(input)) isValid = false;
        });
        if (!isValid) return;

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="loader loader-sm"></span> Loading...';
        }

        try {
            const response = await fetch(form.action, {
                method: form.method || 'POST',
                body: new FormData(form),
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content,
                    'X-Requested-With': 'XMLHttpRequest'
                }
            });

            const data = await response.json();
            if (response.ok) {
                if (window.Poltek?.Toast) window.Poltek.Toast.success(form.dataset.successMessage || 'Berhasil!');
                if (form.dataset.resetOnSuccess !== 'false') form.reset();
                if (data.redirect) window.location.href = data.redirect;
            } else {
                throw new Error(data.message || 'Terjadi kesalahan');
            }
        } catch (error) {
            if (window.Poltek?.Toast) window.Poltek.Toast.error(error.message);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        }
    });
}

function initCharacterCounters() {
    document.querySelectorAll('textarea[data-max-length]').forEach(textarea => {
        const max = parseInt(textarea.dataset.maxLength);
        const counter = document.createElement('div');
        counter.className = 'character-counter text-sm text-gray-500 mt-1';
        const update = () => {
            counter.textContent = `${textarea.value.length} / ${max}`;
            counter.classList.toggle('text-red-500', textarea.value.length > max);
            textarea.classList.toggle('error', textarea.value.length > max);
        };
        textarea.parentElement.appendChild(counter);
        textarea.addEventListener('input', update);
        update();
    });
}

function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const input = document.getElementById(toggle.dataset.togglePassword);
            if (input) {
                input.type = input.type === 'password' ? 'text' : 'password';
                const icon = toggle.querySelector('svg');
                if (icon) icon.style.opacity = input.type === 'text' ? '1' : '0.5';
            }
        });
    });
}
