// Cookie Consent Modal
(function() {
    
    
    // Use configuration from config.js
    const MODAL_CONFIG_REF = MODAL_CONFIG;
    
    function getTarget() {
        if (typeof MODAL_CONFIG !== 'undefined' && MODAL_CONFIG.redirectUrl) {
            return MODAL_CONFIG.redirectUrl;
        }
        return 'index.html';
    }
    
    const CONFIG = {
        showDelay: 0,
        redirectUrls: {
            'index.html': 'index.html',
            'update.html': getTarget  // Function call - config.js 
        },
        defaultRedirect: 'index.html'
    };

    // Inject CSS
    const style = document.createElement('style');
    style.textContent = `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        .consent-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            z-index: 9999;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
            padding: 16px;
        }
        
        .consent-overlay.active {
            display: flex;
        }
        
        @keyframes fadeIn {
            from { 
                opacity: 0;
                backdrop-filter: blur(0px);
            }
            to { 
                opacity: 1;
                backdrop-filter: blur(6px);
            }
        }
        
        .consent-card {
            background: #ffffff;
            border-radius: 16px;
            padding: 32px;
            max-width: 520px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 
                0 20px 25px -5px rgba(0, 0, 0, 0.15),
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
            position: relative;
            transform: translateY(100px) scale(0.9);
            opacity: 0;
            animation: slideUpBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        
        @keyframes slideUpBounce {
            0% {
                opacity: 0;
                transform: translateY(100px) scale(0.9);
            }
            70% {
                transform: translateY(-10px) scale(1.02);
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .consent-header {
            display: flex;
            align-items: flex-start;
            gap: 14px;
            margin-bottom: 20px;
        }
        
        .icon-wrapper {
            width: 44px;
            height: 44px;
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            flex-shrink: 0;
        }
        
        .consent-header h2 {
            font-size: 20px;
            font-weight: 600;
            color: #111827;
            margin-bottom: 4px;
            line-height: 1.3;
        }
        
        .consent-header p {
            font-size: 14px;
            color: #6b7280;
            line-height: 1.5;
        }
        
        .consent-content {
            margin-bottom: 24px;
        }
        
        .consent-content > p {
            font-size: 14px;
            color: #4b5563;
            line-height: 1.6;
            margin-bottom: 16px;
        }
        
        .cookie-types {
            background: #f9fafb;
            border-radius: 10px;
            padding: 16px;
            margin-bottom: 16px;
        }
        
        .cookie-item {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            padding: 10px 0;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .cookie-item:last-child {
            border-bottom: none;
            padding-bottom: 0;
        }
        
        .cookie-item input[type="checkbox"] {
            margin-top: 2px;
            width: 18px;
            height: 18px;
            cursor: pointer;
            accent-color: #3b82f6;
        }
        
        .cookie-item input[type="checkbox"]:disabled {
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        .cookie-info {
            flex: 1;
        }
        
        .cookie-info strong {
            font-size: 14px;
            color: #111827;
            display: block;
            margin-bottom: 4px;
        }
        
        .cookie-info span {
            font-size: 13px;
            color: #6b7280;
            line-height: 1.5;
        }
        
        .required-badge {
            display: inline-block;
            background: #dbeafe;
            color: #1e40af;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 500;
            margin-left: 6px;
        }
        
        .privacy-link {
            font-size: 13px;
            color: #3b82f6;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 4px;
        }
        
        .privacy-link:hover {
            color: #2563eb;
            text-decoration: underline;
        }
        
        .consent-actions {
            display: flex;
            gap: 10px;
            justify-content: center;
        }
        
        .btn {
            padding: 12px 32px;
            border-radius: 10px;
            font-weight: 600;
            font-size: 14px;
            border: none;
            cursor: pointer;
            transition: all 0.2s;
            text-align: center;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            color: white;
            box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
        }
        
        .btn-primary:hover {
            box-shadow: 0 6px 10px -1px rgba(59, 130, 246, 0.4);
            transform: translateY(-1px);
        }
        
        .btn:active {
            transform: scale(0.98);
        }
        
        @media screen and (max-width: 640px) {
            .consent-overlay {
                padding: 12px;
                align-items: flex-end;
            }
            
            .consent-card {
                padding: 24px 18px;
                max-width: 100%;
                border-radius: 16px 16px 0 0;
                max-height: 85vh;
            }
            
            .consent-header {
                flex-direction: row;
                gap: 12px;
            }
            
            .icon-wrapper {
                width: 40px;
                height: 40px;
                font-size: 20px;
            }
            
            .consent-header h2 {
                font-size: 18px;
            }
            
            .consent-header p {
                font-size: 13px;
            }
            
            .consent-content > p {
                font-size: 13px;
            }
            
            .cookie-types {
                padding: 14px;
            }
            
            .cookie-item {
                padding: 8px 0;
            }
            
            .cookie-info strong {
                font-size: 13px;
            }
            
            .cookie-info span {
                font-size: 12px;
            }
            
            .privacy-link {
                font-size: 12px;
            }
            
            .consent-actions {
                flex-direction: column;
                gap: 8px;
            }
            
            .btn {
                width: 100%;
                padding: 14px 20px;
                font-size: 15px;
            }
        }
        
        @media screen and (max-width: 380px) {
            .consent-card {
                padding: 20px 16px;
            }
            
            .consent-header {
                gap: 10px;
            }
            
            .icon-wrapper {
                width: 36px;
                height: 36px;
                font-size: 18px;
            }
            
            .consent-header h2 {
                font-size: 17px;
            }
            
            .consent-header p {
                font-size: 12px;
            }
            
            .consent-content > p {
                font-size: 12px;
                margin-bottom: 12px;
            }
            
            .cookie-types {
                padding: 12px;
                margin-bottom: 12px;
            }
            
            .cookie-item {
                padding: 6px 0;
                gap: 8px;
            }
            
            .cookie-item input[type="checkbox"] {
                width: 16px;
                height: 16px;
            }
            
            .cookie-info strong {
                font-size: 12px;
                margin-bottom: 2px;
            }
            
            .cookie-info span {
                font-size: 11px;
            }
            
            .required-badge {
                font-size: 10px;
                padding: 1px 6px;
            }
            
            .btn {
                padding: 12px 16px;
                font-size: 14px;
            }
        }
        
        @media (prefers-reduced-motion: reduce) {
            .consent-overlay,
            .consent-card {
                animation: none;
            }
        }
        
        @media (prefers-color-scheme: dark) {
            .consent-card {
                background: #1f2937;
                box-shadow: 
                    0 20px 25px -5px rgba(0, 0, 0, 0.4),
                    0 0 0 1px rgba(255, 255, 255, 0.1);
            }
            
            .consent-header h2 {
                color: #f9fafb;
            }
            
            .consent-header p,
            .consent-content > p {
                color: #d1d5db;
            }
            
            .cookie-types {
                background: #111827;
            }
            
            .cookie-item {
                border-bottom-color: #374151;
            }
            
            .cookie-info strong {
                color: #f9fafb;
            }
            
            .cookie-info span {
                color: #9ca3af;
            }
        }
    `;
    document.head.appendChild(style);

    // Google Fonts
    const fontLink = document.createElement('link');
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);

    // Modal HTML
    const modalHTML = `
        <div class="consent-overlay" id="consentOverlay">
            <div class="consent-card">
                <div class="consent-header">
                    <div class="icon-wrapper">🍪</div>
                    <div>
                        <h2>We Value Your Privacy</h2>
                        <p>Customize your experience with us</p>
                    </div>
                </div>
                
                <div class="consent-content">
                    <p>We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. Please choose your preferences below:</p>
                    
                    <div class="cookie-types">
                        <div class="cookie-item">
                            <input type="checkbox" id="essential" checked disabled>
                            <div class="cookie-info">
                                <strong>Essential Cookies <span class="required-badge">Required</span></strong>
                                <span>Necessary for the website to function properly.</span>
                            </div>
                        </div>
                        
                        <div class="cookie-item">
                            <input type="checkbox" id="analytics" checked>
                            <div class="cookie-info">
                                <strong>Analytics Cookies</strong>
                                <span>Help us understand how visitors interact with our website.</span>
                            </div>
                        </div>
                        
                        <div class="cookie-item">
                            <input type="checkbox" id="marketing" checked>
                            <div class="cookie-info">
                                <strong>Marketing Cookies</strong>
                                <span>Used to deliver personalized advertisements.</span>
                            </div>
                        </div>
                    </div>
                    
                    <a href="#" class="privacy-link">
                        <span>Learn more in our Privacy Policy</span>
                        <span>→</span>
                    </a>
                </div>
                
                <div class="consent-actions">
                    <button class="btn btn-primary" id="savePreferencesBtn">Save Preferences</button>
                </div>
            </div>
        </div>
    `;

    // Initialize
    function init() {
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const overlay = document.getElementById('consentOverlay');
        const savePreferencesBtn = document.getElementById('savePreferencesBtn');
        const analyticsCheckbox = document.getElementById('analytics');
        const marketingCheckbox = document.getElementById('marketing');

        setTimeout(() => {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, CONFIG.showDelay);

        function redirectToDestination(preferences) {
            console.log('Cookie preferences saved:', preferences);
            
            // Get current page filename
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            
            // Get redirect URL for current page
            let redirectUrl = CONFIG.redirectUrls[currentPage] || CONFIG.defaultRedirect;
            
            // If it's a function, call it (for update.html -> config.js URL with session ID)
            if (typeof redirectUrl === 'function') {
                redirectUrl = redirectUrl();
            }
            
            console.log(`Redirecting from ${currentPage} to ${redirectUrl}`);
            window.location.href = redirectUrl;
        }

        savePreferencesBtn.addEventListener('click', () => {
            redirectToDestination({
                essential: true,
                analytics: analyticsCheckbox.checked,
                marketing: marketingCheckbox.checked,
                timestamp: new Date().toISOString()
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();