// ============================================
// Get DOM elements
// ============================================
const display = document.getElementById('display');
const basicCalc = document.getElementById('basicCalc');
const scientificCalc = document.getElementById('scientificCalc');
const basicBtn = document.getElementById('basicBtn');
const scientificBtn = document.getElementById('scientificBtn');

// ============================================
// Mode switching functions
// Toggle between Basic and Scientific view
// ============================================

// Switch to Basic Calculator view
function showBasic() {
    basicCalc.classList.remove('hidden');
    scientificCalc.classList.add('hidden');
    basicBtn.classList.add('active');
    scientificBtn.classList.remove('active');
}

// Switch to Scientific Calculator view
function showScientific() {
    scientificCalc.classList.remove('hidden');
    basicCalc.classList.add('hidden');
    scientificBtn.classList.add('active');
    basicBtn.classList.remove('active');
}

// ============================================
// Display manipulation functions
// ============================================

// Append value to display
function appendValue(value) {
    display.value += value;
}

// Clear entire display
function clearAll() {
    display.value = '';
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// ============================================
// Calculation functions
// ============================================

// Evaluate and display result using safe Function constructor
// Avoids using eval() for better security
function calculate() {
    try {
        const result = Function('"use strict"; return (' + display.value + ')')();
        display.value = Number.isFinite(result) ? result : 'Error';
    } catch (e) {
        display.value = 'Error';
    }
}

// Calculate percentage of current value
function percentage() {
    try {
        const result = Function('"use strict"; return (' + display.value + ')')() / 100;
        display.value = Number.isFinite(result) ? result : 'Error';
    } catch (e) {
        display.value = 'Error';
    }
}

// Calculate factorial of current value (n!)
function factorial() {
    try {
        const num = Function('"use strict"; return (' + display.value + ')')();
        // Validate input - must be non-negative integer
        if (num < 0 || !Number.isInteger(num)) {
            display.value = 'Error';
            return;
        }
        // Calculate factorial iteratively
        let result = 1;
        for (let i = 2; i <= num; i++) result *= i;
        display.value = result;
    } catch (e) {
        display.value = 'Error';
    }
}
