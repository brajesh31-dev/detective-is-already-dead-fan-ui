'use strict';
const assert=require('node:assert/strict');
module.exports={name:"assignment-checklist",run:async(page,downloadFile)=>{
await page.getByLabel("Read chapter").check();assert.equal(await page.locator('#summary').textContent(),'1/5 DONE');await page.locator('#only').check();assert.equal(await page.locator('#list label').count(),4);await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/5 DONE');
}};
