document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (!loginForm) return;

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    if (!email) {
      alert("Por favor ingresa tu correo.");
      return;
    }
    if (!password) {
      alert("Por favor ingresa tu contraseña.");
      return;
    }

    const user = findUserByEmail(email);
    if (!user || user.password !== password) {
      alert("Correo o contraseña incorrectos.");
      return;
    }

    setSession({ email: user.email });
    window.location.href = `${user.role}.html`;
  });
});
