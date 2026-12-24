'use strict';
const assert=require('node:assert/strict');
module.exports={name:"export-reading-notes",run:async(page,downloadFile)=>{
await page.locator('#save').click();await page.locator('#search').fill('nonexistent');assert.equal(await page.locator('#summary').textContent(),'0/1 ENTRIES');assert.equal(JSON.parse(await downloadFile('Export entries',"reading-notes.json"))[0].note,"Puzzle notebook reflection");
}};
