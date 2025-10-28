// CSS Tutorial for ADHD Learners - Interactive JavaScript

// Global variables
let currentSection = 0;
const sections = ['basics', 'selectors', 'properties', 'layout', 'responsive', 'practice'];

// Initialize the tutorial
document.addEventListener('DOMContentLoaded', function() {
    initializeTutorial();
    setupNavigation();
    setupProgressTracking();
    setupInteractiveElements();
    setupCodeValidation();
});

// Initialize tutorial features
function initializeTutorial() {
    // Add smooth scrolling to navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active navigation
                updateActiveNav(this);
            }
        });
    });
    
    // Add focus management for ADHD learners
    setupFocusManagement();
    
    // Initialize code editors
    initializeCodeEditors();
}

// Setup navigation functionality
function setupNavigation() {
    // Update progress bar based on scroll position
    window.addEventListener('scroll', updateProgressBar);
    
    // Update active navigation based on scroll position
    window.addEventListener('scroll', updateActiveNavigation);
}

// Update progress bar
function updateProgressBar() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        progressFill.style.width = scrollPercent + '%';
    }
}

// Update active navigation based on scroll position
function updateActiveNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Update active navigation link
function updateActiveNav(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// Setup focus management for ADHD learners
function setupFocusManagement() {
    // Add visual focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, textarea, [tabindex]');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.3)';
        });
        
        element.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });
    });
    
    // Add keyboard navigation hints
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Setup interactive elements
function setupInteractiveElements() {
    // Exercise buttons functionality
    setupExerciseButtons();
    
    // Code validation setup
    setupCodeValidation();
    
    // Interactive demos
    setupInteractiveDemos();
}

// Setup exercise buttons
function setupExerciseButtons() {
    // Selector exercise buttons
    const exerciseButtons = document.querySelectorAll('.exercise-btn');
    exerciseButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Apply selector styles for interactive demo
function applySelector(type) {
    const demoTitle = document.getElementById('demo-title');
    const demoText = document.querySelector('.demo-text');
    const demoButton = document.getElementById('demo-button');
    
    // Reset styles first
    resetStyles();
    
    // Apply styles based on selector type
    switch(type) {
        case 'element':
            demoTitle.style.color = '#ef4444';
            demoTitle.style.fontSize = '2rem';
            demoTitle.style.fontWeight = 'bold';
            break;
        case 'class':
            demoText.style.backgroundColor = '#fef3c7';
            demoText.style.padding = '10px';
            demoText.style.borderRadius = '5px';
            demoText.style.border = '2px solid #f59e0b';
            break;
        case 'id':
            demoButton.style.backgroundColor = '#10b981';
            demoButton.style.color = 'white';
            demoButton.style.padding = '10px 20px';
            demoButton.style.border = 'none';
            demoButton.style.borderRadius = '5px';
            demoButton.style.fontWeight = 'bold';
            break;
    }
    
    // Show success message
    showSuccessMessage(`Applied ${type} selector styles!`);
}

// Reset demo styles
function resetStyles() {
    const demoTitle = document.getElementById('demo-title');
    const demoText = document.querySelector('.demo-text');
    const demoButton = document.getElementById('demo-button');
    
    // Reset all styles
    [demoTitle, demoText, demoButton].forEach(element => {
        element.style.cssText = '';
    });
}

// Show success message
function showSuccessMessage(message) {
    // Remove existing message
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        successDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            successDiv.remove();
        }, 300);
    }, 3000);
}

// Setup code validation
function setupCodeValidation() {
    // Button exercise validation
    window.checkButtonCode = function() {
        const code = document.getElementById('buttonCode').value;
        const result = document.getElementById('buttonResult');
        
        // Clear previous styles
        result.innerHTML = '<button class="my-button">Click Me!</button>';
        
        // Apply user's CSS
        try {
            const style = document.createElement('style');
            style.textContent = code;
            document.head.appendChild(style);
            
            // Check if key properties are present
            const hasWidth = code.includes('width') || code.includes('200px');
            const hasHeight = code.includes('height') || code.includes('50px');
            const hasBackground = code.includes('background') || code.includes('blue');
            const hasColor = code.includes('color') || code.includes('white');
            const hasPadding = code.includes('padding') || code.includes('10px');
            const hasBorder = code.includes('border');
            const hasBorderRadius = code.includes('border-radius') || code.includes('rounded');
            
            let feedback = [];
            if (hasWidth) feedback.push('✅ Width set');
            else feedback.push('❌ Missing width (try: width: 200px)');
            
            if (hasHeight) feedback.push('✅ Height set');
            else feedback.push('❌ Missing height (try: height: 50px)');
            
            if (hasBackground) feedback.push('✅ Background color set');
            else feedback.push('❌ Missing background color (try: background-color: blue)');
            
            if (hasColor) feedback.push('✅ Text color set');
            else feedback.push('❌ Missing text color (try: color: white)');
            
            if (hasPadding) feedback.push('✅ Padding set');
            else feedback.push('❌ Missing padding (try: padding: 10px)');
            
            if (hasBorder) feedback.push('✅ Border set');
            else feedback.push('❌ Missing border (try: border: 2px solid darkblue)');
            
            if (hasBorderRadius) feedback.push('✅ Rounded corners set');
            else feedback.push('❌ Missing rounded corners (try: border-radius: 5px)');
            
            showCodeFeedback(feedback);
            
        } catch (error) {
            showCodeFeedback(['❌ Syntax error in your CSS code']);
        }
    };
    
    // Card exercise validation
    window.checkCardCode = function() {
        const code = document.getElementById('cardCode').value;
        const result = document.getElementById('cardResult');
        
        // Clear previous styles
        result.innerHTML = `
            <div class="card">
                <div class="card-image">🖼️</div>
                <h3 class="card-title">Card Title</h3>
                <p class="card-description">This is a description of the card content.</p>
            </div>
        `;
        
        try {
            const style = document.createElement('style');
            style.textContent = code;
            document.head.appendChild(style);
            
            // Check key properties
            const hasMaxWidth = code.includes('max-width') || code.includes('300px');
            const hasBorder = code.includes('border');
            const hasBorderRadius = code.includes('border-radius');
            const hasPadding = code.includes('padding');
            const hasMargin = code.includes('margin');
            const hasTitleStyle = code.includes('.card-title');
            const hasDescriptionStyle = code.includes('.card-description');
            const hasShadow = code.includes('box-shadow') || code.includes('shadow');
            
            let feedback = [];
            if (hasMaxWidth) feedback.push('✅ Max width set');
            else feedback.push('❌ Missing max-width (try: max-width: 300px)');
            
            if (hasBorder) feedback.push('✅ Border set');
            else feedback.push('❌ Missing border (try: border: 1px solid #ccc)');
            
            if (hasBorderRadius) feedback.push('✅ Rounded corners set');
            else feedback.push('❌ Missing border-radius (try: border-radius: 8px)');
            
            if (hasPadding) feedback.push('✅ Padding set');
            else feedback.push('❌ Missing padding (try: padding: 20px)');
            
            if (hasMargin) feedback.push('✅ Margin set');
            else feedback.push('❌ Missing margin (try: margin: 10px)');
            
            if (hasTitleStyle) feedback.push('✅ Title styled');
            else feedback.push('❌ Missing .card-title styles');
            
            if (hasDescriptionStyle) feedback.push('✅ Description styled');
            else feedback.push('❌ Missing .card-description styles');
            
            if (hasShadow) feedback.push('✅ Shadow added');
            else feedback.push('❌ Missing shadow (try: box-shadow: 0 2px 4px rgba(0,0,0,0.1))');
            
            showCodeFeedback(feedback);
            
        } catch (error) {
            showCodeFeedback(['❌ Syntax error in your CSS code']);
        }
    };
    
    // Navigation exercise validation
    window.checkNavCode = function() {
        const code = document.getElementById('navCode').value;
        const result = document.getElementById('navResult');
        
        // Clear previous styles
        result.innerHTML = `
            <nav class="nav">
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Services</a>
                <a href="#">Contact</a>
            </nav>
        `;
        
        try {
            const style = document.createElement('style');
            style.textContent = code;
            document.head.appendChild(style);
            
            // Check key properties
            const hasDisplay = code.includes('display: flex');
            const hasJustifyContent = code.includes('justify-content');
            const hasHover = code.includes(':hover');
            const hasMediaQuery = code.includes('@media');
            const hasMobileStyles = code.includes('flex-direction: column') || code.includes('stack');
            
            let feedback = [];
            if (hasDisplay) feedback.push('✅ Flexbox display set');
            else feedback.push('❌ Missing display: flex');
            
            if (hasJustifyContent) feedback.push('✅ Justify-content set');
            else feedback.push('❌ Missing justify-content (try: justify-content: space-between)');
            
            if (hasHover) feedback.push('✅ Hover effects added');
            else feedback.push('❌ Missing hover effects (try: a:hover { color: blue; })');
            
            if (hasMediaQuery) feedback.push('✅ Media query added');
            else feedback.push('❌ Missing media query for mobile');
            
            if (hasMobileStyles) feedback.push('✅ Mobile styles added');
            else feedback.push('❌ Missing mobile flex-direction (try: flex-direction: column)');
            
            showCodeFeedback(feedback);
            
        } catch (error) {
            showCodeFeedback(['❌ Syntax error in your CSS code']);
        }
    };
}

// Show code feedback
function showCodeFeedback(feedback) {
    // Remove existing feedback
    const existingFeedback = document.querySelector('.code-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Create feedback element
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'code-feedback';
    feedbackDiv.style.cssText = `
        background-color: #f8fafc;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        padding: 15px;
        margin-top: 15px;
        font-family: 'Fira Code', monospace;
        font-size: 14px;
        line-height: 1.5;
    `;
    
    feedbackDiv.innerHTML = feedback.map(item => `<div>${item}</div>`).join('');
    
    // Find the code editor and add feedback
    const codeEditor = document.querySelector('.code-editor');
    if (codeEditor) {
        codeEditor.appendChild(feedbackDiv);
    }
}

// Initialize code editors
function initializeCodeEditors() {
    const textareas = document.querySelectorAll('textarea');
    
    textareas.forEach(textarea => {
        // Add syntax highlighting hints
        textarea.addEventListener('input', function() {
            // Simple syntax highlighting for common CSS properties
            const value = this.value;
            const lines = value.split('\n');
            
            // Add line numbers (simple implementation)
            if (!this.dataset.lineNumbers) {
                this.dataset.lineNumbers = 'true';
                this.style.fontFamily = 'Fira Code, Monaco, Consolas, monospace';
                this.style.lineHeight = '1.5';
            }
        });
        
        // Add tab support
        textarea.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = this.selectionStart;
                const end = this.selectionEnd;
                
                this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
                this.selectionStart = this.selectionEnd = start + 4;
            }
        });
    });
}

// Setup interactive demos
function setupInteractiveDemos() {
    // Add hover effects to demo elements
    const demoElements = document.querySelectorAll('.demo-element');
    demoElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add click effects to interactive elements
    const interactiveElements = document.querySelectorAll('.interactive-element');
    interactiveElements.forEach(element => {
        element.addEventListener('click', function() {
            this.style.animation = 'pulse 0.3s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });
}

// Setup progress tracking
function setupProgressTracking() {
    // Track section completion
    const sections = document.querySelectorAll('.section');
    const completedSections = new Set();
    
    // Intersection Observer for section tracking
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                completedSections.add(sectionId);
                updateSectionProgress();
            }
        });
    }, {
        threshold: 0.5
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Update section progress
function updateSectionProgress() {
    const totalSections = sections.length;
    const completedCount = document.querySelectorAll('.section.completed').length;
    const progress = (completedCount / totalSections) * 100;
    
    // Update progress bar
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        progressFill.style.width = progress + '%';
    }
    
    // Show completion message
    if (completedCount === totalSections) {
        showCompletionMessage();
    }
}

// Show completion message
function showCompletionMessage() {
    const message = document.createElement('div');
    message.className = 'completion-message';
    message.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            z-index: 1000;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
            animation: celebration 0.5s ease;
        ">
            <h2 style="margin: 0 0 15px 0; font-size: 24px;">🎉 Congratulations! 🎉</h2>
            <p style="margin: 0; font-size: 16px;">You've completed the CSS tutorial!</p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: white;
                color: #10b981;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                margin-top: 15px;
                cursor: pointer;
                font-weight: bold;
            ">Close</button>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
        if (message.parentElement) {
            message.remove();
        }
    }, 10000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes celebration {
        0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
    
    .keyboard-navigation *:focus {
        outline: 3px solid #6366f1 !important;
        outline-offset: 2px !important;
    }
    
    .nav-link.active {
        color: #6366f1 !important;
        background-color: #f3f4f6 !important;
        font-weight: 600 !important;
    }
    
    .code-feedback div {
        margin: 5px 0;
        padding: 5px;
        border-radius: 3px;
    }
    
    .code-feedback div:contains('✅') {
        background-color: #dcfce7;
        color: #166534;
    }
    
    .code-feedback div:contains('❌') {
        background-color: #fef2f2;
        color: #991b1b;
    }
`;
document.head.appendChild(style);

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Accessibility improvements
function setupAccessibility() {
    // Add skip links
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #000;
        color: #fff;
        padding: 8px;
        text-decoration: none;
        z-index: 1000;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add ARIA labels
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.setAttribute('aria-labelledby', `section-${index}-heading`);
        const heading = section.querySelector('h2');
        if (heading) {
            heading.id = `section-${index}-heading`;
        }
    });
}

// Initialize accessibility features
setupAccessibility();

// Export functions for global access
window.applySelector = applySelector;
window.resetStyles = resetStyles;
window.checkButtonCode = checkButtonCode;
window.checkCardCode = checkCardCode;
window.checkNavCode = checkNavCode;
