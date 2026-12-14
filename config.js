// Configurazione della sincronizzazione tra app merchant e consumer.
// Incolla qui l'indirizzo del tuo Firebase Realtime Database (vedi SETUP-SYNC.md).
// Se lasci databaseURL vuoto, le app funzionano da sole con i pulsanti "Simula".
window.DJ_CONFIG = {
  databaseURL: "https://pos-rewards-default-rtdb.europe-west1.firebasedatabase.app",
  room: "demo"       // nome della "stanza": cambialo se usi più demo in parallelo (oppure aggiungi ?room=nome all'indirizzo)
};
