'use strict';
const assert=require('node:assert/strict');
module.exports={name:"color-swatch-mixer",run:async(page,downloadFile)=>{
await page.locator('#a').fill('#000000');await page.locator('#b').fill('#ffffff');assert.equal(await page.locator('#mix').textContent(),'#808080');
}};
