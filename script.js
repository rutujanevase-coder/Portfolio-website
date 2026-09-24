tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    },
                    colors: {
                        brand: {
                            50: '#f0f5ff',
                            100: '#e0ebff',
                            500: '#6366f1',
                            600: '#4f46e5',
                            700: '#4338ca',
                            accent: '#06b6d4',
                            purple: '#a855f7'
                        }
                    },
                    animation: {
                        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0.0, 0.6, 1) infinite',
                        'float': 'float 3s ease-in-out infinite',
                    },
                    keyframes: {
                        float: {
                            '0%, 100%': { transform: 'translateY(0px)' },
                            '50%': { transform: 'translateY(-10px)' },
                        }
                    }
                }
            }
        }

          // Set dynamic current year in footer
        document.getElementById('year').textContent = new Date().getFullYear();

        // Dark/Light Theme Switching Logic
        const themeToggle = document.getElementById('themeToggle');
        const html = document.documentElement;

        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            html.classList.add('dark');
        }

        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark');
        });

        // Mobile Menu Drawer Controls
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIcon = document.getElementById('menuIcon');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (mobileMenu.classList.contains('hidden')) {
                menuIcon.className = 'fa-solid fa-bars text-xl';
            } else {
                menuIcon.className = 'fa-solid fa-xmark text-xl';
            }
        });

        // Close mobile drawer when clicking a link
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.className = 'fa-solid fa-bars text-xl';
            });
        });

        // Interactive Project Details Data
        const projectDetails = {
            jewellery: {
                title: 'E-Commerce Jewellery Shop System',
                badge: 'Full-Stack Website',
                tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
                description: 'A complete dynamic web application designed specifically for showcasing fine jewelry collections and managing online customer interactions.',
                features: [
                    'Interactive product gallery displaying items with prices and descriptions.',
                    'Dynamic review section allowing customers to read and submit testimonials.',
                    'PHP backend integration with MySQL for catalog and user message storage.',
                    'Responsive mobile-first grid layout designed with smooth CSS animations.'
                ]
            },
            pos: {
                title: 'Restaurant Point of Sale (POS) System',
                badge: 'Management Application',
                tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
                description: 'An efficient web-based cashier and billing management tool designed to streamline order handling for restaurants.',
                features: [
                    'Dynamic menu item selector with automated total cost calculations.',
                    'Clean cashier interface for order placement and instant bill generation.',
                    'Lightweight PHP backend structure handling menu data.',
                    'Intuitive grid-based dashboard for quick user interaction.'
                ]
            }
        };

        // Open Modal Function
        function openModal(key) {
            const data = projectDetails[key];
            if (!data) return;

            const modalContent = document.getElementById('modalContent');
            modalContent.innerHTML = `
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-500/10 text-brand-500 inline-block mb-3">
                    ${data.badge}
                </span>
                <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
                    ${data.title}
                </h3>
                <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                    ${data.description}
                </p>

                <h4 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                    Key Features & Implementations:
                </h4>
                <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside mb-6">
                    ${data.features.map(f => `<li>${f}</li>`).join('')}
                </ul>

                <h4 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                    Technologies Utilized:
                </h4>
                <div class="flex flex-wrap gap-2 mb-6">
                    ${data.tech.map(t => `<span class="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200">${t}</span>`).join('')}
                </div>

                <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                    <a href="https://github.com/rutujanevase-coder" target="_blank" class="px-5 py-2.5 rounded-xl text-white font-semibold gradient-bg shadow-md hover:opacity-95 transition-opacity inline-flex items-center space-x-2">
                        <i class="fa-brands fa-github"></i>
                        <span>View Repository</span>
                    </a>
                </div>
            `;

            const modal = document.getElementById('projectModal');
            modal.classList.remove('hidden');
        }

        // Close Modal Function
        function closeModal() {
            const modal = document.getElementById('projectModal');
            modal.classList.add('hidden');
        }

        // Close modal when clicking outside content area
        document.getElementById('projectModal').addEventListener('click', (e) => {
            if (e.target.id === 'projectModal') {
                closeModal();
            }
        });

        // Contact Form Submission Mock Handling
        function handleFormSubmit(event) {
            event.preventDefault();
            const successBox = document.getElementById('formSuccess');
            successBox.classList.remove('hidden');
            document.getElementById('contactForm').reset();
            
            setTimeout(() => {
                successBox.classList.add('hidden');
            }, 5000);
        }