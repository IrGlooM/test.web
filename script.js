alert("Hello")

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const errorMessage = document.getElementById('errorMessage');
    const loginCard = document.querySelector('.login-card');

    // Toggle Show/Hide Password
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        // Ubah ikon mata (opsional: bisa tambah SVG berbeda untuk hide)
    });

    // Handle Form Submit
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === 'Admin' && password === 'Admin') {
            // Redirect ke home.html
            window.location.href = 'home.html';
        } else {
            // Tampilkan error dengan fade-in dan shake
            errorMessage.textContent = 'Username atau password salah!';
            errorMessage.classList.add('show');
            loginCard.classList.add('shake');

            // Hapus shake setelah animasi selesai
            setTimeout(() => {
                loginCard.classList.remove('shake');
            }, 500);
        }
    });
});