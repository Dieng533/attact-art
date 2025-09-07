# 🛍️ Attack Art - E-commerce Vitrine Dakar

Une boutique e-commerce moderne et élégante basée à Dakar, Sénégal, pour la vente d'accessoires, habits prêt-à-porter et électroménagers, avec un système de commande via WhatsApp.

## 🎯 Caractéristiques

- **Design moderne** : Palette de couleurs marron/noir/blanc élégante
- **Responsive** : Adapté à tous les écrans (mobile, tablette, desktop)
- **Sans base de données** : Utilise uniquement JSON pour les données produits
- **Commande WhatsApp** : Intégration directe avec WhatsApp pour finaliser les commandes
- **Panier intelligent** : Gestion complète du panier avec calcul automatique des totaux

## 🚀 Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles personnalisés avec variables CSS
- **Bootstrap 5** : Framework CSS pour le responsive design
- **JavaScript ES6+** : Logique interactive
- **jQuery** : Manipulation du DOM
- **Font Awesome** : Icônes
- **Google Fonts** : Typographie (Playfair Display + Inter)

## 📁 Structure du projet

```
attack-art/
├── index.html          # Page principale avec catalogue
├── contact.html        # Page de contact
├── admin.html          # Interface d'administration
├── products.json       # Données des produits
├── script.js          # Logique JavaScript principale
├── admin.js           # Logique JavaScript pour l'administration
├── config.js          # Configuration centralisée
├── styles.css         # Styles CSS personnalisés
└── README.md          # Documentation
```

## 🎨 Palette de couleurs

- **Marron principal** : `#8B4513`
- **Marron secondaire** : `#6F4E37`
- **Noir** : `#000000`
- **Blanc** : `#FFFFFF`
- **Accent** : `#D2691E`

## ⚙️ Fonctionnalités

### Page d'accueil
- Header avec navigation responsive
- Section hero avec présentation de la boutique
- Grille de produits avec cartes Bootstrap
- Filtres par catégories (habits, accessoires, électroménagers)
- Système de panier avec badge de notification

### Panier
- Modal Bootstrap élégant
- Ajout/suppression d'articles
- Modification des quantités
- Calcul automatique du total
- Bouton de commande WhatsApp

### Contact
- Page dédiée avec informations de contact
- Liens directs WhatsApp et email
- Section FAQ avec accordéon
- Liens réseaux sociaux

### Administration
- Interface d'administration complète (`admin.html`)
- **Upload d'images** : Ajout de produits avec upload d'images (JPG, PNG, GIF)
- **Prix en FCFA** : Saisie directe des prix en FCFA
- **Prévisualisation** : Aperçu des images avant ajout
- Gestion et suppression des produits existants
- Statistiques en temps réel
- Recherche et filtrage des produits
- **Export des produits** : Téléchargement du fichier JSON mis à jour
- Sauvegarde automatique des modifications

## 🛠️ Installation et utilisation

1. **Téléchargez** tous les fichiers dans un dossier
2. **Ouvrez** `index.html` dans un navigateur web
3. **Personnalisez** les données dans `products.json`
4. **Modifiez** les informations de contact selon vos besoins

## 📱 Intégration WhatsApp

Le système génère automatiquement un message WhatsApp avec :
- Liste détaillée des produits
- Quantités et prix
- Total de la commande
- Message de politesse personnalisé

### Configuration WhatsApp
Le numéro WhatsApp est configuré dans `config.js` :
```javascript
whatsapp: {
    number: "221775335720",
    message: {
        greeting: "🛍️ *Commande - Attack Art Dakar*",
        intro: "Bonjour ! Je souhaite passer la commande suivante :",
        footer: "Merci de me confirmer la disponibilité et les modalités de livraison à Dakar.\nCordialement"
    }
}
```

## 🎯 Personnalisation

### Ajouter des produits
**Méthode 1 : Interface d'administration (Recommandée)**
1. Ouvrez `admin.html` dans votre navigateur
2. Utilisez le formulaire "Ajouter un nouveau produit"
3. Remplissez tous les champs obligatoires :
   - **Nom du produit** : Nom descriptif
   - **Catégorie** : Habits, Accessoires ou Électroménagers
   - **Prix (FCFA)** : Prix directement en FCFA
   - **Image** : Upload d'une image (JPG, PNG, GIF - max 2MB)
   - **Description** : Description détaillée
4. Prévisualisez l'image si nécessaire
5. Cliquez sur "Ajouter le produit"

**Méthode 2 : Édition manuelle du JSON**
Éditez le fichier `products.json` :
```json
{
  "id": 13,
  "name": "Nouveau Produit",
  "category": "habits",
  "price": 65000,
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "description": "Description du produit"
}
```

### Modifier les couleurs
Éditez les variables CSS dans `styles.css` :
```css
:root {
    --primary-color: #VOTRE_COULEUR;
    --secondary-color: #VOTRE_COULEUR_SECONDAIRE;
}
```

### Configuration centralisée
Tous les paramètres sont centralisés dans `config.js` :
- Informations de la boutique
- Configuration des devises (prix directement en FCFA)
- Messages WhatsApp
- Catégories de produits
- Paramètres d'interface

### Gestion des images
- **Upload local** : Les images sont converties en base64 et stockées dans le JSON
- **Validation** : Taille max 2MB, formats JPG/PNG/GIF
- **Prévisualisation** : Aperçu avant ajout du produit
- **Export** : Bouton pour télécharger le fichier JSON mis à jour

### Synchronisation des produits
- **Système hybride** : localStorage + fichier JSON
- **Priorité localStorage** : Les modifications sont visibles immédiatement
- **Synchronisation** : Bouton pour forcer la mise à jour sur l'accueil
- **Export** : Sauvegarde définitive des modifications
- **Reset** : Retour aux produits originaux

### Changer les informations de contact
Modifiez les sections contact dans `index.html` et `contact.html`

## 📊 Catégories de produits

- **Habits** : Vêtements prêt-à-porter
- **Accessoires** : Sacs, montres, bijoux, etc.
- **Électroménagers** : Appareils électroménagers

## 🔧 Fonctionnalités techniques

- **Chargement dynamique** des produits depuis JSON
- **Filtrage en temps réel** par catégories
- **Gestion d'état** du panier avec localStorage (optionnel)
- **Responsive design** avec breakpoints Bootstrap
- **Animations CSS** pour une meilleure UX
- **Gestion d'erreurs** pour les images manquantes

## 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge
- ✅ iOS Safari, Chrome Mobile
- ✅ Tablettes et smartphones
- ✅ Résolutions 320px à 4K

## 🚀 Optimisations

- Images optimisées avec placeholder de fallback
- CSS minifié et optimisé
- JavaScript modulaire et commenté
- Chargement asynchrone des données
- Animations performantes avec CSS3

## 📞 Support

Pour toute question ou personnalisation :
- **WhatsApp** : +221 77 53 35 720
- **Email** : contact@attackart.sn
- **Localisation** : Dakar, Sénégal

---

*Développé avec ❤️ pour Attack Art - Une expérience e-commerce moderne et élégante à Dakar*
