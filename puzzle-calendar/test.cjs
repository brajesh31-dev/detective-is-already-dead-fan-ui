'use strict';
const assert=require('node:assert/strict');
module.exports={name:"puzzle-calendar",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#activity').fill('Second session');await page.locator('#add').click();assert.match(await page.locator('#status').textContent(),/overlapping/);await page.locator('#start').fill('16:00');await page.locator('#end').fill('16:30');await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'2 SESSIONS');
}};
