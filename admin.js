// Variables globales pour l'administration
let products = [];
let currentProductToDelete = null;

// Initialisation de l'administration
$(document).ready(function() {
    loadProducts();
    initializeAdminEventListeners();
    updateStats();
});

// Chargement des produits (priorité au localStorage, puis au fichier JSON)
async function loadProducts() {
    // Vérifier d'abord le localStorage pour les produits modifiés
    const savedProducts = localStorage.getItem('attackArtProducts');
    
    if (savedProducts) {
        try {
            products = JSON.parse(savedProducts);
            console.log('Admin: Produits chargés depuis localStorage:', products.length);
            updateDataSourceInfo('localStorage', products.length);
            displayProductsList();
            updateStats();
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
        console.log('Admin: Produits chargés depuis products.json:', products.length);
        updateDataSourceInfo('products.json', products.length);
        displayProductsList();
        updateStats();
    } catch (error) {
        console.error('Erreur lors du chargement des produits:', error);
        showAlert('Erreur lors du chargement des produits', 'danger');
    }
}

// Initialisation des écouteurs d'événements
function initializeAdminEventListeners() {
    // Formulaire d'ajout de produit
    $('#addProductForm').on('submit', function(e) {
        e.preventDefault();
        addNewProduct();
    });

    // Prévisualisation de l'image
    $('#productImage').on('change', function(e) {
        previewImage(e.target);
    });

    // Recherche de produits
    $('#searchProducts').on('input', function() {
        filterProductsList();
    });

    // Filtre par catégorie
    $('#filterCategory').on('change', function() {
        filterProductsList();
    });

    // Confirmation de suppression
    $('#confirmDelete').on('click', function() {
        if (currentProductToDelete) {
            deleteProduct(currentProductToDelete);
            $('#deleteModal').modal('hide');
        }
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
}

// Ajout d'un nouveau produit
function addNewProduct() {
    const name = $('#productName').val().trim();
    const category = $('#productCategory').val();
    const price = parseFloat($('#productPrice').val());
    const imageFile = $('#productImage')[0].files[0];
    const description = $('#productDescription').val().trim();

    // Validation
    if (!name || !category || !price || !imageFile || !description) {
        showAlert('Veuillez remplir tous les champs obligatoires', 'warning');
        return;
    }

    if (price <= 0) {
        showAlert('Le prix doit être supérieur à 0', 'warning');
        return;
    }

    // Validation de l'image
    if (imageFile.size > 2 * 1024 * 1024) { // 2MB
        showAlert('L\'image ne doit pas dépasser 2MB', 'warning');
        return;
    }

    // Conversion de l'image en base64
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageDataUrl = e.target.result;
        
        // Création du nouveau produit
        const newProduct = {
            id: getNextProductId(),
            name: name,
            category: category,
            price: price,
            image: imageDataUrl, // Stockage en base64
            description: description
        };

        // Ajout à la liste
        products.push(newProduct);

        // Sauvegarde
        saveProducts();

        // Mise à jour de l'affichage
        displayProductsList();
        updateStats();

        // Réinitialisation du formulaire
        $('#addProductForm')[0].reset();
        $('#imagePreview').hide();

        // Message de succès
        showAlert('Produit ajouté avec succès !', 'success');

        // Scroll vers la liste des produits
        $('html, body').animate({
            scrollTop: $('#manage-products').offset().top - 80
        }, 800);
    };
    
    reader.readAsDataURL(imageFile);
}

// Prévisualisation de l'image
function previewImage(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        
        // Validation de la taille
        if (file.size > 2 * 1024 * 1024) {
            showAlert('L\'image ne doit pas dépasser 2MB', 'warning');
            input.value = '';
            return;
        }
        
        // Validation du type
        if (!file.type.startsWith('image/')) {
            showAlert('Veuillez sélectionner un fichier image', 'warning');
            input.value = '';
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            $('#previewImg').attr('src', e.target.result);
            $('#imagePreview').show();
        };
        reader.readAsDataURL(file);
    }
}

// Génération d'un nouvel ID
function getNextProductId() {
    return products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
}

// Affichage de la liste des produits
function displayProductsList() {
    const container = $('#productsList');
    container.empty();

    if (products.length === 0) {
        container.html(`
            <div class="text-center py-4">
                <i class="fas fa-box-open fa-3x text-muted mb-3"></i>
                <h5>Aucun produit trouvé</h5>
                <p class="text-muted">Commencez par ajouter votre premier produit</p>
            </div>
        `);
        return;
    }

    products.forEach(product => {
        const productItem = createProductListItem(product);
        container.append(productItem);
    });
}

// Création d'un élément de liste de produit
function createProductListItem(product) {
    return $(`
        <div class="product-list-item" data-product-id="${product.id}">
            <div class="row align-items-center">
                <div class="col-md-1">
                    <img src="${product.image}" alt="${product.name}" class="product-image-small" onerror="this.src='https://via.placeholder.com/60x60/8B4513/FFFFFF?text=IMG'">
                </div>
                <div class="col-md-3">
                    <h6 class="mb-1">${product.name}</h6>
                    <small class="text-muted">ID: ${product.id}</small>
                </div>
                <div class="col-md-2">
                    <span class="badge bg-primary">${getCategoryLabel(product.category)}</span>
                </div>
                <div class="col-md-2">
                    <strong>${formatPriceFCFA(product.price)}</strong>
                </div>
                <div class="col-md-3">
                    <p class="mb-0 text-muted small">${product.description}</p>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-danger-admin" onclick="confirmDeleteProduct(${product.id})" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `);
}

// La fonction getCategoryLabel est maintenant définie dans config.js

// Filtrage de la liste des produits
function filterProductsList() {
    const searchTerm = $('#searchProducts').val().toLowerCase();
    const selectedCategory = $('#filterCategory').val();

    $('.product-list-item').each(function() {
        const $item = $(this);
        const productId = $item.data('product-id');
        const product = products.find(p => p.id === productId);

        if (!product) return;

        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !selectedCategory || product.category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            $item.show();
        } else {
            $item.hide();
        }
    });
}

// Confirmation de suppression d'un produit
function confirmDeleteProduct(productId) {
    currentProductToDelete = productId;
    const product = products.find(p => p.id === productId);
    
    if (product) {
        $('#deleteModal .modal-body p:first').text(`Êtes-vous sûr de vouloir supprimer "${product.name}" ?`);
    }
    
    $('#deleteModal').modal('show');
}

// Suppression d'un produit
function deleteProduct(productId) {
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex !== -1) {
        const product = products[productIndex];
        products.splice(productIndex, 1);
        
        // Sauvegarde
        saveProducts();
        
        // Mise à jour de l'affichage
        displayProductsList();
        updateStats();
        
        // Message de succès
        showAlert(`Produit "${product.name}" supprimé avec succès`, 'success');
    }
    
    currentProductToDelete = null;
}

// Sauvegarde des produits
function saveProducts() {
    // Dans un vrai projet, ceci ferait un appel API
    // Pour cette démo, on simule la sauvegarde
    console.log('Produits sauvegardés:', products);
    
    // Optionnel : sauvegarde dans localStorage pour la démo
    localStorage.setItem('attackArtProducts', JSON.stringify(products));
}

// Mise à jour des statistiques
function updateStats() {
    const totalProducts = products.length;
    const totalHabits = products.filter(p => p.category === 'habits').length;
    const totalAccessories = products.filter(p => p.category === 'accessoires').length;
    const totalElectro = products.filter(p => p.category === 'electromenagers').length;

    $('#totalProducts').text(totalProducts);
    $('#totalHabits').text(totalHabits);
    $('#totalAccessories').text(totalAccessories);
    $('#totalElectro').text(totalElectro);
}

// Mise à jour de l'indicateur de source de données
function updateDataSourceInfo(source, count) {
    let sourceText = '';
    let alertClass = 'alert-info';
    
    if (source === 'localStorage') {
        sourceText = `Données chargées depuis localStorage (${count} produits) - Modifications en cours`;
        alertClass = 'alert-warning';
    } else if (source === 'products.json') {
        sourceText = `Données chargées depuis products.json (${count} produits) - Version originale`;
        alertClass = 'alert-info';
    }
    
    $('#dataSourceInfo').removeClass('alert-info alert-warning').addClass(alertClass);
    $('#dataSourceText').text(sourceText);
}

// La fonction formatPriceFCFA est maintenant définie dans config.js

// Affichage d'alertes
function showAlert(message, type = 'info') {
    const alertClass = `alert-${type}`;
    const alertHtml = `
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            <i class="fas fa-${getAlertIcon(type)} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    // Supprimer les alertes existantes
    $('.alert').remove();
    
    // Ajouter la nouvelle alerte
    $('body').prepend(alertHtml);
    
    // Auto-suppression après 5 secondes
    setTimeout(() => {
        $('.alert').fadeOut();
    }, 5000);
}

// Obtention de l'icône d'alerte
function getAlertIcon(type) {
    const icons = {
        'success': 'check-circle',
        'danger': 'exclamation-triangle',
        'warning': 'exclamation-circle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Synchronisation des produits
function syncProducts() {
    if (products.length === 0) {
        showAlert('Aucun produit à synchroniser', 'warning');
        return;
    }
    
    // Forcer le rechargement des produits sur la page d'accueil
    localStorage.setItem('attackArtProducts', JSON.stringify(products));
    
    showAlert('Produits synchronisés avec succès ! La page d\'accueil sera mise à jour.', 'success');
    
    // Optionnel : ouvrir la page d'accueil dans un nouvel onglet
    setTimeout(() => {
        if (confirm('Voulez-vous ouvrir la page d\'accueil pour voir les changements ?')) {
            window.open('index.html', '_blank');
        }
    }, 2000);
}

// Fonction pour réinitialiser les produits (utilitaire)
function resetProducts() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tous les produits ? Cette action supprimera tous les produits ajoutés.')) {
        localStorage.removeItem('attackArtProducts');
        location.reload();
    }
}

// Export des fonctions pour utilisation globale
window.confirmDeleteProduct = confirmDeleteProduct;
window.syncProducts = syncProducts;
window.resetProducts = resetProducts;
