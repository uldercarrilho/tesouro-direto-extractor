# Tesouro Direto Extractor - Chrome Extension

A Chrome extension that extracts Tesouro Direto bond data from Status Invest and sends it to Google Sheets via Google Apps Script.

## Features

- **One-click data extraction** from Status Invest Tesouro Direto pages
- **Quick navigation** to Status Invest Tesouro Direto webpage with a dedicated button
- **Reliable data extraction** - runs in your browser like a regular user
- **Automatic data formatting** for Google Sheets integration
- **Simple popup interface** with clear status feedback
- **Configurable Google Apps Script integration**

## Supported Website

The extension is designed to work with Status Invest for extracting Tesouro Direto data:

**Status Invest** - `statusinvest.com.br/#tesouro-section`
- Modern interface with card-based layout
- Extracts bond titles and sale prices
- Real-time market data
- Clean, structured HTML for reliable data extraction

## Installation

### 1. Load the Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `tesouro-direto-extension` folder
5. The extension should now appear in your extensions list

### 2. Set Up Google Apps Script

1. Go to [script.google.com](https://script.google.com)
2. Create a new project
3. Copy the code from `tesouro-direto-apps-script.gs` (in the parent directory)
4. Deploy as web app:
   - Click "Deploy" → "New deployment"
   - Choose "Web app" as type
   - Set "Execute as" to your account
   - Set "Who has access" to "Anyone"
   - Click "Deploy"
5. Copy the web app URL (you'll need this for the extension)

### 3. Configure the Extension

1. Click the extension icon in your browser toolbar
2. Paste your Google Apps Script web app URL in the configuration field
3. Click "Save"

## Usage

### Basic Workflow

1. **Navigate** to the Status Invest Tesouro Direto page: [statusinvest.com.br/#tesouro-section](https://statusinvest.com.br/#tesouro-section)
   - *Alternatively, use the "Go to Status Invest Tesouro Direto" button in the extension popup*
2. **Click** the extension icon in your toolbar
3. **Click** "Extract Tesouro Direto Data"
4. **Wait** for confirmation that data was sent to Google Sheets
5. **Use** the data in your sheets via the provided functions

### Google Sheets Functions

Once data is extracted, you can use these functions in your Google Sheets:

- `=TESOURO_PRECO("Tesouro Prefixado 2026")` - Get bond price as number
- `=TESOURO_PRECO_COMPLETO("Tesouro Prefixado 2026")` - Get bond price with currency
- `=TESOURO_TITULOS()` - Get list of all available bond titles
- `=TESOURO_STATUS()` - Get cache status information
- `=TESOURO_REFRESH()` - Force refresh of bond data

## How It Works

1. **Content Script Injection**: The extension injects a script into Status Invest Tesouro Direto pages
2. **Data Extraction**: Parses the card-based layout using CSS classes and HTML attributes
3. **Data Formatting**: Structures the data for Google Apps Script consumption
4. **HTTP Communication**: Sends data via POST request to your Google Apps Script
5. **Google Sheets Integration**: Apps Script caches the data and makes it available via functions

## File Structure

```
tesouro-direto-extension/
├── manifest.json          # Extension configuration
├── popup.html            # Popup interface
├── popup.js              # Popup logic
├── content.js            # Status Invest data extraction
├── background.js         # Background service worker
├── welcome.html          # Welcome/setup page
└── README.md             # This file
```

## Troubleshooting

### Common Issues

**"No bond data found"**
- Ensure you're on the Status Invest Tesouro Direto page
- Wait for the page to fully load before extracting
- Check browser console for error messages
- Verify the page structure matches expected format

**"Failed to send data to Google Sheets"**
- Verify your Google Apps Script web app URL is correct
- Ensure the Apps Script is deployed as a web app
- Check that access is set to "Anyone"

**Extension not working**
- Reload the extension in `chrome://extensions/`
- Check browser console for error messages
- Ensure the page URL matches the expected pattern
- Try refreshing the page and waiting for full load

### Debug Mode

1. Right-click the extension icon → "Inspect popup"
2. Check the Console tab for error messages
3. Use the Network tab to see HTTP requests
4. Check the content script console on the Status Invest page

## Technical Details

### Permissions

- `activeTab`: Access to the current tab for data extraction
- `storage`: Save configuration settings
- `https://statusinvest.com.br/*`: Access to Status Invest Tesouro Direto pages
- `https://script.google.com/*`: Access to Google Apps Script

### Data Format

The extension sends data in this JSON format:

```json
{
  "bonds": [
    {
      "titulo": "Tesouro Prefixado com Juros Semestrais 2035",
      "preco": "823,57"
    }
  ],
  "extractionTime": "2024-01-15T10:30:00Z",
  "sourceUrl": "https://statusinvest.com.br/#tesouro-section",
  "totalBonds": 1,
  "source": "Status Invest"
}
```

### Data Extraction Method

#### Status Invest
- **Title Selector**: `h4[title="Nome do título"]`
- **Price Selector**: `span[title="Valor de venda do título"]`
- **Container**: `.list.tesouro`
- **Fallback Method**: Alternative selectors for edge cases

### Browser Compatibility

- Chrome 88+ (Manifest V3)
- Edge 88+ (Chromium-based)
- Other Chromium-based browsers

## Development

### Building from Source

1. Clone or download the extension files
2. Make any modifications to the code
3. Load as unpacked extension in Chrome
4. Test on Status Invest Tesouro Direto pages

### Modifying the Extension

- **popup.js**: Main extension logic and UI handling
- **content.js**: Status Invest data extraction logic
- **background.js**: Background tasks and message routing
- **manifest.json**: Extension configuration and permissions

### Adding New Website Support

To add support for a new website:

1. Update `manifest.json` with new host permissions
2. Add new extraction method in `content.js`
3. Update website detection logic
4. Test with the new website structure

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review browser console for error messages
3. Verify Google Apps Script configuration
4. Test with the Status Invest Tesouro Direto page first
5. Ensure you're using the correct URL format

## License

This extension is provided as-is for personal use. Feel free to modify and distribute according to your needs.

## Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests to improve this extension.

## Version

Current version: v1.3
