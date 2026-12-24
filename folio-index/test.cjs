'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-index",run:async(page,downloadFile)=>{
await page.locator('#group').selectOption("Colors");assert.equal(await page.locator('#summary').textContent(),'2 RECORDS');await page.locator('#search').fill("rose");assert.equal(await page.locator('#summary').textContent(),'1 RECORDS');
}};
