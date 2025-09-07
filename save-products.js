// Script pour sauvegarder les produits dans un fichier JSON
// Ce script peut être utilisé pour exporter les produits avec leurs images en base64

function saveProductsToFile() {
    // Récupérer les produits depuis localStorage ou la variable globale
    let products = [];
    
    try {
        const savedProducts = localStorage.getItem('attackArtProducts');
        if (savedProducts) {
            products = JSON.parse(savedProducts);
        } else {
            // Fallback vers le fichier JSON original
            console.log('Aucun produit trouvé dans localStorage, utilisation du fichier JSON original');
            return;
        }
    } catch (error) {
        console.error('Erreur lors de la récupération des produits:', error);
        return;
    }
    
    // Créer le contenu JSON
    const jsonContent = {
        products: products
    };
    
    // Créer et télécharger le fichier
    const dataStr = JSON.stringify(jsonContent, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'products-updated.json';
    link.click();
    
    console.log('Fichier products-updated.json téléchargé avec succès');
}

// Fonction pour nettoyer les images base64 (optionnel)
function cleanBase64Images() {
    const products = JSON.parse(localStorage.getItem('attackArtProducts') || '[]');
    
    products.forEach(product => {
        if (product.image && product.image.startsWith('data:image/')) {
            // Remplacer par une URL placeholder
            product.image = 'https://via.placeholder.com/400x250/8B4513/FFFFFF?text=Image+Uploadée';
        }
    });
    
    localStorage.setItem('attackArtProducts', JSON.stringify(products));
    console.log('Images base64 nettoyées');
}

// Export des fonctions
if (typeof window !== 'undefined') {
    window.saveProductsToFile = saveProductsToFile;
    window.cleanBase64Images = cleanBase64Images;
}
