gsap.to(".navbar", {
  duration: 0.5,
  backgroundColor: "#537a66ff",
  height: "90px",
  scrollTrigger: {
    trigger: ".navbar",
    scroller: "body",
    start:"top -10%",
    markers: false,
    end: "top -11%",
    scrub: 1,

  }
})
gsap.to("#nav-item", {
  duration: 0,
  color: "#ffffffff !important",
  scrollTrigger: {
    trigger: "#nav-item",
    scroller: "body",
    start:"top -10%",
    markers: false,
    end: "top -11%",
    scrub: 1,

  }
})

function signup() {
      let user = document.getElementById("signupUser").value;
      let pass = document.getElementById("signupPass").value;

      // Save user data in browser
      localStorage.setItem("username", user);
      localStorage.setItem("password", pass);

      document.getElementById("message").innerText = "Signup successful!";
    }

    function login() {
      let user = document.getElementById("loginUser").value;
      let pass = document.getElementById("loginPass").value;

      let storedUser = localStorage.getItem("username");
      let storedPass = localStorage.getItem("password");

      if (user === storedUser && pass === storedPass) {
        document.getElementById("message").innerText = "Login successful 🎉";
      } else {
        document.getElementById("message").innerText = "Invalid username or password!";
      }
    }