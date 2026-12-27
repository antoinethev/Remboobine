# Tarifs par taille de bobine

## Objectif
Remplacer les packs sur la page Tarifs et dans la section tarifs de l’accueil par trois prix simples, accompagnés du guide des tailles fourni, sans modifier le reste du site.

## Présentation sur les deux pages
- Supprimer les packs Découverte, Famille et Patrimoine, leurs plages de quantité et le badge « Le plus choisi ».
- Afficher trois blocs sobres et de même importance :

| Taille | Diamètre | Prix |
| --- | --- | --- |
| Petite bobine | 7,5 cm | 10 € / bobine |
| Moyenne bobine | 12,5 cm | 14 € / bobine |
| Grande bobine | 18 cm | 18 € / bobine |

- Présenter ces prix sans « à partir de ».
- Placer le guide des tailles fourni au-dessus des trois tarifs, sans recadrage, pour garder toutes les indications visibles.
- Conserver les couleurs, les typographies et les arrondis actuels.
- Sur ordinateur, aligner les trois tarifs ; sur mobile, les empiler et garder le prix aligné avec « / bobine ».
- Résumer une seule fois les prestations communes : numérisation en 1080p Full HD (.mp4), lien de téléchargement sécurisé, clé USB en option.
- Conserver un bouton « Demander un devis » vers la page Contact et la promesse de devis gratuit et sans engagement sous 24h.
- Garder la section tarifs à sa place actuelle sur l’accueil.

## Options et textes associés
- Sur la page Tarifs, passer « Envoi et retour suivi (Mondial Relay) » à 5 €.
- Conserver « rendu sur clé USB » à 10 €.
- Adapter le texte d’introduction pour expliquer les trois prix par diamètre plutôt que des tarifs indicatifs par pack.
- Actualiser les descriptions de la page Tarifs pour supprimer les noms des anciens packs.
- Mettre à jour la réponse « Combien coûte la numérisation ? » de la FAQ, qui mentionne actuellement la formule Famille à partir de 15 €, avec les trois nouveaux prix et un renvoi vers la page Tarifs.

## Détails techniques
- Utiliser une définition commune des tailles et prix pour éviter les écarts entre les deux pages.
- Héberger l’image fournie avec Lovable Assets et conserver son pointeur dans le projet.
- Préserver ses proportions, réserver son espace au chargement et fournir une description accessible ; les diamètres et prix restent également lisibles en texte.
- Fichiers concernés : `src/routes/index.tsx`, `src/routes/tarifs.tsx`, `src/routes/faq.tsx`, ainsi que les fichiers partagés et le pointeur d’image nécessaires.
- Aucun changement du formulaire ni ajout de stockage de données.

## Vérifications
- Vérifier les deux présentations sur ordinateur, tablette et mobile : image entière, textes lisibles, absence de débordement et prix correctement alignés.
- Vérifier les trois prix, Mondial Relay à 5 € et la clé USB à 10 €.
- Ajouter un petit test des valeurs tarifaires communes.
- Vérifier les boutons vers Contact et l’absence des anciennes formules dans les tarifs et la FAQ.
- Vérifier que les contrôles du projet ne signalent aucune erreur.
