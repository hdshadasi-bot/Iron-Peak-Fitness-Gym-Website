// === Elements (they only exist on some pages) ===
const form = document.getElementById("registration-form");
const workoutButton = document.getElementById("workout-btn");
const darkButton = document.getElementById("dark-btn");

// List of the fields that must be filled
const fields = ["fullname", "email", "phone", "age", "membership", "startdate", "time", "goals"];

// === Registration form validation ===

// Returns true if the email looks like name@domain.com
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Accepts 555-123-4567 or (555) 123-4567
function validatePhone(phone) {
  return /^(\d{3}-|\(\d{3}\) )\d{3}-\d{4}$/.test(phone);
}

// Returns an error message, or an empty text if the field is OK
function checkField(id, value) {
  if (value === "") {
    return "This field is required: " + document.querySelector("label[for='" + id + "']").textContent;
  }
  if (id === "fullname" && value.length < 2) {
    return "Your name is too short.";
  }
  if (id === "email" && !validateEmail(value)) {
    return "Use an email like name@domain.com.";
  }
  if (id === "phone" && !validatePhone(value)) {
    return "Use 555-123-4567 or (555) 123-4567.";
  }
  if (id === "age" && (!Number.isInteger(Number(value)) || value < 16 || value > 99)) {
    return "Age must be a whole number from 16 to 99.";
  }
  if (id === "goals" && value.length < 10) {
    return "Write at least 10 characters for your goals.";
  }
  return "";
}

// Shows all the errors in the list above the success message
function showErrors(errors) {
  const list = document.getElementById("error-list");
  list.innerHTML = "";
  for (let i = 0; i < errors.length; i++) {
    const item = document.createElement("li");
    item.textContent = errors[i];
    list.appendChild(item);
  }
}

// Returns the monthly price for a plan
function getPrice(plan) {
  switch (plan) {
    case "Basic": return 25;
    case "Premium": return 45;
    case "Student": return 20;
    case "Family": return 70;
    default: return 0;
  }
}

// Runs when the user clicks Register
function handleSubmit(event) {
  event.preventDefault(); // there is no server, so the page never reloads
  const errors = [];

  for (let i = 0; i < fields.length; i++) {
    const input = document.getElementById(fields[i]);
    const message = checkField(fields[i], input.value.trim());
    document.getElementById(fields[i] + "-error").textContent = message;
    input.classList.toggle("invalid", message !== "");
    if (message !== "") {
      errors.push(message);
    }
  }

  const termsMessage = document.getElementById("terms").checked ? "" : "You must accept the terms.";
  document.getElementById("terms-error").textContent = termsMessage;
  if (termsMessage !== "") {
    errors.push(termsMessage);
  }

  showErrors(errors);
  const success = document.getElementById("success");
  if (errors.length === 0) {
    const name = document.getElementById("fullname").value.trim();
    success.textContent = "Welcome to Iron Peak Fitness, " + name + "!";
    form.reset();
    document.getElementById("price").textContent = "";
  } else {
    success.textContent = "";
  }
}

if (form) {
  form.addEventListener("submit", handleSubmit);
  // Show the price when the plan changes
  document.getElementById("membership").addEventListener("change", function (event) {
    const price = getPrice(event.target.value);
    document.getElementById("price").textContent = price ? "Price: $" + price + " per month" : "";
  });
}

// === Workout of the Day ===
const exercises = ["Squats", "Push-ups", "Lunges", "Plank (30 seconds)", "Jumping jacks", "Sit-ups", "Burpees"];

// Picks 3 different exercises at random
function showWorkout() {
  const level = document.getElementById("level").value;
  let reps = 10;
  if (level === "Intermediate") {
    reps = 15;
  } else if (level === "Advanced") {
    reps = 20;
  }

  const choices = exercises.slice(); // copy, so the original stays complete
  const list = document.getElementById("workout-list");
  list.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const index = Math.floor(Math.random() * choices.length);
    const exercise = choices.splice(index, 1)[0];
    const item = document.createElement("li");
    item.textContent = exercise.includes("Plank") ? exercise : exercise + " x " + reps;
    list.appendChild(item);
  }
}

if (workoutButton) {
  workoutButton.addEventListener("click", showWorkout);
}

// === Dark mode ===
if (darkButton) {
  darkButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
  });
}
