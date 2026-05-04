const unitInput = document.getElementById("unit-input");
const convertBtn = document.getElementById("convert-btn");

const lengthEl = document.getElementById("length");
const volumeEl = document.getElementById("volume");
const massEl = document.getElementById("mass");

/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

convertBtn.addEventListener("click", function () {
    let value = Number(unitInput.value);

    // 1. Calculate Length
    let feet = (value * 3.281).toFixed(3);
    let meters = (value / 3.281).toFixed(3);

    // 2. Calculate Volume
    let gallons = (value * 0.264).toFixed(3);
    let liters = (value / 0.264).toFixed(3);

    // 3. Calculate Mass
    let pounds = (value * 2.204).toFixed(3);
    let kilos = (value / 2.204).toFixed(3);

    lengthEl.innerHTML = `<h1>Length (Meter/Feet)</h1>
                          <p>${value} meters = ${feet} feet | ${value} feet = ${meters} meters</p>`;

    volumeEl.innerHTML = `<h1>Volume (Liters/Gallons)</h1>
                          <p>${value} liters = ${gallons} gallons | ${value} gallons = ${liters} liters</p>`;

    massEl.innerHTML = `<h1>Mass (Kilograms/Pounds)</h1>
                        <p>${value} kilos = ${pounds} pounds | ${value} pounds = ${kilos} kilos</p>`;

    unitInput.value = ""
});