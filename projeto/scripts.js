const buttonConvert = document.querySelector('button')
const selectButton = document.querySelector('.currency-select')
function convertValues() {
    const inputCurrencyValue = document.querySelector('input').value
    const currencyToConvert = document.querySelector('.currency-value-to-convert')
    const currencyConverted = document.querySelector('.currency-value-converted')
    const dolarToday = 5.2
    const eurotoday = 6.2
    const libratoday = 7.1
    const convertedValue = inputCurrencyValue / dolarToday

    if (selectButton.value == 'dolar') {
        currencyConverted.innerHTML = new Intl.NumberFormat('en-us', {
            style: 'currency',
            currency: 'USS'
        }).format(inputCurrencyValue / dolarToday)

    }

    if (selectButton.value == 'euro') {
        currencyConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue / eurotoday)}

    }
        if (selectButton.value == 'libra') {
        currencyConverted.innerHTML = new Intl.NumberFormat('en-LDN', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputCurrencyValue / libratoday)
    }
        


function changeValue() {
    const currencyName = document.getElementById('currency-name')
    const currencyImg = document.querySelector('#currencyImg')
    if (selectButton.value == 'dolar') {
        currencyName.innerHTML = 'Dólar Americano'
        currencyImg.src = './asset/dolar.png'
    }
    if (selectButton.value == 'euro') {
        currencyName.innerHTML = 'Euro'
        currencyImg.src = './asset/euro.png'
    }
     if (selectButton.value == 'libra') {
        currencyName.innerHTML = 'Libra'
        currencyImg.src = './asset/libra.png'
    }




}



selectButton.addEventListener('change', changeValue)
buttonConvert.addEventListener('click', convertValues)