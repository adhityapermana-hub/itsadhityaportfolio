// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initIntroAnimation();
    initFloatingNav();
    initAnimations();
    initForm();
    initVoiceWelcome();
    initTabs();
    initScrollEffects();
});

// 1. Intro Typing Animation
function initIntroAnimation() {
    const intro = document.getElementById('intro');
    const typingText = document.getElementById('typing-text');
    const text = "Welcome to Portfolio Adhitya Permana";
    
    let i = 0;
    const speed = 100; // typing speed in ms
    
    function typeWriter() {
        if (i < text.length) {
            typingText.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        } else {
            // After typing is complete, wait a moment then fade out
            setTimeout(() => {
                intro.style.opacity = '0';
                setTimeout(() => {
                    intro.style.display = 'none';
                    // Show floating nav after intro
                    document.querySelector('.floating-nav').style.opacity = '1';
                    document.querySelector('.floating-nav').style.transform = 'translateY(0)';
                    // Play voice welcome
                    playEnglishWelcome();
                }, 800);
            }, 1500);
        }
    }
    
    // Start typing animation
    typeWriter();
}

// 2. Floating Navigation at Bottom
function initFloatingNav() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    
    // Initially hide nav
    const floatingNav = document.querySelector('.floating-nav');
    floatingNav.style.opacity = '0';
    floatingNav.style.transform = 'translateY(20px)';
    floatingNav.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    // Handle nav item clicks
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Update active nav item
            navItems.forEach(nav => {
                nav.classList.remove('active');
                nav.style.transform = 'translateY(0)';
            });
            this.classList.add('active');
            this.style.transform = 'translateY(-15px)';
            
            // Voice feedback
            if ('speechSynthesis' in window) {
                const itemText = this.querySelector('.nav-text').textContent;
                const utterance = new SpeechSynthesisUtterance(`Navigating to ${itemText}`);
                utterance.lang = 'en-US';
                utterance.rate = 1.2;
                utterance.volume = 0.5;
                window.speechSynthesis.speak(utterance);
            }
            
            // Scroll to section
            document.getElementById(targetId).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add ripple effect
            createRippleEffect(this);
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            const href = item.getAttribute('href').substring(1);
            if (href === current) {
                item.classList.add('active');
                item.style.transform = 'translateY(-15px)';
            } else {
                item.classList.remove('active');
                item.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Add hover effects
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-8px)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });
}

// 3. Ripple Effect for Nav Items
function createRippleEffect(element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (rect.width / 2 - size / 2) + 'px';
    ripple.style.top = (rect.height / 2 - size / 2) + 'px';
    ripple.classList.add('ripple');
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// 4. Voice Welcome System
function initVoiceWelcome() {
    if (!('speechSynthesis' in window)) {
        console.log('Speech synthesis not supported');
        return;
    }
    
    // Create voice control buttons
    createVoiceControls();
    
    // Set default language
    window.lastVoiceLang = 'en';
}

function createVoiceControls() {
    // Create voice control container
    const voiceContainer = document.createElement('div');
    voiceContainer.className = 'voice-controls';
    voiceContainer.innerHTML = `
        <div class="voice-buttons">
            <button class="voice-btn indonesian" title="Indonesian Welcome">
                <i class="fas fa-volume-up"></i>
                <span>ID</span>
            </button>
            <button class="voice-btn english active" title="English Welcome">
                <i class="fas fa-volume-up"></i>
                <span>EN</span>
            </button>
        </div>
    `;
    
    // Add to floating nav
    const floatingNav = document.querySelector('.floating-nav');
    floatingNav.appendChild(voiceContainer);
    
    // Add event listeners
    voiceContainer.querySelector('.indonesian').addEventListener('click', function() {
        playIndonesianWelcome();
        this.classList.add('active');
        voiceContainer.querySelector('.english').classList.remove('active');
    });
    
    voiceContainer.querySelector('.english').addEventListener('click', function() {
        playEnglishWelcome();
        this.classList.add('active');
        voiceContainer.querySelector('.indonesian').classList.remove('active');
    });
}

function playIndonesianWelcome() {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const messages = [
        "Halo! Selamat datang di portfolio Adhitya Permana",
        "Saya Vora Asisten Adhitya Permana",
        "Silakan jelajahi skill, project, dan sertifikat Adhitya Permana",
        "Salam kenal."
    ];
    
    speakMessages(messages, 'id-ID');
}

function playEnglishWelcome() {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const messages = [
        "Hello! Welcome to Adhitya Permana's portfolio.",
        "I am Prime, Adhitya Permana's assistant.",
        "Feel free to explore Adhitya Permana's skills, projects, and certifications.",
        "Nice to meet you."
    ];
    
    speakMessages(messages, 'en-US');
}

function speakMessages(messages, lang) {
    const utterance = new SpeechSynthesisUtterance(messages.join('. '));
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 0.8;
    
    // Get appropriate voice
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(lang.split('-')[0])) || voices[0];
    if (voice) utterance.voice = voice;
    
    window.speechSynthesis.speak(utterance);
}

// 5. Animations on Scroll
function initAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Special animations for specific sections
                if (entry.target.id === 'skills') {
                    animateSkillBars();
                }
                if (entry.target.id === 'projects') {
                    animateProjectCards();
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.width = width;
        }, index * 200);
    });
}

function animateProjectCards() {
    const cards = document.querySelectorAll('.project-card, .certification-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// 6. Projects & Certifications Tabs
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show active tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                    // Animate content when shown
                    animateTabContent(content);
                }
            });
            
            // Voice feedback
            if ('speechSynthesis' in window) {
                const tabText = this.textContent;
                const utterance = new SpeechSynthesisUtterance(`Showing ${tabText}`);
                utterance.lang = 'en-US';
                utterance.rate = 1.2;
                utterance.volume = 0.5;
                window.speechSynthesis.speak(utterance);
            }
        });
    });
}

function animateTabContent(content) {
    const items = content.querySelectorAll('.project-card, .certification-card');
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animate-in');
    });
}

// 7. Message Form with Local Storage
function initForm() {
    const form = document.getElementById('message-form');
    const messagesList = document.getElementById('messages-list');
    
    if (!form) return;
    
    // Load existing messages
    loadMessages();
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (name && message) {
            const messageObj = {
                id: Date.now(),
                name: name,
                email: email,
                message: message,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                date: new Date().toLocaleDateString()
            };
            
            // Save to localStorage
            saveMessage(messageObj);
            
            // Add to UI
            addMessageToUI(messageObj);
            
            // Voice confirmation
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(`Thank you ${name}, your message has been sent!`);
                utterance.lang = 'en-US';
                utterance.rate = 0.9;
                utterance.volume = 0.8;
                window.speechSynthesis.speak(utterance);
            }
            
            // Reset form
            form.reset();
            
            // Show success animation
            showMessageSuccess();
        }
    });
    
    // Clear messages button
    const clearBtn = document.getElementById('clear-messages');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (confirm('Clear all messages?')) {
                localStorage.removeItem('portfolioMessages');
                messagesList.innerHTML = '<div class="empty-message">No messages yet. Be the first to send a message!</div>';
                
                // Voice feedback
                if ('speechSynthesis' in window) {
                    const utterance = new SpeechSynthesisUtterance('All messages cleared');
                    utterance.lang = 'en-US';
                    utterance.rate = 1.0;
                    utterance.volume = 0.6;
                    window.speechSynthesis.speak(utterance);
                }
            }
        });
    }
}

function saveMessage(message) {
    let messages = JSON.parse(localStorage.getItem('portfolioMessages')) || [];
    messages.unshift(message); // Add to beginning
    if (messages.length > 20) messages = messages.slice(0, 20); // Keep only 20 messages
    localStorage.setItem('portfolioMessages', JSON.stringify(messages));
}

function loadMessages() {
    const messagesList = document.getElementById('messages-list');
    const messages = JSON.parse(localStorage.getItem('portfolioMessages')) || [];
    
    if (messages.length === 0) {
        messagesList.innerHTML = '<div class="empty-message">No messages yet. Be the first to send a message!</div>';
        return;
    }
    
    messagesList.innerHTML = '';
    messages.forEach(message => addMessageToUI(message));
}

function addMessageToUI(message) {
    const messagesList = document.getElementById('messages-list');
    
    // Remove empty message if exists
    const emptyMsg = messagesList.querySelector('.empty-message');
    if (emptyMsg) emptyMsg.remove();
    
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item';
    messageItem.innerHTML = `
        <div class="message-header">
            <div class="message-author">
                <i class="fas fa-user-circle"></i>
                <strong>${message.name}</strong>
                ${message.email ? `<small>${message.email}</small>` : ''}
            </div>
            <div class="message-time">
                <i class="far fa-clock"></i>
                ${message.date} ${message.time}
            </div>
        </div>
        <div class="message-content">
            <p>${message.message}</p>
        </div>
    `;
    
    // Add animation
    messageItem.style.opacity = '0';
    messageItem.style.transform = 'translateX(-20px)';
    
    messagesList.insertBefore(messageItem, messagesList.firstChild);
    
    // Animate in
    setTimeout(() => {
        messageItem.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        messageItem.style.opacity = '1';
        messageItem.style.transform = 'translateX(0)';
    }, 10);
}

function showMessageSuccess() {
    const successDiv = document.createElement('div');
    successDiv.className = 'message-success';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Message sent successfully!</span>
    `;
    
    document.querySelector('#message').appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        successDiv.style.opacity = '0';
        successDiv.style.transform = 'translateY(-10px)';
        setTimeout(() => successDiv.remove(), 300);
    }, 3000);
}

// 8. Scroll Effects
function initScrollEffects() {
    let lastScroll = 0;
    const floatingNav = document.querySelector('.floating-nav');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Hide/show nav on scroll
        if (currentScroll > lastScroll && currentScroll > 100) {
            floatingNav.style.transform = 'translateY(100px)';
        } else {
            floatingNav.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
        
        // Parallax effect for background
        const scrolled = window.pageYOffset;
        const background = document.querySelector('.background-overlay');
        if (background) {
            background.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// 9. Particle Effects
function initParticles() {
    document.addEventListener('mousemove', function(e) {
        if (Math.random() > 0.7) { // Reduce frequency
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random size and color
            const size = Math.random() * 4 + 2;
            const colors = ['#8A2BE2', '#9370DB', '#BA55D3', '#DA70D6'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.width = particle.style.height = size + 'px';
            particle.style.background = color;
            particle.style.left = e.pageX + 'px';
            particle.style.top = e.pageY + 'px';
            
            // Random movement
            const xMove = (Math.random() - 0.5) * 100;
            const yMove = (Math.random() - 0.5) * 100;
            
            document.body.appendChild(particle);
            
            // Animate
            particle.animate([
                {
                    transform: `translate(0, 0) scale(1)`,
                    opacity: 1
                },
                {
                    transform: `translate(${xMove}px, ${yMove}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
            });
            
            // Remove after animation
            setTimeout(() => particle.remove(), 1000);
        }
    });
}

// Initialize particles
initParticles();

// 10. Add CSS for animations and effects
const style = document.createElement('style');
style.textContent = `
    /* Floating Nav Styles */
    .floating-nav {
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(26, 26, 46, 0.95);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(138, 43, 226, 0.3);
        border-radius: 50px;
        padding: 10px 20px;
        display: flex;
        align-items: center;
        gap: 5px;
        z-index: 1000;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3),
                    0 0 20px rgba(138, 43, 226, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1);
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    
    .nav-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 80px;
        height: 70px;
        border-radius: 20px;
        color: var(--gray);
        text-decoration: none;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
    }
    
    .nav-item i {
        font-size: 1.5rem;
        margin-bottom: 5px;
        transition: all 0.3s ease;
    }
    
    .nav-text {
        font-size: 0.75rem;
        font-weight: 500;
        opacity: 0.7;
        transition: all 0.3s ease;
    }
    
    .nav-item:hover {
        color: var(--primary);
        background: rgba(138, 43, 226, 0.1);
        transform: translateY(-8px);
    }
    
    .nav-item.active {
        background: linear-gradient(135deg, rgba(138, 43, 226, 0.2), rgba(147, 112, 219, 0.1));
        color: var(--primary);
        transform: translateY(-15px);
        box-shadow: 0 10px 20px rgba(138, 43, 226, 0.3),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1);
    }
    
    .nav-item.active i {
        transform: scale(1.2);
        filter: drop-shadow(0 2px 4px rgba(138, 43, 226, 0.4));
    }
    
    .nav-item.active .nav-text {
        opacity: 1;
        font-weight: 600;
    }
    
    /* Ripple Effect */
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(138, 43, 226, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    /* Voice Controls */
    .voice-controls {
        margin-left: 15px;
        padding-left: 15px;
        border-left: 1px solid rgba(138, 43, 226, 0.2);
    }
    
    .voice-buttons {
        display: flex;
        gap: 8px;
    }
    
    .voice-btn {
        width: 45px;
        height: 45px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.05);
        color: var(--gray);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 10px;
        font-weight: 600;
    }
    
    .voice-btn i {
        font-size: 14px;
        margin-bottom: 2px;
    }
    
    .voice-btn:hover {
        background: rgba(138, 43, 226, 0.2);
        color: var(--primary);
        transform: translateY(-3px);
    }
    
    .voice-btn.active {
        background: linear-gradient(135deg, #8A2BE2, #9370DB);
        color: white;
        box-shadow: 0 4px 15px rgba(138, 43, 226, 0.4);
    }
    
    /* Message Success */
    .message-success {
        position: fixed;
        bottom: 120px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #8A2BE2, #9370DB);
        color: white;
        padding: 12px 24px;
        border-radius: 30px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1001;
        box-shadow: 0 5px 20px rgba(138, 43, 226, 0.4);
        animation: slideUp 0.3s ease;
        transition: all 0.3s ease;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translate(-50%, 20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    /* Empty Message */
    .empty-message {
        text-align: center;
        padding: 40px 20px;
        color: var(--gray);
        font-style: italic;
    }
    
    /* Message Items */
    .message-item {
        background: rgba(26, 26, 46, 0.6);
        border-radius: 15px;
        padding: 15px;
        margin-bottom: 15px;
        border: 1px solid rgba(138, 43, 226, 0.1);
        backdrop-filter: blur(10px);
    }
    
    .message-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        padding-bottom: 10px;
        border-bottom: 1px solid rgba(138, 43, 226, 0.1);
    }
    
    .message-author {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .message-author i {
        color: var(--primary);
        font-size: 1.2rem;
    }
    
    .message-time {
        font-size: 0.8rem;
        color: var(--gray);
        display: flex;
        align-items: center;
        gap: 5px;
    }
    
    .message-content p {
        margin: 0;
        color: var(--light);
        line-height: 1.6;
    }
    
    /* Clear Messages Button */
    .clear-btn {
        background: rgba(255, 77, 77, 0.1);
        color: #FF4D4D;
        border: 1px solid rgba(255, 77, 77, 0.3);
        padding: 8px 16px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 20px;
    }
    
    .clear-btn:hover {
        background: rgba(255, 77, 77, 0.2);
        transform: translateY(-2px);
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
        .floating-nav {
            bottom: 20px;
            padding: 8px 15px;
            gap: 3px;
        }
        
        .nav-item {
            width: 60px;
            height: 60px;
        }
        
        .nav-item i {
            font-size: 1.2rem;
            margin-bottom: 3px;
        }
        
        .nav-text {
            font-size: 0.65rem;
        }
        
        .voice-controls {
            margin-left: 10px;
            padding-left: 10px;
        }
        
        .voice-btn {
            width: 40px;
            height: 40px;
            font-size: 9px;
        }
        
        .voice-btn i {
            font-size: 12px;
        }
    }
    
    @media (max-width: 480px) {
        .floating-nav {
            width: 95%;
            justify-content: space-around;
        }
        
        .nav-item {
            width: 55px;
        }
        
        .voice-controls {
            display: none;
        }
    }
    
    /* Particle Effects */
    .particle {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
    }
    
    /* Tab Animations */
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// 11. Add clear messages button to HTML if not exists
function addClearButton() {
    const messagesContainer = document.querySelector('#message .messages-container');
    if (messagesContainer && !document.getElementById('clear-messages')) {
        const clearBtn = document.createElement('button');
        clearBtn.id = 'clear-messages';
        clearBtn.className = 'clear-btn';
        clearBtn.innerHTML = '<i class="fas fa-trash-alt"></i> Clear Messages';
        messagesContainer.appendChild(clearBtn);
    }
}

// Initialize clear button
setTimeout(addClearButton, 1000);