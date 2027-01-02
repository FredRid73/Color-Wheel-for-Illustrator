> **Version de test 1.4.7 / Test version 1.4.7** — hauteur minimale du panneau et redimensionnement de la roue. À valider dans Illustrator ; l’étirement visuel signalé reste à confirmer. / Minimum panel height and wheel sizing; Illustrator validation pending.
>
> [**Télécharger la version de test / Download test ZIP**](downloads/Color-Wheel-1.4.7-test.zip) · La version stable reste 1.4.6 / Stable release remains 1.4.6.

# Color Wheel — Color Harmony Extension for Adobe Illustrator

**Roue chromatique et harmonies pour Adobe Illustrator.**  
**HSV color wheel and color harmonies for Adobe Illustrator.**

**Version 1.4.6 — Version validée / Stable release** · [**Téléchargement direct / Direct download — ZIP**](https://github.com/FredRid73/Color-Wheel-for-Illustrator/releases/download/v1.4.6/Color-Wheel-1.4.6.zip) · [Release](https://github.com/FredRid73/Color-Wheel-for-Illustrator/releases/tag/v1.4.6)

<p align="center">
  <img src="docs/color-wheel-panel.webp" width="353" alt="Color Wheel HSV color wheel panel in Adobe Illustrator, with saturation and brightness sliders, HEX input and swatch group creation" />
</p>

*Panneau Color Wheel dans Illustrator / Color Wheel panel in Illustrator.*

[Français](#français) · [English](#english) · [Historique / Changelog](Color-Wheel/CHANGELOG.md) · [Licence / License](LICENSE.md)

## Français

Color Wheel est une extension CEP indépendante pour Adobe Illustrator. Le panneau donne accès directement à la roue chromatique et aux harmonies, dans l'espace de travail.

### Fonctionnalités

- Roue HSV, curseurs de saturation et de luminosité, code HEX et valeurs RVB.
- Application automatique au relâchement sur le fond ou le contour actif, en suivant le raccourci natif X d'Illustrator.
- Neuf modes : libre, analogues, monochromatiques, triadiques, complémentaires, complémentaires divisées, tétradiques, carré et nuances.
- Écart angulaire réglable pour les analogues, complémentaires divisées et tétradiques.
- Palette cliquable, ajout d'un groupe de nuances, copie des codes HEX et lecture de la couleur de la sélection.

### Installation sur macOS

1. Télécharger [**Color-Wheel-1.4.6.zip**](https://github.com/FredRid73/Color-Wheel-for-Illustrator/releases/download/v1.4.6/Color-Wheel-1.4.6.zip), puis la décompresser. Aucune compilation nécessaire.
2. Quitter Illustrator.
3. Copier le dossier intérieur `Color-Wheel` (contenant `CSXS/manifest.xml`, `index.html`, `panel.js` et `host.jsx`) dans :
   `~/Library/Application Support/Adobe/CEP/extensions/`
4. L'extension CEP n'est pas signée. Si nécessaire, activer le mode de développement du moteur CEP installé (voir [instructions détaillées](Color-Wheel/README.md)). Ce réglage autorise également d'autres extensions non signées : n'installer que des sources fiables.
5. Relancer Illustrator et ouvrir le panneau **Color Wheel** depuis **Fenêtre → Extensions** (ou Extensions héritées, selon la version).

Pour mettre à jour une installation déjà fonctionnelle, quitter Illustrator, sauvegarder le dossier installé et remplacer uniquement les fichiers nécessaires. Ne pas modifier les préférences graphiques sans nécessité.

### Compatibilité et limites

Version 1.4.6 validée par l'auteur le 29 décembre 2026 sous Illustrator 2027 sur Mac Apple Silicon. Extension CEP 12 ciblant Illustrator 29 et suivants. Des problèmes intermittents de rendu CEP ont été observés, notamment lors du redimensionnement : le panneau peut nécessiter un ajustement manuel de sa hauteur. La compatibilité avec toutes les configurations, notamment Windows, n'est pas vérifiée. Le calcul des harmonies est basé sur HSV ; l'aperçu n'est pas une épreuve colorimétrique certifiée. En CMJN, Illustrator effectue la conversion.

## English

Color Wheel is an independent CEP extension for Adobe Illustrator, giving direct access to a color wheel and harmony selection in a dedicated panel. The panel interface is currently in French.

### Features

- HSV wheel, saturation and brightness sliders, HEX input and RGB values.
- Applies colors on release to the active fill or stroke; follows Illustrator's native X shortcut.
- Nine modes: free color, analogous, monochromatic, triadic, complementary, split complementary, tetradic, square and shades.
- Adjustable angular spacing for applicable harmonies.
- Clickable palette, swatch group creation, HEX palette copying and selection-color sampling.

### Installation on macOS

1. Download [**Color-Wheel-1.4.6.zip**](https://github.com/FredRid73/Color-Wheel-for-Illustrator/releases/download/v1.4.6/Color-Wheel-1.4.6.zip) and extract it. No compilation required.
2. Quit Illustrator.
3. Copy the inner `Color-Wheel` folder, containing `CSXS/manifest.xml` and the panel files, to:
   `~/Library/Application Support/Adobe/CEP/extensions/`
4. This extension is unsigned. If necessary, enable development mode for the installed CEP runtime (see the [detailed instructions in French](Color-Wheel/README.md)). This also permits other unsigned extensions; install only trusted sources.
5. Restart Illustrator and open **Window → Extensions** (or Legacy Extensions, depending on the version) → **Color Wheel**.

### Compatibility and limitations

Version 1.4.6 approved by the author on December 29, 2026 using Illustrator 2027 on Apple Silicon macOS. Targets CEP 12 and Illustrator 29+. Intermittent CEP rendering and resizing issues have been observed; manual panel resizing may be necessary. Windows compatibility and all other configurations have not been verified. HSV harmonies and screen colors are not certified color proofs; Illustrator handles CMYK conversion.

## Licence / License

**© 2026 FredRid** — Conception graphique / Graphic design: FredRid. Développement assisté par ChatGPT / Development assisted by ChatGPT.

Color Wheel est gratuit pour les usages personnels, artistiques amateurs et pédagogiques autorisés, y compris les fonctions habituelles d'un enseignant rémunéré. Tout usage commercial ou professionnel hors enseignement est interdit sans autorisation écrite préalable. Code source consultable, mais logiciel non open source.

Color Wheel is free for permitted personal, amateur artistic and educational use, including ordinary duties of paid teachers. Commercial or professional use outside teaching is prohibited without prior written permission. Source-available, not open source.

[Licence du logiciel / Software licence](LICENSE.md) · [Licence de la documentation / Documentation licence](DOCUMENTATION-LICENSE.md).

Extension indépendante, non affiliée à Adobe. Adobe et Illustrator sont des marques de leurs propriétaires respectifs. / Independent extension, not affiliated with Adobe. Adobe and Illustrator are trademarks of their respective owners.
