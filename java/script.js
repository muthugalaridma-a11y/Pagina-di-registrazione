document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let errorMessages = [];
    
    // Recupero i valori dei campi
    const nome = document.getElementById("nome").value.trim();
    const cognome = document.getElementById("cognome").value.trim();
    const dataNascita = document.getElementById("dataNascita").value.trim();
    const luogoNascita = document.getElementById("luogoNascita").value.trim();
    const email = document.getElementById("email").value.trim();
    const emailConferma = document.getElementById("emailConferma").value.trim();
    const password = document.getElementById("password").value.trim();
    
    // Controllo campi obbligatori
    if (!nome || !cognome || !dataNascita || !luogoNascita || !email || !emailConferma || !password) {
        errorMessages.push("Tutti i campi sono obbligatori.");
    }

    // Verifica che le due email siano uguali
    if (email !== emailConferma) {
        errorMessages.push("Le email non corrispondono.");
    }

    // Controllo della password
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[,!£$&%§]).{8,}$/;
    if (!passwordRegex.test(password)) {
        errorMessages.push("La password deve contenere almeno 8 caratteri, una lettera minuscola, una maiuscola, un numero e un carattere speciale tra: ,!£$&%§");
    }

    // Se ci sono errori, mostro i messaggi
    const errorMessagesContainer = document.getElementById("errorMessages");
    if (errorMessages.length > 0) {
        errorMessagesContainer.innerHTML = errorMessages.map(msg => `<p>${msg}</p>`).join('');
    } else {
        // Altrimenti, procedo con la registrazione (esempio di successo)
        errorMessagesContainer.innerHTML = `<p>Registrazione completata con successo!</p>`;
    }
        // Controllo nome e cognome (no numeri)
    const nomeRegex = /^[A-Za-zÀ-ÿ\s]+$/;

    if (!nomeRegex.test(nome)) {
        errorMessages.push("Il nome non può contenere numeri.");
    }

    if (!nomeRegex.test(cognome)) {
        errorMessages.push("Il cognome non può contenere numeri.");
    }
    if (nome && !nomeRegex.test(nome)) {
        errorMessages.push("Il nome non può contenere numeri.");
    }

    if (cognome && !nomeRegex.test(cognome)) {
        errorMessages.push("Il cognome non può contenere numeri.");
    }
});
