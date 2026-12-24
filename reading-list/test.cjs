'use strict';
const assert=require('node:assert/strict');
module.exports={name:"reading-list",run:async(page,downloadFile)=>{
await page.getByLabel("Amber mysteries").check();assert.equal(await page.locator('#summary').textContent(),'1/5 READ');await page.locator('#only').check();assert.equal(await page.locator('#list label').count(),4);await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/5 READ');
}};
