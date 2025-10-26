class PapiziApp {
    constructor() {
        this.skins = [];
        this.players = [];
        this.guides = {
            meta: [],
            heroes: [], 
            strategies: []
        };
        this.memes = [];
        this.cart = [];
        this.currentSkinPage = 1;
        this.skinsPerPage = 9;
        this.isRegistering = false;
        this.filteredSkins = [];
        this.isFiltering = false;
        
        this.startPreloader();
    }

    startPreloader() {
        const preloader = document.getElementById('preloader');
        if (!preloader) {
            this.init();
            return;
        }

        const quotes = [
            '"Расслабься, всё будет пучком!"',
            '"Я же говорил - будет весело!"',
            '"Это не баг, это фича!"',
            '"Дота - это как жизнь..."',
            '"Главное - не победа, а участие!"',
            '"Я в этом шарю, trust me!"',
            '"Всё по классике, братан!"'
        ];
        
        let currentQuoteIndex = 0;
        let hp = 100;
        
        const quoteInterval = setInterval(() => {
            currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
            const quoteElement = document.getElementById('currentQuote');
            if (quoteElement) {
                quoteElement.textContent = quotes[currentQuoteIndex];
            }
        }, 3000);
        
        this.animateCounter('skinStat', 6, 2000, ' скинов');
        this.animateCounter('playerStat', 129, 2500, ' игроков');
        this.animateCounter('memeStat', 999, 3000, ' мемов');
        
        const hpInterval = setInterval(() => {
            hp -= Math.random() * 3;
            if (hp <= 0) {
                hp = 0;
                clearInterval(hpInterval);
                clearInterval(quoteInterval);
                
                setTimeout(() => {
                    preloader.classList.add('fade-out');
                    setTimeout(() => {
                        preloader.remove();
                        this.init();
                    }, 1000);
                }, 1000);
            }
            
            const hpFill = document.getElementById('hpFill');
            const hpText = document.getElementById('hpText');
            
            if (hpFill) {
                hpFill.style.width = `${hp}%`;
                if (hp < 30) {
                    hpFill.style.background = 'linear-gradient(90deg, #ff4655, #ff0000)';
                } else if (hp < 70) {
                    hpFill.style.background = 'linear-gradient(90deg, #ffd700, #ffa500)';
                }
            }
            if (hpText) {
                hpText.textContent = `${Math.round(hp)}/100`;
            }
        }, 100);
    }

    animateCounter(elementId, target, duration, suffix) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        let current = 0;
        const increment = target / (duration / 50);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.round(current) + suffix;
        }, 50);
    }

    init() {
        console.log('🚀 Papizi App Starting...');

        const feedbackBtn = document.getElementById('feedbackBtn');
        if (feedbackBtn) {
        feedbackBtn.style.position = 'fixed';
        feedbackBtn.style.bottom = '20px';
        feedbackBtn.style.right = '20px';
        feedbackBtn.style.zIndex = '10000';
    }
        
        this.loadMockData();
        this.loadCartFromStorage();
        this.setupCustomCursor();
        this.setupAwesomeScroll();
        this.setupEventListeners();
        this.setupScrollAnimations();
        this.createParticles();
        this.animateStats();
        
        this.renderFeaturedSkins();
        this.renderSkins();
        this.renderPlayers();
        this.renderGuides();
        this.renderMemes();
        this.updateCartUI();
    }

    setupCustomCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'game-cursor';
        cursor.innerHTML = `
            <div class="cursor-inner"></div>
            <div class="cursor-outer"></div>
            <div class="cursor-particles"></div>
        `;
        
        document.body.appendChild(cursor);
        document.body.style.cursor = 'none';
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
        
        document.addEventListener('mousedown', () => {
            cursor.classList.add('click');
            createClickEffect(mouseX, mouseY);
        });
        
        document.addEventListener('mouseup', () => {
            cursor.classList.remove('click');
        });
        
        const interactiveElements = [
            '.cta-button', '.nav-link', '.skin-card', 
            'button', 'a', '.btn-invite'
        ];
        
        interactiveElements.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                element.addEventListener('mouseenter', () => {
                    cursor.classList.add('hover');
                    createHoverParticles(element);
                });
                
                element.addEventListener('mouseleave', () => {
                    cursor.classList.remove('hover');
                });
            });
        });
        
        function createClickEffect(x, y) {
            const effect = document.createElement('div');
            effect.className = 'click-effect';
            effect.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 20px;
                height: 20px;
                border: 2px solid #ff4655;
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
            `;
            
            document.body.appendChild(effect);
            
            effect.animate([
                { transform: 'scale(0.5)', opacity: 1 },
                { transform: 'scale(2)', opacity: 0 }
            ], {
                duration: 400,
                easing: 'ease-out'
            });
            
            setTimeout(() => effect.remove(), 400);
        }
        
        function createHoverParticles(element) {
            const rect = element.getBoundingClientRect();
            
            for(let i = 0; i < 8; i++) {
                setTimeout(() => {
                    createParticle(rect);
                }, i * 50);
            }
        }
        
        function createParticle(rect) {
            const particle = document.createElement('div');
            particle.className = 'hover-particle';
            
            const size = Math.random() * 6 + 3;
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 30 + 20;
            
            const startX = rect.left + rect.width / 2;
            const startY = rect.top + rect.height / 2;
            
            particle.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background: linear-gradient(45deg, #ff4655, #00ff88);
                border-radius: 50%;
                left: ${startX}px;
                top: ${startY}px;
                pointer-events: none;
                z-index: 9999;
            `;
            
            document.body.appendChild(particle);
            
            particle.animate([
                { 
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                    opacity: 0 
                }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => particle.remove(), 800);
        }
    }

    setupAwesomeScroll() {
        document.querySelectorAll('.cta-button, .btn-invite, button:not(.burger)').forEach(button => {
            button.classList.add('btn-magnetic');
            
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const deltaX = (x - centerX) * 0.1;
                const deltaY = (y - centerY) * 0.1;
                
                button.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0) scale(1)';
            });

            button.addEventListener('click', (e) => {
                this.createWaveEffect(e, button);
            });

            button.addEventListener('mouseenter', () => {
                button.classList.add('glow-on-hover');
                this.createParticlesAround(button);
            });

            button.addEventListener('mouseleave', () => {
                button.classList.remove('glow-on-hover');
            });
        });

        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    createWaveEffect(e, button) {
        const wave = document.createElement('span');
        wave.className = 'button-wave';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        wave.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            transform: scale(0);
            animation: wave-expand 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(wave);
        
        setTimeout(() => wave.remove(), 600);
    }

    createParticlesAround(element) {
        const rect = element.getBoundingClientRect();
        const particlesCount = 6;
        
        for (let i = 0; i < particlesCount; i++) {
            setTimeout(() => {
                this.createParticle(rect);
            }, i * 50);
        }
    }

    createParticle(rect) {
        const particle = document.createElement('div');
        particle.className = 'button-particle';
        
        const size = Math.random() * 4 + 2;
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 20 + 10;
        
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: var(--primary-color);
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            pointer-events: none;
            z-index: 10000;
        `;
        
        document.body.appendChild(particle);
        
        particle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => particle.remove(), 800);
    }

    loadMockData() {
        this.skins = [
            {
                id: 1,
                name: "Dragon Knight Silverwurm Sacrifice",
                price: "35000 тенге",
                image: "images/SilverwurmSacrifice.png",
                rarity: "mythical",
                hero: "dragon_knight"
            },
            {
                id: 2,
                name: "Juggernaut Arcana+Ancient Exile",
                price: "25000 тенге",
                image: "images/Arcana_AncientExile.png",
                rarity: "arcana+mythical",
                hero: "juggernaut"
            },
            {
                id: 3,
                name: "Invoker My Favorite",
                price: "15 000 тенге",
                image: "images/Invokerimba.png",
                rarity: "immortal+mythical",
                hero: "invoker"
            },
            {
                id: 4,
                name: "Pudge Arcana",
                price: "18 000 тенге",
                image: "images/PudgeArcana.png",
                rarity: "arcana",
                hero: "pudge"
            },
            {
                id: 5,
                name: "Shadow Fiend Arcana",
                price: "18 000 тенге",
                image: "images/SfArcana.png",
                rarity: "arcana",
                hero: "shadow_fiend"
            },
            {
                id: 6,
                name: "Anti-Mage Shadow of the Forgotten Plane",
                price: "1600 тенге",
                image: "images/Am_ShadowoftheForgottenPlane.png",
                rarity: "mythical",
                hero: "anti_mage"
            },
            {
                id: 7,
                name: "Windranger Arcana",
                price: "62 000 тенге",
                image: "images/arcana_wr.png",
                rarity: "arcana",
                hero: "windranger"
            },
            {
                id: 8,
                name: "Baby Roshan",
                price: "5 916 860 тенге",
                image: "images/babyroshan.jpg",
                rarity: "mythical",
                hero: "roshan"
            },
            {
                id: 9,
                name: "Wraith King Crimson Unbroken Fealty",
                price: "780 560 тенге",
                image: "images/MechVk.jpg",
                rarity: "crimson",
                hero: "Wraith King"
            },
            {
                id: 10,
                name: "Wraith King Genuine Blistering Shade of the Crimson Witness",
                price: "173 380 тенге",
                image: "images/Vkryka.jpg",
                rarity: "crimson",
                hero: "Wraith King"
            },
            {
                id: 11,
                name: "Kunka Seaborne Reprisal",
                price: "28 700 тенге",
                image: "images/kunka.jpg",
                rarity: "mythical",
                hero: "Kunka"
            },
            {
                id: 12,
                name: "Spectre Spoils of the Shadowveil",
                price: "9880",
                image: "images/spectra.jpg",
                rarity: "mythical",
                hero: "Spectre"
            }
        ];

        this.players = [
            { id: 1, name: "Dixo", mmr: 1460, roles: ["carry", "mid"], region: "ru", playFor: "mmr", online: true },
            { id: 2, name: "Naruto", mmr: 3800, roles: ["support", "hard_support"], region: "eu", playFor: "fun", online: true },
            { id: 3, name: "Olen", mmr: 5200, roles: ["offlane", "mid"], region: "ru", playFor: "tournament", online: false },
            { id: 4, name: "Kuzz", mmr: 350, roles: ["carry"], region: "ru", playFor: "mmr", online: true },
            { id: 5, name: "Support_God", mmr: 3700, roles: ["support", "hard_support"], region: "eu", playFor: "fun", online: true },
            { id: 6, name: "Diar", mmr: 3000, roles: ["mid"], region: "ru", playFor: "training", online: false },
            { id: 7, name: "Nursultan", mmr: 150, roles: ["offlane"], region: "us", playFor: "mmr", online: true },
            { id: 8, name: "Arnur", mmr: 1300, roles: ["hard_support"], region: "se asia", playFor: "fun", online: true },
            { id: 9, name: "Arystanbek", mmr: 300, roles: ["support"], region: "se asia", playFor: "mmr", online: false },
            { id: 10, name: "Dalen", mmr: 11000, roles: ["carry"], region: "ru", playFor: "tournament", online: false }
        ];

        this.guides = {
            meta: [
                { id: 1, title: "Текущая мета 7.35", author: "ProPlayer", views: "15.2k" },
                { id: 2, title: "Лучшие герои патча", author: "MetaAnalyst", views: "12.7k" }
            ],
            heroes: [
                { id: 3, title: "Гайд на Invoker", author: "MagicPlayer", views: "23.4k" },
                { id: 4, title: "Как играть на Pudge", author: "HookMaster", views: "18.9k" }
            ],
            strategies: [
                { id: 5, title: "Роаминг как про", author: "SupportMain", views: "9.8k" },
                { id: 6, title: "Фарм эффективно", author: "CarryPlayer", views: "11.3k" }
            ]
        };

        this.memes = [
            {
                id: 1,
                image: "images/MEME_tango.jpg",
                description: "Когда тип скупил все танго с 0...",
                likes: 245,
                comments: 12
            },
            {
                id: 2,
                image: "images/MEME_aliexpress.jpg",
                description: "Папич с temu",
                likes: 189,
                comments: 8
            },
            {
                id: 3,
                image: "images/MEME_1x9.jpg",
                description: "Когда выиграл катку 1х9",
                likes: 312,
                comments: 15
            }
        ];
    }

    setupEventListeners() {
        const logo = document.getElementById('homeLogo');
        if (logo) {
            logo.addEventListener('click', (e) => {
                e.preventDefault();
                
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });

                const heroSection = document.getElementById('hero');
                if (heroSection) {
                    heroSection.classList.add('pulse');
                    setTimeout(() => {
                        heroSection.classList.remove('pulse');
                    }, 1000);
                }
                
                this.showNotification('🏠 Добро пожаловать на главную!', 'info');
            });
        }

        const feedbackBtn = document.getElementById('feedbackBtn');
            if (feedbackBtn) {
                feedbackBtn.addEventListener('click', () => this.openFeedbackModal());
            }

            const feedbackForm = document.getElementById('feedbackForm');
            if (feedbackForm) {
                feedbackForm.addEventListener('submit', (e) => this.handleFeedback(e));
            }

        window.addEventListener('scroll', () => this.handleScroll());

        
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('cta-button') || e.target.closest('.cta-button')) {
                this.createRipple(e);
            }
        });

        const burger = document.getElementById('burger');
        if (burger) {
            burger.addEventListener('click', () => this.toggleBurgerMenu());
        }

        const heroFilter = document.getElementById('heroFilter');
        const rarityFilter = document.getElementById('rarityFilter');
        const priceFilter = document.getElementById('priceFilter');
        
        if (heroFilter) heroFilter.addEventListener('change', () => this.filterSkins());
        if (rarityFilter) rarityFilter.addEventListener('change', () => this.filterSkins());
        if (priceFilter) priceFilter.addEventListener('change', () => this.filterSkins());

        const resetBtn = document.createElement('button');
        resetBtn.textContent = '🗑️ Сбросить';
        resetBtn.className = 'filter-reset-btn';
        resetBtn.id = 'resetFilters';
        resetBtn.addEventListener('click', () => this.resetFilters());;
        
        const shopFilters = document.querySelector('.shop-filters');
        if (shopFilters) {
            shopFilters.appendChild(resetBtn);
        }

        const loadMoreBtn = document.getElementById('loadMore');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => this.loadMoreSkins());
        }

        const findStackBtn = document.getElementById('findStackBtn');
        if (findStackBtn) {
            findStackBtn.addEventListener('click', () => this.findPlayers());
        }

        const addMemeBtn = document.getElementById('addMemeBtn');
        const addMemeModal = document.getElementById('addMemeModal');
        
        if (addMemeBtn) {
            addMemeBtn.addEventListener('click', () => {
                addMemeModal.classList.add('active');
            });
        }

        const loginBtn = document.querySelector('.btn-login');
        const registerBtn = document.querySelector('.btn-register');
        const authModal = document.getElementById('authModal');
        
        if (loginBtn) loginBtn.addEventListener('click', () => this.openAuthModal());
        if (registerBtn) registerBtn.addEventListener('click', () => this.openAuthModal(true));

        const supportLink = document.querySelector('a[href="#support"]');
        if (supportLink) {
            supportLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.openSupportModal();
            });
        }

        const cartIcon = document.getElementById('cartIcon');
        const closeCart = document.getElementById('closeCart');
        const checkoutBtn = document.getElementById('checkoutBtn');
        
        if (cartIcon) cartIcon.addEventListener('click', () => this.toggleCart());
        if (closeCart) closeCart.addEventListener('click', () => this.closeCart());
        if (checkoutBtn) checkoutBtn.addEventListener('click', () => this.checkout());

        const authForm = document.getElementById('authForm');
        const supportForm = document.getElementById('supportForm');
        const memeForm = document.getElementById('memeForm');
        
        if (authForm) authForm.addEventListener('submit', (e) => this.handleAuth(e));
        if (supportForm) supportForm.addEventListener('submit', (e) => this.handleSupport(e));
        if (memeForm) memeForm.addEventListener('submit', (e) => this.addMeme(e));

        const searchBox = document.querySelector('.search-box input');
        if (searchBox) {
            searchBox.addEventListener('input', (e) => this.handleSearch(e.target.value));
        }

        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('active');
            }
        });
    }

    openFeedbackModal() {
    console.log('Opening feedback modal...');
    const feedbackModal = document.getElementById('feedbackModal');
    if (feedbackModal) {
        feedbackModal.classList.add('active');
    }
}

    handleFeedback(e) {
        e.preventDefault();
        
        const name = document.getElementById('feedbackName').value;
        const email = document.getElementById('feedbackEmail').value;
        const type = document.getElementById('feedbackType').value;
        const message = document.getElementById('feedbackMessage').value;

        if (!name || !email || !type || !message) {
            this.showNotification('Заполните все поля!', 'error');
            return;
        }

        console.log('Форма обратной связи:', { name, email, type, message });
        
        this.showNotification('✅ Спасибо! Ваше сообщение отправлено. Мы ответим в течение 24 часов.', 'success');
        
        const feedbackModal = document.getElementById('feedbackModal');
        if (feedbackModal) {
            feedbackModal.classList.remove('active');
        }
        
        e.target.reset();
    }

    handleScroll() {
        const header = document.getElementById('header');
        if (header) {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    createRipple(e) {
        const button = e.target.classList.contains('cta-button') ? e.target : e.target.closest('.cta-button');
        if (!button) return;

        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    toggleBurgerMenu() {
    const burger = document.getElementById('burger');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');
    const body = document.body;
    
    if (burger && navLinks) {
        const isOpening = !burger.classList.contains('active');
        
        burger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        if (navActions) {
            navActions.classList.toggle('active');
        }
        
        if (isOpening) {
            body.style.overflow = 'hidden';
            this.burgerMenuClickListener = (e) => {
                if (!e.target.closest('.nav') && !e.target.closest('.burger')) {
                    this.closeBurgerMenu();
                }
            };
            document.addEventListener('click', this.burgerMenuClickListener);
        } else {
            this.closeBurgerMenu();
        }
    }
    }

    closeBurgerMenu() {
        const burger = document.getElementById('burger');
        const navLinks = document.querySelector('.nav-links');
        const navActions = document.querySelector('.nav-actions');
        const body = document.body;
        
        if (burger && navLinks) {
            burger.classList.remove('active');
            navLinks.classList.remove('active');
            
            if (navActions) {
                navActions.classList.remove('active');
            }
            
            body.style.overflow = '';
            
            if (this.burgerMenuClickListener) {
                document.removeEventListener('click', this.burgerMenuClickListener);
                this.burgerMenuClickListener = null;
            }
        }
    }

    createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createParticle(particlesContainer);
            }, i * 200);
        }
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 6 + 2;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 4 + 3;
        const color = Math.random() > 0.5 ? '#ff4655' : '#00ff88';
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.background = color;
        particle.style.animationDuration = `${animationDuration}s`;
        
        container.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
                setTimeout(() => this.createParticle(container), Math.random() * 2000);
            }
        }, animationDuration * 1000);
    }

    animateStats() {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current).toLocaleString();
            }, 16);
        });
    }

    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
            observer.observe(el);
        });
    }

    renderFeaturedSkins() {
        const container = document.getElementById('featuredSkins');
        if (!container) return;

        const featuredSkins = this.skins.slice(0, 3);
        container.innerHTML = featuredSkins.map(skin => `
            <div class="skin-card fade-in scale-in">
                <img src="${skin.image}" alt="${skin.name}">
                <div class="skin-card-content">
                    <h3>${skin.name}</h3>
                    <span class="rarity">${this.getRarityLabel(skin.rarity)}</span>
                    <div class="price">${skin.price}</div>
                    <button class="cta-button add-to-cart" data-skin-id="${skin.id}">
                        Купить сейчас
                    </button>
                </div>
            </div>
        `).join('');

        this.setupCartButtons();
    }

    renderSkins() {
        const container = document.getElementById('skinsGrid');
        if (!container) return;

        const startIndex = (this.currentSkinPage - 1) * this.skinsPerPage;
        const endIndex = startIndex + this.skinsPerPage;
        const skinsToShow = this.skins.slice(startIndex, endIndex);

        if (this.currentSkinPage === 1) {
            container.innerHTML = '';
        }

        skinsToShow.forEach((skin, index) => {
            const skinCard = document.createElement('div');
            skinCard.className = 'skin-card fade-in stagger-item';
            skinCard.style.animationDelay = `${index * 0.1}s`;
            skinCard.innerHTML = `
                <img src="${skin.image}" alt="${skin.name}">
                <div class="skin-card-content">
                    <h3>${skin.name}</h3>
                    <span class="rarity">${this.getRarityLabel(skin.rarity)}</span>
                    <div class="price">${skin.price}</div>
                    <button class="cta-button add-to-cart" data-skin-id="${skin.id}">
                        В корзину
                    </button>
                </div>
            `;
            container.appendChild(skinCard);
        });

        this.setupCartButtons();
        this.setupScrollAnimations();
    }

    renderPlayers() {
        const container = document.getElementById('playersList');
        if (!container) return;

        container.innerHTML = `
            <div class="no-results">
                <p>👆 Заполните форму чтобы найти тиммейтов</p>
            </div>
        `;
    }

    renderGuides() {
        this.renderGuideCategory('metaGuides', this.guides.meta);
        this.renderGuideCategory('heroGuides', this.guides.heroes);
        this.renderGuideCategory('strategyGuides', this.guides.strategies);
    }

    renderGuideCategory(containerId, guides) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = guides.map(guide => `
            <div class="guide-item fade-in">
                <h4>${guide.title}</h4>
                <div class="guide-meta">
                    <span>Автор: ${guide.author}</span>
                    <span>👁️ ${guide.views}</span>
                </div>
            </div>
        `).join('');
    }

    renderMemes() {
        const container = document.getElementById('memesGrid');
        if (!container) return;

        container.innerHTML = this.memes.map(meme => `
            <div class="meme-card fade-in">
                <img src="${meme.image}" alt="Мем">
                <div class="meme-card-content">
                    <p>${meme.description}</p>
                    <div class="meme-stats">
                        <span>❤️ ${meme.likes}</span>
                        <span>💬 ${meme.comments}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    handleSearch(query) {
        if (query.length < 2) {
            this.renderSkins();
            return;
        }
        
        const searchTerm = query.toLowerCase();
        const filteredSkins = this.skins.filter(skin => {
            const nameMatch = skin.name && skin.name.toLowerCase().includes(searchTerm);
            const heroMatch = skin.hero && skin.hero.toLowerCase().includes(searchTerm);
            const rarityMatch = skin.rarity && skin.rarity.toLowerCase().includes(searchTerm);
            
            return nameMatch || heroMatch || rarityMatch;
        });
        
        this.renderFilteredSkins(filteredSkins);
        
        if (filteredSkins.length > 0) {
            setTimeout(() => {
                const shopSection = document.getElementById('shop');
                if (shopSection) {
                    shopSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 300);
        }
    }

    renderFilteredSkins(skins) {
        const container = document.getElementById('skinsGrid');
        if (!container) return;

        container.innerHTML = '';
        
        if (skins.length === 0) {
            container.innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                    <p>😔 Скины не найдены</p>
                    <p>Попробуйте изменить запрос</p>
                </div>
            `;
            return;
        }

        skins.forEach((skin, index) => {
            const skinCard = document.createElement('div');
            skinCard.className = 'skin-card fade-in';
            skinCard.innerHTML = `
                <img src="${skin.image}" alt="${skin.name}">
                <div class="skin-card-content">
                    <h3>${skin.name}</h3>
                    <span class="rarity">${this.getRarityLabel(skin.rarity)}</span>
                    <div class="price">${skin.price}</div>
                    <button class="cta-button add-to-cart" data-skin-id="${skin.id}">
                        В корзину
                    </button>
                </div>
            `;
            container.appendChild(skinCard);
        });

        this.setupCartButtons();
        this.setupScrollAnimations();
    }

    // ФИКС ФИЛЬТРАЦИИ
    filterSkins() {
        const heroFilter = document.getElementById('heroFilter').value;
        const rarityFilter = document.getElementById('rarityFilter').value;
        const priceFilter = document.getElementById('priceFilter').value;
        
        this.currentSkinPage = 1;
        this.isFiltering = true;
        
        this.filteredSkins = this.skins.filter(skin => {
            if (heroFilter && skin.hero !== heroFilter) {
                return false;
            }
            
            if (rarityFilter && skin.rarity !== rarityFilter) {
                return false;
            }
            
            if (priceFilter) {
                const price = this.extractPrice(skin.price);
                
                if (priceFilter === '0-5000' && price > 5000) {
                    return false;
                }
                if (priceFilter === '5000-18000' && (price < 5000 || price > 18000)) {
                    return false;
                }
                if (priceFilter === '18000+' && price < 18000) {
                    return false;
                }
            }
            
            return true;
        });
        
        this.renderFilteredSkins(this.filteredSkins);
        
        if (this.filteredSkins.length === 0) {
            this.showNotification('Скины по вашему запросу не найдены', 'warning');
        } else {
            this.showNotification(`Найдено ${this.filteredSkins.length} скинов`, 'success');
        }
    }
    
    extractPrice(priceString) {
        const match = priceString.match(/(\d+[\s\d]*)/);
        if (match) {
            return parseInt(match[1].replace(/\s/g, ''));
        }
        return 0;
    }

    resetFilters() {
        document.getElementById('heroFilter').value = '';
        document.getElementById('rarityFilter').value = '';
        document.getElementById('priceFilter').value = '';
        
        this.isFiltering = false;
        this.currentSkinPage = 1;
        this.renderSkins();
        this.showNotification('Фильтры сброшены', 'info');
    }

    loadMoreSkins() {
        this.currentSkinPage++;
        this.renderSkins();
    }

    findPlayers() {
        const mmr = parseInt(document.getElementById('mmrInput').value) || 0;
        const region = document.getElementById('regionSelect').value;
        const role = document.getElementById('roleSelect').value;
        const playFor = document.getElementById('playForSelect').value;

        if (mmr < 0 || mmr > 11000) {
            this.showNotification('Введите корректный MMR (0-11000)', 'error');
            return;
        }

        const findBtn = document.getElementById('findStackBtn');
        const originalText = findBtn.innerHTML;
        findBtn.innerHTML = '<div class="spinner"></div> Поиск...';
        findBtn.disabled = true;

        setTimeout(() => {
            const filteredPlayers = this.filterPlayers(mmr, region, role, playFor);
            this.renderFilteredPlayers(filteredPlayers);
            
            findBtn.innerHTML = originalText;
            findBtn.disabled = false;
            
            if (filteredPlayers.length === 0) {
                this.showNotification('Игроки по вашему запросу не найдены', 'warning');
            } else {
                this.showNotification(`Найдено ${filteredPlayers.length} игроков`, 'success');
            }
        }, 1000);
    }

    filterPlayers(mmr, region, role, playFor) {
        return this.players.filter(player => {
            if (mmr > 0 && (player.mmr < mmr - 500 || player.mmr > mmr + 500)) {
                return false;
            }
            
            if (region && player.region !== region) {
                return false;
            }
            
            if (role && !player.roles.includes(role)) {
                return false;
            }
            
            if (playFor && player.playFor !== playFor) {
                return false;
            }
            
            return true;
        });
    }

    renderFilteredPlayers(players) {
        const container = document.getElementById('playersList');
        const resultsCount = document.getElementById('resultsCount');
        
        if (!container) return;

        if (players.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <p>😔 Игроки не найдены</p>
                    <p>Попробуйте изменить критерии поиска</p>
                </div>
            `;
            if (resultsCount) resultsCount.textContent = '(0)';
            return;
        }

        if (resultsCount) resultsCount.textContent = `(${players.length})`;
        
        container.innerHTML = players.map(player => `
            <div class="player-card fade-in">
                <div class="player-header">
                    <div class="player-info">
                        <span class="player-name">${player.name}</span>
                        <span class="player-status ${player.online ? 'online' : 'offline'}">
                            ${player.online ? '🟢 Онлайн' : '🔴 Офлайн'}
                        </span>
                    </div>
                    <span class="player-mmr">${player.mmr} MMR</span>
                </div>
                <div class="player-details">
                    <div class="player-roles">
                        ${player.roles.map(role => `<span class="role-tag">${this.getRoleLabel(role)}</span>`).join('')}
                    </div>
                    <div class="player-meta">
                        <span class="player-region">🌍 ${this.getRegionLabel(player.region)}</span>
                        <span class="player-purpose">🎯 ${this.getPlayForLabel(player.playFor)}</span>
                    </div>
                </div>
                <div class="player-actions">
                    <button class="btn-invite" onclick="papiziApp.invitePlayer(${player.id})">
                        Пригласить
                    </button>
                    <button class="btn-invite secondary" onclick="papiziApp.messagePlayer(${player.id})">
                        Написать
                    </button>
                    <button class="btn-invite secondary" onclick="papiziApp.viewProfile(${player.id})">
                        Профиль
                    </button>
                </div>
            </div>
        `).join('');

        this.setupScrollAnimations();
    }

    invitePlayer(playerId) {
        const player = this.players.find(p => p.id === playerId);
        if (player) {
            this.showNotification(`Приглашение отправлено игроку ${player.name}`, 'success');
        }
    }

    messagePlayer(playerId) {
        const player = this.players.find(p => p.id === playerId);
        if (player) {
            this.showNotification(`Чат с ${player.name} открыт`, 'info');
        }
    }

    viewProfile(playerId) {
        const player = this.players.find(p => p.id === playerId);
        if (player) {
            this.showNotification(`Открывается профиль ${player.name}`, 'info');
        }
    }

    setupCartButtons() {
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const skinId = parseInt(e.target.dataset.skinId);
                this.addToCart(skinId);
            });
        });
    }

    addToCart(skinId) {
        const skin = this.skins.find(s => s.id === skinId);
        if (!skin) return;

        const existingItem = this.cart.find(item => item.id === skinId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...skin,
                quantity: 1
            });
        }

        this.saveCartToStorage();
        this.updateCartUI();
        this.showNotification(`${skin.name} добавлен в корзину!`, 'success');
    }

    removeFromCart(skinId) {
        this.cart = this.cart.filter(item => item.id !== skinId);
        this.saveCartToStorage();
        this.updateCartUI();
    }

    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        if (cartCount) {
            cartCount.textContent = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        }

        if (cartItems) {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span class="cart-item-price">${item.price} × ${item.quantity}</span>
                    </div>
                    <button class="remove-from-cart" data-skin-id="${item.id}">×</button>
                </div>
            `).join('');

            document.querySelectorAll('.remove-from-cart').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const skinId = parseInt(e.target.dataset.skinId);
                    this.removeFromCart(skinId);
                });
            });
        }

        if (cartTotal) {
            const total = this.cart.reduce((sum, item) => {
                const price = parseInt(item.price);
                return sum + (price * item.quantity);
            }, 0);
            cartTotal.textContent = `${total} тенге`;
        }
    }

    toggleCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        cartSidebar.classList.toggle('active');
    }

    closeCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        cartSidebar.classList.remove('active');
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Корзина пуста!', 'error');
            return;
        }

        this.showNotification('Заказ оформлен! С вами свяжется поддержка.', 'success');
        this.cart = [];
        this.saveCartToStorage();
        this.updateCartUI();
        this.closeCart();
    }

    openAuthModal(isRegister = false) {
        this.isRegistering = isRegister;
        const authModal = document.getElementById('authModal');
        const authForm = document.getElementById('authForm');
        
        authModal.classList.add('active');
        
        if (isRegister) {
            authForm.innerHTML = `
                <h3>📝 Регистрация</h3>
                <input type="text" placeholder="Имя пользователя" id="authUsername">
                <input type="email" placeholder="Email" id="authEmail">
                <input type="password" placeholder="Пароль" id="authPassword">
                <button type="submit" class="cta-button">Зарегистрироваться</button>
                <p>Есть аккаунт? <a href="#" class="auth-switch">Войти</a></p>
            `;
        } else {
            authForm.innerHTML = `
                <h3>🔐 Вход</h3>
                <input type="email" placeholder="Email" id="authEmail">
                <input type="password" placeholder="Пароль" id="authPassword">
                <button type="submit" class="cta-button">Войти</button>
                <p>Нет аккаунта? <a href="#" class="auth-switch">Зарегистрироваться</a></p>
            `;
        }

        authForm.querySelectorAll('.auth-switch').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleAuthMode();
            });
        });
    }

    toggleAuthMode() {
        this.isRegistering = !this.isRegistering;
        this.openAuthModal(this.isRegistering);
    }

    handleAuth(e) {
        e.preventDefault();
        
        if (this.isRegistering) {
            const username = document.getElementById('authUsername').value;
            const email = document.getElementById('authEmail').value;
            const password = document.getElementById('authPassword').value;

            if (!username || !email || !password) {
                this.showNotification('Заполните все поля!', 'error');
                return;
            }
            
            if (password.length < 6) {
                this.showNotification('Пароль должен быть не менее 6 символов!', 'error');
                return;
            }
        } else {
            const email = document.getElementById('authEmail').value;
            const password = document.getElementById('authPassword').value;

            if (!email || !password) {
                this.showNotification('Заполните все поля!', 'error');
                return;
            }
        }

        this.showNotification(
            this.isRegistering ? 'Регистрация успешна! Добро пожаловать!' : 'Вход выполнен!', 
            'success'
        );
        
        document.getElementById('authModal').classList.remove('active');
        e.target.reset();
    }

    openSupportModal() {
        document.getElementById('supportModal').classList.add('active');
    }

    handleSupport(e) {
        e.preventDefault();
        const name = document.getElementById('supportName').value;
        const email = document.getElementById('supportEmail').value;
        const message = document.getElementById('supportMessage').value;

        if (!name || !email || !message) {
            this.showNotification('Заполните все поля!', 'error');
            return;
        }

        this.showNotification('Сообщение отправлено! Мы ответим в течение 24 часов.', 'success');
        document.getElementById('supportModal').classList.remove('active');
        e.target.reset();
    }

    addMeme(e) {
        e.preventDefault();
        const description = document.getElementById('memeDescription').value;
        const imageInput = document.getElementById('memeImage');
        
        if (!description) {
            this.showNotification('Введите описание мема!', 'error');
            return;
        }

        const newMeme = {
            id: this.memes.length + 1,
            image: "https://via.placeholder.com/300x200/ffaa00/000000?text=Новый+Мем",
            description: description,
            likes: 0,
            comments: 0
        };

        this.memes.unshift(newMeme);
        this.renderMemes();
        
        document.getElementById('addMemeModal').classList.remove('active');
        document.getElementById('memeForm').reset();
        this.showNotification('Мем добавлен!', 'success');
    }

    saveCartToStorage() {
        localStorage.setItem('papiziCart', JSON.stringify(this.cart));
    }

    loadCartFromStorage() {
        const savedCart = localStorage.getItem('papiziCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    getRarityLabel(rarity) {
        const labels = {
            common: 'Common',
            uncommon: 'Uncommon',
            rare: 'Rare',
            mythical: 'Mythic',
            legendary: 'Legendary',
            immortal: 'Immortal',
            arcana: 'Arcana',
            crimson: 'Crimson',
            'arcana+mythical': 'Arcana + Mythic',
            'immortal+mythical': 'Immortal + Mythic'
        };
        return labels[rarity] || rarity;
    }

    getRoleLabel(role) {
        const labels = {
            carry: 'Керри',
            mid: 'Мид',
            offlane: 'Оффлейн',
            support: 'Саппорт',
            hard_support: 'Хард саппорт'
        };
        return labels[role] || role;
    }

    getRegionLabel(region) {
        const labels = {
            ru: 'Россия',
            eu: 'Европа', 
            sea: 'SE Asia',
            us: 'USA'
        };
        return labels[region] || region;
    }

    getPlayForLabel(playFor) {
        const labels = {
            fun: 'Для фана',
            training: 'Тренировки',
            mmr: 'Подъем MMR',
            tournament: 'Турниры'
        };
        return labels[playFor] || playFor;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ff4655' : type === 'success' ? '#00ff88' : '#4655ff'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
}



const customStyles = document.createElement('style');
customStyles.textContent = `
    .custom-cursor {
        width: 8px;
        height: 8px;
        background: #ff4655;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 10000;
        mix-blend-mode: difference;
        transition: transform 0.1s ease, width 0.3s ease, height 0.3s ease;
        transform: translate(-50%, -50%);
    }

    .cursor-follower {
        width: 24px;
        height: 24px;
        border: 2px solid #00ff88;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: all 0.3s ease;
        transform: translate(-50%, -50%);
        opacity: 0.7;
    }

    .custom-cursor.hover,
    .cursor-follower.hover {
        transform: translate(-50%, -50%) scale(1.5);
    }

    .custom-cursor.hover-button {
        background: #00ff88;
        transform: translate(-50%, -50%) scale(1.2);
    }

    .custom-cursor.click,
    .cursor-follower.click {
        transform: translate(-50%, -50%) scale(0.8);
    }

    @keyframes wave-expand {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }

    .btn-magnetic {
        transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
    }

    .glow-on-hover {
        box-shadow: 
            0 0 20px rgba(255, 70, 85, 0.4),
            0 0 40px rgba(255, 70, 85, 0.2),
            0 0 60px rgba(255, 70, 85, 0.1) !important;
    }

    .skin-card:hover {
        transform: translateY(-10px) rotateY(5deg) scale(1.02) !important;
        box-shadow: 
            0 20px 40px rgba(255, 70, 85, 0.3),
            0 0 80px rgba(255, 70, 85, 0.1) !important;
    }

    .nav-link {
        position: relative;
        overflow: hidden;
    }

    .nav-link::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: -100%;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #ff4655, transparent);
        transition: left 0.6s ease;
    }

    .nav-link:hover::after {
        left: 100%;
    }
`;
document.head.appendChild(customStyles);

const spinnerStyle = document.createElement('style');
spinnerStyle.textContent = `
    .spinner {
        border: 2px solid #f3f3f3;
        border-top: 2px solid #ff4655;
        border-radius: 50%;
        width: 16px;
        height: 16px;
        animation: spin 1s linear infinite;
        display: inline-block;
        margin-right: 8px;
    }
    
    .notification button {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(spinnerStyle);

document.addEventListener('DOMContentLoaded', () => {
    new PapiziApp();
});

window.papiziApp = {
    invitePlayer: (playerId) => {
        const app = document.papiziApp || new PapiziApp();
        app.invitePlayer(playerId);
    },
    messagePlayer: (playerId) => {
        const app = document.papiziApp || new PapiziApp();
        app.messagePlayer(playerId);
    },
    viewProfile: (playerId) => {
        const app = document.papiziApp || new PapiziApp();
        app.viewProfile(playerId);
    },
    showNotification: (message, type) => {
        const app = document.papiziApp || new PapiziApp();
        app.showNotification(message, type);
    }
};