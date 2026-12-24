'use strict';
const assert=require('node:assert/strict');
module.exports={name:"archive-summary-booklet",run:async(page,downloadFile)=>{
assert.equal(await page.locator('#booklet').textContent(),'4 signatures');await page.locator('#pages').fill('24');assert.equal(await page.locator('#blanks').textContent(),'0 blank pages');
}};
