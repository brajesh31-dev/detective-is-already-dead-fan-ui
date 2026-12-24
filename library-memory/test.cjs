'use strict';
const assert=require('node:assert/strict');
module.exports={name:"library-memory",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Card 1',exact:true}).press('Enter');await page.getByRole('button',{name:'Card 6',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 PAIRS · 1 MOVES');
}};
