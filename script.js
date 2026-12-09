
// 1. Console Log
function showConsole() {
    console.log("Hello Students!");
    console.log("Welcome to JavaScript");
    console.log("Today we are learning JavaScript");
}

// 2. Alert
function showAlert() {
    alert("Welcome to JavaScript!");
}

// 3. Confirm
function showConfirm() {
    let result = confirm("Do you want to continue?");

    if (result == true) {
        alert("You clicked OK!");
    } else {
        alert("You clicked Cancel!");
    }
}

// 4. Prompt
function showPrompt() {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        document.getElementById("output").textContent =
            "Welcome " + name;
    }
}

// 5. Document Write
function showDocument() {
    document.write("Hello Students!");
    document.write("<h2>Welcome to JavaScript</h2>");
}

// 6. Inner HTML
function showHTML() {
    document.getElementById("output").innerHTML =
        "<h2>Hello Students!</h2><p>Learning JavaScript is Easy!</p>";
}

// 7. Text Content
function showText() {
    document.getElementById("output").textContent =
        "JavaScript is a Programming Language!";
}
