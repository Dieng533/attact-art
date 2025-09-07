// Configuration de l'application Attack Art
const CONFIG = {
    // Informations de la boutique
    shop: {
        name: "Attack Art",
        location: "Dakar, Sénégal",
        phone: "+221 77 53 35 720",
        email: "contact@attackart.sn",
        address: "Rue de la République, Dakar, Sénégal"
    },
    
    // Configuration des devises
    currency: {
        base: "FCFA", // Devise de base pour les prix dans le JSON
        display: "FCFA", // Devise d'affichage
        symbol: "FCFA"
    },
    
    // Configuration WhatsApp
    whatsapp: {
        number: "221775335720",
        message: {
            greeting: "🛍️ *Commande - Attack Art Dakar*",
            intro: "Bonjour ! Je souhaite passer la commande suivante :",
            footer: "Merci de me confirmer la disponibilité et les modalités de livraison à Dakar.\nCordialement"
        }
    },
    
    // Configuration des catégories
    categories: {
        habits: {
            label: "Habits",
            icon: "fas fa-tshirt",
            color: "#8B4513"
        },
        accessoires: {
            label: "Accessoires", 
            icon: "fas fa-gem",
            color: "#6F4E37"
        },
        electromenagers: {
            label: "Électroménagers",
            icon: "fas fa-tv",
            color: "#D2691E"
        }
    },
    
    // Configuration de l'interface
    ui: {
        itemsPerPage: 12,
        animationDuration: 300,
        autoHideAlert: 5000
    },
    
    // Configuration des images
    images: {
        placeholder: "https://via.placeholder.com/400x250/8B4513/FFFFFF?text=Image+Non+Disponible",
        thumbnail: "https://via.placeholder.com/60x60/8B4513/FFFFFF?text=IMG"
    }
};

// Fonction utilitaire pour formater les prix en FCFA
function formatPriceFCFA(price) {
    return new Intl.NumberFormat('fr-FR').format(price) + ' ' + CONFIG.currency.symbol;
}

// Fonction pour obtenir le libellé d'une catégorie
function getCategoryLabel(category) {
    return CONFIG.categories[category]?.label || category;
}

// Fonction pour obtenir l'icône d'une catégorie
function getCategoryIcon(category) {
    return CONFIG.categories[category]?.icon || 'fas fa-box';
}

// Fonction pour obtenir la couleur d'une catégorie
function getCategoryColor(category) {
    return CONFIG.categories[category]?.color || '#8B4513';
}

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, formatPriceFCFA, getCategoryLabel, getCategoryIcon, getCategoryColor };
}
