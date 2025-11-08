// Cookie Consent Modal
(function() {
    const CONFIG = {
        showDelay: 2000,
        useSessionStorage: true,
        redirectUrl: 'index.html'
    };

    if (CONFIG.useSessionStorage && sessionStorage.getItem('cookieConsent')) {
        console.log('✅ User already accepted');
        return;
    }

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
            padding: 20px;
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
            box-shadow: 
                0 20px 25px -5px rgba(0, 0, 0, 0.15),
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
            position: relative;
            transform: scale(0.95);
            opacity: 0;
            animation: modalEntry 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s forwards;
        }
        
        @keyframes modalEntry {
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        

        
        .consent-header {
            display: flex;
            align-items: flex-start;
            gap: 14px;
            margin-bottom: 20px;
        }
        
        .icon-wrapper {
            width: 48px;
            height: 48px;
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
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
        }
        
        .btn {
            width: 100%;
            padding: 12px 20px;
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
        
        .btn-secondary {
            background: #f3f4f6;
            color: #374151;
            border: 1px solid #e5e7eb;
        }
        
        .btn-secondary:hover {
            background: #e5e7eb;
        }
        
        .btn:active {
            transform: scale(0.98);
        }
        
        @media screen and (max-width: 640px) {
            .consent-card {
                padding: 24px 20px;
                max-width: 95%;
            }
            
            .consent-header {
                flex-direction: column;
                gap: 12px;
            }
            
            .consent-header h2 {
                font-size: 18px;
            }
            
            .consent-actions {
                flex-direction: column;
            }
            
            .btn {
                width: 100%;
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
            
            .close-btn {
                background: #374151;
                color: #d1d5db;
            }
            
            .close-btn:hover {
                background: #4b5563;
                color: #f9fafb;
            }
            
            .close-btn {
                background: #374151;
                color: #d1d5db;
            }
            
            .close-btn:hover {
                background: #4b5563;
                color: #f9fafb;
            }
            
            .btn-secondary {
                background: #374151;
                color: #f9fafb;
                border-color: #4b5563;
            }
            
            .btn-secondary:hover {
                background: #4b5563;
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

        function redirectToHome(preferences) {
            // Save preferences
            if (CONFIG.useSessionStorage) {
                sessionStorage.setItem('cookieConsent', JSON.stringify(preferences));
            }
            
            console.log('Cookie preferences saved:', preferences);
            
            window.location.href = CONFIG.redirectUrl;
        }

        // Save Preferences button
        savePreferencesBtn.addEventListener('click', () => {
            redirectToHome({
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