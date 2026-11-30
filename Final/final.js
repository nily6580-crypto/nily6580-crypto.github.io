const numbersInside = document.querySelector("#phone-number");
const buttons = document.querySelectorAll(".digit");

let phoneNumber = "";

for (const button of buttons) {
  button.addEventListener("click", () => {
    if (phoneNumber.length < 10) {
      phoneNumber += button.dataset.digit;

      const digits = phoneNumber.padEnd(10, "X");
      const areaCode = digits.slice(0, 3);
      const firstThree = digits.slice(3, 6);
      const lastFour = digits.slice(6, 10);

      numbersInside.textContent = `(${areaCode}) ${firstThree}-${lastFour}`;
    }
  });
}


