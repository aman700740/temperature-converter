document.getElementById('convertBtn').addEventListener('click', function() {
    // 1. DOM Element References
    const tempInput = document.getElementById('tempInput');
    const unitSelect = document.getElementById('unitSelect').value;
    const errorDiv = document.getElementById('errorMessage');
    
    const resultC = document.getElementById('resultC');
    const resultF = document.getElementById('resultF');
    const resultK = document.getElementById('resultK');

    // Reset error panel and past outputs
    errorDiv.classList.add('hidden');
    errorDiv.textContent = '';
    resetOutputs();

    const rawValue = tempInput.value;

    // 2. Input Validation (Checks empty strings or native invalid formats)
    if (rawValue === "") {
        showError("Please enter a valid numeric temperature value.");
        return;
    }

    const inputTemp = parseFloat(rawValue);

    // 3. Edge Case Handling: Absolute Zero Validation
    // Absolute Zero Constants: -273.15°C, -459.67°F, 0K
    if (unitSelect === 'C' && inputTemp < -273.15) {
        showError("Temperature violation! Physical temperature cannot fall below Absolute Zero (-273.15°C).");
        return;
    } else if (unitSelect === 'F' && inputTemp < -459.67) {
        showError("Temperature violation! Physical temperature cannot fall below Absolute Zero (-459.67°F).");
        return;
    } else if (unitSelect === 'K' && inputTemp < 0) {
        showError("Temperature violation! Physical temperature cannot fall below Absolute Zero (0 K).");
        return;
    }

    // 4. Mathematical Conversions
    let c, f, k;

    switch (unitSelect) {
        case 'C':
            c = inputTemp;
            f = (c * 9/5) + 32;
            k = c + 273.15;
            break;
        case 'F':
            f = inputTemp;
            c = (f - 32) * 5/9;
            k = c + 273.15;
            break;
        case 'K':
            k = inputTemp;
            c = k - 273.15;
            f = (c * 9/5) + 32;
            break;
    }

    // 5. Update UI (Rounding to 2 decimal places to keep layout clean)
    resultC.textContent = `${c.toFixed(2)} °C`;
    resultF.textContent = `${f.toFixed(2)} °F`;
    resultK.textContent = `${k.toFixed(2)} K`;
});

// Helper Function: Show Error Message
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

// Helper Function: Clear Outdated Results
function resetOutputs() {
    document.getElementById('resultC').textContent = '--';
    document.getElementById('resultF').textContent = '--';
    document.getElementById('resultK').textContent = '--';
}