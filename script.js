document.getElementById("volunteerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for volunteering! We'll get in touch soon.");
  this.reset();
});
