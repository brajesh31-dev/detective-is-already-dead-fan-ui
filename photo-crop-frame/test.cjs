'use strict';
const assert=require('node:assert/strict');
module.exports={name:"photo-crop-frame",run:async(page,downloadFile)=>{
await page.locator('#zoom').fill('150');await page.locator('#shift').fill('20');assert.equal(await page.locator('#photo').evaluate(e=>e.style.transform),'scale(1.5)');assert.equal(JSON.parse(await downloadFile('Export settings','photo-crop.json')).shift,20);
}};
