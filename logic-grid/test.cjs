'use strict';
const assert=require('node:assert/strict');
module.exports={name:"logic-grid",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Cell 1 unknown'}).press('Enter');await page.getByRole('button',{name:'Cell 1 yes'}).click();assert.equal(await page.getByRole('button',{name:'Cell 1 no'}).count(),1);await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/9 MARKED');
}};
