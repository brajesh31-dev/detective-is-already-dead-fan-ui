'use strict';
const assert=require('node:assert/strict');
module.exports={name:"archive-tag-labels",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1 TAGS');assert.deepEqual(JSON.parse(await downloadFile('Export tags','archive-tags.json')),['Tea']);
}};
