// TAB SWITCHING
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* --- FUNGSI MODAL --- */
const orderModal = document.getElementById("orderModal");
const orderBtns = document.querySelectorAll("#order-now-btn, #hero-order, #contact-order");
const closeModalBtn = document.getElementById("closeModal");
const cancelModalBtn = document.getElementById("cancelModal");

// Inisialisasi: Pastikan modal tersembunyi saat halaman dimuat
if (orderModal) {
    orderModal.classList.remove("show");
    orderModal.setAttribute("aria-hidden", "true");
}

function showModal() {
    if (!orderModal) return; 
    orderModal.classList.add("show");
    orderModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Mencegah scroll di background
}

function hideModal() {
    if (!orderModal) return; 
    orderModal.classList.remove("show");
    orderModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "auto";
}

// Event Listeners untuk menampilkan modal
orderBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        showModal();
    });
});

// Event Listeners untuk menyembunyikan modal
if (closeModalBtn) closeModalBtn.addEventListener("click", hideModal);
if (cancelModalBtn) cancelModalBtn.addEventListener("click", hideModal);

// Menyembunyikan modal saat mengklik di luar dialog
if (orderModal) {
    orderModal.addEventListener('click', function (e) {
        if (e.target === orderModal) {
            hideModal();
        }
    });
}


// YEAR AUTO
document.getElementById("year").textContent = new Date().getFullYear();