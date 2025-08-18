// Background service worker for Tesouro Direto Extractor
// This script handles background tasks and message routing

class TesouroDiretoBackground {
    constructor() {
        this.init();
    }
    
    init() {
        // Listen for extension installation
        chrome.runtime.onInstalled.addListener((details) => {
            if (details.reason === 'install') {
                console.log('Tesouro Direto Extractor installed');
                this.openWelcomePage();
            }
        });
        
        // Listen for messages from content scripts and popup
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            this.handleMessage(request, sender, sendResponse);
            return true; // Keep message channel open for async responses
        });
        
        console.log('Tesouro Direto Background Service Worker initialized');
    }
    
    async handleMessage(request, sender, sendResponse) {
        try {
            switch (request.action) {
                case 'getTabInfo':
                    await this.handleGetTabInfo(request, sender, sendResponse);
                    break;
                    
                case 'validateWebAppUrl':
                    await this.handleValidateWebAppUrl(request, sender, sendResponse);
                    break;
                    
                default:
                    console.warn('Unknown message action:', request.action);
                    sendResponse({ success: false, error: 'Unknown action' });
            }
        } catch (error) {
            console.error('Error handling message:', error);
            sendResponse({ success: false, error: error.message });
        }
    }
    
    async handleGetTabInfo(request, sender, sendResponse) {
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (tab) {
                sendResponse({
                    success: true,
                    data: {
                        url: tab.url,
                        title: tab.title,
                        isTesouroDireto: tab.url && tab.url.includes('investidor10.com.br/tesouro-direto')
                    }
                });
            } else {
                sendResponse({ success: false, error: 'No active tab found' });
            }
        } catch (error) {
            sendResponse({ success: false, error: error.message });
        }
    }
    
    async handleValidateWebAppUrl(request, sender, sendResponse) {
        try {
            const { webAppUrl } = request;
            
            if (!webAppUrl || !webAppUrl.startsWith('https://script.google.com/')) {
                sendResponse({ success: false, error: 'Invalid Google Apps Script URL format' });
                return;
            }
            
            // Test the URL with a simple GET request
            try {
                const response = await fetch(webAppUrl, { method: 'GET' });
                sendResponse({ 
                    success: true, 
                    data: { 
                        status: response.status,
                        accessible: response.ok || response.status === 405 // 405 means method not allowed, but URL is valid
                    }
                });
            } catch (fetchError) {
                sendResponse({ 
                    success: false, 
                    error: `Cannot access URL: ${fetchError.message}` 
                });
            }
            
        } catch (error) {
            sendResponse({ success: false, error: error.message });
        }
    }
    
    openWelcomePage() {
        // Open a welcome/help page when the extension is first installed
        chrome.tabs.create({
            url: chrome.runtime.getURL('welcome.html')
        });
    }
    
    // Helper method to get extension information
    getExtensionInfo() {
        return {
            name: chrome.runtime.getManifest().name,
            version: chrome.runtime.getManifest().version,
            description: chrome.runtime.getManifest().description
        };
    }
}

// Initialize the background service worker
new TesouroDiretoBackground();
