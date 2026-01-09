// waits for html to finish loading
document.addEventListener('DOMContentLoaded', function() {

    // add all the input boxes
    const celsiusInput = document.getElementById('celsius');
    const fahrenheitInput = document.getElementById('fahrenheit');
    const kelvinInput = document.getElementById('kelvin');

    // function for all the calculations
    function convertTemp(event) {

        // get input and convert it into a num
        const currentValue = parseFloat(event.target.value)

        if (isNaN(currentValue)) {

            celsiusInput.value = "";
            fahrenheitInput.value = "";
            kelvinInput.value = "";
            return;

        }

        // check which input box triggered the event
        switch (event.target.id) {

            // convert from C to F & K
            case 'celsius':
                fahrenheitInput.value = (currentValue * 1.8) + 32;
                kelvinInput.value = (currentValue + 273.15);
                break;
            
            // convert from F to C & K
            case 'fahrenheit':
                celsiusInput.value = (currentValue - 32) / 1.8;
                kelvinInput.value = parseFloat(celsiusInput.value) + 273.15;
                break;

            // convert from K to F & C
            case 'kelvin':
                celsiusInput.value = currentValue - 273.15;
                fahrenheitInput.value = (parseFloat(celsiusInput.value) * 1.8) + 32;
                break;

        }

    }

    // add event listeners to all 3 boxes
    celsiusInput.addEventListener('input', convertTemp);
    fahrenheitInput.addEventListener('input', convertTemp);
    kelvinInput.addEventListener('input', convertTemp);


})