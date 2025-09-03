 document.getElementById("signupForm").addEventListener("submit", function(e){
      e.preventDefault(); // prevent reload

      let pass = document.getElementById("password").value;
      let cpass = document.getElementById("confirmPassword").value;

      if(pass !== cpass){
        alert("❌ Passwords do not match!");
        return;
      }

      document.getElementById("successMsg").classList.remove("d-none");
      this.reset();
    });