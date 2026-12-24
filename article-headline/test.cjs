'use strict';
const assert=require('node:assert/strict');
module.exports={name:"article-headline",run:async(page,downloadFile)=>{
await page.locator('#title').fill('Archive exhibition');await page.locator('#theme').selectOption('Teal');assert.equal(await page.locator('#headline').textContent(),'Archive exhibition');assert.equal(await page.locator('#poster').getAttribute('data-theme'),'Teal');
}};
