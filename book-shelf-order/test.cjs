'use strict';
const assert=require('node:assert/strict');
module.exports={name:"book-shelf-order",run:async(page,downloadFile)=>{
await page.locator('#item').selectOption("Ivory Book");await page.locator('#pos').selectOption({value:'0'});await page.locator('#move').click();assert.match(await page.locator('#order .card').first().textContent(),/Ivory Book/);await page.locator('#undo').click();assert.match(await page.locator('#order .card').first().textContent(),/Amber Folio/);
}};
