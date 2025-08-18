# 🎯 Tesouro Direto Extractor

A Chrome extension that extracts Brazilian government bond (Tesouro Direto) data from Status Invest and integrates it with Google Sheets via Google Apps Script.

## 🚀 Features

- **One-click data extraction** from Status Invest Tesouro Direto pages
- **Real-time bond data** including titles and sale prices
- **Google Sheets integration** with custom functions
- **Reliable data extraction** - runs in your browser
- **Modern interface** with quick navigation to source pages
- **Automatic data caching** and validation

## 📁 Project Structure

```
investidor10/
├── tesouro-direto-extension/     # Chrome extension files
│   ├── manifest.json             # Extension configuration
│   ├── popup.html               # User interface
│   ├── popup.js                 # Popup logic
│   ├── content.js               # Data extraction script
│   ├── background.js            # Background service worker
│   ├── welcome.html             # Setup instructions
│   ├── README.md                # Extension documentation
│   └── SETUP-GUIDE.md           # Detailed setup guide
├── tesouro-direto-apps-script.gs # Google Apps Script code
├── PROJECT-SUMMARY.md            # Technical project overview
└── README.md                     # This file
```

## 🏗️ Architecture

The solution uses a hybrid approach:

1. **Chrome Extension** - Extracts data from Status Invest pages
2. **Google Apps Script** - Processes and caches the data
3. **Google Sheets** - Provides functions to access the data

```
Status Invest → Chrome Extension → Google Apps Script → Google Sheets
```

## 🚀 Quick Start

### 1. Set Up Google Apps Script
1. Go to [script.google.com](https://script.google.com)
2. Create new project and paste the code from `tesouro-direto-apps-script.gs`
3. Deploy as web app with "Anyone" access
4. Copy the web app URL

### 2. Install Chrome Extension
1. Load unpacked extension from `tesouro-direto-extension/` folder
2. Configure with your Google Apps Script web app URL
3. Navigate to Status Invest Tesouro Direto page
4. Extract data using the extension

### 3. Use in Google Sheets
- `=TESOURO_PRECO("Tesouro Prefixado 2026")` - Get bond price
- `=TESOURO_TITULOS()` - List all bond titles
- `=TESOURO_STATUS()` - Check cache status

## 📚 Documentation

- **[Extension README](tesouro-direto-extension/README.md)** - Detailed extension documentation
- **[Setup Guide](tesouro-direto-extension/SETUP-GUIDE.md)** - Step-by-step installation instructions
- **[Project Summary](PROJECT-SUMMARY.md)** - Technical implementation details

## 🔧 Technical Details

- **Manifest Version**: V3 (Chrome 88+)
- **Target Website**: Status Invest (statusinvest.com.br)
- **Data Format**: JSON with bond titles and prices
- **Cache Duration**: 1 hour with manual refresh option
- **Browser Support**: Chrome, Edge, and other Chromium-based browsers

## 🎯 Use Cases

- **Investment Analysis** - Real-time access to Brazilian government bond prices
- **Portfolio Management** - Track bond performance in Google Sheets
- **Financial Research** - Historical and current bond data analysis
- **Automated Reporting** - Integrate bond data into financial reports

## 🤝 Contributing

Contributions are welcome! Please feel free to:

- Submit issues and feature requests
- Create pull requests for improvements
- Improve documentation
- Add support for additional data sources

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

The MIT License is a permissive license that allows you to:
- Use the code commercially
- Modify the code
- Distribute the code
- Use it privately
- Sublicense it

The only requirement is that the license and copyright notice be included in all copies or substantial portions of the software.

## 🆘 Support

If you encounter issues:

1. Check the [Setup Guide](tesouro-direto-extension/SETUP-GUIDE.md) troubleshooting section
2. Review browser console for error messages
3. Verify Google Apps Script configuration
4. Test with the Status Invest Tesouro Direto page

---

**Status**: ✅ Production Ready  
**Version**: v1.3  
**Last Updated**: January 2024
