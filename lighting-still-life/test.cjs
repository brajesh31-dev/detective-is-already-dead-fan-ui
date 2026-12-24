'use strict';
const assert=require('node:assert/strict');
module.exports={name:"lighting-still-life",run:async(page,downloadFile)=>{
await page.locator('#bright').fill('125');await page.locator('#warm').fill('25');assert.equal(await page.locator('#photo').evaluate(e=>e.style.filter),'brightness(125%) sepia(25%)');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'100% BRIGHT · 0% WARM');
}};
