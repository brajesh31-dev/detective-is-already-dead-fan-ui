'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-checklist",run:async(page,downloadFile)=>{
await page.getByLabel("Title card").check();assert.equal(await page.locator('#summary').textContent(),'1/6 COMPLETE');await page.locator('#only').check();assert.equal(await page.locator('#list label').count(),5);await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/6 COMPLETE');
}};
