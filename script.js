const form = document.querySelector("#booking-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const dateInput = document.querySelector("#date");
  const timeInput = document.querySelector("#time");
  const countInput = document.querySelector("#count");

  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const dateError = document.querySelector("#date-error");
  const countError = document.querySelector("#count-error");

  const confirmation = document.querySelector("#confirmation");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    if (dateInput.value === "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }

    const count = Number(countInput.value);
    if (count >= 1 && count <= 8) {
      countError.classList.add("hidden");
    } else {
      countError.classList.remove("hidden");
      allOk = false;
    }

    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Vi har tagit emot din bokning för " +
        count +
        " personer den " +
        dateInput.value +
        " kl " +
        timeInput.value +
        ". Vi bekräftar till " +
        emailInput.value +
        ".";
      confirmation.classList.remove("hidden");
      form.classList.add("hidden");
    }
  });
}
