# Color Wheel — 1.4.7 — correctif à valider

Panneau CEP Illustrator : roue HSV, réglages de saturation et de valeur, saisie HEX, aperçu RVB, application au fond ou au contour de la sélection automatiquement au relâchement. La cible suit Illustrator via app.isStrokeActive() (repli isFillActive). La cible native est relue lors de chaque application : X dans Illustrator suffit. Les indicateurs fond/contour et les messages de succès sont masqués ; les erreurs restent visibles. En cas d'API indisponible, aucune couleur n'est appliquée. Groupes, tracés, tracés transparents et blocs texte pris en charge ; images et objets spéciaux ignorés. Sans sélection, modifie la couleur par défaut du document. En CMJN, conversion via Illustrator ; les couleurs écran ne garantissent pas la correspondance imprimée.

## Installation Mac
Télécharger le dépôt (Code > Download ZIP), extraire et copier le dossier Color-Wheel dans ~/Library/Application Support/Adobe/CEP/extensions/ (créer les dossiers si nécessaires). Quitter Illustrator. Pour ce panneau local non signé, exécuter dans Terminal : `defaults write com.adobe.CSXS.12 PlayerDebugMode -string 1`. Ce réglage autorise aussi d'autres extensions non signées : n'installer que des sources fiables. Redémarrer Illustrator, Fenêtre > Extensions (ou Extensions héritées) > Color Wheel. Adapter CSXS si le moteur installé diffère. Pour désactiver le mode de développement : `defaults delete com.adobe.CSXS.12 PlayerDebugMode`.

## Validation
CEP 12 ciblé, Illustrator 29+ ; version 1.4.6 validée par l'auteur le 29 décembre 2026 sous Illustrator 2027 sur Mac Apple Silicon. Windows et autres configurations non vérifiés ; des problèmes intermittents de rendu CEP ont été observés sur certaines configurations. Le panneau ne modifie pas les couleurs à chaque mouvement, seulement au relâchement, pour limiter les opérations d'annulation. Aucun installateur signé. Pas de lecture automatique de la sélection ni de gestion ICC de l'aperçu. Tester d'abord dans un document de démonstration.

Documentation CEP : https://github.com/Adobe-CEP/CEP-Resources

## Harmonies
Choisir directement une règle HSV dans le menu en haut du panneau, déplacer les repères ou régler les curseurs. Cliquer sur une couleur pour l'appliquer à la cible native. Ajouter au nuancier crée un groupe de nuances dans le document actif. Copier la palette copie les HEX si CEP autorise le presse-papiers. Couleur de la sélection lit le premier tracé ou texte (ou la couleur par défaut), sans modifier le document. Les nuances de valeur se superposent sur la roue ; les sélectionner dans la palette. Calculs HSV, non identiques à Adobe Color.

Si le panneau devient invisible mais reste interactif, quitter les applications Adobe, réinitialiser le cache CEP propre à Color Wheel et redémarrer le Mac. La restauration de la 1.3 seule n'avait pas suffi ; le redémarrage a rétabli l'affichage. Cause exacte non confirmée.

Les analogues utilisent par défaut un écart de 15° (amplitude 60°), réglable de 5 à 60°. Les autres règles variables conservent 30° par défaut. Hauteur initiale demandée 640 px ; Illustrator peut restaurer la taille mémorisée du panneau.

Les cinq analogues sont présentés dans l'ordre angulaire, avec la teinte principale au centre.


## Version 1.4.6
Le menu des harmonies est visible dès l'ouverture. Les curseurs, l'aperçu HEX/RVB et la palette sont légèrement compactés, sans réduction des textes principaux. Le manifeste désactive AutoVisible, conformément au réglage de dépannage précédemment utilisé ; l'extension s'ouvre via le menu Illustrator. Pour mettre à jour une installation fonctionnelle avec un minimum de risques, ne remplacer que index.html et panel.js dans le dossier Color-Wheel existant, en conservant le manifeste local et les autres fichiers.


Licence : voir [LICENSE.md](LICENSE.md).

## Version 1.4.7 — test
Hauteur minimale du panneau demandée : 500 px, hauteur initiale 540 px. La roue s’ajuste à l’espace restant ; si Illustrator ne respecte pas cette limite, un défilement vertical permet d’atteindre les commandes. Remplacer le dossier complet après avoir quitté Illustrator, car le manifeste a changé. La version 1.4.6 reste la dernière version validée sous Illustrator.
