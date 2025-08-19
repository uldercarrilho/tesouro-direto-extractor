// Content script for Tesouro Direto Extractor
// This script runs on Status Invest pages and extracts bond data

class TesouroDiretoContentScript {
    constructor() {
        this.init();
    }
    
    init() {
        // Listen for messages from the popup
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            if (request.action === 'extractData') {
                this.handleExtractData(request, sender, sendResponse);
                return true; // Keep message channel open for async response
            }
        });
        
        console.log('Tesouro Direto Content Script carregado para Status Invest');
    }
    
    async handleExtractData(request, sender, sendResponse) {
        try {
            console.log('Extraindo dados do Tesouro Direto do Status Invest...');
            
            // Wait for page to be fully loaded
            if (document.readyState !== 'complete') {
                await this.waitForPageLoad();
            }
            
            // Extract the bond data from Status Invest
            const bondData = this.extractBondDataFromStatusInvest();
            
            if (bondData.length === 0) {
                sendResponse({
                    success: false,
                    error: 'Nenhum dado de título encontrado nesta página. Por favor, certifique-se de estar em uma página de Tesouro Direto do Status Invest com dados de títulos.'
                });
                return;
            }
            
            // Format the data for Google Apps Script
            const formattedData = {
                bonds: bondData,
                extractionTime: new Date().toISOString(),
                sourceUrl: window.location.href,
                totalBonds: bondData.length,
                source: 'Status Invest'
            };
            
            console.log(`Extraídos com sucesso ${bondData.length} títulos:`, formattedData);
            
            sendResponse({
                success: true,
                data: formattedData
            });
            
        } catch (error) {
            console.error('Erro ao extrair dados:', error);
            sendResponse({
                success: false,
                error: error.message || 'Falha ao extrair dados da página'
            });
        }
    }
    
    waitForPageLoad() {
        return new Promise((resolve) => {
            if (document.readyState === 'complete') {
                resolve();
            } else {
                window.addEventListener('load', resolve);
            }
        });
    }
    
    // Extract data from Status Invest website
    extractBondDataFromStatusInvest() {
        const bondData = [];
        
        try {
            console.log('Extraindo dados do site Status Invest...');
            
            // Look for bond containers with class "list tesouro"
            const bondContainers = document.querySelectorAll('.list.tesouro');
            
            if (bondContainers.length === 0) {
                console.warn('Nenhum container de título com classe "list tesouro" encontrado');
                return bondData;
            }
            
            console.log(`Encontrados ${bondContainers.length} containers de títulos, processando...`);
            
            bondContainers.forEach((container, index) => {
                try {
                    // Extract the title from h4 element
                    const titleElement = container.querySelector('h4[title="Nome do título"]');
                    if (!titleElement) {
                        console.warn(`Elemento de título não encontrado no container ${index}`);
                        return;
                    }
                    
                    let title = titleElement.textContent.trim();
                    // Clean up the title by removing extra whitespace and newlines
                    title = title.replace(/\s+/g, ' ').trim();
                    
                    // Extract the price from the span with title="Valor de venda do título"
                    const priceElement = container.querySelector('span[title="Valor de venda do título"]');
                    if (!priceElement) {
                        console.warn(`Elemento de preço não encontrado no container ${index}`);
                        return;
                    }
                    
                    // Get the price text, excluding the "R$" small element
                    const priceText = priceElement.textContent.trim();
                    // Remove "R$" and clean up the price
                    const price = priceText.replace(/R\$\s*/, '').trim();
                    
                    // Only add if we have both title and price, and title contains "Tesouro"
                    if (title && price && title.includes('Tesouro')) {
                        bondData.push({
                            titulo: title,
                            preco: price
                        });
                        
                        console.log(`Título encontrado: ${title} = ${price}`);
                    }
                    
                } catch (containerError) {
                    console.warn(`Erro ao processar container ${index}:`, containerError);
                }
            });
            
            console.log(`Processados com sucesso ${bondContainers.length} containers, encontrados ${bondData.length} títulos`);
            
        } catch (error) {
            console.error('Erro durante a extração de dados do Status Invest:', error);
            throw new Error(`Falha na extração de dados do Status Invest: ${error.message}`);
        }
        
        return bondData;
    }
    
    // Alternative extraction method using more flexible selectors
    extractBondDataAlternative() {
        const bondData = [];
        
        try {
            console.log('Tentando método alternativo de extração do Status Invest...');
            
            // Look for any div that contains bond information
            const possibleBondElements = document.querySelectorAll('div[class*="w-100"], div[class*="list"]');
            
            possibleBondElements.forEach((element, index) => {
                try {
                    // Check if this element contains bond data
                    const titleElement = element.querySelector('h4, .title, [title*="título"]');
                    const priceElement = element.querySelector('[title*="venda"], [title*="Valor de venda"]');
                    
                    if (titleElement && priceElement) {
                        let title = titleElement.textContent.trim().replace(/\s+/g, ' ').trim();
                        let price = priceElement.textContent.trim().replace(/R\$\s*/, '').trim();
                        
                        if (title && price && title.includes('Tesouro')) {
                            bondData.push({
                                titulo: title,
                                preco: price
                            });
                            console.log(`Título encontrado (método alt): ${title} = ${price}`);
                        }
                    }
                } catch (elementError) {
                    console.warn(`Erro ao processar elemento ${index}:`, elementError);
                }
            });
            
        } catch (error) {
            console.error('Erro durante método alternativo de extração do Status Invest:', error);
        }
        
        return bondData;
    }
}

// Initialize the content script
new TesouroDiretoContentScript();
