var signUpEmailInput = document.getElementById("signEmail");
var signUpPasswordInput = document.getElementById("signPassword");
var errorMsg = document.getElementById("error-message");
var incorrectMsg = document.getElementById("incorrect-message");
var loginBtn = document.getElementById("loginBtn");
if (localStorage.getItem("users") != null) {
  userList = JSON.parse(localStorage.getItem("users"));
}
function login() {
  if (loginValidation()) {
    return;
  }
  var found = false;
  for (var i = 0; i < userList.length; i++) {
    if (
      userList[i].email == signUpEmailInput.value &&
      userList[i].password == signUpPasswordInput.value
    ) {
      localStorage.setItem("userDetails", JSON.stringify(userList[i]));
      window.location.href = "../html/main3.html";
      clearForm();
      found = true;
      break;
    }
  }
  if (!found) {
    incorrectMsg.classList.remove("d-none");
  }
}
function clearForm() {
  signUpEmailInput.value = "";
  signUpPasswordInput.value = "";
}

function loginValidation() {
  if (signUpEmailInput.value == "" || signUpPasswordInput.value == "") {
    errorMsg.classList.remove("d-none");
    incorrectMsg.classList.add("d-none");
    return true;
  } else {
    errorMsg.classList.add("d-none");

    return false;
  }
}

loginBtn.addEventListener("click", function () {
  login();
});