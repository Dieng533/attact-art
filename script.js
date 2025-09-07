// Variables globales
let products = [];
let cart = [];
let currentFilter = 'all';

// Initialisation de l'application
$(document).ready(function() {
    loadProducts();
    initializeEventListeners();
    updateCartDisplay();
});

// Chargement des produits (priorité au localStorage, puis au fichier JSON)
async function loadProducts() {
    // Vérifier d'abord le localStorage pour les produits modifiés
    const savedProducts = localStorage.getItem('attackArtProducts');
    
    if (savedProducts) {
        try {
            products = JSON.parse(savedProducts);
            console.log('Produits chargés depuis localStorage:', products.length);
            displayProducts(products);
            return;
        } catch (error) {
            console.error('Erreur lors du parsing des produits localStorage:', error);
        }
    }
    
    // Fallback vers le fichier JSON
    try {
        const response = await fetch('products.json');
        const data = await response.json();
        products = data.products;
        console.log('Produits chargés depuis products.json:', products.length);
        displayProducts(products);
    } catch (error) {
        console.error('Erreur lors du chargement des produits:', error);
        // Fallback avec des produits d'exemple
        products = [
            {
                id: 1,
                name: "Robe Africaine Élégante",
                category: "habits",
                price: 58950,
                image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
                description: "Robe africaine élégante inspirée des traditions sénégalaises"
            },
            {
                id: 2,
                name: "Sac à Main Cuir Artisanal",
                category: "accessoires",
                price: 85150,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
                description: "Sac à main en cuir artisanal sénégalais de qualité supérieure"
            }
        ];
        displayProducts(products);
    }
}

// Affichage des produits
function displayProducts(productsToShow) {
    const container = $('#productsContainer');
    container.empty();

    if (productsToShow.length === 0) {
        container.html(`
            <div class="col-12 text-center">
                <h3>Aucun produit trouvé</h3>
                <p>Essayez de modifier vos filtres de recherche.</p>
            </div>
        `);
        return;
    }

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        container.append(productCard);
    });
}

// Création d'une carte produit
function createProductCard(product) {
    return $(`
        <div class="col-lg-4 col-md-6">
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/400x250/8B4513/FFFFFF?text=Image+Non+Disponible'">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="text-muted">${product.description}</p>
                    <div class="product-price">${formatPriceFCFA(product.price)}</div>
                    <button class="btn add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus me-2"></i>Ajouter au panier
                    </button>
                </div>
            </div>
        </div>
    `);
}

// Ajout d'un produit au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartDisplay();
    showAddToCartAnimation();
}

// Animation d'ajout au panier
function showAddToCartAnimation() {
    const badge = $('#cartBadge');
    badge.addClass('animate__animated animate__bounce');
    setTimeout(() => {
        badge.removeClass('animate__animated animate__bounce');
    }, 1000);
}

// Mise à jour de l'affichage du panier
function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    $('#cartBadge').text(totalItems);
    
    // Sauvegarde automatique
    saveCartToStorage();
    
    // Mise à jour du contenu du modal panier
    updateCartModal();
}

// Mise à jour du modal panier
function updateCartModal() {
    const cartItemsContainer = $('#cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.html(`
            <div class="text-center py-4">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h5>Votre panier est vide</h5>
                <p class="text-muted">Ajoutez des produits pour commencer vos achats</p>
            </div>
        `);
        $('#cartTotal').text('0,00 €');
        $('#checkoutBtn').prop('disabled', true);
        return;
    }

    let cartHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item d-flex align-items-center">
                <img src="${item.image}" alt="${item.name}" class="rounded me-3" style="width: 60px; height: 60px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/60x60/8B4513/FFFFFF?text=IMG'">
                <div class="flex-grow-1">
                    <h6 class="mb-1">${item.name}</h6>
                    <small class="text-muted">${formatPriceFCFA(item.price)}</small>
                </div>
                <div class="d-flex align-items-center">
                    <button class="btn btn-sm btn-outline-secondary me-2" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="mx-2">${item.quantity}</span>
                    <button class="btn btn-sm btn-outline-secondary me-2" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <span class="fw-bold me-3">${formatPriceFCFA(itemTotal)}</span>
                    <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Supprimer">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;
    });

    cartItemsContainer.html(cartHTML);
    $('#cartTotal').text(formatPriceFCFA(total));
    $('#checkoutBtn').prop('disabled', false);
}

// Mise à jour de la quantité d'un article
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartDisplay();
    }
}

// Suppression d'un article du panier
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

// Filtrage des produits
function filterProducts(category) {
    currentFilter = category;
    
    // Mise à jour des boutons de filtre
    $('.filter-btn').removeClass('active');
    $(`.filter-btn[data-category="${category}"]`).addClass('active');
    
    // Filtrage des produits
    let filteredProducts = products;
    if (category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    displayProducts(filteredProducts);
}

// Initialisation des écouteurs d'événements
function initializeEventListeners() {
    // Filtres
    $('.filter-btn').on('click', function() {
        const category = $(this).data('category');
        filterProducts(category);
    });

    // Bouton de commande WhatsApp
    $('#checkoutBtn').on('click', function() {
        if (cart.length === 0) return;
        
        const message = generateWhatsAppMessage();
        const whatsappUrl = `https://wa.me/${CONFIG.whatsapp.number}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });

    // Navigation fluide
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });

    // Sauvegarde du panier dans localStorage
    loadCartFromStorage();

    // Fermeture du modal panier avec Escape
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            $('#cartModal').modal('hide');
        }
    });
}

// Génération du message WhatsApp
function generateWhatsAppMessage() {
    let message = `${CONFIG.whatsapp.message.greeting}\n\n`;
    message += `${CONFIG.whatsapp.message.intro}\n\n`;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        message += `• ${item.name} x${item.quantity} - ${formatPriceFCFA(itemTotal)}\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\n💰 *Total : ${formatPriceFCFA(total)}*\n\n`;
    message += CONFIG.whatsapp.message.footer;
    
    return message;
}

// La fonction formatPriceFCFA est maintenant définie dans config.js

// Fonction utilitaire pour formater les prix (ancienne version)
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Animation de scroll pour la navbar
$(window).scroll(function() {
    const navbar = $('.navbar');
    if ($(window).scrollTop() > 50) {
        navbar.addClass('navbar-scrolled');
    } else {
        navbar.removeClass('navbar-scrolled');
    }
});

// Gestion des erreurs d'images
$(document).on('error', 'img', function() {
    $(this).attr('src', 'https://via.placeholder.com/400x250/8B4513/FFFFFF?text=Image+Non+Disponible');
});

// Fonction pour vider le panier (utile pour les tests)
function clearCart() {
    cart = [];
    updateCartDisplay();
}

// Sauvegarde du panier dans localStorage
function saveCartToStorage() {
    localStorage.setItem('attackArtCart', JSON.stringify(cart));
}

// Chargement du panier depuis localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('attackArtCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}


// Fonction pour vider le panier (utile pour les tests)
function clearCart() {
    cart = [];
    updateCartDisplay();
    localStorage.removeItem('attackArtCart');
}

// Export des fonctions pour utilisation globale
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.filterProducts = filterProducts;
window.clearCart = clearCart;
