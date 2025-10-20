// Simple test script to check browser console
const puppeteer = require('puppeteer');

async function testAdminPages() {
  try {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();
    
    // Listen for console messages
    page.on('console', (msg) => {
      console.log('Browser Console:', msg.type(), msg.text());
    });
    
    // Listen for errors
    page.on('pageerror', (error) => {
      console.log('Page Error:', error.message);
    });
    
    // Navigate to admin products page
    console.log('Navigating to admin products page...');
    await page.goto('http://localhost:5175/admin/products', { waitUntil: 'networkidle0' });
    
    // Wait a bit for GraphQL queries
    await page.waitForTimeout(3000);
    
    // Check for products data
    const productsCount = await page.evaluate(() => {
      const table = document.querySelector('table tbody');
      return table ? table.children.length : 0;
    });
    
    console.log('Products found on page:', productsCount);
    
    // Navigate to orders page
    console.log('Navigating to admin orders page...');
    await page.goto('http://localhost:5175/admin/orders', { waitUntil: 'networkidle0' });
    
    await page.waitForTimeout(3000);
    
    await browser.close();
    
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testAdminPages();