var loginNameInput = document.getElementById("login-name");
var loginEmailInput = document.getElementById("login-email");
var loginPasswordInput = document.getElementById("login-password");

var addUserBtn = document.getElementById("addUser");
var userList = [];
if (localStorage.getItem("users") != null) {
  userList = JSON.parse(localStorage.getItem("users"));
}
function addUser() {
  if (
    emailCheck() != true &&
    nameValidation() &&
    emailValidation() &&
    passwordValidation()
  ) {
    var user = {
      name: loginNameInput.value.trim(),
      email: loginEmailInput.value.trim(),
      password: loginPasswordInput.value.trim(),
    };
    userList.push(user);
    localStorage.setItem("users", JSON.stringify(userList));
    document.getElementById("success-message").classList.remove("d-none");
    clearForm();
    // window.location.href = "../index.html"
  }
}
function clearForm() {
  loginNameInput.value = null;
  loginEmailInput.value = null;
  loginPasswordInput.value = null;
  loginNameInput.classList.remove("is-valid");
  loginNameInput.classList.remove("is-invalid");
  loginEmailInput.classList.remove("is-valid");
  loginEmailInput.classList.remove("is-invalid");
  loginPasswordInput.classList.remove("is-valid");
  loginPasswordInput.classList.remove("is-invalid");
}
function emailCheck() {
  for (var i = 0; i < userList.length; i++) {
    if (userList[i].email === loginEmailInput.value.trim()) {
      document.getElementById("email-message").classList.remove("d-none");
      document.getElementById("success-message").classList.add("d-none");
      return true;
    }
  }

  document.getElementById("email-message").classList.add("d-none");
  return false;
}
function nameValidation() {
  var nameMsg = document.getElementById("name-message");
  var regex = /^[A-Za-z]{2,}$/;
  var text = loginNameInput.value.trim();
  if (regex.test(text)) {
    nameMsg.classList.add("d-none");
    loginNameInput.classList.add("is-valid");
    loginNameInput.classList.remove("is-invalid");
    return true;
  } else {
    nameMsg.classList.remove("d-none");
    loginNameInput.classList.remove("is-valid");
    loginNameInput.classList.add("is-invalid");
    return false;
  }
}

function emailValidation() {
  var emailMsg = document.getElementById("email-alert");
  var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  var text = loginEmailInput.value.trim();
  if (regex.test(text)) {
    emailMsg.classList.add("d-none");
    loginEmailInput.classList.add("is-valid");
    loginEmailInput.classList.remove("is-invalid");
    return true;
  } else {
    emailMsg.classList.remove("d-none");
    loginEmailInput.classList.remove("is-valid");
    loginEmailInput.classList.add("is-invalid");
    return false;
  }
}
function passwordValidation() {
  var passMsg = document.getElementById("password-message");
  var regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  var text = loginPasswordInput.value.trim();
  if (regex.test(text)) {
    passMsg.classList.add("d-none");
    loginPasswordInput.classList.add("is-valid");
    loginPasswordInput.classList.remove("is-invalid");
    return true;
  } else {
    passMsg.classList.remove("d-none");
    loginPasswordInput.classList.remove("is-valid");
    loginPasswordInput.classList.add("is-invalid");
    return false;
  }
}
loginNameInput.addEventListener("input", hideSuccessMessage);
loginEmailInput.addEventListener("input", hideSuccessMessage);
loginPasswordInput.addEventListener("input", hideSuccessMessage);

function hideSuccessMessage() {
  document.getElementById("success-message").classList.add("d-none");
}

addUserBtn.addEventListener("click", function () {
  addUser();
});
