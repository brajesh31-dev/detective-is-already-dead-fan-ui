'use strict';
const assert=require('node:assert/strict');
module.exports={name:"packaging-slots",run:async(page,downloadFile)=>{
assert.equal(await page.locator('#boxes').textContent(),'3 packages');await page.locator('#tokens').fill('15');assert.equal(await page.locator('#spare').textContent(),'0 spare');
}};
