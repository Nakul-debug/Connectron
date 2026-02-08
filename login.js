document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const enteredEmail = document.getElementById("email").value.trim();
    const enteredPassword = document.getElementById("password").value.trim();
  
    const storedEmail = localStorage.getItem("userEmail");
    const storedPassword = localStorage.getItem("userPassword");
  
    if (enteredEmail === storedEmail && enteredPassword === storedPassword) {
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "home.html"; // create later
    } else {
      document.getElementById("error").innerText =
        "Incorrect email or password";
    }
  });
  