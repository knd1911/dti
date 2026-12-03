# Maquettes HTML/CSS — Dreams Tyres International (v6)

Prototype statique responsive de la plateforme DTI. Ouvrir `index.html` dans un navigateur.

## Structure du site (v6)
Menu à 5 entrées : **Accueil · À propos · Produits · Services · Contact** + bouton « Demander un devis ».

- `index.html` : accueil allégé (hero, familles de produits, aperçu des services, pourquoi DTI, CTA)
- `about.html` : entreprise, engagements, **secteurs servis** (`#secteurs`) et **réalisations** (`#realisations`)
- `catalogue.html` : catalogue sans prix publics, recherche et filtre fonctionnels (`?cat=legers|pl|tp|mines|equip`)
- `produit.html` : exemple de fiche produit
- `services.html` : 6 services techniques + bloc « Pour qui ? »
- `contact.html` : formulaire unique qui s’adapte au type de demande (`#devis`, `#assistance`, `#question`), coordonnées cliquables (appel, WhatsApp, email), horaires, emplacement de carte, confirmation après envoi (démo)
- `index-en.html` : aperçu anglais (accueil uniquement)
- `admin.html` : aperçu du tableau de bord (corrigé : barre latérale, indicateurs, module Articles prévu en phase 2)

## Changements v5 → v6
- Pages `secteurs`, `realisations`, `devis`, `assistance` fusionnées dans `about` et `contact`.
- Loader affiché une seule fois par session ; suppression de la lecture à chaque page.
- Admin réparé (structure HTML, sidebar, `noindex`).
- Formulaires : `label for`/`id`, champs obligatoires `required`, types `tel`/`email`.
- Fil d’Ariane cliquable, meta description propre à chaque page, logo réel dans le pied de page.
- Lucide figé en version 0.468.0 (plus de `@latest`), images en `loading="lazy"`.
- Secteurs liés au catalogue ; « Prix sur demande » remplacé par un lien Devis par produit.

## Important
Maquette de présentation uniquement : formulaires non transmis, administration non connectée, coordonnées/références/marques/statistiques fictives ou à confirmer. Polices Google, icônes Lucide et photos Unsplash nécessitent Internet (photos à remplacer par des visuels DTI).

Identité : bleu `#079DD8`, rouge `#E31B2B`, blanc, bleu nuit. Blog : non inclus au lancement (voir module Articles, phase 2).

## Version 7 — carte, contact et avis clients

- Intégration de la carte Google Maps fournie pour les Entrepôts DREAMS TYRES INTERNATIONAL à Ouagadougou, avec lien d'itinéraire.
- Réorganisation visuelle du bloc de coordonnées et de la carte.
- Ajout d'un formulaire d'avis avec note sur cinq étoiles et affichage des avis publiés dans le navigateur.
- Refonte du hero d'accueil en composition éditoriale : présentation DTI à gauche et photographie professionnelle à droite, avec adaptation mobile.
- Harmonisation des couleurs des cartes de contact, formulaires et avis.

**Limite de démonstration :** les avis sont stockés dans le `localStorage` du navigateur utilisé. Pour le vrai site, il faudra un backend, une base de données, une modération des avis et une protection anti-spam. Les coordonnées de téléphone, WhatsApp et email restent à confirmer.


## Version 9 — lisibilité et mobile
- Avis clients affichés avec leur commentaire textuel sur l'accueil (jusqu'à six avis récents).
- Renforcement des contrastes des textes, cartes, formulaires et fonds.
- Refonte responsive mobile : navigation, hero, images, sections, cartes, formulaires, carte Google Maps et pied de page.
- Tailles typographiques et zones tactiles ajustées pour les petits écrans.


## Version 10 — formulaires, liens et avis de présentation
- Conservation des titres et de la composition du hero de la version précédente.
- Textes des champs, libellés, placeholders, commentaires et notes d'aide renforcés en contraste.
- Boutons et liens plus visibles avec états hover et focus accessibles, sans flèches décoratives ajoutées.
- Accueil alimenté par cinq témoignages fictifs de démonstration, explicitement signalés comme tels et remplacés par les avis saisis dans le navigateur lorsqu'ils existent.


## Version 11 — heros internes et mobile
- Titres, fil d'Ariane et textes des heros internes (À propos, Produits, Fiche produit, Services, Contact) en blanc, avec ombre légère pour la lisibilité.
- Photographies ajoutées dans ces heros (voile bleu nuit aux couleurs DTI : #071C2B / #079DD8, étiquette rouge #C52D3B). Le hero de l'accueil reste inchangé.
- Mobile : heros compacts, titres adaptés (≈28–36 px), zones tactiles ≥ 44 px, grilles et formulaires en une colonne, pas de défilement horizontal.


## Version 12 — application mobile et témoignages
- Bloc « Un besoin pneumatique ? Parlons de votre projet. » : titre et texte en blanc (toutes pages).
- Accueil : sous la liste des témoignages, section « Vous avez collaboré avec DTI ? » + bouton **Ajouter un témoignage** (fenêtre sur ordinateur, tiroir sur mobile : nom, activité, note, texte, consentement). Le témoignage s'affiche en tête de liste (stockage navigateur, démo ; backend + modération requis en production).
- Mobile (≤ 760 px), interface type application : barre d'app (retour, titre qui apparaît au défilement, appel), barre d'onglets (Accueil, Produits, Devis, Services, Plus), feuille « Plus », actions rapides, carrousels, listes groupées, catalogue en liste avec recherche + puces de catégories, formulaires de contact en contrôle segmenté, boutons collants, retour tactile, zones sûres (encoche), clavier sans barre d'onglets.
- Nouveaux fichiers : `app.css`, `app.js`, `manifest.webmanifest`, `assets/icon-192.png`, `assets/icon-512.png`.
- Admin non modifié.
- v12.1 : en mobile, étiquettes et puces décoratives masquées (kicker, eyebrows, tags, puces du hero, légende de photo).
- v12.2 : menu mobile (onglets + tiroir Plus) aux libellés plus grands, plus gras et plus contrastés ; onglet actif en bleu avec soulignement rouge.
- v12.3 : correctif défilement mobile (html/body ne sont plus des conteneurs de scroll, loader avec délai de sécurité, transitions de page retirées, carrousels n'interceptent plus le glissement vertical, déverrouillage au retour arrière).
