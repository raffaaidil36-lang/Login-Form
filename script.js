// Mengambil element
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const message = document.getElementById('message');

const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');

const logoutButton = document.getElementById('logoutButton');
const togglePassword = document.getElementById('togglePassword');

// Contoh Akun untuk demo
const akun = {
  email: "raffaaidil36@gmail.com",
  password: "123456"
};

// Logika Proses Login

loginPage.addEventListener('submit', function(event) {

  // Mencegah halaman browser reload
  event.preventDefault();

  // Mengambil input dari user
  const email = emailInput.value;
  const password = passwordInput.value;

  // Memeriksa akun
  if (email === akun.email && password === akun.password) {
    message.style.color = "green";
    message.textContent = "Login berhasil";

    loginPage.hidden = true;
    dashboardPage.hidden = false;
  } else {
    message.style.color = "red";
    message.textContent = "Email atau password salah";
  }

});

// Menampilkan Password
togglePassword.addEventListener('click', function() {

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "Sembunyikan";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "Lihat";
  }

});

// Proses Logout
logoutButton.addEventListener('click', function() {
  
  loginPage.hidden = false;
  dashboardPage.hidden = true;

  loginForm.reset();

  message.textContent = "";
  // togglePassword.textContent = "Lihat"

})