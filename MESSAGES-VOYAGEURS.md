# Messages automatiques aux voyageurs

Trois messages, en 5 langues :

- **Réponse à une demande** : disponibilité, prix et lien de paiement Stripe
- **À la confirmation de la réservation**, une fois l’acompte reçu
- **7 jours avant l’arrivée**

Le lien est toujours le même, dans les emails comme sur les QR codes posés sur les tables :

**https://lesterrasses-lumbarda.com/livret-accueil/**

Les QR codes des tables ajoutent seulement le numéro de l’appartement à la fin du lien (`?apt=1` à `?apt=4`). C’est le même livret ; le numéro sert à afficher la bonne photo et le bon nom de wifi. Le fichier `livret-accueil/qr/livret-accueil.png` est le QR code sans numéro, pour un usage général.

## Comment les utiliser

- **Aujourd’hui, en mode demande de réservation** : Thierry répond à chaque demande avec le premier message et un lien de paiement Stripe (voir la fiche « Encaisser les réservations en direct avec Stripe »). Après le paiement, Stripe renvoie le client vers https://lesterrasses-lumbarda.com/merci.html, puis Thierry envoie le message de confirmation. Sur Airbnb, les deux messages peuvent déjà être programmés dans les outils de messagerie de l’hôte. Sur Booking.com, ils peuvent être enregistrés comme modèles de messages.
- **À partir de mars, avec Nowistay** : créer deux messages automatiques, l’un déclenché à la confirmation, l’autre 7 jours avant l’arrivée, et remplacer les crochets par les variables du logiciel (prénom, dates, logement).
- Dans Stripe, donner au lien de paiement un nom qui rappelle le cadeau, par exemple « Acompte séjour Appartement 2, du 12 au 19 juillet (frais de ménage offerts) ». Le voyageur le voit sur la page de paiement et sur son reçu.
- Les mentions entre crochets sont à remplacer : `[Prénom]`, `[date d’arrivée]`, `[date de départ]`, `[numéro]`.
- Les horaires indiqués sont ceux du livret : arrivée à partir de 16 h, départ avant 11 h.
- Boîte à clés : sur le côté de la porte de chaque appartement, code fixe. Airbnb transmet le code automatiquement. Pour Booking.com et les réservations en direct, Thierry l’envoie lui-même avant l’arrivée. Ne jamais écrire le code dans le livret ni dans ce fichier : ils sont publics.

---

## Français

### Réponse à une demande : disponibilité et paiement

**Objet :** Votre séjour aux Terrasses de Lumbarda : disponibilité confirmée

Bonjour [Prénom],

Merci pour votre demande ! L’appartement [numéro] est bien disponible du [date d’arrivée] au [date de départ].

Voici le détail de votre séjour :
- [nombre] nuits : [montant] €
- Frais de ménage : offerts (au lieu de 15 €), parce que vous réservez en direct
- Total : [montant] €

Pour confirmer la réservation, il vous suffit de régler l’acompte de [montant de l’acompte] € par ce lien de paiement sécurisé :
[lien de paiement Stripe]

Le solde sera à régler 30 jours avant votre arrivée. L’annulation est gratuite jusqu’à 30 jours avant l’arrivée. Nos conditions complètes : https://lesterrasses-lumbarda.com/cgv.html

Nous restons à votre disposition pour toute question.
Thierry, Les Terrasses de Lumbarda

### Confirmation de réservation

**Objet :** Votre séjour aux Terrasses de Lumbarda est confirmé

Bonjour [Prénom],

Merci pour votre réservation ! Votre séjour dans l’appartement [numéro] est confirmé, du [date d’arrivée] au [date de départ].

Nous vous attendons le [date d’arrivée], à partir de 16 h. L’arrivée se fait en toute autonomie grâce à une boîte à clés.

Toutes les informations pratiques (accès, parking, wifi, règlement intérieur, bonnes adresses) sont dans notre livret d’accueil :
https://lesterrasses-lumbarda.com/livret-accueil/

Une question ? Répondez simplement à ce message ou écrivez-nous sur WhatsApp au +33 6 84 75 68 51.

À très bientôt à Lumbarda,
Thierry, Les Terrasses de Lumbarda

### 7 jours avant l’arrivée

**Objet :** Plus qu’une semaine avant votre arrivée à Lumbarda

Bonjour [Prénom],

Plus qu’une semaine ! Nous vous attendons le [date d’arrivée], à partir de 16 h, à l’appartement [numéro]. Le départ se fait avant 11 h, le [date de départ].

Pouvez-vous nous indiquer votre heure d’arrivée approximative ? Le code de la boîte à clés vous sera communiqué avant votre arrivée.

Vous pouvez consulter tous les renseignements pratiques ici : itinéraire, parking, wifi, climatisation, bonnes adresses et numéros utiles.
https://lesterrasses-lumbarda.com/livret-accueil/

Sur place, vous retrouverez ce même livret en scannant le QR code posé sur la table.

Bon voyage et à très vite,
Thierry, Les Terrasses de Lumbarda

---

## English

### Reply to a request: availability and payment

**Subject:** Your stay at Les Terrasses de Lumbarda: availability confirmed

Hello [First name],

Thank you for your request! Apartment [number] is available from [arrival date] to [departure date].

Here is the breakdown of your stay:
- [number] nights: €[amount]
- Cleaning fee: free (instead of €15), because you booked direct
- Total: €[amount]

To confirm the booking, simply pay the €[deposit amount] deposit through this secure payment link:
[Stripe payment link]

The balance is due 30 days before your arrival. Cancellation is free up to 30 days before arrival. Our full terms (in French): https://lesterrasses-lumbarda.com/cgv.html

Feel free to contact us with any question.
Thierry, Les Terrasses de Lumbarda

### Booking confirmation

**Subject:** Your stay at Les Terrasses de Lumbarda is confirmed

Hello [First name],

Thank you for your booking! Your stay in apartment [number] is confirmed, from [arrival date] to [departure date].

We look forward to welcoming you on [arrival date], from 4 pm. Check-in is self-service with a key box.

All the practical information (access, parking, Wi-Fi, house rules, our favourite places) is in our welcome book:
https://lesterrasses-lumbarda.com/livret-accueil/

Any questions? Just reply to this message or write to us on WhatsApp at +33 6 84 75 68 51.

See you soon in Lumbarda,
Thierry, Les Terrasses de Lumbarda

### 7 days before arrival

**Subject:** One week to go before your arrival in Lumbarda

Hello [First name],

Only one week to go! We look forward to welcoming you on [arrival date], from 4 pm, in apartment [number]. Check-out is before 11 am on [departure date].

Could you let us know your approximate arrival time? The key box code will be sent to you before your arrival.

You can find all the practical information here: directions, parking, Wi-Fi, air conditioning, our favourite places and useful numbers.
https://lesterrasses-lumbarda.com/livret-accueil/

Once there, you will find the same welcome book by scanning the QR code on the table.

Safe travels and see you very soon,
Thierry, Les Terrasses de Lumbarda

---

## Italiano

### Risposta a una richiesta: disponibilità e pagamento

**Oggetto:** Il vostro soggiorno a Les Terrasses de Lumbarda: disponibilità confermata

Buongiorno [Nome],

grazie per la richiesta! L’appartamento [numero] è disponibile dal [data di arrivo] al [data di partenza].

Ecco il dettaglio del soggiorno:
- [numero] notti: [importo] €
- Pulizie finali: offerte (invece di 15 €), perché avete prenotato direttamente
- Totale: [importo] €

Per confermare la prenotazione basta versare l’acconto di [importo dell’acconto] € tramite questo link di pagamento sicuro:
[link di pagamento Stripe]

Il saldo è da versare 30 giorni prima dell’arrivo. La cancellazione è gratuita fino a 30 giorni prima dell’arrivo. Le nostre condizioni complete (in francese): https://lesterrasses-lumbarda.com/cgv.html

Restiamo a disposizione per qualsiasi domanda.
Thierry, Les Terrasses de Lumbarda

### Conferma della prenotazione

**Oggetto:** Il vostro soggiorno a Les Terrasses de Lumbarda è confermato

Buongiorno [Nome],

grazie per la prenotazione! Il vostro soggiorno nell’appartamento [numero] è confermato, dal [data di arrivo] al [data di partenza].

Vi aspettiamo il [data di arrivo], a partire dalle 16. L’arrivo è autonomo grazie a una cassetta delle chiavi.

Tutte le informazioni pratiche (accesso, parcheggio, Wi-Fi, regolamento, i nostri indirizzi) sono nella nostra guida di benvenuto:
https://lesterrasses-lumbarda.com/livret-accueil/

Una domanda? Rispondete semplicemente a questo messaggio o scriveteci su WhatsApp al +33 6 84 75 68 51.

A presto a Lumbarda,
Thierry, Les Terrasses de Lumbarda

### 7 giorni prima dell’arrivo

**Oggetto:** Manca una settimana al vostro arrivo a Lumbarda

Buongiorno [Nome],

manca solo una settimana! Vi aspettiamo il [data di arrivo], a partire dalle 16, nell’appartamento [numero]. La partenza è entro le 11 del [data di partenza].

Potete indicarci l’orario di arrivo approssimativo? Il codice della cassetta delle chiavi vi sarà comunicato prima del vostro arrivo.

Potete consultare tutte le informazioni pratiche qui: itinerario, parcheggio, Wi-Fi, aria condizionata, i nostri indirizzi e numeri utili.
https://lesterrasses-lumbarda.com/livret-accueil/

Sul posto ritroverete la stessa guida scansionando il QR code sul tavolo.

Buon viaggio e a prestissimo,
Thierry, Les Terrasses de Lumbarda

---

## Deutsch

### Antwort auf eine Anfrage: Verfügbarkeit und Zahlung

**Betreff:** Ihr Aufenthalt in Les Terrasses de Lumbarda: Verfügbarkeit bestätigt

Hallo [Vorname],

vielen Dank für Ihre Anfrage! Das Apartment [Nummer] ist vom [Anreisedatum] bis [Abreisedatum] verfügbar.

Hier die Aufstellung Ihres Aufenthalts:
- [Anzahl] Nächte: [Betrag] €
- Endreinigung: gratis (statt 15 €), weil Sie direkt gebucht haben
- Gesamt: [Betrag] €

Um die Buchung zu bestätigen, zahlen Sie einfach die Anzahlung von [Anzahlungsbetrag] € über diesen sicheren Zahlungslink:
[Stripe-Zahlungslink]

Der Restbetrag ist 30 Tage vor Ihrer Anreise fällig. Die Stornierung ist bis 30 Tage vor Anreise kostenlos. Unsere vollständigen Bedingungen (auf Französisch): https://lesterrasses-lumbarda.com/cgv.html

Bei Fragen sind wir gerne für Sie da.
Thierry, Les Terrasses de Lumbarda

### Buchungsbestätigung

**Betreff:** Ihr Aufenthalt in Les Terrasses de Lumbarda ist bestätigt

Hallo [Vorname],

vielen Dank für Ihre Buchung! Ihr Aufenthalt im Apartment [Nummer] vom [Anreisedatum] bis [Abreisedatum] ist bestätigt.

Wir erwarten Sie am [Anreisedatum] ab 16 Uhr. Die Anreise erfolgt selbstständig über eine Schlüsselbox.

Alle praktischen Informationen (Anfahrt, Parken, WLAN, Hausordnung, unsere Tipps) finden Sie in unserer Willkommensmappe:
https://lesterrasses-lumbarda.com/livret-accueil/

Fragen? Antworten Sie einfach auf diese Nachricht oder schreiben Sie uns per WhatsApp: +33 6 84 75 68 51.

Bis bald in Lumbarda,
Thierry, Les Terrasses de Lumbarda

### 7 Tage vor der Anreise

**Betreff:** Noch eine Woche bis zu Ihrer Ankunft in Lumbarda

Hallo [Vorname],

nur noch eine Woche! Wir erwarten Sie am [Anreisedatum] ab 16 Uhr im Apartment [Nummer]. Die Abreise ist am [Abreisedatum] bis 11 Uhr.

Können Sie uns Ihre ungefähre Ankunftszeit mitteilen? Den Code der Schlüsselbox erhalten Sie vor Ihrer Ankunft.

Alle praktischen Informationen finden Sie hier: Anfahrt, Parken, WLAN, Klimaanlage, unsere Tipps und nützliche Nummern.
https://lesterrasses-lumbarda.com/livret-accueil/

Vor Ort finden Sie dieselbe Willkommensmappe über den QR-Code auf dem Tisch.

Gute Reise und bis ganz bald,
Thierry, Les Terrasses de Lumbarda

---

## Hrvatski

### Odgovor na upit: dostupnost i plaćanje

**Predmet:** Vaš boravak u Les Terrasses de Lumbarda: dostupnost potvrđena

Dobar dan [Ime],

hvala na upitu! Apartman [broj] je slobodan od [datum dolaska] do [datum odlaska].

Pregled vašeg boravka:
- [broj] noći: [iznos] €
- Čišćenje: besplatno (umjesto 15 €), jer ste rezervirali izravno
- Ukupno: [iznos] €

Za potvrdu rezervacije dovoljno je uplatiti predujam od [iznos predujma] € putem ove sigurne poveznice za plaćanje:
[Stripe poveznica za plaćanje]

Ostatak se plaća 30 dana prije dolaska. Otkazivanje je besplatno do 30 dana prije dolaska. Naši potpuni uvjeti (na francuskom): https://lesterrasses-lumbarda.com/cgv.html

Stojimo vam na raspolaganju za sva pitanja.
Thierry, Les Terrasses de Lumbarda

### Potvrda rezervacije

**Predmet:** Vaš boravak u Les Terrasses de Lumbarda je potvrđen

Dobar dan [Ime],

hvala na rezervaciji! Vaš boravak u apartmanu [broj] potvrđen je od [datum dolaska] do [datum odlaska].

Očekujemo vas [datum dolaska], od 16 sati. Dolazak je samostalan, uz kutiju za ključeve.

Sve praktične informacije (pristup, parking, Wi-Fi, kućni red, naše preporuke) nalaze se u našem vodiču za goste:
https://lesterrasses-lumbarda.com/livret-accueil/

Imate pitanje? Jednostavno odgovorite na ovu poruku ili nam pišite na WhatsApp: +33 6 84 75 68 51.

Vidimo se uskoro u Lumbardi,
Thierry, Les Terrasses de Lumbarda

### 7 dana prije dolaska

**Predmet:** Još tjedan dana do vašeg dolaska u Lumbardu

Dobar dan [Ime],

još samo tjedan dana! Očekujemo vas [datum dolaska], od 16 sati, u apartmanu [broj]. Odlazak je [datum odlaska] do 11 sati.

Možete li nam javiti okvirno vrijeme dolaska? Šifru kutije za ključeve dobit ćete prije dolaska.

Sve praktične informacije možete pogledati ovdje: upute, parking, Wi-Fi, klima, naše preporuke i korisni brojevi.
https://lesterrasses-lumbarda.com/livret-accueil/

Na licu mjesta isti vodič otvorit ćete skeniranjem QR koda na stolu.

Sretan put i vidimo se uskoro,
Thierry, Les Terrasses de Lumbarda
