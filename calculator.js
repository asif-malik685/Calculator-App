function press(value) {
  let display = document.getElementById("display");

  if (value === ".") {
    if (display.innerHTML.includes(".")) {
      return;
    }
  }
  if (display.innerHTML === "0") {
    display.innerHTML = "";
  }
  display.innerHTML = display.innerHTML + value;
}

function calculate() {
  let display = document.getElementById("display");

  try {
    display.innerHTML = eval(display.innerHTML);
  } catch (error) {
    display.innerHTML = "error";
  }
}

function reset() {
  let display = document.getElementById("display");
  display.innerHTML = "";
}

function backspace() {
  let display = document.getElementById("display");
  display.innerHTML = display.innerHTML.slice(0, -1);
}

function percentage() {
  let display = document.getElementById("display");
  display.innerHTML = display.innerHTML / 100;
}

document.addEventListener("keydown", function (event) {
  console.log(event.key);
  if (event.key >= "0" && event.key <= "9") {
    press(event.key);
  }
  if (
    event.key === "+" ||
    event.key === "-" ||
    event.key === "*" ||
    event.key === "/"
  ) {
    press(event.key);
  }
  if (event.key === "Enter") {
    calculate();
  }
  if (event.key === "Backspace") {
    backspace();
  }
  if (event.key === "Escape") {
    reset();
  }
});
