<?php
/**
 * LIENS DE CALENDRIER (iCal) DE CHAQUE APPARTEMENT
 *
 * Le calendrier du site grise automatiquement les dates déjà réservées
 * en lisant ces liens. Un appartement peut avoir plusieurs liens
 * (par exemple Booking.com + Airbnb) : ils sont fusionnés.
 *
 * Où trouver le lien :
 *  - Booking.com : Extranet > Tarifs et disponibilités > Synchroniser les calendriers
 *                  > « Exporter le calendrier » (un lien par appartement)
 *  - Airbnb      : Calendrier > Disponibilité > Synchroniser les calendriers > Exporter
 *  - Smoobu      : Réglages > Appartements > (appartement) > iCal > lien d'export
 *                  => une fois Smoobu en place, UN SEUL lien Smoobu par appartement suffit,
 *                     car Smoobu regroupe déjà Booking + Airbnb + site.
 *
 * IMPORTANT : le dépôt GitHub est PUBLIC. N'écrivez jamais les liens dans ce fichier,
 * ils exposeraient les réservations. Mettez-les dans le secret GitHub AVAILABILITY_ICAL
 * (Settings > Secrets and variables > Actions), au format :
 *   {"apt1":["https://...booking...","https://...airbnb..."],"apt2":[...],"apt3":[...],"apt4":[...]}
 * Au déploiement, ce secret devient le fichier availability-links.json sur OVH,
 * lu en priorité par availability.php. Ce fichier-ci reste vide.
 * Ces fichiers ne sont jamais accessibles depuis internet (bloqués par .htaccess).
 */
return [
    'apt1' => [],
    'apt2' => [],
    'apt3' => [],
    'apt4' => [],
];
