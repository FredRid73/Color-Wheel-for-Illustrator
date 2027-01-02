# Historique

## 1.4.7 — 2027-01-02 — à valider dans Illustrator
- Hauteur minimale CEP de 500 px (au lieu de 360), hauteur initiale 540 px.
- Roue ajustée à la hauteur disponible sans réduire les textes ; les boutons du bas restent de même hauteur.
- Défilement de secours si Illustrator restaure des dimensions inférieures à la limite.
- Calculs et intégration Illustrator inchangés.

## 1.4.6 — 2026-12-29
- Accès direct au sélecteur d'harmonies, sans bouton intermédiaire.
- Curseurs, aperçu et palette légèrement compactés ; textes principaux et poignées conservés.
- AutoVisible désactivé dans le manifeste pour les nouvelles installations, conformément au précédent dépannage.
- Calcul des harmonies et intégration Illustrator inchangés ; validation par l'auteur sous Illustrator 2027 sur Mac Apple Silicon le 29 décembre 2026. Windows et autres configurations non vérifiés.

## 1.4.5 — 2026-12-02
- Analogues ordonnés par écart angulaire croissant, teinte principale au centre ; même ordre pour le nuancier et la copie HEX.
- Validation Illustrator nécessaire.

## 1.4.4 — 2026-12-02
- Interface harmonies plus compacte, hauteur initiale 640 px.
- Analogues : écart initial 15°, minimum 5°, réglages indépendants par règle pendant la session.
- Validation dans Illustrator nécessaire.

## 1.4.3 — 2026-12-02
- Rétablissement des harmonies et groupes de nuances depuis la version 1.4 originale, sans les correctifs graphiques expérimentaux.
- Affichage 1.3.1 rétabli par l'utilisateur après dépannage CEP ; version complète à valider.

## 1.3.1 — 2026-12-02
- Restauration du code exact de la version 1.3 après échec des correctifs d'affichage 1.4.1 et 1.4.2.
- Harmonies temporairement retirées ; historique Git conservé.

## 1.4.2 — 2026-12-02
- Tentative de rendu logiciel CEP via paramètres CEF du manifeste.
- Retrait du transform CSS et du PNG de secours.
- Correctif non testé dans Illustrator.

## 1.4.1 — 2026-12-02
- Taille explicite de la roue et suppression de la limite liée à la hauteur du panneau.
- Image de secours PNG issue du canvas pour contourner un éventuel défaut de composition CEP.
- Correctif à tester dans Illustrator.

## 1.4 — 2026-12-02
- Modes compact et harmonies, neuf règles HSV, angle réglable.
- Palette cliquable, groupe de nuances Illustrator, copie HEX et lecture de couleur de référence.
- Validation dans Illustrator nécessaire.

## 1.3 — 2026-12-02
- Suppression des indicateurs fond/contour et du texte associé.
- Messages de succès masqués, erreurs conservées.
- Suppression de l'interrogation périodique ; la cible native reste lue par host.jsx à chaque application.
- Synchronisation native de la v1.2 confirmée par l'utilisateur ; interface 1.3 à tester.

## 1.2 — 2026-12-02
- Lecture de la cible native via isStrokeActive / isFillActive.
- Synchronisation toutes les 350 ms et relecture avant application.
- Carrés indicateurs uniquement ; validation sur Illustrator 2027 nécessaire.

## 1.1 — 2026-12-01
- Curseurs saturation et valeur HSV avec dégradés dynamiques.
- Application automatique au relâchement, suppression du bouton Appliquer et du menu déroulant.
- Cible fond/contour par carrés et X local au panneau ; pas de synchronisation native.
- Roue adaptative. Validation dans Illustrator à effectuer.

## 1.0.1 — 2026-12-01
- Remplacement des événements pointer et de setPointerCapture par les événements souris classiques après signalement de la roue bloquée sur le rouge.
- Correction à valider dans Illustrator.

## 1.0 — 2026-12-01
- Première extension CEP expérimentale : roue HSV, HEX, RVB, fond/contour, application au relâchement.
- Validation dans Illustrator restant à effectuer.
