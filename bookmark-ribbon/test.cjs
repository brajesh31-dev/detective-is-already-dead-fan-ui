'use strict';
const assert=require('node:assert/strict');
module.exports={name:"bookmark-ribbon",run:async(page,downloadFile)=>{
await page.locator('#save').click();await page.locator('#page').fill('3');await page.locator('#save').click();assert.match(await page.locator('#marks .row').first().textContent(),/^3/);await page.getByRole('button',{name:'Remove page 12'}).click();assert.equal(await page.locator('#summary').textContent(),'1 BOOKMARKS');
}};
