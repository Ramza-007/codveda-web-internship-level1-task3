# Codveda Web Development Internship: Level 1, Task 3

An introduction to JavaScript: interactive elements added to my personal portfolio page, built with HTML, CSS and plain JavaScript.

## About the project
This project builds on my Level 1 portfolio. It adds a project filter dropdown, project detail modals and a contact form with live validation. There are no frameworks or libraries.

## Task objectives covered
- **Interactive elements (dropdowns, modals, forms):**
  - A custom dropdown filters the project cards by status.
  - A modal dialog shows details for each project.
  - A contact form collects a name, email and message.
- **Basic JavaScript functions and event listeners:** the code is split into small functions (`openMenu`, `closeMenu`, `applyFilter`, `validateField`) wired up with `click`, `keydown`, `blur`, `input` and `submit` listeners.
- **Form validation with JavaScript:**
  - Name needs at least 2 characters.
  - Email must match a valid email pattern.
  - Message needs at least 10 characters.
  - Errors appear under each field, clear as the user fixes them, and focus moves to the first invalid field on submit.

## Features
- Dropdown filter: All projects, Completed, In development, with an empty-state message
- Keyboard support in the dropdown (Arrow keys, Enter, Space and Escape)
- Modal that closes with the Close button, the Escape key or a click on the backdrop
- Validation messages that are announced to screen readers (`aria-live`)
- Responsive layout for desktop, tablet and mobile

## Built with
- HTML5
- CSS3
- JavaScript (ES6), with no libraries

## How to run
1. Clone or download this repository.
2. Open `index.html` in any modern browser.

No build step or installation is needed.

> The contact form has no back end. After it passes validation, the page shows a confirmation message and resets the form.

## Project structure
├── index.html
├── styles.css
├── script.js
└── README.md
