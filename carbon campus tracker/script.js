function updateValue(type) {

    if(type === "car") {
        let value = document.getElementById("carSlider").value;
        document.getElementById("carValue").innerText = value + " KM";
    }

    if(type === "bus") {
        let value = document.getElementById("busSlider").value;
        document.getElementById("busValue").innerText = value + " KM";
    }

    if(type === "electricity") {
        let value = document.getElementById("electricitySlider").value;
        document.getElementById("electricityValue").innerText = value + " kWh";
    }

    if(type === "waste") {
        let value = document.getElementById("wasteSlider").value;
        document.getElementById("wasteValue").innerText = value + " kg";
    }

    if(type === "food") {
        let value = document.getElementById("foodSlider").value;
        document.getElementById("foodValue").innerText = value + " Meals";
    }
}

function calculateCarbon() {

    let university = document.getElementById("university").value;

    let car = Number(document.getElementById("carSlider").value);
    let bus = Number(document.getElementById("busSlider").value);
    let electricity = Number(document.getElementById("electricitySlider").value);
    let waste = Number(document.getElementById("wasteSlider").value);
    let food = Number(document.getElementById("foodSlider").value);

    let transportEmission = (car * 0.21) + (bus * 0.05);
    let electricityEmission = electricity * 0.82;
    let wasteEmission = waste * 0.5;
    let foodEmission = food * 2.5;   // avg meat emission

    let total = transportEmission + electricityEmission + wasteEmission + foodEmission;

    localStorage.setItem("university", university);
    localStorage.setItem("transport", transportEmission.toFixed(2));
    localStorage.setItem("electricity", electricityEmission.toFixed(2));
    localStorage.setItem("waste", wasteEmission.toFixed(2));
    localStorage.setItem("food", foodEmission.toFixed(2));
    localStorage.setItem("totalEmission", total.toFixed(2));

    alert("Carbon Calculated Successfully!");
}

function goResult() {
    window.location.href = "result.html";
}

function goReduce() {
    window.location.href = "reduce.html";
}