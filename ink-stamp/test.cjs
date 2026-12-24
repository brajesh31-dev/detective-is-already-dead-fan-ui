'use strict';
const assert=require('node:assert/strict');
module.exports={name:"ink-stamp",run:async(page,downloadFile)=>{
await page.locator('#shape').selectOption('Square');assert.equal(await page.locator('#stamp rect').count(),1);await page.locator('#text').fill('TEAL');assert.equal(await page.locator('#stamp text').textContent(),'TEAL');
}};
