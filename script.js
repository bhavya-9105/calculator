let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldResetDisplay = false;
let history = JSON.parse(localStorage.getItem('calcHistory')) || [];

function updateDisplay() {
    document.getElementById('currentDisplay').textContent = currentValue;
    if (operator && previousValue) {
        document.getElementById('prevDisplay').textContent = previousValue + ' ' + operator;
    } else {
        document.getElementById('prevDisplay').textContent = '';
    }
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentValue = num;
        shouldResetDisplay = false;
    } else {
        if (currentValue === '0' && num !== '.') {
            currentValue = num;
        } else if (num === '.' && currentValue.includes('.')) {
            return;
        } else {
            currentValue += num;
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator && !shouldResetDisplay) {
        calculate();
    }
    operator = op;
    previousValue = currentValue;
    shouldResetDisplay = true;
    updateDisplay();
}

function calculate() {
    if (!operator || shouldResetDisplay) return;

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    switch(operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '×': result = prev * current; break;
        case '÷': result = current !== 0 ? prev / current : 0; break;
        case '%': result = prev % current; break;
        default: return;
    }

    result = Math.round(result * 100000000) / 100000000;
    
    const calculation = `${previousValue} ${operator} ${currentValue} = ${result}`;
    history.unshift(calculation);
    if (history.length > 20) history.pop();
    localStorage.setItem('calcHistory', JSON.stringify(history));
    updateHistoryDisplay();

    currentValue = result.toString();
    operator = null;
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentValue = '0';
    previousValue = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function toggleSign() {
    currentValue = (parseFloat(currentValue) * -1).toString();
    updateDisplay();
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    if (history.length === 0) {
        historyList.innerHTML = '<div class="empty-state">No calculations yet</div>';
        document.getElementById('clearHistoryBtn').style.display = 'none';
    } else {
        historyList.innerHTML = history.map((item, idx) => 
            `<div class="history-item" onclick="useHistoryItem('${item}')">
                <span class="history-calc">${item}</span>
            </div>`
        ).join('');
        document.getElementById('clearHistoryBtn').style.display = 'block';
    }
}

function clearHistory() {
    history = [];
    localStorage.removeItem('calcHistory');
    updateHistoryDisplay();
}

function useHistoryItem(item) {
    const result = item.split(' = ')[1];
    currentValue = result;
    shouldResetDisplay = true;
    updateDisplay();
}

function showTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('history-tab').style.display = tab === 'history' ? 'block' : 'none';
    document.getElementById('converter-tab').style.display = tab === 'converter' ? 'none' : 'block';
    
    const buttons = document.querySelectorAll('.tab-btn');
    if (tab === 'history') {
        buttons[0].classList.add('active');
    } else {
        buttons[1].classList.add('active');
    }
}

function convertLength(from, value) {
    if (!value || value === '') {
        document.getElementById(from === 'meters' ? 'feet' : 'meters').value = '';
        return;
    }
    const num = parseFloat(value);
    const result = from === 'meters' ? num * 3.28084 : num / 3.28084;
    document.getElementById(from === 'meters' ? 'feet' : 'meters').value = result.toFixed(4);
}

function convertWeight(from, value) {
    if (!value || value === '') {
        document.getElementById(from === 'kg' ? 'lbs' : 'kg').value = '';
        return;
    }
    const num = parseFloat(value);
    const result = from === 'kg' ? num * 2.20462 : num / 2.20462;
    document.getElementById(from === 'kg' ? 'lbs' : 'kg').value = result.toFixed(4);
}

function convertTemp(from, value) {
    if (!value || value === '') {
        document.getElementById(from === 'celsius' ? 'fahrenheit' : 'celsius').value = '';
        return;
    }
    const num = parseFloat(value);
    let result;
    if (from === 'celsius') {
        result = (num * 9/5) + 32;
    } else {
        result = (num - 32) * 5/9;
    }
    document.getElementById(from === 'celsius' ? 'fahrenheit' : 'celsius').value = result.toFixed(4);
}

function convertVolume(from, value) {
    if (!value || value === '') {
        document.getElementById(from === 'liters' ? 'gallons' : 'liters').value = '';
        return;
    }
    const num = parseFloat(value);
    const result = from === 'liters' ? num * 0.264172 : num / 0.264172;
    document.getElementById(from === 'liters' ? 'gallons' : 'liters').value = result.toFixed(4);
}

// Initialize
updateHistoryDisplay();
updateDisplay();

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    else if (e.key === '.') appendNumber('.');
    else if (e.key === '+') appendOperator('+');
    else if (e.key === '-') appendOperator('-');
    else if (e.key === '*') { e.preventDefault(); appendOperator('×'); }
    else if (e.key === '/') { e.preventDefault(); appendOperator('÷'); }
    else if (e.key === 'Enter') { e.preventDefault(); calculate(); }
    else if (e.key === 'Backspace') {
        currentValue = currentValue.slice(0, -1) || '0';
        updateDisplay();
    }
});
