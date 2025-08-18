# 🚀 Complete Setup Guide for Tesouro Direto Extractor

This guide will walk you through the complete setup process for the Chrome Extension + Google Apps Script hybrid solution.

## 📋 Prerequisites

- Google Chrome browser (or Chromium-based browser)
- Google account (for Google Apps Script)
- Access to Status Invest Tesouro Direto pages

## 🔧 Step 1: Set Up Google Apps Script

### 1.1 Create Google Apps Script Project

1. Go to [script.google.com](https://script.google.com)
2. Click "New Project"
3. Rename the project to "Tesouro Direto Data Service"
4. Delete the default `myFunction` code

### 1.2 Add the Script Code

1. Copy the entire contents of `tesouro-direto-apps-script.gs` (from the parent directory)
2. Paste it into the Google Apps Script editor
3. Save the project (Ctrl+S or Cmd+S)

### 1.3 Deploy as Web App

1. Click the **"Deploy"** button
2. Select **"New deployment"**
3. Choose **"Web app"** as the type
4. Configure the deployment:
   - **Execute as**: Me (your account)
   - **Who has access**: Anyone
   - **Description**: Tesouro Direto Extension v1.3
5. Click **"Deploy"**
6. **Authorize** the app when prompted
7. Copy the **Web app URL** (you'll need this for the extension)

### 1.4 Test the Web App

1. Open the web app URL in a new tab
2. You should see a JSON response with service information
3. If you see an error, check the Apps Script logs

## 🔌 Step 2: Install Chrome Extension

### 2.1 Load the Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable **"Developer mode"** (toggle in top right)
3. Click **"Load unpacked"**
4. Navigate to and select the `tesouro-direto-extension` folder
5. The extension should now appear in your extensions list

### 2.2 Verify Installation

1. Look for "Tesouro Direto Extractor" in your extensions list
2. The extension icon should appear in your browser toolbar
3. If you see any errors, check the extension details

### 2.3 Configure the Extension

1. Click the extension icon in your toolbar
2. Paste your Google Apps Script web app URL in the configuration field
3. Click **"Save"**
4. You should see a success message

## 🧪 Step 3: Test the Extension

### 3.1 Test with Status Invest Tesouro Direto Page

1. Navigate to [statusinvest.com.br/#tesouro-section](https://statusinvest.com.br/#tesouro-section)
2. Wait for the page to fully load
3. Click the extension icon
4. Click **"Extract Tesouro Direto Data"**
5. Wait for confirmation that data was sent to Google Sheets

### 3.2 Verify Data Extraction

1. Check the extension popup for success message
2. Verify the number of bonds found
3. Check browser console for any error messages
4. Ensure data appears in Google Apps Script logs

## 📊 Step 4: Use Data in Google Sheets

### 4.1 Create a New Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Tesouro Direto Data"

### 4.2 Test the Functions

1. In cell A1, type: `=TESOURO_STATUS()`
2. Press Enter - you should see cache information
3. In cell A2, type: `=TESOURO_TITULOS()`
4. Press Enter - you should see a list of bond titles
5. In cell A3, type: `=TESOURO_PRECO("Tesouro Prefixado 2026")`
6. Press Enter - you should see the bond price

### 4.3 Create a Data Table

1. In cell C1, type "Título"
2. In cell D1, type "Preço"
3. In cell C2, type: `=TESOURO_TITULOS()`
4. In cell D2, type: `=TESOURO_PRECO_COMPLETO(C2)`
5. Copy the formula down for more bonds

## 🔍 Step 5: Troubleshooting

### Common Issues and Solutions

#### Extension Not Working

**Problem**: Extension icon is grayed out or not responding
**Solution**: 
- Reload the extension in `chrome://extensions/`
- Check browser console for error messages
- Ensure you're on a Status Invest Tesouro Direto page

#### No Data Found

**Problem**: Extension says "No bond data found"
**Solution**:
- Wait for the page to fully load
- Check if the page has the expected card-based layout
- Verify you're on the correct Status Invest page URL
- Ensure the page contains bond data in the expected format

#### Failed to Send to Google Sheets

**Problem**: Extension can't communicate with Google Apps Script
**Solution**:
- Verify the web app URL is correct
- Ensure the Apps Script is deployed as a web app
- Check that access is set to "Anyone"
- Test the web app URL directly in browser

#### Google Sheets Functions Not Working

**Problem**: `=TESOURO_PRECO()` returns errors
**Solution**:
- Check if data was successfully extracted (use `=TESOURO_STATUS()`)
- Verify the Apps Script is working
- Check Apps Script logs for errors

### Debug Mode

1. **Extension Debug**:
   - Right-click extension icon → "Inspect popup"
   - Check Console tab for errors
   - Use Network tab to see HTTP requests

2. **Content Script Debug**:
   - Open Status Invest Tesouro Direto page
   - Press F12 → Console
   - Look for extension-related messages

3. **Apps Script Debug**:
   - Open Apps Script editor
   - View → Execution log
   - Check for errors in recent executions

## 📱 Step 6: Daily Usage

### Regular Workflow

1. **Navigate** to Status Invest Tesouro Direto page
2. **Wait** for page to load completely
3. **Click** extension icon
4. **Click** "Extract Data" button
5. **Wait** for success confirmation
6. **Use** data in Google Sheets

### Data Refresh

- Data is cached for 1 hour
- Use `=TESOURO_REFRESH()` to force refresh
- Or simply extract data again from the page

### Monitoring

- Use `=TESOURO_STATUS()` to check cache status
- Monitor extension console for any errors
- Check Apps Script logs periodically

## 🎯 Success Criteria

You'll know the setup is complete when:

- ✅ Extension loads without errors
- ✅ Data extraction works on Status Invest Tesouro Direto page
- ✅ Data appears in Google Apps Script logs
- ✅ Google Sheets functions return bond data
- ✅ Reliable data extraction without limitations

## 🆘 Getting Help

If you encounter persistent issues:

1. **Check the troubleshooting section above**
2. **Review browser console for error messages**
3. **Verify Google Apps Script configuration**
4. **Test with the Status Invest Tesouro Direto page**
5. **Check Apps Script execution logs**

## 🔄 Updates and Maintenance

### Extension Updates

1. Download new extension files
2. Remove old extension from Chrome
3. Load new extension as unpacked
4. Reconfigure web app URL if needed

### Apps Script Updates

1. Update the script code in Apps Script editor
2. Create new deployment
3. Update extension configuration with new URL

---

## 📝 Quick Reference

| Component | URL/File | Purpose |
|-----------|----------|---------|
| **Google Apps Script** | script.google.com | Data processing and storage |
| **Chrome Extension** | tesouro-direto-extension/ | Data extraction from Status Invest |
| **Status Invest Page** | statusinvest.com.br/#tesouro-section | Source of Tesouro Direto data |
| **Setup Guide** | SETUP-GUIDE.md | This comprehensive guide |

**Extension Icon**: Look for 📊 in your browser toolbar
**Data Functions**: `=TESOURO_PRECO()`, `=TESOURO_TITULOS()`, `=TESOURO_STATUS()`
**Cache Duration**: 1 hour (automatic refresh available)
**Target Website**: Status Invest (statusinvest.com.br)

---

*Happy data extracting! 🎉*
