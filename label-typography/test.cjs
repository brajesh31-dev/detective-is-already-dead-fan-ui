'use strict';
const assert=require('node:assert/strict');
module.exports={name:"label-typography",run:async(page,downloadFile)=>{
await page.locator('#size').fill('30');await page.locator('#align').selectOption('right');assert.equal(await page.locator('#label').evaluate(e=>e.style.fontSize),'30px');assert.equal(await page.locator('#label').evaluate(e=>e.style.textAlign),'right');
}};
