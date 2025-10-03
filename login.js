function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
  
    const savedUser = localStorage.getItem("username");
    const savedPass = localStorage.getItem("password");
  
    if (user === savedUser && pass === savedPass) {
      window.location.href = "mainwebsite.html"; // go to main website
    } else {
      document.getElementById("error").innerText = "❌ Invalid username or password!";
    }
  }
  
  