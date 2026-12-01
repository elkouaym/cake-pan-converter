# Cake Pan Converter

Une recette prévoit un moule rond de 20 cm et vous avez un 24 cm. Cake Pan Converter ajuste les ingrédients pour garder la même épaisseur de pâte dans deux moules ronds à parois droites. Le temps de cuisson reste à apprécier séparément.

## Lancer

Prérequis : un navigateur récent avec JavaScript activé. Téléchargez le ZIP, décompressez-le et ouvrez index.html en laissant calcul.js à côté. Cela fonctionne hors ligne. Variante avec Python 3 : depuis ce dossier, lancez la commande suivante, puis ouvrez http://localhost:8000 dans le navigateur.

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

## Essayer

Les trois ingrédients fictifs sont modifiables. De 20 à 24 cm, le facteur vaut (24 / 20) au carré, soit 1,44. La surface du fond augmente de 44 %. À épaisseur constante, 200 g de farine donnent 288 g, 125 ml de lait donnent 180 ml et 80 g de sucre donnent 115,2 g. Remplacez 24 par 20 pour retrouver toutes les quantités de départ.

Entrez une quantité décimale puis un espace et son libellé sur chaque ligne (par exemple 2,5 g de levure). La virgule et le point sont acceptés. Pour un demi-œuf, saisissez 0,5 œuf ou pesez l’œuf battu en grammes. Le calcul conserve les unités saisies. Les lignes non reconnues sont signalées avec leur numéro.

## Origine de l’idée

[Mealie](https://github.com/mealie-recipes/mealie) organise les recettes de famille. Sa [version du 13 novembre 2026](https://github.com/mealie-recipes/mealie/releases/tag/v3.31.0) permet aussi de les exporter en PDF. Licence AGPL-3.0.

[Tandoor Recipes](https://github.com/TandoorRecipes/recipes) propose notamment le redimensionnement des recettes. Sa [version du 1er décembre 2026](https://github.com/TandoorRecipes/recipes/releases/tag/2.7.9) corrige entre autres un calcul de propriétés par portion. Licence AGPL-3.0 assortie de la Commons Clause. Les deux projets documentent une installation avec Docker.

Cake Pan Converter part des dimensions physiques du moule. Le code et les données ont été créés pour cet outil. Aucun composant de ces projets n’est distribué ici.
