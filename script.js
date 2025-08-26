// script.js

// Efek Hover pada Link
const links = document.querySelectorAll('.link-card');

links.forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.backgroundColor = '#ddd'; // Ubah warna latar belakang saat mouse masuk
    link.style.transform = 'scale(1.05)'; // Berikan sedikit efek zoom
    link.style.transition = 'all 0.2s ease-in-out'; // Tambahkan transisi untuk efek yang lebih halus
  });

  link.addEventListener('mouseleave', () => {
    link.style.backgroundColor = '#f9f9f9'; // Kembalikan warna latar belakang semula
    link.style.transform = 'scale(1)'; // Kembalikan ukuran semula
  });
});

// Animasi Sederhana saat Halaman Dimuat
document.addEventListener('DOMContentLoaded', () => {
  const profile = document.querySelector('.profile');
  profile.style.opacity = 0; // Set opacity awal menjadi 0
  profile.style.transform = 'translateY(-20px)'; // Pindahkan sedikit ke atas

  // Animasikan profile setelah halaman dimuat
  setTimeout(() => {
    profile.style.opacity = 1; // Fade in
    profile.style.transform = 'translateY(0)'; // Kembalikan ke posisi semula
    profile.style.transition = 'all 0.5s ease-out'; // Tambahkan transisi
  }, 200); // Delay sedikit sebelum animasi dimulai
});
