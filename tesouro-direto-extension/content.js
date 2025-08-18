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
        
        console.log('Tesouro Direto Content Script loaded for Status Invest');
    }
    
    async handleExtractData(request, sender, sendResponse) {
        try {
            console.log('Extracting Tesouro Direto data from Status Invest...');
            
            // Wait for page to be fully loaded
            if (document.readyState !== 'complete') {
                await this.waitForPageLoad();
            }
            
            // Extract the bond data from Status Invest
            const bondData = this.extractBondDataFromStatusInvest();
            
            if (bondData.length === 0) {
                sendResponse({
                    success: false,
                    error: 'No bond data found on this page. Please ensure you are on a Status Invest Tesouro Direto page with bond data.'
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
            
            console.log(`Successfully extracted ${bondData.length} bonds:`, formattedData);
            
            sendResponse({
                success: true,
                data: formattedData
            });
            
        } catch (error) {
            console.error('Error extracting data:', error);
            sendResponse({
                success: false,
                error: error.message || 'Failed to extract data from page'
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
            console.log('Extracting data from Status Invest website...');
            
            // Look for bond containers with class "list tesouro"
            const bondContainers = document.querySelectorAll('.list.tesouro');
            
            if (bondContainers.length === 0) {
                console.warn('No bond containers with class "list tesouro" found');
                return bondData;
            }
            
            console.log(`Found ${bondContainers.length} bond containers, processing...`);
            
            bondContainers.forEach((container, index) => {
                try {
                    // Extract the title from h4 element
                    const titleElement = container.querySelector('h4[title="Nome do título"]');
                    if (!titleElement) {
                        console.warn(`No title element found in container ${index}`);
                        return;
                    }
                    
                    let title = titleElement.textContent.trim();
                    // Clean up the title by removing extra whitespace and newlines
                    title = title.replace(/\s+/g, ' ').trim();
                    
                    // Extract the price from the span with title="Valor de venda do título"
                    const priceElement = container.querySelector('span[title="Valor de venda do título"]');
                    if (!priceElement) {
                        console.warn(`No price element found in container ${index}`);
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
                        
                        console.log(`Found bond: ${title} = ${price}`);
                    }
                    
                } catch (containerError) {
                    console.warn(`Error processing container ${index}:`, containerError);
                }
            });
            
            console.log(`Successfully processed ${bondContainers.length} containers, found ${bondData.length} bonds`);
            
        } catch (error) {
            console.error('Error during Status Invest data extraction:', error);
            throw new Error(`Status Invest data extraction failed: ${error.message}`);
        }
        
        return bondData;
    }
    
    // Alternative extraction method using more flexible selectors
    extractBondDataAlternative() {
        const bondData = [];
        
        try {
            console.log('Trying alternative Status Invest extraction method...');
            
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
                            console.log(`Found bond (alt method): ${title} = ${price}`);
                        }
                    }
                } catch (elementError) {
                    console.warn(`Error processing element ${index}:`, elementError);
                }
            });
            
        } catch (error) {
            console.error('Error during alternative Status Invest data extraction:', error);
        }
        
        return bondData;
    }
}

// Initialize the content script
new TesouroDiretoContentScript();
