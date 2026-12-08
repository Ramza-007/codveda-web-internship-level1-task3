// JavaScript source code

// 1. DROPDOWN: FILTER THE PROJECT CARDS

const filter      = document.getElementById("filter");
const filterbtn   = document.getElementById("filterBtn");
const filterLabel = document.getElementById("filterLabel");
const menu        = filter.querySelector('.dropdown-menu');
const options     = [...menu.querySelectorAll('[role="option"]')];
const cards       = [...document.querySelectorAll('.card')];
const emptyMsg = document.getElementById("emptyMsg");

// Open the menu and focus the selected option (or the first one)
function openMenu() {
    menu.hidden = false;
    filterbtn.setAttribute("aria-expanded", "true");
    const selected = options.find(o => o.getAttribute('aria-selected') === 'true');
    (selected || options[0]).focus();
}

// Close the menu and optionally return focus to the button
function closeMenu(returnFocus = false) {
    menu.hidden = true;
    filterBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) filterBtn.focus();
}

// Apply the filter and update the UI
function applyFilter(option) {
    const value = option.dataset.filter;
    options.forEach(o => o.setAttribute('aria-selected', String(o === option)));
    filterLabel.textContent = option.textContent;

    let visible = 0;
    cards.forEach(card => {
        const show = value === 'all' || card.dataset.category === value;
        card.hidden = !show;
        if (show) visible++;
    });
    emptyMsg.hidden = visible > 0;
    closeMenu(true);
}

filterBtn.addEventListener('click', () => {
    if (menu.hidden) openMenu(); else closeMenu();
});

options.forEach((option, i) => {
    option.addEventListener('click', () => applyFilter(option));
    option.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); applyFilter(option); }
        if (e.key === 'ArrowDown') { e.preventDefault(); options[(i + 1) % options.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); options[(i - 1 + options.length) % options.length].focus(); }
        if (e.key === 'Escape') closeMenu(true);
    });
});

// Clicking anywhere outside the dropdown closes it
document.addEventListener('click', e => {
    if (!filter.contains(e.target)) closeMenu();
});

// 2. MODAL: PROJECT DETAILS
const projects = {
    eventease: {
        title: 'EventEase Booking System',
        body: 'A web application for booking venues and events, built with ASP.NET Core MVC.',
        tags: 'ASP.NET Core MVC'
    },
    handyhub: {
        title: 'HandyHub',
        body: 'A marketplace app that connects residents with home service providers. Still in development.',
        tags: 'In development'
    },
    quickchatbot: {
        title: 'QuickChatBot',
        body: 'A chatbot that answers questions about a cybersecurity awareness, built with C#.',
        tags: 'C#'
    },
    portfolio: {
        title: 'This portfolio',
        body: 'A single-page site built with HTML, CSS and JavaScript for the Codveda internship.',
        tags: 'HTML, CSS, JavaScript'
    }
};

// Show the modal with the project details when a "View Details" button is clicked
const modal = document.getElementById('modal');

document.querySelectorAll('[data-project]').forEach(btn => {
    btn.addEventListener('click', () => {
        const project = projects[btn.dataset.project];
        if (!project) {
            console.warn('No project data found for', btn.dataset.project);
            return;
        }
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalBody').textContent = project.body;
        document.getElementById('modalTags').textContent = project.tags;
        modal.showModal();
    });
});

document.getElementById('modalClose').addEventListener('click', () => modal.close());

// Clicking the dark backdrop also closes the modal
modal.addEventListener('click', e => {
    if (e.target === modal) modal.close();
});

// ===== 3. CONTACT FORM VALIDATION =====
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const fields = [...form.querySelectorAll('input, textarea')];

// One rule per field: returns an error message, or '' if the value is fine
const rules = {
    name: v => v.trim().length < 2 ? 'Enter your name (at least 2 characters).' : '',
    email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? 'Enter a valid email, like name@example.com.' : '',
    message: v => v.trim().length < 10 ? 'Write a message of at least 10 characters.' : ''
};

function validateField(input) {
    const error = rules[input.name](input.value);
    document.getElementById(input.name + 'Err').textContent = error;
    input.setAttribute('aria-invalid', error ? 'true' : 'false');
    return error === '';
}

fields.forEach(field => {
    // Check a field when the user leaves it
    field.addEventListener('blur', () => validateField(field));
    // Once it shows an error, re-check as they type so the error clears
    field.addEventListener('input', () => {
        status.hidden = true;
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
});

form.addEventListener('submit', e => {
    e.preventDefault();               // stop the page from reloading
    status.hidden = true;

    const results = fields.map(validateField);
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) { firstBad.focus(); return; }

    // There is no back end yet, so we just confirm and reset the form
    status.textContent = 'Thanks, ' + form.name.value.trim() + '! Your message passed validation.';
    status.hidden = false;
    form.reset();
    fields.forEach(f => f.removeAttribute('aria-invalid'));
});