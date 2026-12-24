'use strict';
const assert=require('node:assert/strict');
module.exports={name:"notebook-cover",run:async(page,downloadFile)=>{
await page.locator('#motif').selectOption('Grid');assert.equal(await page.locator('#cover').getAttribute('data-motif'),'Grid');await page.locator('#title').fill('Library');assert.equal(await page.locator('#title-out').textContent(),'Library');
}};
