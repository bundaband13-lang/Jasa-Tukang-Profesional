const WHATSAPP_NUMBER = "6287848702878";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.getElementById("serviceType");
    select.value = link.dataset.service;
  });
});

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const location = document.getElementById("customerLocation").value.trim();
  const service = document.getElementById("serviceType").value;
  const detail = document.getElementById("workDetail").value.trim();

  const message = [
    "Halo Jasa Tukang Profesional, saya ingin konsultasi/pesan layanan.",
    "",
    `Nama: ${name}`,
    `Lokasi pekerjaan: ${location}`,
    `Jenis layanan: ${service}`,
    `Detail pekerjaan: ${detail}`,
    "",
    "Mohon informasi estimasi biaya dan jadwal. Terima kasih."
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
