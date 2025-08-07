/**
 * Rantilini Portfolio Website - Interactive JavaScript
 * Handles filtering, NDA authentication, and dynamic content loading
 */

class PortfolioApp {
    constructor() {
        this.currentFilters = {
            disciplines: new Set(),
            industries: new Set()
        };
        this.ndaAuthenticated = false;
        this.sessionToken = null;
        this.portfolioEntries = [];
        this.lockAnimationSVG = null;
        
        // Hardcoded fallback data for Railway deployment
        this.fallbackProjects = [
            {
                "id": "project-maid-2024",
                "title": "Project M-AI-D: AI-Powered Lumbar Spine Detection",
                "brief": "Pioneering computer vision system using transfer learning for automated lumbar spine vertebrae detection in medical imaging, funded by MRC.",
                "project_division": "Medical AI Research Division",
                "thumbnail": "/static/images/project-maid-thumb.jpg",
                "affiliate_institutions": ["Imperial College London", "MRC (Medical Research Council)", "NHS Digital"],
                "date_start": "2023-09",
                "date_end": "2024-08",
                "disciplines": ["AI/ML & Computer Vision", "Electronics"],
                "industries": ["Healthcare", "Surgery"],
                "skills": ["PyTorch", "Computer Vision", "Transfer Learning", "Medical Imaging", "DICOM Processing"],
                "priority": 10,
                "nda_required": false,
                "links": {
                    "demo": "https://demo.rantilini.com/maid",
                    "github": "https://github.com/rantilini/project-maid",
                    "publications": "https://doi.org/10.1016/j.media.2024.example"
                }
            },
            {
                "id": "thrils-xr-training-2023",
                "title": "THRILS: XR Surgical Training Platform",
                "brief": "Immersive learning platform combining extended reality with novel force measurement technologies for advanced surgical skills training.",
                "project_division": "XR Medical Training Solutions",
                "thumbnail": "/static/images/thrils-thumb.jpg",
                "affiliate_institutions": ["Bournemouth University", "Royal College of Surgeons", "Unity Technologies"],
                "date_start": "2022-03",
                "date_end": "2023-12",
                "disciplines": ["Robotics", "AI/ML & Computer Vision", "Electronics"],
                "industries": ["Surgery", "AR/VR", "Healthcare"],
                "skills": ["Unity3D", "C#", "Force Sensors", "Haptic Feedback", "VR/AR Development"],
                "priority": 9,
                "nda_required": true,
                "links": {
                    "demo": "https://demo.rantilini.com/thrils",
                    "publications": "https://doi.org/10.1016/j.vrmed.2023.example"
                }
            },
            {
                "id": "smart-or-eye-tracking-2023",
                "title": "SMART OR: Gaze-Contingent Surgical Lighting",
                "brief": "Revolutionary automated surgical light control system using advanced eye-tracking technology and Raspberry Pi-based embedded computing.",
                "project_division": "Smart Operating Room Solutions",
                "thumbnail": "/static/images/smart-or-thumb.jpg",
                "affiliate_institutions": ["Imperial College London", "St. Mary's Hospital", "Raspberry Pi Foundation"],
                "date_start": "2023-01",
                "date_end": "2023-11",
                "disciplines": ["AI/ML & Computer Vision", "Electronics", "Robotics"],
                "industries": ["Surgery", "Healthcare"],
                "skills": ["Python", "OpenCV", "Raspberry Pi", "Eye Tracking", "Real-time Systems", "IoT"],
                "priority": 8,
                "nda_required": false,
                "links": {
                    "demo": "https://demo.rantilini.com/smart-or",
                    "github": "https://github.com/rantilini/smart-or"
                }
            },
            {
                "id": "ktp-improvewell-nlp-2024",
                "title": "KTP Associate: Advanced NLP & Generative AI Solutions",
                "brief": "Leading-edge development in Natural Language Processing, Generative AI, and cloud-native RAG implementations for enterprise healthcare applications.",
                "project_division": "AI Research & Development",
                "thumbnail": "/static/images/ktp-nlp-thumb.jpg",
                "affiliate_institutions": ["ImproveWell Ltd", "Bournemouth University", "AWS", "Microsoft Azure"],
                "date_start": "2023-09",
                "date_end": null,
                "disciplines": ["AI/ML & Computer Vision"],
                "industries": ["Healthcare"],
                "skills": ["Python", "Transformers", "Azure", "AWS", "Docker", "Kubernetes", "RAG", "LangChain"],
                "priority": 10,
                "nda_required": true,
                "links": {
                    "publications": "https://improvewell.com/research"
                }
            },
            {
                "id": "renishaw-encoder-diagnostics-2017",
                "title": "High-Precision Encoder Diagnostic Systems",
                "brief": "Advanced electronic design and development of high-precision optical encoders and comprehensive diagnostic tools for metrology applications.",
                "project_division": "Precision Measurement Electronics",
                "thumbnail": "/static/images/renishaw-encoder-thumb.jpg",
                "affiliate_institutions": ["Renishaw PLC", "University of Bath"],
                "date_start": "2013-09",
                "date_end": "2017-08",
                "disciplines": ["Electronics", "Robotics"],
                "industries": ["Metrology"],
                "skills": ["PCB Design", "Altium Designer", "Embedded C", "Signal Processing", "RS232", "USB Protocols"],
                "priority": 7,
                "nda_required": false,
                "links": {
                    "demo": "https://demo.rantilini.com/renishaw-encoders"
                }
            },
            {
                "id": "agricultural-drone-vision-2022",
                "title": "Precision Agriculture Drone Vision System",
                "brief": "AI-powered computer vision system for autonomous crop monitoring and precision agriculture applications using drone-mounted sensors.",
                "project_division": "AgriTech Innovation Lab",
                "thumbnail": "/static/images/agri-drone-thumb.jpg",
                "affiliate_institutions": ["AgriTech Innovation Hub", "John Deere Research", "DJI Enterprise"],
                "date_start": "2022-05",
                "date_end": "2022-12",
                "disciplines": ["AI/ML & Computer Vision", "Robotics", "Electronics"],
                "industries": ["Agriculture"],
                "skills": ["Python", "TensorFlow", "Drone Programming", "Multispectral Imaging", "GPS Systems"],
                "priority": 6,
                "nda_required": true,
                "links": {
                    "demo": "https://demo.rantilini.com/agri-drone"
                }
            },
            {
                "id": "ar-maintenance-training-2021",
                "title": "Industrial AR Maintenance Training Platform",
                "brief": "Augmented reality platform for complex industrial equipment maintenance training with real-time guidance and performance analytics.",
                "project_division": "Industrial AR Solutions",
                "thumbnail": "/static/images/ar-maintenance-thumb.jpg",
                "affiliate_institutions": ["Siemens Digital Industries", "Microsoft HoloLens Team", "Technical University Munich"],
                "date_start": "2021-02",
                "date_end": "2021-10",
                "disciplines": ["AI/ML & Computer Vision", "Electronics"],
                "industries": ["AR/VR", "Metrology"],
                "skills": ["Unity3D", "HoloLens", "C#", "Computer Vision", "3D Tracking", "Industrial Protocols"],
                "priority": 5,
                "nda_required": false,
                "links": {
                    "demo": "https://demo.rantilini.com/ar-maintenance",
                    "github": "https://github.com/rantilini/ar-maintenance"
                }
            },
            {
                "id": "robotic-surgery-assistant-2020",
                "title": "AI-Enhanced Robotic Surgery Assistant",
                "brief": "Advanced robotic system with AI-powered decision support for minimally invasive surgical procedures, integrating computer vision and precision robotics.",
                "project_division": "Medical Robotics Division",
                "thumbnail": "/static/images/robot-surgery-thumb.jpg",
                "affiliate_institutions": ["Imperial College London", "da Vinci Surgical Systems", "Intuitive Surgical"],
                "date_start": "2019-09",
                "date_end": "2020-12",
                "disciplines": ["Robotics", "AI/ML & Computer Vision", "Electronics"],
                "industries": ["Surgery", "Healthcare"],
                "skills": ["ROS", "Python", "C++", "Computer Vision", "Robotic Control", "Medical Imaging"],
                "priority": 9,
                "nda_required": true,
                "links": {
                    "publications": "https://doi.org/10.1016/j.robot.2020.example"
                }
            }
        ];
        
        this.init();
    }

    async init() {
        this.setupEventListeners();
        this.loadLockAnimationSVG();
        await this.loadPortfolioEntries();
        this.setupFilterHandlers();
        this.setupNDAForm();
        this.createPortfolioSection();
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('change', this.handleThemeToggle.bind(this));
        }

        // Header click to show NDA form
        const toggleInput = document.getElementById('toggle-input');
        const header = document.querySelector('h1');
        if (header && toggleInput) {
            header.addEventListener('click', () => {
                toggleInput.checked = !toggleInput.checked;
                this.animateLockIcons();
            });
        }
    }

    loadLockAnimationSVG() {
        // Load the provided SVG animation for lock/unlock
        fetch('./aToPadlockVectorFrames.svg')
            .then(response => response.text())
            .then(svgText => {
                this.lockAnimationSVG = svgText;
            })
            .catch(error => {
                console.warn('Could not load lock animation SVG:', error);
            });
    }

    async loadPortfolioEntries() {
        // Always start with fallback data to ensure immediate display
        this.portfolioEntries = [...this.fallbackProjects];
        console.log(`Initialized with fallback data: ${this.portfolioEntries.length} portfolio entries`);
        
        // Apply NDA filtering to fallback data if needed
        if (!this.ndaAuthenticated) {
            this.portfolioEntries = this.portfolioEntries.map(entry => {
                if (entry.nda_required) {
                    return {
                        ...entry,
                        brief: "NDA required to view this work experience.",
                        thumbnail: entry.thumbnail.replace('.jpg', '_blurred.jpg')
                    };
                }
                return entry;
            });
        }
        
        // Try to enhance with API data if available
        try {
            console.log('Attempting to load from API: /api/entries');
            const url = `/api/entries${this.ndaAuthenticated ? '?nda_authenticated=true' : ''}`;
            const response = await fetch(url, { 
                timeout: 5000 // 5 second timeout for Railway
            });
            
            if (response.ok) {
                const data = await response.json();
                if (data.entries && data.entries.length > 0) {
                    this.portfolioEntries = data.entries;
                    console.log(`Enhanced with API data: ${this.portfolioEntries.length} portfolio entries`);
                }
            }
        } catch (error) {
            console.log('API not available, continuing with fallback data:', error.message);
            // Fallback data is already loaded, so we're good
        }
    }

    setupFilterHandlers() {
        // Discipline filters
        const disciplineInputs = document.querySelectorAll('.discipline-toggle');
        disciplineInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const discipline = this.getDisciplineFromId(e.target.id);
                if (e.target.checked) {
                    this.currentFilters.disciplines.add(discipline);
                } else {
                    this.currentFilters.disciplines.delete(discipline);
                }
                this.updatePortfolioDisplay();
            });
        });

        // Industry filters
        const industryInputs = document.querySelectorAll('.industry-toggle');
        industryInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const industry = this.getIndustryFromId(e.target.id);
                if (e.target.checked) {
                    this.currentFilters.industries.add(industry);
                } else {
                    this.currentFilters.industries.delete(industry);
                }
                this.updatePortfolioDisplay();
            });
        });
    }

    setupNDAForm() {
        const ndaForm = document.getElementById('secure-input');
        const submitButton = document.querySelector('#fold-down .icon-button');
        
        if (ndaForm && submitButton) {
            submitButton.addEventListener('click', () => this.submitNDACode(ndaForm.value));
            ndaForm.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.submitNDACode(ndaForm.value);
                }
            });
        }
    }

    async submitNDACode(code) {
        if (!code || code.trim().length === 0) {
            this.showNotification('Please enter an NDA code', 'error');
            return;
        }

        try {
            const response = await fetch('/api/auth/nda', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ code: code.trim() })
            });

            if (response.ok) {
                const data = await response.json();
                this.ndaAuthenticated = true;
                this.sessionToken = data.session_token;
                this.showNotification('NDA code validated successfully!', 'success');
                this.animateUnlock();
                // Reload portfolio entries with NDA authentication
                await this.loadPortfolioEntries();
                this.updatePortfolioDisplay();
            } else {
                const error = await response.json();
                this.showNotification(error.detail || 'Invalid NDA code', 'error');
            }
        } catch (error) {
            console.warn('API auth failed, using fallback validation:', error);
            // Fallback NDA validation for Railway deployment
            const validCodes = ['DEMO2024', 'TEST1234', 'RANTILINI2024', 'PORTFOLIO_ACCESS'];
            
            if (validCodes.includes(code.trim().toUpperCase())) {
                this.ndaAuthenticated = true;
                this.showNotification('NDA code validated successfully!', 'success');
                this.animateUnlock();
                // Reload portfolio entries with NDA authentication
                await this.loadPortfolioEntries();
                this.updatePortfolioDisplay();
            } else {
                this.showNotification('Invalid NDA code', 'error');
            }
        }
    }

    updatePortfolioDisplay() {
        // Filter entries locally
        let filteredEntries = this.portfolioEntries;
        
        // Filter by disciplines
        if (this.currentFilters.disciplines.size > 0) {
            filteredEntries = filteredEntries.filter(entry => 
                entry.disciplines.some(discipline => 
                    this.currentFilters.disciplines.has(discipline)
                )
            );
        }
        
        // Filter by industries
        if (this.currentFilters.industries.size > 0) {
            filteredEntries = filteredEntries.filter(entry => 
                entry.industries.some(industry => 
                    this.currentFilters.industries.has(industry)
                )
            );
        }

        // Filter by NDA requirement (hide NDA-required entries if not authenticated)
        // Note: For static deployment, we'll still show NDA entries but mark them as gated
        
        this.renderPortfolioCards(filteredEntries);
    }

    createPortfolioSection() {
        // Check if portfolio section already exists
        if (document.getElementById('portfolio-section')) {
            return;
        }

        // Create portfolio section after the contact section
        const contactSection = document.getElementById('contact');
        if (!contactSection) return;

        const portfolioSection = document.createElement('section');
        portfolioSection.id = 'portfolio-section';
        portfolioSection.className = 'section';
        portfolioSection.innerHTML = `
            <h2>Portfolio</h2>
            <div class="filter-info" id="filter-info">
                <span class="filter-count"></span>
                <button class="clear-filters" onclick="portfolioApp.clearAllFilters()">Clear All Filters</button>
            </div>
            <div id="portfolio-grid" class="portfolio-grid">
                <!-- Portfolio cards will be dynamically inserted here -->
            </div>
        `;

        contactSection.insertAdjacentElement('afterend', portfolioSection);
        
        // Initial load of all entries
        this.updatePortfolioDisplay();
    }

    renderPortfolioCards(entries) {
        console.log(`🎨 Rendering ${entries.length} portfolio cards`);
        const grid = document.getElementById('portfolio-grid');
        const filterInfo = document.getElementById('filter-info');
        
        if (!grid) {
            console.error('❌ Portfolio grid not found!');
            return;
        }

        // Update filter info
        const activeFilters = [...this.currentFilters.disciplines, ...this.currentFilters.industries];
        const countText = entries.length === 1 ? '1 project' : `${entries.length} projects`;
        const filterText = activeFilters.length > 0 ? ` matching "${activeFilters.join(', ')}"` : '';
        
        if (filterInfo) {
            filterInfo.querySelector('.filter-count').textContent = countText + filterText;
            filterInfo.style.display = entries.length > 0 || activeFilters.length > 0 ? 'flex' : 'none';
        }

        // Clear existing cards
        grid.innerHTML = '';

        if (entries.length === 0) {
            console.warn('⚠️ No entries to render!');
            if (activeFilters.length > 0) {
                grid.innerHTML = '<div class="no-results">No projects match your current filters. Try adjusting your selection.</div>';
            } else {
                grid.innerHTML = '<div class="loading">Loading portfolio entries...</div>';
            }
            return;
        }

        // Render cards
        console.log(`✅ Creating ${entries.length} project cards`);
        entries.forEach((entry, index) => {
            console.log(`📋 Creating card ${index + 1}: ${entry.title}`);
            const card = this.createPortfolioCard(entry);
            grid.appendChild(card);
        });
        
        console.log(`🎯 Successfully rendered ${grid.children.length} cards to the DOM`);
    }

    createPortfolioCard(entry) {
        const card = document.createElement('div');
        card.className = `portfolio-card ${entry.nda_required && !this.ndaAuthenticated ? 'nda-gated' : ''}`;
        card.dataset.entryId = entry.id;

        const thumbnail = entry.thumbnail || '/static/images/placeholder-thumb.jpg';
        const affiliateLogos = entry.affiliate_institutions.map(inst => 
            `<span class="affiliate-logo" title="${inst}">${inst.substring(0, 3).toUpperCase()}</span>`
        ).join('');

        const disciplineTags = entry.disciplines.map(d => `<span class="tag discipline-tag">${d}</span>`).join('');
        const industryTags = entry.industries.map(i => `<span class="tag industry-tag">${i}</span>`).join('');

        card.innerHTML = `
            <div class="card-thumbnail">
                <img src="${thumbnail}" alt="${entry.title}" loading="lazy" />
                ${entry.nda_required && !this.ndaAuthenticated ? '<div class="nda-overlay">NDA REQUIRED</div>' : ''}
            </div>
            <div class="card-content">
                <h3 class="card-title">${entry.title}</h3>
                <p class="card-brief">${entry.brief}</p>
                <div class="card-meta">
                    <span class="card-date">${this.formatDateRange(entry.date_start, entry.date_end)}</span>
                    <div class="card-affiliates">${affiliateLogos}</div>
                </div>
                <div class="card-tags">
                    ${disciplineTags}
                    ${industryTags}
                </div>
                ${entry.links ? this.createLinksSection(entry.links) : ''}
            </div>
            ${entry.nda_required && !this.ndaAuthenticated ? '<div class="blur-overlay"></div>' : ''}
        `;

        // Add click handler
        card.addEventListener('click', () => {
            if (entry.nda_required && !this.ndaAuthenticated) {
                this.showNDAPrompt();
            } else {
                this.showEntryDetail(entry);
            }
        });

        return card;
    }

    createLinksSection(links) {
        const linkElements = Object.entries(links).map(([type, url]) => {
            const icon = this.getLinkIcon(type);
            return `<a href="${url}" target="_blank" class="card-link" onclick="event.stopPropagation()">${icon} ${type}</a>`;
        }).join('');
        
        return `<div class="card-links">${linkElements}</div>`;
    }

    getLinkIcon(type) {
        const icons = {
            demo: '🚀',
            github: '💻',
            publications: '📄',
            website: '🌐'
        };
        return icons[type] || '🔗';
    }

    formatDateRange(start, end) {
        const startDate = new Date(start + '-01');
        const startStr = startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        
        if (!end) {
            return `${startStr} - Present`;
        }
        
        const endDate = new Date(end + '-01');
        const endStr = endDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        return `${startStr} - ${endStr}`;
    }

    showEntryDetail(entry) {
        // Create modal for entry details
        const modal = document.createElement('div');
        modal.className = 'entry-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <h2>${entry.title}</h2>
                <div class="modal-body">
                    <img src="${entry.thumbnail}" alt="${entry.title}" class="modal-image" />
                    <p class="modal-brief">${entry.brief}</p>
                    <div class="modal-meta">
                        <strong>Project Division:</strong> ${entry.project_division || 'N/A'}<br>
                        <strong>Duration:</strong> ${this.formatDateRange(entry.date_start, entry.date_end)}<br>
                        <strong>Institutions:</strong> ${entry.affiliate_institutions.join(', ')}<br>
                        <strong>Skills:</strong> ${entry.skills ? entry.skills.join(', ') : 'N/A'}
                    </div>
                    ${entry.links ? this.createLinksSection(entry.links) : ''}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        // Close handlers
        modal.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }

    showNDAPrompt() {
        const toggleInput = document.getElementById('toggle-input');
        if (toggleInput) {
            toggleInput.checked = true;
            this.animateLockIcons();
            document.getElementById('secure-input')?.focus();
        }
    }

    animateLockIcons() {
        // Animate the 'a' letters in the name to show lock/unlock animation
        const nameElements = document.querySelectorAll('h1 span');
        nameElements.forEach(nameSpan => {
            const text = nameSpan.textContent;
            if (text && text.includes('a')) {
                // Add subtle animation to indicate interactivity
                nameSpan.style.transform = 'translateY(-2px)';
                setTimeout(() => {
                    nameSpan.style.transform = '';
                }, 300);
            }
        });
    }

    animateUnlock() {
        // Visual feedback for successful NDA unlock
        const iconButton = document.querySelector('#fold-down .icon-button i');
        if (iconButton) {
            iconButton.className = 'fas fa-unlock';
            iconButton.style.color = '#4CAF50';
            
            setTimeout(() => {
                const toggleInput = document.getElementById('toggle-input');
                if (toggleInput) {
                    toggleInput.checked = false;
                }
            }, 1500);
        }
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelectorAll('.notification');
        existing.forEach(n => n.remove());

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 4000);
    }

    clearAllFilters() {
        // Clear discipline filters
        this.currentFilters.disciplines.clear();
        const disciplineInputs = document.querySelectorAll('.discipline-toggle');
        disciplineInputs.forEach(input => input.checked = false);

        // Clear industry filters
        this.currentFilters.industries.clear();
        const industryInputs = document.querySelectorAll('.industry-toggle');
        industryInputs.forEach(input => input.checked = false);

        // Update display
        this.updatePortfolioDisplay();
    }

    getDisciplineFromId(id) {
        const mapping = {
            'disc-rob': 'Robotics',
            'disc-ai': 'AI/ML & Computer Vision',
            'disc-elec': 'Electronics'
        };
        return mapping[id] || id;
    }

    getIndustryFromId(id) {
        const mapping = {
            'ind-health': 'Healthcare',
            'ind-surg': 'Surgery',
            'ind-metro': 'Metrology',
            'ind-agri': 'Agriculture',
            'ind-xr': 'AR/VR'
        };
        return mapping[id] || id;
    }

    handleThemeToggle() {
        // Theme toggle is handled by CSS, but we can add any JS-specific theme changes here
        console.log('Theme toggled');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioApp = new PortfolioApp();
});

// Smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});
