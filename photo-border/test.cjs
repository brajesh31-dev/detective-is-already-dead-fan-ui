'use strict';
const assert=require('node:assert/strict');
module.exports={name:"photo-border",run:async(page,downloadFile)=>{
await page.locator('#width').fill('20');await page.locator('#radius').fill('25');assert.equal(await page.locator('#photo').evaluate(e=>e.style.borderWidth),'20px');assert.equal(await page.locator('#photo').evaluate(e=>e.style.borderRadius),'25px');
}};
