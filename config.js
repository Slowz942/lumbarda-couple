/* =============================================================
   LES TERRASSES DE LUMBARDA — CONFIGURATION DU MOTEUR DE RÉSERVATION
   =============================================================
   Ce fichier est le SEUL à modifier pour activer la réservation
   en ligne. Aucune connaissance technique requise.

   Principe : le site n'enregistre aucune réservation lui-même.
   Il ouvre le moteur de réservation de votre channel manager
   (Smoobu, Beds24, Lodgify…) qui est LUI connecté à Booking.com
   et Airbnb. C'est ce qui garantit zéro doublon : un seul
   calendrier, mis à jour en temps réel sur tous les canaux.

   Variables disponibles dans les URL :
     {checkin}  -> date d'arrivée   (AAAA-MM-JJ)
     {checkout} -> date de départ   (AAAA-MM-JJ)
     {guests}   -> nombre de voyageurs
     {lang}     -> langue du visiteur (fr, en, it, de, hr)
     {unit}     -> identifiant de l'appartement (champ "id" ci-dessous)

   En mode "request" (actuel), le bouton Réserver ouvre le calendrier puis un
   formulaire de demande : Thierry reçoit un email, le client un accusé de réception.
   Pour passer à Smoobu : mettre mode: "modal" et remplir les URL ci-dessous.
   ============================================================= */

window.LT_CONFIG = {

  /* "request"  : demande de réservation traitée à la main (email à Thierry + accusé au client),
                  sans paiement en ligne. Mode actuel, en attendant Smoobu.
     "modal"    : le moteur Smoobu s'ouvre dans une fenêtre sur le site (dès que "url" est rempli)
     "redirect" : le moteur s'ouvre dans un nouvel onglet                                        */
  mode: "request",

  currency: "EUR",

  /* Règles affichées dans le calendrier du site */
  maxGuests: 2,   // personnes maximum par appartement
  minNights: 2,   // nombre de nuits minimum si une date n'est dans aucune période ci-dessous
  maxDaysAhead: 365, // réservation possible jusqu'à 12 mois à l'avance : au-delà, Airbnb n'exporte plus son calendrier

  /* Frais de ménage demandés sur Airbnb et Booking. Sur le site, ils sont offerts :
     le récapitulatif de réservation affiche ce montant barré, avec la mention « Offerts ».
     Mettre 0 pour n'afficher que « Offerts ». */
  cleaningFee: 15,

  /* =============================================================
     GRILLE TARIFAIRE — la seule chose à modifier pour changer les prix
     =============================================================
     Une ligne par période (dates au format "MM-JJ", du ... au ... inclus).
       price     : prix par nuit EN DIRECT sur ce site (en euros)
       platform  : tarif de base des plateformes, pour mémoire (n'est plus affiché sur le site)
       minNights : nombre de nuits minimum, selon la date d'arrivée
       cancel    : conditions d'annulation, "firm" (ferme) pour toutes les périodes, comme sur Airbnb :
                   remboursement intégral jusqu'à 30 jours avant l'arrivée, 50 % entre 30 et 7 jours,
                   rien à moins de 7 jours (détail dans cgv.html, rubrique 5)
     Le tableau « Tarifs » du site, le calendrier de réservation et
     l'estimation du prix utilisent automatiquement ces lignes.
     ============================================================= */
  rates: [
    { from: "01-01", to: "03-31", price:  89, platform:  99, minNights: 2, cancel: "firm"     },
    { from: "04-01", to: "04-30", price:  98, platform: 109, minNights: 2, cancel: "firm"     },
    { from: "05-01", to: "05-31", price: 107, platform: 119, minNights: 3, cancel: "firm"     },
    { from: "06-01", to: "06-18", price: 125, platform: 139, minNights: 3, cancel: "firm"     },
    { from: "06-19", to: "06-30", price: 143, platform: 159, minNights: 3, cancel: "firm"     },
    { from: "07-01", to: "07-16", price: 161, platform: 179, minNights: 5, cancel: "firm"     },
    { from: "07-17", to: "08-13", price: 179, platform: 199, minNights: 7, cancel: "firm"     },
    { from: "08-14", to: "08-31", price: 161, platform: 179, minNights: 5, cancel: "firm"     },
    { from: "09-01", to: "09-17", price: 143, platform: 159, minNights: 5, cancel: "firm"     },
    { from: "09-18", to: "09-30", price: 125, platform: 139, minNights: 3, cancel: "firm"     },
    { from: "10-01", to: "10-31", price: 107, platform: 119, minNights: 2, cancel: "firm"     },
    { from: "11-01", to: "12-31", price:  89, platform:  99, minNights: 2, cancel: "firm"     }
  ],

  /* Dates particulières : elles passent avant la grille ci-dessus */
  specialDates: [
    { dates: ["12-24", "12-31"], price: 134, platform: 149, minNights: 2, cancel: "firm",
      label: { fr: "24 et 31 décembre", en: "24 and 31 December", it: "24 e 31 dicembre", de: "24. und 31. Dezember", hr: "24. i 31. prosinca" } }
  ],

  /* Dernière minute : réduction sur les dates encore libres, selon le nombre de jours avant l'arrivée.
     Appliquée automatiquement à l'estimation affichée dans le calendrier. */
  lastMinute: [
    { daysBefore: 3, discount: 15 },   // à 3 jours ou moins de l'arrivée : -15 %
    { daysBefore: 7, discount: 10 }    // à 7 jours ou moins de l'arrivée : -10 %
  ],

  /* -------- URL GÉNÉRALE (page listant tous les appartements) --------
     SMOOBU : Réglages > Moteur de réservation > "Lien de la page de réservation"
       ex : "https://booking.smoobu.com/LesTerrassesLumbarda?arrival={checkin}&departure={checkout}&adults={guests}&lang={lang}"
     BEDS24 : Réglages > Moteur de réservation > Lien
       ex : "https://beds24.com/booking2.php?propid=XXXXXX&checkin={checkin}&checkout={checkout}&numadult={guests}&lang={lang}"
  */
  url: "",

  /* -------- URL PAR APPARTEMENT (optionnel mais recommandé) --------
     Permet d'ouvrir directement le bon appartement quand le visiteur
     clique "Réserver" sur sa fiche. Laissez "url" vide pour utiliser
     l'URL générale ci-dessus.
     SMOOBU : chaque appartement a son propre lien de réservation
       ex : "https://booking.smoobu.com/LesTerrassesLumbarda/123456?arrival={checkin}&departure={checkout}&adults={guests}&lang={lang}"
     BEDS24 : ajoutez &roomid=XXXX à l'URL générale
  */
  units: {
    apt1: { id: "", name: "Appartement 1", url: "" },
    apt2: { id: "", name: "Appartement 2", url: "" },
    apt3: { id: "", name: "Appartement 3", url: "" },
    apt4: { id: "", name: "Appartement 4", url: "" }
  }
};
