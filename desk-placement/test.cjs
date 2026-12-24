'use strict';
const assert=require('node:assert/strict');
module.exports={name:"desk-placement",run:async(page,downloadFile)=>{
await page.locator('#assign').click();await page.locator('#desk').selectOption({value:'2'});await page.locator('#assign').click();assert.match(await page.locator('#desks .card').nth(2).textContent(),/Nagisa/);assert.equal(await page.locator('#summary').textContent(),'1/6 DESKS');
}};
