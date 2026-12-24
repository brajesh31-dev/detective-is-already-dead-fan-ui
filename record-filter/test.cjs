'use strict';
const assert=require('node:assert/strict');
module.exports={name:"record-filter",run:async(page,downloadFile)=>{
await page.locator('#group').selectOption("Paper");assert.equal(await page.locator('#summary').textContent(),'2 RECORDS');await page.locator('#search').fill("poster");assert.equal(await page.locator('#summary').textContent(),'1 RECORDS');
}};
