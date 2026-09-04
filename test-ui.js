const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    await page.goto('http://localhost:3000/convert-image');
    
    // Upload a file
    const fileInput = await page.locator('input[type="file"]');
    await fileInput.setInputFiles(path.resolve('public/apple-touch-icon.png'));
    
    // Wait for the UI to update
    await page.waitForSelector('text=Convert From');
    
    // Select WEBP
    const selectTrigger = await page.locator('button[role="combobox"]');
    await selectTrigger.click();
    
    const webpOption = await page.locator('div[role="option"]:has-text("WEBP")');
    await webpOption.click();
    
    // Click Convert Image
    const convertBtn = await page.locator('button:has-text("Convert Image")');
    console.log('Button disabled?', await convertBtn.isDisabled());
    
    await convertBtn.click();
    
    // Wait for ResultCard or error
    try {
      await page.waitForSelector('text=Download', { timeout: 10000 });
      console.log('Success! Result card appeared.');
    } catch (e) {
      console.log('No result card appeared. Checking for toasts...');
      const toasts = await page.locator('[data-sonner-toast]').allTextContents();
      console.log('Toasts:', toasts);
    }
    
  } catch (err) {
    console.error(err);
  } finally {
    await browser.close();
  }
})();
