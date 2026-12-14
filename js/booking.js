const form = document.getElementById("bookingForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const techName = form.getAttribute("data-tech");
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const address = document.getElementById("address").value;

  successMessage.style.display = "block";
  successMessage.innerHTML = `
    <strong>Booking Confirmed! </strong><br>
    Technician: <b>${techName}</b><br>
    Date &amp; Time: ${date} (${time})<br>
    Address: ${address}
  `;

  form.reset();
});