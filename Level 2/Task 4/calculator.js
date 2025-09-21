class Calculator {
    constructor() {
        this.previousOperandElement = document.getElementById('previous-operand');
        this.currentOperandElement = document.getElementById('current-operand');
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') this.currentOperand = '0';
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand = this.currentOperand.toString() + number;
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '0';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = Number(computation.toFixed(8)).toString();
        this.operation = undefined;
        this.previousOperand = '';
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            this.previousOperandElement.textContent = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }

    addKeyboardSupport(event) {
        if (event.key >= '0' && event.key <= '9' || event.key === '.') {
            this.appendNumber(event.key);
            this.updateDisplay();
        }
        if (event.key === '+' || event.key === '-' || 
            event.key === '*' || event.key === '/') {
            let operation = event.key;
            if (operation === '*') operation = '×';
            if (operation === '/') operation = '÷';
            this.chooseOperation(operation);
            this.updateDisplay();
        }
        if (event.key === 'Enter' || event.key === '=') {
            this.compute();
            this.updateDisplay();
        }
        if (event.key === 'Backspace') {
            this.delete();
            this.updateDisplay();
        }
        if (event.key === 'Escape') {
            this.clear();
        }
    }
}

// Initialize calculator and add event listeners
const calculator = new Calculator();

// Add button click handlers
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        // Add animation class
        button.classList.add('button-press');
        setTimeout(() => {
            button.classList.remove('button-press');
        }, 150);

        // Handle button click
        if (button.hasAttribute('data-number')) {
            calculator.appendNumber(button.innerText);
            calculator.updateDisplay();
        } else if (button.hasAttribute('data-operation')) {
            calculator.chooseOperation(button.innerText);
            calculator.updateDisplay();
        } else if (button.hasAttribute('data-action')) {
            switch (button.dataset.action) {
                case 'clear':
                    calculator.clear();
                    break;
                case 'delete':
                    calculator.delete();
                    calculator.updateDisplay();
                    break;
                case 'calculate':
                    calculator.compute();
                    calculator.updateDisplay();
                    break;
            }
        }
    });
});

// Add keyboard support
document.addEventListener('keydown', event => {
    calculator.addKeyboardSupport(event);
});
