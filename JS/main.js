var spanName = document.getElementById("name");
var user = JSON.parse(localStorage.getItem("userDetails"));
var logOutBtn = document.getElementById("logout");

spanName.innerHTML = user.name;

logOutBtn.addEventListener("click", function () {
  window.location.href = "../index.html";
});
