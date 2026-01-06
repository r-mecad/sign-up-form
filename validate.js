const form = document.getElementById("myform");

  form.addEventListener("submit", function(event) {
    event.preventDefault(); // prevent default form submission

    const username = document.getElementById("firstname").value.trim();
    const password = document.getElementById("password").value;
    const confirmpw = document.getElementById("confirmpw").value;

    if (username === "") {
      alert("First Name cannot be empty!");
      return;
    }

    if (password !== confirmpw) {
      alert("Passwords do not match!");
      return;
    }

    // If all checks pass, redirect to welcome.html
    window.location.href = "newuser.html";
  });