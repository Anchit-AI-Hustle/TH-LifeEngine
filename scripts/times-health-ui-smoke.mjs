import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium,devices} from "playwright";
const origin=process.env.HEALTH_TEST_ORIGIN||"https://times-health.anchit-tandon.com";
const browser=await chromium.launch({headless:true});
await mkdir("health-qa",{recursive:true});
const routes=["/","/mobile","/explore","/get","/install","/ios","/android","/download","/membership","/times-health/yoga","/times-health/run","/times-health/run/bengaluru","/times-health/run/mumbai","/times-health/run/delhi","/times-health/yoga/daily-asana","/times-health/yoga/pranayama","/times-health/yoga/mobility","/times-health/yoga/nutrition","/times-health/yoga/meditation","/times-health/diagnostics","/times-health/checkups","/times-health/consultations","/times-health/parwah","/times-health/nutrition","/times-health/recovery","/times-health/loosenup","/times-health/play","/times-health/pharmacy","/times-health/coverage","/times-health/lifeengine"];
try {
 // Wait for the exact new homepage; a push can precede Vercel alias propagation.
 const ready=await browser.newPage();
 let deployed=false;
 for(let attempt=0;attempt<12;attempt++){
   try{await ready.goto(origin+"/",{waitUntil:"domcontentloaded",timeout:15000});if(await ready.locator("[data-health-screen]").count()&&await ready.getByText("20 December 2026",{exact:true}).count()){deployed=true;break;}}catch{}
   await new Promise(r=>setTimeout(r,5000));
 }
 await ready.close();assert.ok(deployed,"Expected public consumer homepage not reached; inspect protection and deployment");
 for(const [name,settings] of [["small-mobile",{viewport:{width:320,height:740},isMobile:true,hasTouch:true}],["mobile",devices["iPhone 13"]],["tablet",{viewport:{width:768,height:1024},hasTouch:true}],["laptop",{viewport:{width:1024,height:768}}],["desktop",{viewport:{width:1440,height:1000}}]]){
  const context=await browser.newContext({...settings,acceptDownloads:true});const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
  for(const path of routes){
   const r=await page.goto(origin+path,{waitUntil:"domcontentloaded"});assert.equal(r?.status(),200,path+" status");
   await page.locator("h1").first().waitFor();await page.waitForFunction(()=>document.title.includes("Times Health+"));assert.ok((await page.title()).includes("Times Health+"),path+" page identity");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),path+" horizontal overflow");
   await page.evaluate(async()=>{await document.fonts.ready;const animations=document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity);await Promise.allSettled(animations.map(a=>a.finished));});
   const layout=await page.evaluate(()=>{
     const issues=[];const visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=="hidden";
     for(const grid of document.querySelectorAll("[data-layout]")){
       const cards=Array.from(grid.children).filter(visible);const rows=new Map();
       for(const card of cards){const b=card.getBoundingClientRect();const key=Math.round(b.top);const row=rows.get(key)||[];row.push(b);rows.set(key,row);
        if(b.width<=0||b.left< -2||b.right>innerWidth+2)issues.push("card outside viewport "+grid.getAttribute("data-layout"));
        if(card.scrollWidth>card.clientWidth+3)issues.push("card overflow "+grid.getAttribute("data-layout"));
       }
       for(const row of rows.values())if(row.length>1&&Math.max(...row.map(b=>b.height))-Math.min(...row.map(b=>b.height))>3)issues.push("unequal row height "+grid.getAttribute("data-layout"));
     }
     for(const box of document.querySelectorAll("[data-media-kind]")){
       const r=box.getBoundingClientRect();if(r.width<=0||r.height<=0)issues.push("zero-sized image frame");
       const img=box.querySelector("img");if(img){const b=img.getBoundingClientRect();if(Math.abs(b.width-r.width)>2||Math.abs(b.height-r.height)>2)issues.push("image frame mismatch");if(!["cover","contain"].includes(getComputedStyle(img).objectFit))issues.push("image fit invalid");}
     }
     for(const el of document.querySelectorAll("main button,main input:not([type=checkbox]),main select"))if(visible(el)&&el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height<39)issues.push("undersized control "+(el.getAttribute("aria-label")||el.textContent||el.tagName).slice(0,45));
     return issues;
   });
   await page.screenshot({path:"health-qa/"+name+"-"+(path.replaceAll("/","-")||"home")+".png",fullPage:true});
   assert.deepEqual(layout,[],name+" "+path+" geometry");
   console.log("PASS",name,path);
  }
  if(name==="mobile"||name==="desktop"){
  await page.goto(origin+"/");await page.locator("[data-motion=entered]").first().waitFor();await page.emulateMedia({reducedMotion:"reduce"});await page.waitForFunction(()=>!document.querySelector("[data-motion=entered]"));assert.equal(await page.locator("[data-health-screen]").evaluate(el=>el.getAnimations({subtree:true}).length),0,"Reduced-motion removes active page animations");await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto(origin+"/");for(const photo of await page.locator("[data-media-kind]").all()){await photo.scrollIntoViewIfNeeded();await photo.locator("img").waitFor();await photo.locator("img").evaluate(async img=>{await img.decode();if(!img.naturalWidth)throw new Error("Image failed to decode: "+img.src);});}const search=page.getByRole("searchbox",{name:"Search health and wellness services"});await search.fill("blood test");await page.getByRole("region",{name:"Search results"}).getByText("Blood tests & diagnostics",{exact:true}).waitFor();await search.fill("no-such-service-zz");await page.getByText("No matching services.",{exact:false}).waitFor();
  await page.goto(origin+"/explore");await page.getByRole("heading",{name:"Explore all services"}).waitFor();assert.equal(await page.locator("[data-service-art]").count(),11,"All non-flagship service illustrations present");await page.getByText("13 of 13 services").waitFor();await page.getByRole("searchbox",{name:"Search all features"}).fill("bubble pop");await page.getByRole("heading",{name:"LoosenUp · Mental wellbeing"}).waitFor();await page.getByText("1 of 13 services").waitFor();await page.getByRole("searchbox",{name:"Search all features"}).fill("caregiver");await page.getByRole("heading",{name:"Parwah · Family health"}).waitFor();await page.getByRole("heading",{name:"LoosenUp · Mental wellbeing"}).waitFor();await page.goto(origin+"/times-health/parwah");await page.getByRole("button",{name:"Parent",exact:true}).click();await page.getByRole("checkbox",{name:"Arrange a doctor visit"}).check();await page.getByRole("button",{name:"Save my care checklist (1)"}).waitFor();await page.goto(origin+"/times-health/loosenup");await page.locator("[data-service-art=loosenup]").waitFor();assert.equal(await page.getByRole("link",{name:"Play original"}).count(),18,"All 18 source games discoverable");const gameLinks=await page.getByRole("link",{name:"Play original"}).evaluateAll(links=>links.map(a=>a.getAttribute("href")));assert.equal(new Set(gameLinks).size,18);assert.ok(gameLinks.every(h=>h.startsWith("https://loosenup.anchit-tandon.com/?go=game%3A")));await page.locator("article").filter({has:page.getByRole("heading",{name:"Bubble Pop",exact:true})}).getByRole("button",{name:"Quick play"}).click();const player=page.locator("[data-game-player=pop]");await player.waitFor();for(let i=1;i<=30;i++)await player.getByRole("button",{name:"Bubble "+i,exact:true}).click();await player.getByRole("status").waitFor();await player.getByRole("button",{name:"Play again"}).click();assert.equal(await player.getByRole("button",{name:/^Bubble /}).count(),30);await page.getByRole("button",{name:/As a caregiver/}).click();await page.getByRole("button",{name:"Start two-minute break"}).click();await page.getByRole("button",{name:"Pause",exact:true}).waitFor();await page.locator("[data-session-state=running]").waitFor();await page.waitForFunction(()=>{const el=document.querySelector("[data-session-state=running] [stroke-dashoffset]");return !!el&&Number(el.getAttribute("stroke-dashoffset"))<120;});await page.getByRole("button",{name:"Pause",exact:true}).click();await page.getByRole("button",{name:"Resume",exact:true}).waitFor();await page.goto(origin+"/");for(const [city,date] of [["bengaluru","20 December 2026"],["mumbai","14 February 2027"],["delhi","28 March 2027"]]){const card=page.locator(`[data-layout=races] a[href="/times-health/run/${city}"]`);assert.equal(await card.count(),1,city+" native card");await card.getByText(date,{exact:true}).waitFor();assert.ok((await card.textContent()).includes("3K · 5K · 10K · 21K"));await page.goto(origin+"/times-health/run/"+city);await page.getByRole("heading",{level:1}).waitFor();await page.getByText(date,{exact:false}).first().waitFor();await page.getByRole("button",{name:"5K",exact:true}).click();assert.equal(await page.getByRole("button",{name:"5K",exact:true}).getAttribute("aria-pressed"),"true");const file=page.waitForEvent("download");await page.getByRole("button",{name:"Add race to my calendar"}).click();assert.ok((await file).suggestedFilename().endsWith(".ics"));assert.ok((await page.getByRole("link",{name:"Continue to official registration"}).getAttribute("href")).includes("/"+city+"/"));await page.goto(origin+"/");}await page.goto(origin+"/times-health/yoga");assert.equal(await page.locator("#yoga-programmes [data-layout=tool-programmes] > a").count(),5);await page.goto(origin+"/times-health/run");await page.getByLabel("Distance",{exact:true}).selectOption("10");await page.getByLabel("Hours",{exact:true}).fill("1");await page.getByLabel("Minutes",{exact:true}).fill("0");await page.getByText("6:00",{exact:false}).first().waitFor();
  await page.locator('input[type="checkbox"]').first().check();await page.getByText("1 of 5 ready").waitFor();const dl=page.waitForEvent("download");await page.getByRole("button",{name:"Save checklist"}).click();assert.ok((await dl).suggestedFilename().endsWith(".txt"));
  await page.goto(origin+"/get");await page.getByRole("link",{name:"Install on iPhone"}).waitFor();const profile=await page.request.get(origin+"/times-health.mobileconfig");assert.equal(profile.status(),200);assert.match(profile.headers()["content-type"],/application\/x-apple-aspen-config/);const xml=await profile.text();assert.match(xml,/com\.apple\.webClip\.managed/);assert.doesNotMatch(xml,/com\.apple\.mdm|com\.apple\.vpn|com\.apple\.security\.root/);
  assert.equal((await page.request.get(origin+"/api/v1/plans")).status(),404);}assert.deepEqual(errors,[]);await context.close();
 }
}finally{await browser.close()}
console.log("Consumer web QA passed");
