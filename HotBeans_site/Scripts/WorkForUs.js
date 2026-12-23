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
