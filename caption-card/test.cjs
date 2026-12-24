'use strict';
const assert=require('node:assert/strict');
module.exports={name:"caption-card",run:async(page,downloadFile)=>{
await page.locator('#caption').fill('Folio desk');await page.locator('#align').selectOption('right');assert.equal(await page.locator('#text').textContent(),'Folio desk');assert.equal(await page.locator('#print').evaluate(e=>e.style.textAlign),'right');
}};
