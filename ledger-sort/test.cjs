'use strict';
const assert=require('node:assert/strict');
module.exports={name:"ledger-sort",run:async(page,downloadFile)=>{
await page.locator('#sort').selectOption({value:'2'});assert.match(await page.locator('#ledger .card').first().textContent(),/Tea cards/);await page.locator('#reverse').check();assert.match(await page.locator('#ledger .card').first().textContent(),/Folio cards/);
}};
