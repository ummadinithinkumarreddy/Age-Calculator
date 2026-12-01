// Get the elements from the page
const dobInput = document.getElementById("dob");
const calculateBtn = document.getElementById("calculate");
const resetBtn = document.getElementById("reset");
const errorText = document.getElementById("error");
const resultBox = document.getElementById("result");
const yearsEl = document.getElementById("years");
const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");
const detailsEl = document.getElementById("details");

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Today's date without the time part
function getToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// Convert "YYYY-MM-DD" from the date input into a local Date
function parseDate(value) {
  const parts = value.split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

// Number of days in a given month (month is 0 to 11)
function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

// Exact age in years, months and days
function calculateAge(birth, today) {
  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  // Borrow days from earlier months until days is not negative
  let year = today.getFullYear();
  let month = today.getMonth();
  while (days < 0) {
    month--;
    if (month < 0) {
      month = 11;
      year--;
    }
    days += daysInMonth(year, month);
    months--;
  }

  // Borrow months from years if months is negative
  if (months < 0) {
    months += 12;
    years--;
  }

  return { years, months, days };
}

// Days left until the next birthday (0 means it is today)
function daysUntilNextBirthday(birth, today) {
  let next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
  if (next < today) {
    next = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
  }
  return Math.round((next - today) / MS_PER_DAY);
}

function showError(message) {
  errorText.textContent = message;
  resultBox.hidden = true;
}

function handleCalculate() {
  errorText.textContent = "";

  if (!dobInput.value) {
    showError("Please select your date of birth.");
    return;
  }

  const birth = parseDate(dobInput.value);
  const today = getToday();

  if (birth > today) {
    showError("Date of birth cannot be in the future.");
    return;
  }

  const age = calculateAge(birth, today);
  const totalDays = Math.round((today - birth) / MS_PER_DAY);
  const nextBirthday = daysUntilNextBirthday(birth, today);

  yearsEl.textContent = age.years;
  monthsEl.textContent = age.months;
  daysEl.textContent = age.days;

  const birthdayText =
    nextBirthday === 0
      ? "Happy birthday! Today is your birthday."
      : "Your next birthday is in " + nextBirthday + (nextBirthday === 1 ? " day." : " days.");

  detailsEl.textContent =
    "You have lived " + totalDays.toLocaleString("en-IN") + " days. " + birthdayText;

  resultBox.hidden = false;
}

function handleReset() {
  dobInput.value = "";
  errorText.textContent = "";
  resultBox.hidden = true;
  dobInput.focus();
}

// Dates in the future cannot be selected
const t = getToday();
dobInput.max =
  t.getFullYear() +
  "-" +
  String(t.getMonth() + 1).padStart(2, "0") +
  "-" +
  String(t.getDate()).padStart(2, "0");

calculateBtn.addEventListener("click", handleCalculate);
resetBtn.addEventListener("click", handleReset);
dobInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleCalculate();
  }
});
