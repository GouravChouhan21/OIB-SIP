document.addEventListener('DOMContentLoaded', function() {
    const tempInput = document.getElementById('temperature');
    const convertBtn = document.getElementById('convert');
    const resultValue = document.querySelector('.result-value');
    const resultUnit = document.querySelector('.result-unit');
    const fromUnits = document.getElementsByName('from-unit');
    const toUnits = document.getElementsByName('to-unit');

    // Conversion functions
    const conversions = {
        celsiusToFahrenheit: (celsius) => (celsius * 9/5) + 32,
        celsiusToKelvin: (celsius) => celsius + 273.15,
        fahrenheitToCelsius: (fahrenheit) => (fahrenheit - 32) * 5/9,
        fahrenheitToKelvin: (fahrenheit) => ((fahrenheit - 32) * 5/9) + 273.15,
        kelvinToCelsius: (kelvin) => kelvin - 273.15,
        kelvinToFahrenheit: (kelvin) => ((kelvin - 273.15) * 9/5) + 32
    };

    // Get selected units
    function getSelectedUnit(units) {
        for (let unit of units) {
            if (unit.checked) return unit.value;
        }
    }

    // Update result unit display
    function updateResultUnit(toUnit) {
        switch(toUnit) {
            case 'celsius':
                resultUnit.textContent = '°C';
                break;
            case 'fahrenheit':
                resultUnit.textContent = '°F';
                break;
            case 'kelvin':
                resultUnit.textContent = 'K';
                break;
        }
    }

    // Validate input
    function validateInput(value) {
        if (value === '' || isNaN(value)) {
            tempInput.classList.add('error');
            return false;
        }
        const fromUnit = getSelectedUnit(fromUnits);
        if (fromUnit === 'kelvin' && value < 0) {
            tempInput.classList.add('error');
            return false;
        }
        tempInput.classList.remove('error');
        return true;
    }

    // Convert temperature
    function convertTemperature() {
        const value = parseFloat(tempInput.value);
        if (!validateInput(value)) {
            resultValue.textContent = '--';
            return;
        }

        const fromUnit = getSelectedUnit(fromUnits);
        const toUnit = getSelectedUnit(toUnits);
        let result;

        // Same unit conversion
        if (fromUnit === toUnit) {
            result = value;
        } else {
            // Convert to Celsius first if not already in Celsius
            let celsius;
            switch(fromUnit) {
                case 'celsius':
                    celsius = value;
                    break;
                case 'fahrenheit':
                    celsius = conversions.fahrenheitToCelsius(value);
                    break;
                case 'kelvin':
                    celsius = conversions.kelvinToCelsius(value);
                    break;
            }

            // Convert from Celsius to target unit
            switch(toUnit) {
                case 'celsius':
                    result = celsius;
                    break;
                case 'fahrenheit':
                    result = conversions.celsiusToFahrenheit(celsius);
                    break;
                case 'kelvin':
                    result = conversions.celsiusToKelvin(celsius);
                    break;
            }
        }

        resultValue.textContent = result.toFixed(2);
        updateResultUnit(toUnit);
    }

    // Event listeners
    convertBtn.addEventListener('click', convertTemperature);
    tempInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') convertTemperature();
    });
    tempInput.addEventListener('input', () => {
        if (tempInput.classList.contains('error')) {
            validateInput(tempInput.value);
        }
    });

    // Update result unit when target unit changes
    toUnits.forEach(unit => {
        unit.addEventListener('change', () => {
            updateResultUnit(unit.value);
            if (tempInput.value) convertTemperature();
        });
    });
});
