// Fonction pour changer de page
function navigation(idSection) {
    // 1. On cache tout
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));

    // 2. On affiche la page demandée
    const target = document.getElementById(idSection);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Petit message de bienvenue dans la console
console.log("Site de Nathan Business chargé avec succès !");



function buyProduct(service, prix) {
    const groupLink = "https://chat.whatsapp.com/LufbbwaNAfwD56RWmngv0k?mode=gi_t";
    
    // On personnalise le message selon le service
    let emoji = service.includes('Basket') ? "🏀" : (service.includes('Boxe') ? "🥊" : "💰");
    
    alert("C'est parti ! Direction WhatsApp pour le service " + service);
    
    // Ouvre ton groupe WhatsApp
    window.open(groupLink, "_blank");
}

/**
 * Fonction de navigation principale
 * @param {string} idCible - L'ID de la section (accueil, catalogue, propos, contact)
 */
function navigation(idCible) {
    // 1. On sélectionne toutes les sections qui ont la classe "page"
    const toutesLesPages = document.querySelectorAll('.page');

    // 2. On retire la classe "active" de toutes les pages pour les masquer
    toutesLesPages.forEach(page => {
        page.classList.remove('active');
        // On s'assure que le style display est bien géré par le CSS
    });

    // 3. On récupère la page que l'on veut afficher
    const pageAafficher = document.getElementById(idCible);

    // 4. Si la page existe, on l'affiche
    if (pageAafficher) {
        pageAafficher.classList.add('active');
        
        // Petit effet : on remonte en haut de la page en douceur
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        console.log("Navigation réussie vers : " + idCible);
    } else {
        // Message d'erreur si l'ID est mal écrit dans le HTML
        console.error("Erreur : La section '" + idCible + "' n'existe pas !");
    }
}

// Message de confirmation au chargement du site
document.addEventListener('DOMContentLoaded', () => {
    console.log("Système Nathan Business prêt. L'excellence vous attend !");
});

// Fonction pour ouvrir/fermer le menu mobile
function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.classList.toggle('nav-active');

    // Animation du burger (optionnel)
    const burger = document.querySelector('.burger');
    burger.classList.toggle('toggle');
}

// Modifie ta fonction navigation pour fermer le menu automatiquement après un clic
function navigation(idCible) {
    const toutesLesPages = document.querySelectorAll('.page');
    toutesLesPages.forEach(page => page.classList.remove('active'));

    const pageAafficher = document.getElementById(idCible);
    if (pageAafficher) {
        pageAafficher.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // FERMER LE MENU BURGER APRÈS CLIC (sur mobile)
    const nav = document.querySelector('.nav-links');
    if (nav.classList.contains('nav-active')) {
        toggleMenu();
    }
}

// Petit effet d'animation pour les cartes de témoignages
function animateTestimonials() {
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = '0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200); // Les cartes apparaissent les unes après les autres
    });
}

// On modifie légèrement ta fonction navigation pour déclencher l'animation
// Cherche ta fonction navigation et ajoute la ligne pour 'resultats'
function navigation(idCible) {
    const toutesLesPages = document.querySelectorAll('.page');
    toutesLesPages.forEach(page => page.classList.remove('active'));

    const pageAafficher = document.getElementById(idCible);
    if (pageAafficher) {
        pageAafficher.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // DÉCLENCHE L'ANIMATION SI C'EST LA PAGE RÉSULTATS
        if (idCible === 'resultats') {
            animateTestimonials();
        }
    }

    const nav = document.querySelector('.nav-links');
    if (nav.classList.contains('nav-active')) {
        toggleMenu();
    }
}

// Rendre le logo cliquable pour revenir à l'accueil
document.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('.logo-nathan');
    if (logo) {
        logo.addEventListener('click', () => {
            // On utilise ta fonction de navigation déjà existante
            navigation('accueil');
            
            // Petit effet de vibration légère pour confirmer le clic
            logo.style.transform = 'scale(0.95) rotate(-10deg)';
            setTimeout(() => {
                logo.style.transform = 'scale(1) rotate(-10deg)';
            }, 100);
        });
    }
});