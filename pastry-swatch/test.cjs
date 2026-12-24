'use strict';
const assert=require('node:assert/strict');
module.exports={name:"pastry-swatch",run:async(page,downloadFile)=>{
await page.locator('#radius').fill('25');assert.equal(await page.locator('#pastry').evaluate(e=>e.style.borderRadius),'25px');
}};
