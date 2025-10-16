// --- SCRIPT JAVASCRIPT ---
const form = document.getElementById("formulaire");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Empêche le rechargement de la page

  // Récupération des valeurs saisies
  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const annee = document.getElementById("annee").value;
  const probleme = document.getElementById("probleme").value.trim();
  const bibliotheque = document.getElementById("bibliotheque").value;
  const solution = document.getElementById("solution").value.trim();

  if (nom && prenom && annee && probleme && bibliotheque && solution) {
    message.textContent = `Merci ${prenom} ! Vos réponses ont bien été enregistrées ✅`;
    message.style.color = "green";
    form.reset();
  } else {
    message.textContent = "Veuillez remplir tous les champs ❌";
    message.style.color = "red";
  }
});
