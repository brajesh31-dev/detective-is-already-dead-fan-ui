'use strict';
const assert=require('node:assert/strict');
module.exports={name:"tile-mosaic",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Tile 1 empty'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'2/16 TILES');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0/16 TILES');
}};
