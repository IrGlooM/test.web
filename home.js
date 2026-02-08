alert("congratulations on your login")

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const logoutBtn = document.getElementById('logoutBtn');
    const profileLink = document.getElementById('profileLink');
    const navLinks = document.querySelectorAll('.nav-link[data-page]');

    // Object untuk mapping halaman ke URL (untuk redirect default)
    const pageUrls = {
        home: 'home.html',
        profile: 'profile.html',
        watchlist: 'watchlist.html',
        community: 'community.html',
        logout: 'index.html' // URL untuk logout
    };

    // Object untuk handler khusus per halaman (termasuk logout)
    const pageHandlers = {
        home: function() {
            // Logika khusus untuk home
            alert('Navigating to Home Page');
            window.location.href = pageUrls.home; // Default redirect
        },
        profile: function() {
            // Logika khusus untuk profile
            alert('Navigating to Profile Page');
            window.location.href = pageUrls.profile; // Default redirect
        },
        watchlist: function() {
            // Logika khusus untuk watchlist
            alert('Navigating to Watchlist Page');
            window.location.href = pageUrls.watchlist; // Default redirect
        },
        community: function() {
            // Logika khusus untuk community
            alert('Navigating to Community Page');
            window.location.href = pageUrls.community; // Default redirect
        },
        logout: function() {
            // Logika khusus untuk logout (confirm sebelum redirect)
            if (confirm('Apakah Anda yakin ingin logout?')) {
                alert('Anda telah logout. Redirect ke halaman login.');
                window.location.href = pageUrls.logout; // Redirect ke login
                // Tambah logika lain, misalnya: localStorage.clear(); untuk clear session
            }
            // Jika cancel, tidak ada redirect
        }
    };

    // Toggle Menu untuk Mobile
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });

    // Klik Profile di Kiri Atas -> Redirect ke Profile Page
    profileLink.addEventListener('click', function() {
        alert('Navigating to Profile Page');
        window.location.href = 'profile.html'; // Redirect langsung ke profile.html
    });

    // Klik Nav Link -> Jalankan handler sesuai data-page
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            if (pageHandlers[page]) {
                pageHandlers[page](); // Jalankan handler khusus
            } else {
                console.error(`Handler untuk halaman ${page} tidak ditemukan`);
            }
            navMenu.classList.remove('show'); // Tutup menu di mobile
        });
    });

    // Handle Logout -> Jalankan handler logout
    logoutBtn.addEventListener('click', function() {
        if (pageHandlers.logout) {
            pageHandlers.logout(); // Jalankan handler logout
        } else {
            console.error('Handler untuk logout tidak ditemukan');
        }
    });
});