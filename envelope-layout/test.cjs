'use strict';
const assert=require('node:assert/strict');
module.exports={name:"envelope-layout",run:async(page,downloadFile)=>{
await page.locator('#flip').click();assert.equal(await page.locator('#envelope').getAttribute('data-side'),'back');await page.locator('#name').fill('Puzzle Club');assert.equal(await page.locator('#name-out').textContent(),'Puzzle Club');
}};
