const buttons = document.querySelectorAll(".btn");
const display = document.querySelector(".display");

let currInput = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    if (value === "C") {
      currInput = "";
      display.textContent = "";
    } else if (value === "=") {
      try {
        let result = eval(currInput);
        display.textContent = result;
        console.log(result);
        currInput = currInput.toString();
      } catch {
        display.textContent = "Error";
        currInput = "";
      }
    } else {
      currInput += value;
      display.textContent = currInput;
    }
  });
});
