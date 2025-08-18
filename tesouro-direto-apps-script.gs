/**
 * Tesouro Direto Data Parser for Google Apps Script
 * 
 * This script parses tesouro direto data and provides functions
 * for Google Sheets to look up bond prices by title.
 * 
 * UPDATED: Now uses Properties Service for persistent storage and
 * receives data from Chrome Extension via HTTP POST
 */

// Cache duration constant
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour cache

/**
 * HTTP POST endpoint for Chrome Extension
 * Receives bond data from the extension and stores it in Properties Service
 * @param {Object} e - The HTTP request event object
 * @return {Object} Response object with status and message
 */
function doPost(e) {
  try {
    console.log('Received POST request from Chrome Extension');
    
    // Parse the incoming JSON data
    const postData = JSON.parse(e.postData.contents);
    console.log('Post data received:', postData);
    
    // Validate the data structure
    if (!postData.bonds || !Array.isArray(postData.bonds) || postData.bonds.length === 0) {
      throw new Error('Invalid data structure: bonds array is required and must not be empty');
    }
    
    // Validate each bond entry
    const validatedBonds = [];
    postData.bonds.forEach((bond, index) => {
      if (!bond.titulo || !bond.preco) {
        throw new Error(`Invalid bond data at index ${index}: titulo and preco are required`);
      }
      
      // Clean and validate the data
      const cleanBond = {
        titulo: bond.titulo.trim(),
        preco: bond.preco.trim()
      };
      
      // Ensure title contains "Tesouro"
      if (!cleanBond.titulo.includes('Tesouro')) {
        console.warn(`Skipping bond "${cleanBond.titulo}" - does not contain "Tesouro"`);
        return;
      }
      
      validatedBonds.push(cleanBond);
    });
    
    if (validatedBonds.length === 0) {
      throw new Error('No valid Tesouro bonds found in the data');
    }
    
    // Store the validated data in Properties Service
    const properties = PropertiesService.getScriptProperties();
    properties.setProperty('bondDataCache', JSON.stringify(validatedBonds));
    properties.setProperty('lastUpdateTime', new Date().getTime().toString());
    
    console.log(`Successfully cached ${validatedBonds.length} bonds from Chrome Extension`);
    console.log('Cache updated at:', new Date().toISOString());
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: `Successfully received and cached ${validatedBonds.length} bonds`,
        bondsReceived: validatedBonds.length,
        cacheTime: new Date().toISOString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error processing POST request:', error);
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setStatusCode(400);
  }
}

/**
 * HTTP GET endpoint for testing and validation
 * Returns basic information about the service
 * @param {Object} e - The HTTP request event object
 * @return {Object} Response object with service information
 */
function doGet(e) {
  try {
    const response = {
      service: 'Tesouro Direto Data Service',
      version: '1.0',
      status: 'active',
      cacheStatus: getCacheStatus(),
      timestamp: new Date().toISOString(),
      endpoints: {
        POST: 'Send bond data from Chrome Extension',
        GET: 'Get service information (this endpoint)'
      }
    };
    
    return ContentService
      .createTextOutput(JSON.stringify(response, null, 2))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error in GET request:', error);
    return ContentService
      .createTextOutput(JSON.stringify({
        error: 'Service error',
        message: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setStatusCode(500);
  }
}

/**
 * Get cache status information from Properties Service
 * @return {Object} Cache status object
 */
function getCacheStatus() {
  const properties = PropertiesService.getScriptProperties();
  const cachedData = properties.getProperty('bondDataCache');
  const lastUpdateStr = properties.getProperty('lastUpdateTime');
  
  if (!cachedData || !lastUpdateStr) {
    return {
      status: 'empty',
      bondsCount: 0,
      lastUpdate: null,
      age: null
    };
  }
  
  try {
    const bondData = JSON.parse(cachedData);
    const lastUpdateTime = parseInt(lastUpdateStr);
    const age = Math.round((new Date().getTime() - lastUpdateTime) / 1000);
    const cacheAge = age > 60 ? `${Math.round(age / 60)} minutes` : `${age} seconds`;
    
    return {
      status: 'cached',
      bondsCount: bondData.length,
      lastUpdate: new Date(lastUpdateTime).toISOString(),
      age: cacheAge
    };
  } catch (error) {
    console.error('Error parsing cached data:', error);
    return {
      status: 'error',
      bondsCount: 0,
      lastUpdate: null,
      age: null
    };
  }
}

/**
 * Get cached bond data from Properties Service
 * @return {Array} Array of bond objects or empty array if none cached
 */
function getCachedBondData() {
  const properties = PropertiesService.getScriptProperties();
  const cachedData = properties.getProperty('bondDataCache');
  
  if (!cachedData) {
    return [];
  }
  
  try {
    return JSON.parse(cachedData);
  } catch (error) {
    console.error('Error parsing cached bond data:', error);
    return [];
  }
}

/**
 * Get last update time from Properties Service
 * @return {number} Timestamp of last update or 0 if none
 */
function getLastUpdateTime() {
  const properties = PropertiesService.getScriptProperties();
  const lastUpdateStr = properties.getProperty('lastUpdateTime');
  
  if (!lastUpdateStr) {
    return 0;
  }
  
  try {
    return parseInt(lastUpdateStr);
  } catch (error) {
    console.error('Error parsing last update time:', error);
    return 0;
  }
}

/**
 * Look up bond price by title
 * This is the main function for Google Sheets
 * @param {string} titulo - The bond title to look up
 * @return {number} The price as a float value, or #N/A if not found
 */
function TESOURO_PRECO(titulo) {
  try {
    // Get cached data from Properties Service
    const bondDataCache = getCachedBondData();
    const lastUpdateTime = getLastUpdateTime();
    
    // Check if cache is expired or empty
    if (!bondDataCache || bondDataCache.length === 0 || 
        (new Date().getTime() - lastUpdateTime) > CACHE_DURATION) {
      throw new Error('No bond data available or cache expired. Please use the Chrome Extension to refresh data.');
    }
    
    // Find the bond by title (case-insensitive, partial match)
    const bond = bondDataCache.find(item => 
      item.titulo.toLowerCase().includes(titulo.toLowerCase())
    );
    
    if (!bond) {
      throw new Error(`Bond with title "${titulo}" not found`);
    }
    
    // Extract numeric value from price string (e.g., "R$ 744,44" -> 744.44)
    const priceStr = bond.preco.replace(/R\$\s*/g, '').replace(/\./g, '').replace(',', '.');
    const price = parseFloat(priceStr);
    
    if (isNaN(price)) {
      throw new Error(`Invalid price format: ${bond.preco}`);
    }
    
    return price;
    
  } catch (error) {
    console.error('Error in TESOURO_PRECO:', error);
    // Return #N/A error for Google Sheets
    throw new Error('#N/A');
  }
}

/**
 * Get all available bond titles
 * Useful for creating dropdown lists in Google Sheets
 * @return {Array} Array of bond titles
 */
function TESOURO_TITULOS() {
  try {
    const bondDataCache = getCachedBondData();
    
    if (!bondDataCache || bondDataCache.length === 0) {
      return [];
    }
    
    return bondDataCache.map(bond => bond.titulo);
    
  } catch (error) {
    console.error('Error getting titles:', error);
    return [];
  }
}

/**
 * Get bond price with currency symbol
 * @param {string} titulo - The bond title to look up
 * @return {string} The price with currency symbol, or #N/A if not found
 */
function TESOURO_PRECO_COMPLETO(titulo) {
  try {
    const bondDataCache = getCachedBondData();
    
    if (!bondDataCache || bondDataCache.length === 0) {
      throw new Error('No bond data available');
    }
    
    // Find the bond by title
    const bond = bondDataCache.find(item => 
      item.titulo.toLowerCase().includes(titulo.toLowerCase())
    );
    
    if (!bond) {
      throw new Error(`Bond with title "${titulo}" not found`);
    }
    
    return bond.preco;
    
  } catch (error) {
    console.error('Error in TESOURO_PRECO_COMPLETO:', error);
    throw new Error('#N/A');
  }
}

/**
 * Get cache status information
 * @return {string} Cache status information
 */
function TESOURO_STATUS() {
  const status = getCacheStatus();
  
  if (status.status === 'empty') {
    return 'No data cached';
  }
  
  if (status.status === 'error') {
    return 'Cache error - data corrupted';
  }
  
  return `Cached ${status.bondsCount} bonds (age: ${status.age})`;
}

/**
 * Force refresh of the bond data cache
 * This will clear the cache - new data must come from Chrome Extension
 * @return {string} Status message
 */
function TESOURO_REFRESH() {
  try {
    console.log('Clearing bond data cache...');
    const properties = PropertiesService.getScriptProperties();
    properties.deleteProperty('bondDataCache');
    properties.deleteProperty('lastUpdateTime');
    
    return 'Cache cleared. Use Chrome Extension to refresh data.';
  } catch (error) {
    console.error('Error clearing cache:', error);
    throw new Error('Failed to clear cache');
  }
}

/**
 * Test function to verify the script is working
 * @return {string} Test result
 */
function testTesouroDireto() {
  try {
    console.log('Testing Tesouro Direto parser...');
    
    const bondDataCache = getCachedBondData();
    
    if (bondDataCache && bondDataCache.length > 0) {
      // Test the lookup function with the first bond
      const firstBond = bondDataCache[0];
      const price = TESOURO_PRECO(firstBond.titulo);
      
      return `Test successful! Found ${bondDataCache.length} bonds. Sample: ${firstBond.titulo} = ${price}`;
    } else {
      return 'Test failed: No data found. Please use Chrome Extension to load data first.';
    }
    
  } catch (error) {
    return `Test failed: ${error.message}`;
  }
}
