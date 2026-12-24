'use strict';
const assert=require('node:assert/strict');
module.exports={name:"tea-tray-layout",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Cup 1 empty'}).press('Enter');await page.locator('#marker').selectOption('2');await page.getByRole('button',{name:'Cup 6 empty'}).click();assert.equal(await page.locator('#summary').textContent(),'2/6 CUPS');
}};
