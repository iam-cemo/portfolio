        // Navigation droite - défilement fluide
        document.querySelectorAll('.nav-icon').forEach(icon => {
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Mettre à jour l'icône active
                    document.querySelectorAll('.nav-icon').forEach(i => {
                        i.classList.remove('active');
                    });
                    this.classList.add('active');
                    // Si c'est le carousel outils, scroll dessus (offset ajusté)
                    if (targetId === '#carousel-outils') {
                        const offset = window.innerWidth < 600 ? 10 : 120;
                        window.scrollTo({
                            top: targetElement.offsetTop - offset,
                            behavior: 'smooth'
                        });
                    } else {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
        
        // Détection de la section visible pour mettre à jour le menu
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section');
            const navIcons = document.querySelectorAll('.nav-icon');
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            navIcons.forEach(icon => {
                icon.classList.remove('active');
                if (icon.getAttribute('href') === `#${currentSection}`) {
                    icon.classList.add('active');
                }
            });
        });
        
        // Animation des cartes au défilement
        const animateOnScroll = () => {
            const cards = document.querySelectorAll('.skill-card, .project-card');
            
            cards.forEach(card => {
                const cardPosition = card.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                
                if (cardPosition < screenPosition) {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }
            });
        };
        
        // Initialisation des animations
        window.addEventListener('scroll', animateOnScroll);
        document.addEventListener('DOMContentLoaded', () => {
            // Initialiser les cartes avec un état caché
            document.querySelectorAll('.skill-card, .project-card').forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(50px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            });
            
            // Lancer une première vérification
            animateOnScroll();
            
            // Mode sombre/clair
            const themeToggle = document.getElementById('themeToggle');
            const body = document.body;
            const themeIcon = themeToggle.querySelector('i');
            
            // Vérifier le thème sauvegardé
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark') {
                body.classList.add('dark-mode');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
            
            // Basculer le thème
            themeToggle.addEventListener('click', () => {
                body.classList.toggle('dark-mode');
                
                if (body.classList.contains('dark-mode')) {
                    localStorage.setItem('theme', 'dark');
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                } else {
                    localStorage.setItem('theme', 'light');
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
            });
        });
        
        // Gestion du modal CV avec toast de succès
        const cvBtn = document.getElementById('cvBtn');
        const modal = document.getElementById('cvModal');
        const closeBtn = modal.querySelector('.close');
        const downloadBtn = document.getElementById('downloadCvBtn');

        // Fonction pour afficher un toast de succès
        function showSuccessToast(message) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.textContent = message;
            document.body.appendChild(toast);
            // Forcer le reflow
            void toast.offsetWidth;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300);
            }, 1500);
        }

                if (cvBtn && modal && closeBtn && downloadBtn) {
                        // Ouvrir le modal CV
                        cvBtn.addEventListener('click', function(e) {
                                e.preventDefault();
                                modal.style.display = 'block';
                                document.body.style.overflow = 'hidden';
                        });

                        // Fermer le modal
                        closeBtn.addEventListener('click', function() {
                                modal.style.display = 'none';
                                document.body.style.overflow = 'auto';
                        });

                        // Fermer le modal en cliquant en dehors
                        window.addEventListener('click', function(e) {
                                if (e.target === modal) {
                                        modal.style.display = 'none';
                                        document.body.style.overflow = 'auto';
                                }
                        });

                        // Fermer le modal CV après le clic sur le lien de téléchargement
                        downloadBtn.addEventListener('click', function() {
                            setTimeout(() => {
                                modal.style.display = 'none';
                                document.body.style.overflow = 'auto';
                            }, 200);
                        });
                }

                // Formulaire de contact : toast après envoi
                document.addEventListener('DOMContentLoaded', function() {
                    const contactForm = document.getElementById('contactForm');
                    if (contactForm) {
                        contactForm.addEventListener('submit', function(e) {
                            // Pour mailto, laisser le comportement par défaut, mais afficher un toast
                            setTimeout(() => {
                                showSuccessToast('Merci pour votre message !');
                            }, 500);
                        });
                    }
                });
        
        // Correction du lien À propos
        const navApropos = document.querySelector('.nav-right a[href="#a-propos"]');
        if (navApropos) {
          navApropos.addEventListener('click', function(e) {
            e.preventDefault();
            const aproposSection = document.getElementById('a-propos');
            if (aproposSection) {
              window.scrollTo({ top: aproposSection.offsetTop, behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          });
        }
