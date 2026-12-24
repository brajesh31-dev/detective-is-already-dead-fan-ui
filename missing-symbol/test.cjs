'use strict';
const assert=require('node:assert/strict');
module.exports={name:"missing-symbol",run:async(page,downloadFile)=>{
await page.locator('#answer').selectOption('Triangle');await page.locator('#check').click();assert.equal(await page.locator('#status').textContent(),'Correct!');await page.locator('#next').click();await page.locator('#answer').selectOption('Circle');await page.locator('#check').click();assert.equal(await page.locator('#status').textContent(),'Correct!');
}};
