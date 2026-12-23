function ValidateVacancyForm() {
  var valid = true;
  var firstName = document.getElementById("fname").value.trim();
  var lastName = document.getElementById("sname").value.trim();
  var yes = document.getElementById("ukResidentYes").checked;
  var no = document.getElementById("ukResidentNo").checked;
  var phone = document.getElementById("telNo").value.trim();
  var job = document.getElementById("JobType").value;

  document.getElementById("fNameError").textContent = "";
  document.getElementById("sNameError").textContent = "";
  document.getElementById("ukResidentError").textContent = "";
  document.getElementById("telNoError").textContent = "";
  document.getElementById("JobTypeError").textContent = "";

  if (firstName === "") {
    document.getElementById("fNameError").textContent =
      "Please enter your first name";
    valid = false;
  }
  if (lastName === "") {
    document.getElementById("sNameError").textContent =
      "Please enter your last name";
    valid = false;
  }
  if (!yes && !no) {
    document.getElementById("ukResidentError").textContent =
      "Please select Yes or No";
    valid = false;
  }
  if (!/^\d{10,12}$/.test(phone)) {
    document.getElementById("telNoError").textContent =
      "Enter a telephone number containing 10 to 12 digits";
    valid = false;
  }
  if (job === "") {
    document.getElementById("JobTypeError").textContent =
      "Please choose a job";
    valid = false;
  }
  return valid;
}
// Returns true if the number looks like a valid UK landline or mobile number
function isValidUKNumber(number) {
  // Only digits, spaces, brackets, hyphens and a leading + are allowed
  if (!/^\+?[\d\s()-]+$/.test(number)) {
    return false;
  }

  // Remove spaces, brackets and hyphens, then turn +44 or 0044 into 0
  var cleaned = number.replace(/[\s()-]/g, "").replace(/^(\+44|0044)0?/, "0");

  // 01 numbers have 10 or 11 digits; 02, 03 and 07 numbers have 11
  return /^0(1\d{8,9}|[237]\d{9})$/.test(cleaned);
}

function ValidateVacancyForm() {
  var form = document.forms["VacancyApplicationForm"];
  var isValid = true;

  // Shows a message (or clears it if the message is empty)
  function setError(id, message) {
    document.getElementById(id).textContent = message;
    if (message !== "") {
      isValid = false;
    }
  }

  var firstName = form.fname.value.trim();
  var lastName = form.sname.value.trim();
  var telNo = form.telNo.value.trim();

  setError("fNameError", firstName === "" ? "Please enter your first name." : "");
  setError("sNameError", lastName === "" ? "Please enter your last name." : "");
  setError("ukResidentError", form.ukResident.value === "" ? "Please select Yes or No." : "");

  if (telNo === "") {
    setError("telNoError", "Please enter your telephone number.");
  } else if (!isValidUKNumber(telNo)) {
    setError("telNoError", "Please enter a valid UK phone number, e.g. 07700 900123.");
  } else {
    setError("telNoError", "");
  }

  setError("JobTypeError", form.JobType.value === "" ? "Please choose a job." : "");

  // false stops the form from being submitted
  return isValid;
}
