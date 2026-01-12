document.addEventListener("DOMContentLoaded", () => {
  const reservationForm = document.getElementById("reservationForm");
  const reservationMessage = document.getElementById("reservationMessage");

  const contactForm = document.getElementById("contactForm");
  const contactMessage = document.getElementById("contactMessage");

  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nom = document.getElementById("nom").value.trim();
      const type = document.getElementById("type").value;
      const dateDebut = document.getElementById("dateDebut").value;
      const dateFin = document.getElementById("dateFin").value;

      if (!nom || !type || !dateDebut || !dateFin) {
        reservationMessage.textContent = "Veuillez remplir tous les champs.";
        reservationMessage.style.color = "#ff6b6b";
        return;
      }

      reservationMessage.textContent =
        "Votre demande de réservation a bien été enregistrée (simulation).";
      reservationMessage.style.color = "#66fcf1";
      reservationForm.reset();
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      contactMessage.textContent =
        "Votre message a bien été envoyé (simulation).";
      contactMessage.style.color = "#66fcf1";
      contactForm.reset();
    });
  }
});