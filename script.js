document.addEventListener('DOMContentLoaded', ()=>{
  const loginBtn = document.querySelector('.login-btn');
  loginBtn.addEventListener('click', () => {
    alert('Redirecting to login...'); // Change to your login route
  });
});


// script.js
document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.querySelector('.login-btn');
  const modal = document.getElementById('loginModal');
  const close = document.querySelector('.close');

  loginBtn.addEventListener('click', () => {
    overlay.style.display = "flex";
  });

  close.addEventListener('click', () => {
    overlay.style.display = "none";
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
