import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
import {chromium,devices} from "playwright";
const origin=process.env.HEALTH_TEST_ORIGIN||"https://times-health.anchit-tandon.com";
const routes=["/","/times-health","/mobile","/explore","/membership","/case-study","/deck","/get","/install","/download","/ios","/android",...["yoga","run","diagnostics","checkups","consultations","parwah","nutrition","recovery","loosenup","play","pharmacy","coverage","lifeengine","run/bengaluru","run/mumbai","run/delhi","yoga/daily-asana","yoga/pranayama","yoga/mobility","yoga/nutrition","yoga/meditation"].map(x=>"/times-health/"+x)];
const profiles=[["desktop",{viewport:{width:1440,height:1000}}],["narrow-desktop",{viewport:{width:390,height:844}}],["iPhone-web",devices["iPhone 13"]],["Android-web",devices["Pixel 7"]],["iPad",devices["iPad Pro 11"]],["iPhone-native",{...devices["iPhone 13"],userAgent:devices["iPhone 13"].userAgent+" TimesHealthNative/1.0"}],["Android-native",{...devices["Pixel 7"],userAgent:devices["Pixel 7"].userAgent+" TimesHealthNative/1.0"}],["standalone",devices["iPhone 13"]]];
await mkdir("health-qa/acquisition",{recursive:true});
const browser=await chromium.launch();
try{
const ready=await browser.newPage();let deployed=false;
for(let i=0;i<18;i++){await ready.goto(origin+"/",{waitUntil:"domcontentloaded"}).catch(()=>{});if(await ready.locator('[data-navigation="header-v3"]').count()){deployed=true;break;}await new Promise(r=>setTimeout(r,5000))}
await ready.close();assert.ok(deployed,"Expected acquisition policy deployment not reached");
for(const [name,config] of profiles){
 const {defaultBrowserType,...settings}=config;const context=await browser.newContext({...settings,recordVideo:{dir:"health-qa/acquisition/"+name+"/video",size:{width:720,height:960}}});
 if(name.includes("native"))await context.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>/Android/.test(navigator.userAgent)?"android":"ios"}});
 if(name==="standalone")await context.addInitScript(()=>Object.defineProperty(navigator,"standalone",{value:true}));
 const page=await context.newPage();const loaded=[];page.on("request",r=>loaded.push(r.url()));
 for(const path of routes){const r=await page.goto(origin+path,{waitUntil:"domcontentloaded"});assert.equal(r?.status(),200,name+" "+path);
 await page.locator("h1").first().waitFor();await page.waitForTimeout(120);
 const found=await page.locator('[data-acquisition-promotion],[data-install-top-cta],a[href="/get"],a[href="/install"],a[href^="/download/times-health"],a[href*="apps.apple.com"],a[href*="play.google.com/store"],svg[aria-label*="QR code"]').count();
 assert.equal(found,0,name+" "+path+" acquisition promotion");
 assert.doesNotMatch(await page.locator("body").innerText(),/Get Times Health\+ on your phone|Scan with your phone|Install on iPhone|Download for Android/i);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),name+" "+path+" overflow");
 if(["/","/times-health/yoga","/times-health/run","/times-health/loosenup","/explore","/get"].includes(path))await page.screenshot({path:"health-qa/acquisition/"+name+"/"+(path==="/"?"home":path.replaceAll("/","-"))+".png",fullPage:true});
 if(!["/case-study","/deck"].includes(path)){const header=page.locator('[data-navigation="header-v3"]');assert.equal(await header.count(),1);assert.equal(await page.locator('nav[aria-label="Mobile navigation"] a').count(),4);assert.ok(await header.evaluate(el=>el.scrollWidth<=el.clientWidth+1),name+" header overflow");}
 if(path==="/"){assert.equal(await page.locator("[data-daily-hub]").count(),1);const menu=page.getByRole("button",{name:"Open service menu"});await menu.click();const panel=page.locator("#health-service-menu");await panel.waitFor();assert.equal(await panel.locator("section a").count(),13);assert.equal(await menu.getAttribute("aria-expanded"),"true");await page.screenshot({path:"health-qa/acquisition/"+name+"/service-menu.png",fullPage:false});await page.keyboard.press("Escape");assert.equal(await panel.count(),0);await menu.click();await panel.getByRole("link",{name:"Parwah · Family health",exact:true}).click();await page.waitForURL("**/times-health/parwah");assert.equal(await page.locator("#health-service-menu").count(),0);await page.locator('[data-navigation="header-v3"]').getByRole("link",{name:"My Wellbeing",exact:true}).click();await page.waitForURL("**/times-health#my-wellbeing");await page.locator("#my-wellbeing").waitFor();assert.equal(await page.locator("[data-daily-hub]").count(),1);}
 }
 assert.ok(!loaded.some(u=>/healthOrbit|HealthOrbit|times-health\.mobileconfig|times-health-preview\.apk|times-health-unsigned\.ipa/i.test(u)),"Unexpected acquisition asset "+name);
 await context.close();console.log("PASS "+name+" "+routes.length+" routes");
}
}finally{await browser.close()}
