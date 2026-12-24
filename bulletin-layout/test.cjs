'use strict';
const assert=require('node:assert/strict');
module.exports={name:"bulletin-layout",run:async(page,downloadFile)=>{
await page.locator('#layout').selectOption({value:'3'});await page.locator('#gap').fill('14');assert.equal(await page.locator('#board').evaluate(e=>e.style.gap),'14px');assert.equal(await page.locator('#summary').textContent(),'3 COLUMNS');
}};
