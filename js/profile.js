if (localStorage.getItem("name")) { document.getElementById("userName").textContent = localStorage.getItem("name"); }
if (localStorage.getItem("email")) { document.getElementById("userEmail").textContent = localStorage.getItem("email"); }
if (localStorage.getItem("phone")) { document.getElementById("userPhone").textContent = localStorage.getItem("phone"); }

document.getElementById("editBtn").addEventListener("click", function () {
document.getElementById("name").value = document.getElementById("userName").textContent;
document.getElementById("email").value = document.getElementById("userEmail").textContent;
document.getElementById("phone").value = document.getElementById("userPhone").textContent;
document.getElementById("viewMode").classList.add("hidden");
document.getElementById("editForm").classList.remove("hidden"); });

document.getElementById("cancelBtn").addEventListener("click", function () {
document.getElementById("editForm").classList.add("hidden");
document.getElementById("viewMode").classList.remove("hidden"); });

document.getElementById("editForm").addEventListener("submit", function (e) { e.preventDefault();
document.getElementById("userName").textContent = document.getElementById("name").value;
document.getElementById("userEmail").textContent = document.getElementById("email").value;
document.getElementById("userPhone").textContent = document.getElementById("phone").value;
localStorage.setItem("name", document.getElementById("name").value);
localStorage.setItem("email", document.getElementById("email").value);
localStorage.setItem("phone", document.getElementById("phone").value);
document.getElementById("editForm").classList.add("hidden");
document.getElementById("viewMode").classList.remove("hidden"); });