//   Project Title: Password Strength Analyzer

//   Name: Ayan Ullah         Roll No: 323

//   Semester: 7th            Department: Information Technology

//   Subject: Cybersecurity   Lecturer: Arbab Waseem Abbas

// Password Strength Analyzer - JavaScript
// This file performs password checks and updates the webpage.

// Get important HTML elements
const input = document.getElementById('password');
const fill = document.getElementById('fill');
const rating = document.getElementById('rating');
const suggestions = document.getElementById('suggestions');

// A small list of common passwords for demonstration
const commonWords = [
    'password',
    '123456',
    '123456789',
    'qwerty',
    'admin',
    'letmein',
    'welcome',
    'iloveyou'
];

// Six password security checks
const tests = {
    // Check password length
    length: p => p.length >= 12,

    // Check uppercase letters
    upper: p => /[A-Z]/.test(p),

    // Check lowercase letters
    lower: p => /[a-z]/.test(p),

    // Check numbers
    number: p => /[0-9]/.test(p),

    // Check special characters
    special: p => /[^A-Za-z0-9]/.test(p),

    // Check common passwords
    common: p => p.length > 0 &&
        !commonWords.includes(p.toLowerCase())
};

// Main password analysis function
function analyze() {

    const p = input.value;

    // Reset the application if input is empty
    if (!p) {
        fill.style.width = '0';
        rating.textContent = 'Waiting for password…';

        suggestions.innerHTML =
            '<li>Enter a sample password to see suggestions.</li>';

        Object.keys(tests).forEach(key => mark(key, false));
        return;
    }

    let score = 0;

    // Perform all six security checks
    for (const [key, test] of Object.entries(tests)) {

        const passed = test(p);

        mark(key, passed);

        if (passed) {
            score++;
        }
    }

    // Calculate percentage score
    const percent = Math.round(score / 6 * 100);

    fill.style.width = percent + '%';

    // Determine password strength
    let level;
    let colour;

    if (score <= 2) {
        level = 'Weak';
        colour = '#ef6b73';

    } else if (score <= 4) {
        level = 'Moderate';
        colour = '#f4bd50';

    } else if (score === 5) {
        level = 'Strong';
        colour = '#58b9e8';

    } else {
        level = 'Very strong (by these basic rules)';
        colour = '#67e8b5';
    }

    // Display password strength
    fill.style.background = colour;

    rating.textContent =
        level + ' — ' + score + '/6 checks passed';

    rating.style.color = colour;

    // Generate suggestions for improvement
    const tips = [];

    if (p.length < 12) {
        tips.push('Use at least 12 characters.');
    }

    if (!/[A-Z]/.test(p)) {
        tips.push('Add an uppercase letter.');
    }

    if (!/[a-z]/.test(p)) {
        tips.push('Add a lowercase letter.');
    }

    if (!/[0-9]/.test(p)) {
        tips.push('Add a number.');
    }

    if (!/[^A-Za-z0-9]/.test(p)) {
        tips.push('Add a special character.');
    }

    if (!tests.common(p)) {
        tips.push('Avoid common passwords and predictable patterns.');
    }

    // Display a message if all checks pass
    if (tips.length === 0) {
        tips.push(
            'Good basic result. Prefer a unique passphrase and never reuse passwords.'
        );
    }

    // Show suggestions on the webpage
    suggestions.innerHTML =
        tips.map(tip => '<li>' + tip + '</li>').join('');
}

// Update the security check indicators
function mark(key, passed) {

    const element = document.getElementById(key);

    element.classList.toggle('pass', passed);

    element.querySelector('span').textContent =
        passed ? '✓' : '✕';
}

// Analyze password whenever the user types
input.addEventListener('input', analyze);

// Show or hide the password
document.getElementById('toggle').addEventListener('click', () => {

    const showPassword = input.type === 'password';

    input.type = showPassword ? 'text' : 'password';

    document.getElementById('toggle').textContent =
        showPassword ? 'Hide' : 'Show';
});