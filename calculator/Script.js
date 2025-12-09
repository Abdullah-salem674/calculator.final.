function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    let display = document.getElementById("display").value;
    document.getElementById("display").value = display.slice(0, -1);
}

function calculateResult() {
    try {
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    } catch (error) {
        document.getElementById("display").value = "Error";
    }
}

// ✅ الدوال العلمية الجديدة

function sqrt() {
    let x = document.getElementById("display").value;
    document.getElementById("display").value = Math.sqrt(x);
}

function square() {
    let x = document.getElementById("display").value;
    document.getElementById("display").value = Math.pow(x, 2);
}

function sin() {
    let x = document.getElementById("display").value;
    document.getElementById("display").value = Math.sin(x * Math.PI / 180);
}

function cos() {
    let x = document.getElementById("display").value;
    document.getElementById("display").value = Math.cos(x * Math.PI / 180);
}