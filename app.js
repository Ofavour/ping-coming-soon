const form = document.querySelector("form")
const input = document.querySelector("input")
const notify = document.querySelector(".Notify")
const popUp = document.querySelector('.Pop-up');




form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = input.value.trim();

  if (!value) {
    popUp.textContent = "Whoops! It looks like you forgot to add your email";
    popUp.classList.add("show");
  } else if (!value.endsWith("@gmail.com")) {
    popUp.textContent = "Please provide a valid email address";
    popUp.classList.add("show");
  } else {
    popUp.textContent = "Check your email";
    popUp.classList.add("show");
    input.value = "";
  }
});
 
 
 
 
