const display = document.getElementById('display');

// Append numbers or operators to the display
function appendValue(input) {
    if (display.value === '0' && input !== '.') {
        display.value = input;
    } else {
        display.value += input;
    }
}

// Clear everything
function clearDisplay() {
    display.value = '';
}

// Delete the last character entered
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Evaluate the mathematical expression
function calculate() {
    try {
        // Evaluate the string expression safely
        if (display.value) {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = 'Error';
    }
}