'use strict';
const assert=require('node:assert/strict');
module.exports={name:"paper-panel-order",run:async(page,downloadFile)=>{
await page.locator('#item').selectOption("Folio");await page.locator('#pos').selectOption({value:'0'});await page.locator('#move').click();assert.match(await page.locator('#order .card').first().textContent(),/Folio/);await page.locator('#undo').click();assert.match(await page.locator('#order .card').first().textContent(),/Window/);
}};
