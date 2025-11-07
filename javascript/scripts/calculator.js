let calculation = JSON.parse(localStorage.getItem('calculation')) || '';
console.log(calculation);
document.querySelector('.js-calculation').innerHTML = calculation;

function updateCalculation(value){
    calculation += value;
    localStorage.setItem('calculation', JSON.stringify(calculation));
    document.querySelector('.calculation').innerHTML = calculation;
    console.log(calculation);
    document.querySelector('.js-calculation').innerHTML = calculation;
}