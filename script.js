// Apre l'invito e nasconde la busta
function openEnvelope() {
    document.getElementById('envelopeSection').style.display = 'none';
    document.getElementById('invitationSection').style.display = 'block';
}

// Apre la modale per il Dress Code
function openDressCode() {
    document.getElementById('dressModal').style.display = 'flex';
}

// Chiude la modale del Dress Code
function closeDressCode() {
    document.getElementById('dressModal').style.display = 'none';
}

// Chiude la modale cliccando fuori dall'immagine
window.onclick = function(event) {
    const modal = document.getElementById('dressModal');
    if (event.target === modal) {
        closeDressCode();
    }
};
