'use strict';
const assert=require('node:assert/strict');
module.exports={name:"paper-ribbon",run:async(page,downloadFile)=>{
await page.locator('#width').fill('60');await page.locator('#pattern').selectOption('Stripe');assert.equal(await page.locator('#ribbon').evaluate(e=>e.style.height),'60px');assert.equal(await page.locator('#summary').textContent(),'60PX STRIPE');
}};
