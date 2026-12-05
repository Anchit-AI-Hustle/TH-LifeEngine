import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium,devices} from "playwright";
const origin=process.env.HEALTH_TEST_ORIGIN||"https://times-health.anchit-tandon.com";
const browser=await chromium.launch({headless:true});
await mkdir("health-qa",{recursive:true});
const routes=["/","/explore","/get","/install","/times-health/yoga","/times-health/run","/times-health/diagnostics","/times-health/checkups","/times-health/consultations","/times-health/parwah","/times-health/nutrition","/times-health/recovery","/times-health/loosenup","/times-health/play","/times-health/pharmacy","/times-health/coverage","/times-health/lifeengine"];
try {
 // Wait for the exact new homepage; a push can precede Vercel alias propagation.
 const ready=await browser.newPage();
 let deployed=false;
 for(let attempt=0;attempt<12;attempt++){
   try{await ready.goto(origin+"/",{waitUntil:"domcontentloaded",timeout:15000});if(await ready.getByRole("heading",{name:/Make health a part/}).count()){deployed=true;break;}}catch{}
   await new Promise(r=>setTimeout(r,5000));
 }
 await ready.close();assert.ok(deployed,"Expected public consumer homepage not reached; inspect protection and deployment");
 for(const [name,settings] of [["mobile",devices["iPhone 13"]],["desktop",{viewport:{width:1440,height:1000}}]]){
  const context=await browser.newContext({...settings,acceptDownloads:true});const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
  for(const path of routes){
   const r=await page.goto(origin+path,{waitUntil:"domcontentloaded"});assert.equal(r?.status(),200,path+" status");
   await page.locator("h1").first().waitFor();await page.waitForFunction(()=>document.title.includes("Times Health+"));assert.ok((await page.title()).includes("Times Health+"),path+" page identity");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),path+" horizontal overflow");
   await page.screenshot({path:"health-qa/"+name+"-"+(path.replaceAll("/","-")||"home")+".png",fullPage:true});
  }
  await page.goto(origin+"/");await page.locator("img").first().waitFor();const photo=page.locator("img").first();await photo.scrollIntoViewIfNeeded();await page.waitForFunction(()=>{const img=document.querySelector("img");return !!img&&img.complete&&img.naturalWidth>0;},{},{timeout:15000});const search=page.getByRole("searchbox",{name:"Search health and wellness services"});await search.fill("blood test");await page.getByRole("region",{name:"Search results"}).getByText("Blood tests & diagnostics",{exact:true}).waitFor();await search.fill("no-such-service-zz");await page.getByText("No matching services.",{exact:false}).waitFor();
  await page.goto(origin+"/explore");await page.getByRole("heading",{name:"Explore all services"}).waitFor();await page.getByText("13 of 13 services").waitFor();await page.getByRole("searchbox",{name:"Search all features"}).fill("caregiver");await page.getByRole("heading",{name:"Parwah · Family health"}).waitFor();await page.getByRole("heading",{name:"LoosenUp · Mental wellbeing"}).waitFor();await page.goto(origin+"/times-health/parwah");await page.getByRole("button",{name:"Parent",exact:true}).click();await page.getByRole("checkbox",{name:"Arrange a doctor visit"}).check();await page.getByRole("button",{name:"Save my care checklist (1)"}).waitFor();await page.goto(origin+"/times-health/loosenup");await page.getByRole("button",{name:/As a caregiver/}).click();await page.getByRole("button",{name:"Start two-minute break"}).click();await page.getByRole("button",{name:"Pause",exact:true}).waitFor();await page.getByRole("button",{name:"Pause",exact:true}).click();await page.getByRole("button",{name:"Resume",exact:true}).waitFor();await page.goto(origin+"/times-health/run");await page.getByLabel("Distance",{exact:true}).selectOption("10");await page.getByLabel("Hours",{exact:true}).fill("1");await page.getByLabel("Minutes",{exact:true}).fill("0");await page.getByText("6:00",{exact:false}).first().waitFor();
  await page.locator('input[type="checkbox"]').first().check();await page.getByText("1 of 5 ready").waitFor();const dl=page.waitForEvent("download");await page.getByRole("button",{name:"Save checklist"}).click();assert.ok((await dl).suggestedFilename().endsWith(".txt"));
  await page.goto(origin+"/get");await page.getByRole("link",{name:"Install on iPhone"}).waitFor();const profile=await page.request.get(origin+"/times-health.mobileconfig");assert.equal(profile.status(),200);assert.match(profile.headers()["content-type"],/application\/x-apple-aspen-config/);const xml=await profile.text();assert.match(xml,/com\.apple\.webClip\.managed/);assert.doesNotMatch(xml,/com\.apple\.mdm|com\.apple\.vpn|com\.apple\.security\.root/);
  assert.equal((await page.request.get(origin+"/api/v1/plans")).status(),404);assert.deepEqual(errors,[]);await context.close();
 }
}finally{await browser.close()}
console.log("Consumer web QA passed");
