document.getElementById("regForm").addEventListener("submit", function(e){
      e.preventDefault(); // stop reload

      // Example validation: check if password matches
      let pass = document.getElementById("password").value;
      let cpass = document.getElementById("cpassword").value;

      if(pass !== cpass){
        alert("❌ Passwords do not match!");
        return;
      }

      // Show success message
      document.getElementById("successMsg").classList.remove("d-none");
      
      // Optionally clear form fields
      this.reset();
    });