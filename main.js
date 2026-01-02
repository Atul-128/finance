// ================= LOAD HEADER =================
fetch("header.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;


    // HEADER LOAD HONE KE BAAD MENU JS
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });
    }
  });


// ================= LOAD FOOTER =================
fetch("footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });


  function openAppointment() {
    window.location.href = "bookAppointment.html";
  }

  function openFacility() {
    window.location.href = "facility.html";
  }

  function toggleServices() {
    const extra = document.querySelector('.extra-services');
    const btn = document.getElementById('viewAllBtn');

    extra.classList.toggle('hidden');

    btn.innerText =
    btn.innerText === "View All" ? "Show Less" : "View All";
}

const loanForm = document.getElementById("loanForm");
if (loanForm) {
  loanForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name")?.value || "";
    const mobile = document.getElementById("mobile")?.value || "";
    const email = document.getElementById("email")?.value || "";
    const amount = document.getElementById("amount")?.value || "";
    const loanType = document.getElementById("loanType")?.value || "";
    const income = document.getElementById("income")?.value || "";
    const address = document.getElementById("address")?.value || "";

    // WhatsApp number: country code + phone WITHOUT '+'
    const whatsappNumber = "916900623390";

    const message = `*📄 Loan Application Request*\n👤 Name: ${name}\n📞 Mobile: ${mobile}\n📧 Email: ${email}\n💰 Loan Amount: ₹${amount}\n🏦 Loan Type: ${loanType}\n💵 Monthly Income: ₹${income}\n🏠 Address: ${address}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp in new tab/window
    window.open(whatsappURL, "_blank");

    // Show success popup if present
    const popup = document.getElementById("successPopup");
    if (popup) popup.classList.remove("hidden");

    // Reset form
    this.reset();
  });
}

function closePopup() {
  document.getElementById("successPopup").classList.add("hidden");
}
