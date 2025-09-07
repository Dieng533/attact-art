# 📋 Instructions d'utilisation - Attack Art

## 🔄 Système de synchronisation des produits

### Comment ça fonctionne ?

1. **Produits originaux** : Chargés depuis `products.json`
2. **Produits modifiés** : Sauvegardés dans `localStorage` du navigateur
3. **Priorité** : Le site charge d'abord depuis `localStorage`, puis depuis `products.json`

### 🚀 Workflow recommandé

#### 1. Ajouter des produits
1. Ouvrez `admin.html`
2. Utilisez le formulaire "Ajouter un nouveau produit"
3. Les produits sont automatiquement sauvegardés dans `localStorage`

#### 2. Voir les changements
1. Cliquez sur "Synchroniser" dans l'admin
2. Ouvrez `index.html` - les nouveaux produits apparaîtront
3. Ou rafraîchissez la page d'accueil (F5)

#### 3. Sauvegarder définitivement
1. Cliquez sur "Exporter" dans l'admin
2. Téléchargez le fichier `products-updated.json`
3. Remplacez `products.json` par ce nouveau fichier

### 🔧 Boutons de l'interface admin

- **Exporter** : Télécharge le fichier JSON avec tous les produits
- **Synchroniser** : Force la mise à jour sur la page d'accueil
- **Reset** : Revient aux produits originaux (supprime localStorage)

### ⚠️ Points importants

1. **localStorage** : Les modifications sont temporaires (stockées dans le navigateur)
2. **Persistance** : Pour sauvegarder définitivement, utilisez "Exporter"
3. **Synchronisation** : Les deux pages (admin et accueil) se synchronisent automatiquement

### 🐛 Résolution de problèmes

#### Les produits ajoutés n'apparaissent pas sur l'accueil
1. Vérifiez que vous avez cliqué "Synchroniser" dans l'admin
2. Rafraîchissez la page d'accueil (F5)
3. Vérifiez la console du navigateur (F12) pour les erreurs

#### Perte des modifications
1. Les modifications sont dans `localStorage`
2. Utilisez "Exporter" pour sauvegarder
3. En cas de problème, utilisez "Reset" pour repartir de zéro

### 📱 Test rapide

1. Ajoutez un produit dans l'admin
2. Cliquez "Synchroniser"
3. Ouvrez l'accueil - le produit doit apparaître
4. Testez le panier et la commande WhatsApp

---

*Pour toute question, vérifiez la console du navigateur (F12) pour les messages de debug.*
