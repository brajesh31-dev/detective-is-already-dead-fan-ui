'use strict';
const assert=require('node:assert/strict');
module.exports={name:"contact-sheet",run:async(page,downloadFile)=>{
await page.getByLabel("Folio table").check();assert.equal(await page.locator('#summary').textContent(),'1/6 SELECTED');await page.locator('#only').check();assert.equal(await page.locator('#list label').count(),5);await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/6 SELECTED');
}};
