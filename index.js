
class EIRAApp {
    constructor() {
        this.cart = [];
        this.selectedColor = 'color1';
        this.isLoading = false;
        // Prix de livraison à domicile (anciens prix)
        this.deliveryPrices = {
            "ADRAR": 1100,
            "الأغواط": 700,
            "أم البواقي": 800,
            "باتنة": 700,
            "بجاية": 600,
            "بسكرة": 900,
            "بشار": 1100,
            "البليدة": 500,
            "البويرة": 700,
            "تمنراست": 1200,
            "تبسة": 800,
            "تلمسان": 800,
            "تيارت": 800,
            "تندوف": 1200,
            "تيسمسيلت": 900,
            "تيبازة": 700,
            "الجزائر": 600,
            "جيجل": 600,
            "سطيف": 800,
            "سعيدة": 800,
            "سكيكدة": 900,
            "سيدي بلعباس": 900,
            "عنابة": 700,
            "قالمة": 700,
            "قسنطينة": 700,
            "المدية": 800,
            "مستغانم": 700,
            "المسيلة": 800,
            "معسكر": 700,
            "ورقلة": 700,
            "وهران": 600,
            "البيض": 700,
            "إليزي": 1000,
            "برج بوعريريج": 700,
            "بومرداس": 700,
            "الطارف": 800,
            "عين الدفلى": 700,
            "النعامة": 1000,
            "عين تموشنت": 800,
            "غرداية": 1000,
            "غليزان": 600,
            "تيميمون": 1300,
            "برج باجي مختار": 1500,
            "أولاد جلال": 900,
            "بني عباس": 1300,
            "عين صالح": 1300,
            "عين قزام": 1500,
            "توقرت": 900,
            "المنيعة": 1300
        };

        // Prix de retrait au bureau (nouveaux prix)
        this.officePickupPrices = {
            "adrar": 600,
            "chlef": 400,
            "laghouat": 500,
            "oum el bouaghi": 400,
            "batna": 400,
            "béjaïa": 400,
            "biskra": 400,
            "béchar": 600,
            "blida": 350,
            "bouira": 400,
            "tamanrasset": 800,
            "tbessa": 400,
            "tlemcen": 400,
            "tiaret": 400,
            "tizi ouzou": 400,
            "alger": 350,
            "djelfa": 500,
            "jijel": 350,
            "sétif": 400,
            "saïda": 400,
            "skikda": 400,
            "sidi bel abbes": 400,
            "annaba": 400,
            "guelma": 400,
            "constantine": 400,
            "médéa": 400,
            "mostaganem": 400,
            "m'sila": 500,
            "mascara": 400,
            "ouargla": 500,
            "oran": 400,
            "el bayadh": 400,
            "illizi": 600,
            "bordj bou arreridj": 400,
            "boumerdes": 400,
            "el tarf": 400,
            "tindouf": 600,
            "tissemsilt": 400,
            "el oued": 500,
            "khenchela": 500,
            "souk ahras": 500,
            "tipaza": 400,
            "mila": 400,
            "ain defla": 400,
            "naama": 500,
            "ain temouchent": 400,
            "ghardaia": 500,
            "relizane": 400,
            "timimoun": 600,
            "ain salah": 600,
            "el menia": 500
        };

        // Mode de livraison par défaut
        this.deliveryMode = 'home'; // 'home' ou 'office'
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeAnimations();
        this.updateCartDisplay();
        this.updateOrderSummary();
        this.setupSmoothScrolling();
        this.setupParallaxEffects();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(link);
            });
        });

        // Cart functionality
        document.getElementById('cartBtn').addEventListener('click', () => {
            this.toggleCart();
        });

        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeCart();
        });

        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.handleCheckout();
        });

        // Color selection
        document.querySelectorAll('.color-item').forEach(item => {
            item.addEventListener('click', () => {
                this.selectColor(item);
            });
        });

        // Add to cart
        document.getElementById('addToCartBtn').addEventListener('click', () => {
            this.addToCart();
        });

        // Explore button
        document.getElementById('exploreBtn').addEventListener('click', () => {
            this.scrollToProducts();
        });

        // Gestion des boutons de soumission dans le formulaire de commande
        const whatsappBtn = document.getElementById('whatsappSubmit');
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', (e) => {
                e.preventDefault();
                // Utilise la fonction principale pour l'envoi WhatsApp
                this.handleOrderSubmit('whatsapp'); 
            });
        }

        const emailBtn = document.getElementById('emailSubmit');
        if (emailBtn) {
            emailBtn.addEventListener('click', (e) => {
                e.preventDefault();
                // Utilise la fonction principale pour l'envoi Email
                this.handleOrderSubmit('email');
            });
        }

        // Close cart when clicking outside
        document.getElementById('cartModal').addEventListener('click', (e) => {
            if (e.target.id === 'cartModal') {
                this.closeCart();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeCart();
            }
        });

        // Window scroll effects
        window.addEventListener('scroll', () => {
            this.handleScrollEffects();
        });

        // Resize handler
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Wilaya change handler for delivery price
        const wilayaSelect = document.getElementById('wilaya');
        if (wilayaSelect) {
            wilayaSelect.addEventListener('change', () => {
                this.updateDeliveryPrice();
            });
        }

        // Delivery mode change handler
        const deliveryModeRadios = document.querySelectorAll('input[name="deliveryMode"]');
        deliveryModeRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                this.deliveryMode = radio.value;
                this.updateDeliveryPrice();
            });
        });

        // Phone input normalization: remove +213, keep only 10 digits (user should enter 0XXXXXXXXX)
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            // UX attributes
            phoneInput.setAttribute('placeholder', '0XXXXXXXXX');
            phoneInput.setAttribute('maxlength', '10');
            phoneInput.setAttribute('inputmode', 'numeric');

            const normalizePhoneValue = (raw) => {
                if (!raw) return '';
                // Keep digits and leading + if present
                let v = String(raw).trim();
                // Remove spaces and non-digit/plus chars
                v = v.replace(/[^\d+]/g, '');
                // Remove leading + if any
                if (v.startsWith('+')) v = v.substring(1);
                // If user pasted/typed country code (213...), strip it and ensure leading 0
                if (v.startsWith('213')) {
                    v = v.substring(3);
                    if (!v.startsWith('0')) v = '0' + v;
                }
                // Remove any non-digit leftover
                v = v.replace(/\D/g, '');
                // Trim to max 10 digits
                if (v.length > 10) v = v.slice(0, 10);
                return v;
            };

            phoneInput.addEventListener('input', (e) => {
                const normalized = normalizePhoneValue(e.target.value);
                if (e.target.value !== normalized) {
                    e.target.value = normalized;
                }
            });

            // Handle paste events to normalize pasted values
            phoneInput.addEventListener('paste', (e) => {
                setTimeout(() => {
                    phoneInput.value = normalizePhoneValue(phoneInput.value);
                }, 0);
            });
        }
    }

    handleNavigation(link) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    selectColor(colorItem) {
        document.querySelectorAll('.color-item').forEach(item => {
            item.classList.remove('selected');
        });

        colorItem.classList.add('selected');
        this.selectedColor = colorItem.dataset.color;
        
        this.animateColorChange();
        this.updateMainProductImage();
    }

    animateColorChange() {
        const mainImg = document.getElementById('mainProductImg');
        mainImg.style.transform = 'scale(0.95)';
        mainImg.style.opacity = '0.7';
        
        setTimeout(() => {
            mainImg.style.transform = 'scale(1.05)';
            mainImg.style.opacity = '1';
            
            setTimeout(() => {
                mainImg.style.transform = 'scale(1)';
            }, 200);
        }, 150);
    }

    updateMainProductImage() {
        const mainImg = document.getElementById('mainProductImg');
        const colorImages = {
            'color1': 'PRODUIT.jpg',
            'color2': 'PRODUIT2.jpg',
            'color3': 'PRODUIT3.jpg'
        };
        
        if (colorImages[this.selectedColor]) {
            mainImg.src = colorImages[this.selectedColor];
        }
    }

    addToCart() {
        this.showLoading();
        
        // Simulate API call
        setTimeout(() => {
            const colorImages = {
                'color1': 'PRODUIT.jpg',
                'color2': 'PRODUIT2.jpg',
                'color3': 'PRODUIT3.jpg'
            };
            
            const colorNames = {
                'color1': 'Classique',
                'color2': 'Premium',
                'color3': 'Exclusive'
            };
            
            const product = {
                id: `${this.selectedColor}-${Date.now()}`,
                name: 'CARDIGAN',
                fullProductName: `CARDIGAN (${colorNames[this.selectedColor]})`,
                color: this.selectedColor,
                colorName: colorNames[this.selectedColor],
                price: 3200,
                image: colorImages[this.selectedColor],
                quantity: 1
            };

            const existingItem = this.cart.find(item => 
                item.name === product.name && item.color === product.color
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.cart.push(product);
            }

            this.updateCartDisplay();
            this.updateOrderSummary();
            this.saveCartToStorage();
            this.showAddToCartAnimation();
            this.hideLoading();
        }, 1000);
    }

    showAddToCartAnimation() {
        const btn = document.getElementById('addToCartBtn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-check"></i><span>Ajouté !</span>';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 2000);
    }

    toggleCart() {
        const cartModal = document.getElementById('cartModal');
        cartModal.classList.toggle('active');
        
        if (cartModal.classList.contains('active')) {
            this.updateCartItems();
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }

    closeCart() {
        const cartModal = document.getElementById('cartModal');
        cartModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cartCount');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        if (totalItems > 0) {
            cartCount.style.animation = 'pulse 0.5s ease-in-out';
            setTimeout(() => {
                cartCount.style.animation = '';
            }, 500);
        }
        
        // Mettre à jour le panier si il est ouvert
        if (document.getElementById('cartModal').classList.contains('active')) {
            this.updateCartItems();
        }
    }

    updateCartItems() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Votre panier est vide</p>
                </div>
            `;
            cartTotal.textContent = '0 DA';
            return;
        }

        let subtotal = 0;
        cartItems.innerHTML = this.cart.map(item => {
            subtotal += item.price * item.quantity;
            const colorDisplayName = item.colorName || (item.color === 'color1' ? 'Classique' : item.color === 'color2' ? 'Premium' : 'Exclusive');
            return `
                <div class="cart-item" data-id="${item.id}">
                    <div class="item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>Couleur: ${colorDisplayName}</p>
                        <div class="item-controls">
                            <button class="quantity-btn" onclick="app.updateQuantity('${item.id}', -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="app.updateQuantity('${item.id}', 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button class="remove-btn" onclick="app.removeFromCart('${item.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="item-price">
                        ${(item.price * item.quantity)} DA
                    </div>
                </div>
            `;
        }).join('');

        // Ajouter les frais de livraison si une wilaya est sélectionnée
        const deliveryPrice = this.getDeliveryPrice();
        const total = subtotal + deliveryPrice;

        // Ajouter la section des frais de livraison dans le panier
        if (deliveryPrice > 0) {
            const deliveryText = this.deliveryMode === 'office' ? 'Retrait au bureau' : 'Livraison à domicile';
            cartItems.innerHTML += `
                <div class="cart-delivery-info">
                    <div class="delivery-item">
                        <i class="fas fa-${this.deliveryMode === 'office' ? 'building' : 'truck'}"></i>
                        <span>${deliveryText}</span>
                        <span class="delivery-price">${deliveryPrice} DA</span>
                    </div>
                </div>
            `;
        }

        cartTotal.textContent = `${total} DA`;
    }

    updateQuantity(itemId, change) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(itemId);
            } else {
                this.updateCartDisplay();
                this.updateCartItems();
                this.saveCartToStorage();
            }
        }
    }

    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.updateCartDisplay();
        this.updateCartItems();
        this.updateOrderSummary();
        this.saveCartToStorage();
    }

    handleCheckout() {
        if (this.cart.length === 0) {
            this.showNotification('Votre panier est vide !', 'warning');
            return;
        }

        // Simule un checkout réussi pour vider le panier (le vrai checkout est dans handleOrderSubmit)
        this.showLoading();
        
        setTimeout(() => {
            this.showNotification('Veuillez remplir le formulaire de commande pour valider.', 'info');
            this.hideLoading();
        }, 1000);
    }

    scrollToProducts() {
        const productsSection = document.getElementById('products');
        productsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    showLoading() {
        this.isLoading = true;
        document.getElementById('loadingOverlay').classList.add('active');
    }

    hideLoading() {
        this.isLoading = false;
        document.getElementById('loadingOverlay').classList.remove('active');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    initializeAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.color-item, .product-display, .feature-item').forEach(el => {
            observer.observe(el);
        });
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-content');
            
            parallaxElements.forEach(element => {
                const speed = 0.3;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    handleScrollEffects() {
        const header = document.querySelector('.header');
        const scrolled = window.pageYOffset;
        
        if (scrolled > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.15)';
            header.style.backdropFilter = 'blur(25px)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.1)';
            header.style.backdropFilter = 'blur(20px)';
        }
    }

    handleResize() {
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile) {
            document.querySelectorAll('.color-options').forEach(container => {
                container.style.flexDirection = 'row';
            });
        } else {
            document.querySelectorAll('.color-options').forEach(container => {
                container.style.flexDirection = 'column';
            });
        }
    }

    saveCartToStorage() {
        localStorage.setItem('eira_cart', JSON.stringify(this.cart));
    }

    loadCartFromStorage() {
        const savedCart = localStorage.getItem('eira_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    handleOrderSubmit(method = 'whatsapp') {
        if (this.cart.length === 0) {
            this.showNotification('Veuillez d\'abord ajouter des articles au panier !', 'warning');
            return;
        }

        const formData = new FormData(document.getElementById('orderForm'));
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryPrice = this.getDeliveryPrice();
        const total = subtotal + deliveryPrice;

        const orderData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            phone: formData.get('phone'),
            wilaya: formData.get('wilaya'),
            items: this.cart,
            subtotal: subtotal,
            deliveryPrice: deliveryPrice,
            total: total
        };

        if (!this.validateOrderForm(orderData)) {
            return;
        }
        
        const wilayaSelect = document.getElementById('wilaya');
        const selectedOption = wilayaSelect.options[wilayaSelect.selectedIndex];
        const wilayaName = selectedOption.text;

        // Keep the phone exactly as the user entered (expected local 10-digit format without +213)
        const phone = String(orderData.phone).replace(/\s/g, '');
        const finalOrderData = {...orderData, phone: phone, wilayaName: wilayaName};


        if (method === 'whatsapp') {
            this.sendToWhatsApp(finalOrderData);
        } else if (method === 'email') {
            this.sendToEmail(finalOrderData);
        }
        
        // Vider le panier après l'envoi réussi
        this.cart = [];
        this.saveCartToStorage(); 
        this.updateCartDisplay(); 
        this.updateOrderSummary();
        this.closeCart(); 
        this.showNotification(`Commande envoyée par ${method.toUpperCase()}. Le panier a été vidé.`, 'success');
    }

    validateOrderForm(data) {
        if (!data.firstName.trim()) {
            this.showNotification('Le prénom est requis', 'warning');
            return false;
        }
        if (!data.lastName.trim()) {
            this.showNotification('Le nom est requis', 'warning');
            return false;
        }
        if (!data.phone.trim()) {
            this.showNotification('Le numéro de téléphone est requis', 'warning');
            return false;
        }
        if (!data.wilaya) {
            this.showNotification('Veuillez sélectionner votre wilaya', 'warning');
            return false;
        }

        const phoneRegex = /^(\+213|0)[5-7][0-9]{8}$/;
        if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
            this.showNotification('Format de numéro de téléphone invalide', 'warning');
            return false;
        }

        return true;
    }

    sendToWhatsApp(orderData) {
        const whatsappNumber = '213552453965'; 
        const message = this.createSpecificOrderFormat(orderData, 'whatsapp');
        
        // Utilisation de encodeURIComponent pour le format URL
        const encodedMessage = encodeURIComponent(message);
        
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        this.showNotification('Redirection vers WhatsApp...', 'info');
    }

    // ***************************************************************
    // * EMAIL DE RÉCEPTION CONFIRMÉ : bouakrifkhalil805@gmail.com *
    // ***************************************************************
    sendToEmail(orderData) {
        const recipientEmail = 'bouakrifkhalil805@gmail.com'; // ⬅️ Adresse confirmée
        const emailBody = this.createSpecificOrderFormat(orderData, 'email');

        const subject = `🛒 NOUVELLE COMMANDE EIRA - ${orderData.firstName} ${orderData.lastName}`;
        
        // Utilisation de encodeURIComponent pour le format mailto
        const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
        
        window.location.href = mailtoUrl;
        this.showNotification('Ouverture du client email. Veuillez envoyer le mail pré-rempli.', 'info');
    }

    // ***************************************************************
    // * FONCTION CORRIGÉE : Utilisation des codes Unicode des Emojis *
    // ***************************************************************
    createSpecificOrderFormat(orderData, type = 'whatsapp') {
        const now = new Date();
        const formattedDate = now.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        const formattedTime = now.toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        
        // Définition des émojis en notation Unicode pour une compatibilité maximale
        const EMOJI_CART = '\uD83D\uDED2'; // 🛒
        const EMOJI_CLIENT = '\uD83D\uDC64'; // 👤
        const EMOJI_LOCATION = '\uD83D\uDCCD'; // 📍
        const EMOJI_MONEY = '\uD83D\uDCB0'; // 💰
        const EMOJI_PACKAGE = '\uD83D\uDCE6'; // 📦
        const EMOJI_CLOCK = '\uD83D\uDD50'; // 🕐
        const EMOJI_PHONE = '\uD83D\uDCDE'; // 📞
        const EMOJI_WARNING = '\u26A0\uFE0F'; // ⚠️

        const clientName = `${orderData.firstName} ${orderData.lastName}`;
        const wilaya = orderData.wilayaName;
        const subtotal = orderData.subtotal || orderData.total;
        const deliveryPrice = orderData.deliveryPrice || 0;
        const total = orderData.total;
        const contact = orderData.phone;
        
        const boldStart = type === 'whatsapp' ? '*' : '';
        const boldEnd = type === 'whatsapp' ? '*' : '';
        const newLine = '\n';


        let message = `${EMOJI_CART} ${boldStart}NOUVELLE COMMANDE EIRA - CLIENT${boldEnd} ${newLine}`;
        message += `${newLine}${EMOJI_CLIENT} ${boldStart}Client:${boldEnd} ${clientName}${newLine}`;
        message += `${EMOJI_LOCATION} ${boldStart}Wilaya:${boldEnd} ${wilaya}${newLine}`;
        
        message += `${newLine}${EMOJI_PACKAGE} ${boldStart}Produits:${boldEnd}${newLine}`;
        orderData.items.forEach(item => {
            const colorDisplayName = item.colorName || (item.color === 'color1' ? 'Classique' : item.color === 'color2' ? 'Premium' : 'Exclusive');
            message += `• ${item.name} (${colorDisplayName}) x${item.quantity} = ${(item.price * item.quantity)} DA${newLine}`;
        });

        message += `${newLine}${EMOJI_MONEY} ${boldStart}RÉCAPITULATIF:${boldEnd}${newLine}`;
        message += `Sous-total: ${subtotal} DA${newLine}`;
        message += `Livraison : ${deliveryPrice} DA${newLine}`;
        message += `${boldStart}TOTAL: ${total} DA${boldEnd}${newLine}`;

        message += `${newLine}${EMOJI_CLOCK} ${boldStart}Date:${boldEnd} ${formattedDate} ${formattedTime}${newLine}`;
        
        // Use the phone exactly as entered by the client (no +213 prepended), and display it unmasked
        const displayedContact = contact ? String(contact).trim() : '';
        message += `${newLine}${EMOJI_PHONE} ${boldStart}Contact client:${boldEnd} ${displayedContact}${newLine}`;
        message += `${EMOJI_LOCATION} ${boldStart}Localisation:${boldEnd} ${wilaya}${newLine}`;

        message += `${newLine}${EMOJI_WARNING} ${boldStart}ACTION REQUISE: Traiter cette commande et contacter le client${boldEnd}`;

        return message;
    }

    updateOrderSummary() {
        const summaryInput = document.getElementById('orderSummary');
        const totalInput = document.getElementById('orderTotal');

        if (!summaryInput || !totalInput) {
            return;
        }

        if (this.cart.length === 0) {
            summaryInput.value = 'Aucun article dans le panier';
            totalInput.value = '0 DA';
            return;
        }

        let subtotal = 0;
        let lines = [];
        this.cart.forEach((item) => {
            const colorName = item.colorName || (item.color === 'color1' ? 'Classique' : item.color === 'color2' ? 'Premium' : 'Exclusive');
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            lines.push(`• ${item.name} (${colorName}) x${item.quantity} = ${itemTotal} DA`);
        });

        const deliveryPrice = this.getDeliveryPrice();
        const total = subtotal + deliveryPrice;

        let summaryText = `DÉTAILS COMMANDE:\n${lines.join('\n')}`;
        summaryText += `\n\nSous-total: ${subtotal} DA`;
        summaryText += `\nLivraison : ${deliveryPrice} DA`;
        summaryText += `\nTOTAL: ${total} DA`;

        summaryInput.value = summaryText;
        totalInput.value = `${total} DA`;
    }

    getDeliveryPrice() {
        const wilayaSelect = document.getElementById('wilaya');
        if (!wilayaSelect || !wilayaSelect.value) {
            return 0;
        }

        const selectedOption = wilayaSelect.options[wilayaSelect.selectedIndex];
        const optionText = selectedOption.text;
        
        // Extraire le nom de la wilaya (ex: "01 - Adrar")
        const wilayaMatch = optionText.match(/^\d+ - ([^(]+)/);
        if (!wilayaMatch) return 0;
        
        const wilayaName = wilayaMatch[1].trim().toLowerCase();
        
        // Utiliser le bon prix selon le mode de livraison
        if (this.deliveryMode === 'office') {
            return this.officePickupPrices[wilayaName] || 0;
        } else {
            // Mode domicile - utiliser les prix de livraison à domicile
            const homePriceMap = {
                'adrar': 1100, 'chlef': 700, 'laghouat': 700, 'oum el bouaghi': 800,
                'batna': 700, 'béjaïa': 600, 'biskra': 900, 'béchar': 1100,
                'blida': 500, 'bouira': 700, 'tamanrasset': 1200, 'tébessa': 800,
                'tlemcen': 800, 'tiaret': 800, 'tizi ouzou': 800, 'alger': 600,
                'djelfa': 800, 'jijel': 600, 'sétif': 800, 'saïda': 800,
                'skikda': 900, 'sidi bel abbès': 900, 'annaba': 700, 'guelma': 700,
                'constantine': 700, 'médéa': 800, 'mostaganem': 700, 'm\'sila': 800,
                'mascara': 700, 'ouargla': 700, 'oran': 600, 'el bayadh': 700,
                'illizi': 1000, 'bordj bou arreridj': 700, 'boumerdès': 700, 'el tarf': 800,
                'tindouf': 1200, 'tissemsilt': 900, 'el oued': 800, 'khenchela': 800,
                'souk ahras': 800, 'tipaza': 700, 'mila': 800, 'aïn defla': 700,
                'naâma': 1000, 'aïn témouchent': 800, 'ghardaïa': 1000, 'relizane': 600,
                'el m\'ghair': 900, 'el meniaa': 1300, 'ouled djellal': 900, 'bordj badji mokhtar': 1500,
                'béni abbès': 1300, 'timimoun': 1300, 'touggourt': 900, 'djanet': 1300,
                'in salah': 1300, 'in guezzam': 1500
            };
            return homePriceMap[wilayaName] || 0;
        }
    }

    updateDeliveryPrice() {
        const deliveryPrice = this.getDeliveryPrice();
        const deliveryInfo = document.getElementById('deliveryInfo');
        const deliveryPriceDisplay = document.getElementById('deliveryPriceDisplay');
        const deliveryPriceInput = document.getElementById('deliveryPrice');
        const deliveryPriceLabel = document.getElementById('deliveryPriceLabel');
        
        this.updateOrderSummary();
        this.updateCartItems(); // Mettre à jour le panier avec les frais de livraison
        
        // Mettre à jour le label selon le mode de livraison
        if (deliveryPriceLabel) {
            if (this.deliveryMode === 'office') {
                deliveryPriceLabel.textContent = 'Frais de retrait au bureau:';
            } else {
                deliveryPriceLabel.textContent = 'Frais de livraison à domicile:';
            }
        }
        
        // Mettre à jour l'input du prix de livraison dans le formulaire
        if (deliveryPriceInput) {
            deliveryPriceInput.value = `${deliveryPrice} DA`;
        }
        
        if (deliveryPrice > 0) {
            if (deliveryInfo) {
                deliveryInfo.style.display = 'block';
            }
            if (deliveryPriceDisplay) {
                deliveryPriceDisplay.textContent = `${deliveryPrice} DA`;
            }
            
            const modeText = this.deliveryMode === 'office' ? 'Retrait au bureau' : 'Livraison à domicile';
            this.showNotification(`${modeText}: ${deliveryPrice} DA`, 'info');
        } else {
            if (deliveryInfo) {
                deliveryInfo.style.display = 'none';
            }
        }
    }
}

// Styles pour les notifications et les articles du panier
const additionalStyles = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        z-index: 4000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        border-left: 4px solid #6366f1;
    }
    .notification.show {
        transform: translateX(0);
    }
    .notification-success {
        border-left-color: #10b981;
        color: #065f46;
    }
    .notification-warning {
        border-left-color: #f59e0b;
        color: #92400e;
    }
    .cart-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-bottom: 1px solid #e5e7eb;
        animation: slideIn 0.3s ease;
    }
    .cart-item:last-child {
        border-bottom: none;
    }
    .item-image img {
        width: 60px;
        height: 60px;
        border-radius: 0.5rem;
        object-fit: cover;
    }
    .item-details {
        flex: 1;
    }
    .item-details h4 {
        margin: 0 0 0.25rem 0;
        font-size: 1rem;
        font-weight: 600;
        color: #1f2937;
    }
    .item-details p {
        margin: 0 0 0.5rem 0;
        font-size: 0.875rem;
        color: #6b7280;
    }
    .item-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .quantity-btn {
        width: 30px;
        height: 30px;
        border: 1px solid #d1d5db;
        background: white;
        border-radius: 0.25rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
    }
    .quantity-btn:hover {
        background: #f3f4f6;
        border-color: #9ca3af;
    }
    .quantity {
        min-width: 30px;
        text-align: center;
        font-weight: 600;
    }
    .remove-btn {
        width: 30px;
        height: 30px;
        border: 1px solid #fca5a5;
        background: #fef2f2;
        color: #dc2626;
        border-radius: 0.25rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
    }
    .remove-btn:hover {
        background: #fecaca;
        border-color: #f87171;
    }
    .item-price {
        font-weight: 600;
        color: #1f2937;
        font-size: 1.1rem;
    }
    .cart-delivery-info {
        border-top: 2px solid #e5e7eb;
        padding: 1rem;
        background: #f9fafb;
        margin-top: 0.5rem;
    }
    .delivery-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #374151;
        font-weight: 600;
    }
    .delivery-item i {
        color: var(--secondary-color);
        font-size: 1.1rem;
        margin-right: 0.5rem;
    }
    .delivery-item .delivery-price {
        color: var(--secondary-color);
        font-weight: 700;
        font-size: 1.1rem;
    }
    @keyframes slideIn {
        from { opacity: 0; transform: translateX(-20px); }
        to { opacity: 1; transform: translateX(0); }
    }
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;

// Injection des styles additionnels
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialisation de l'application
window.app = new EIRAApp();