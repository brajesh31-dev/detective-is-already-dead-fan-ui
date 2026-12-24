'use strict';
const assert=require('node:assert/strict');
module.exports={name:"sequence-cards",run:async(page,downloadFile)=>{
await page.locator('#append').click();await page.locator('#append').click();assert.equal(await page.locator('#summary').textContent(),'1/4 CARDS');await page.locator('#card').selectOption('Teal');await page.locator('#append').click();assert.deepEqual(JSON.parse(await downloadFile('Export sequence','sequence-cards.json')),['Amber','Teal']);
}};
