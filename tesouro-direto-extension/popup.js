// Popup logic for Tesouro Direto Extractor
// Updated to work with Status Invest website only
class TesouroDiretoExtractor {
    constructor() {
        this.statusElement = document.getElementById('status');
        this.extractBtn = document.getElementById('extractBtn');
        this.navigateBtn = document.getElementById('navigateBtn');
        this.webAppUrlInput = document.getElementById('webAppUrl');
        this.saveBtn = document.getElementById('saveBtn');
        
        this.init();
    }
    
    init() {
        // Load saved configuration
        this.loadConfiguration();
        
        // Add event listeners
        this.extractBtn.addEventListener('click', () => this.extractData());
        this.navigateBtn.addEventListener('click', () => this.navigateToTesouroDireto());
        this.saveBtn.addEventListener('click', () => this.saveConfiguration());
        
        // Check if we're on the right page
        this.checkCurrentTab();
    }
    
    async loadConfiguration() {
        try {
            const result = await chrome.storage.sync.get(['webAppUrl']);
            if (result.webAppUrl) {
                this.webAppUrlInput.value = result.webAppUrl;
            }
        } catch (error) {
            console.error('Error loading configuration:', error);
        }
    }
    
    async saveConfiguration() {
        try {
            const webAppUrl = this.webAppUrlInput.value.trim();
            if (!webAppUrl) {
                this.showError('Por favor, insira uma URL válida do Google Apps Script Web App');
                return;
            }
            
            await chrome.storage.sync.set({ webAppUrl });
            this.showSuccess('Configuração salva com sucesso!');
            
            // Hide success message after 2 seconds
            setTimeout(() => {
                this.showStatus('Pronto para extrair dados');
            }, 2000);
            
        } catch (error) {
            console.error('Error saving configuration:', error);
            this.showError('Falha ao salvar configuração');
        }
    }
    
    async checkCurrentTab() {
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (tab.url && this.isTesouroDiretoPage(tab.url)) {
                this.extractBtn.disabled = false;
                this.showStatus('Pronto para extrair dados do Status Invest');
            } else {
                this.extractBtn.disabled = true;
                this.showStatus('Por favor, navegue até uma página de Tesouro Direto do Status Invest primeiro');
            }
        } catch (error) {
            console.error('Error checking current tab:', error);
            this.showError('Não foi possível verificar a página atual');
        }
    }
    
    isTesouroDiretoPage(url) {
        return url.includes('statusinvest.com.br/#tesouro-section') ||
               url.includes('statusinvest.com.br/tesouro');
    }
    
    async navigateToTesouroDireto() {
        try {
            // Navigate directly to Status Invest Tesouro Direto page
            const tesouroDiretoUrl = 'https://statusinvest.com.br/#tesouro-section';
            
            // Open the Tesouro Direto page in a new tab
            await chrome.tabs.create({ url: tesouroDiretoUrl });
            
            // Close the popup after navigation
            window.close();
        } catch (error) {
            console.error('Error navigating to Tesouro Direto:', error);
            this.showError('Falha ao navegar para a página de Tesouro Direto');
        }
    }
    
    async extractData() {
        try {
            // Check if web app URL is configured
            const webAppUrl = this.webAppUrlInput.value.trim();
            if (!webAppUrl) {
                this.showError('Por favor, configure a URL do Google Apps Script Web App primeiro');
                return;
            }
            
            this.showLoading('Extraindo dados do Status Invest...');
            this.extractBtn.disabled = true;
            
            // Get current active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (!tab.url || !this.isTesouroDiretoPage(tab.url)) {
                this.showError('Por favor, navegue até uma página de Tesouro Direto do Status Invest primeiro. Use o botão de navegação acima.');
                return;
            }
            
            // Send message to content script to extract data
            const response = await chrome.tabs.sendMessage(tab.id, { action: 'extractData' });
            
            if (response.success && response.data) {
                this.showLoading('Enviando dados para o Google Sheets...');
                
                // Send data to Google Apps Script
                const result = await this.sendToGoogleAppsScript(webAppUrl, response.data);
                
                if (result.success) {
                    this.showSuccess(`Dados extraídos e enviados com sucesso! Encontrados ${response.data.bonds.length} títulos do Status Invest.`);
                } else {
                    throw new Error(result.error || 'Falha ao enviar dados para o Google Sheets');
                }
            } else {
                throw new Error(response.error || 'Falha ao extrair dados da página');
            }
            
        } catch (error) {
            console.error('Error during data extraction:', error);
            this.showError(error.message || 'Falha na extração de dados');
        } finally {
            this.extractBtn.disabled = false;
        }
    }
    
    async sendToGoogleAppsScript(webAppUrl, data) {
        try {
            const response = await fetch(webAppUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const result = await response.json();
            return { success: true, data: result };
            
        } catch (error) {
            console.error('Error sending to Google Apps Script:', error);
            return { 
                success: false, 
                error: error.message || 'Falha na comunicação com o Google Apps Script' 
            };
        }
    }
    
    showStatus(message) {
        this.statusElement.textContent = message;
        this.statusElement.className = 'status';
    }
    
    showLoading(message) {
        this.statusElement.textContent = message;
        this.statusElement.className = 'status loading';
    }
    
    showSuccess(message) {
        this.statusElement.textContent = message;
        this.statusElement.className = 'status success';
    }
    
    showError(message) {
        this.statusElement.textContent = message;
        this.statusElement.className = 'status error';
    }
}

// Initialize the popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TesouroDiretoExtractor();
});
