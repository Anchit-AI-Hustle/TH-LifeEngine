import assert from "node:assert/strict";
import {compatiblePlatform,releaseFor,verifiedReleases,acquisitionAvailable} from "../app/times-health/[[...section]]/acquisitionPolicy.ts";
const ios={ua:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",touchPoints:5,coarse:true,mobileLayout:true,standalone:false,native:false,dismissed:false,active:false,section:"home",hash:"",visible:true};
const android={...ios,ua:"Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36"};
// Synthetic examples only, never imported by the application or presented as real listings.
const fixtures={ios:{platform:"ios",url:"https://apps.apple.com/in/app/example/id123456789",reviewedOn:"2026-12-05",publisher:"Test fixture",official:true},android:{platform:"android",url:"https://play.google.com/store/apps/details?id=com.example.test",reviewedOn:"2026-12-05",publisher:"Test fixture",official:true}};
assert.equal(acquisitionAvailable,false);assert.deepEqual(verifiedReleases,{});
assert.equal(releaseFor(ios),null);assert.equal(releaseFor(android),null);
assert.equal(compatiblePlatform(ios),"ios");assert.equal(compatiblePlatform(android),"android");
assert.equal(releaseFor(ios,fixtures),fixtures.ios);assert.equal(releaseFor(android,fixtures),fixtures.android);
const cases=[["desktop",{ua:"Mozilla/5.0 Macintosh Chrome/130.0.0.0",touchPoints:0,coarse:false,mobileLayout:false}],["narrow desktop",{coarse:false,touchPoints:0}],["desktop-sized mobile",{mobileLayout:false}],["iPad",{ua:ios.ua.replace("iPhone","iPad")}],["Android tablet",{ua:android.ua.replace(" Mobile","")}],["iOS WebView",{ua:ios.ua.replace("Version/18.0 Mobile/15E148 Safari/604.1","Mobile/15E148")}],["Android WebView",{ua:android.ua.replace("Pixel 8)","Pixel 8; wv)")}],["native marker",{ua:ios.ua+" TimesHealthNative/1.0"}],["native bridge",{native:true}],["standalone",{standalone:true}],["dismissed",{dismissed:true}],["active activity",{active:true}],["workout deep link",{hash:"#workout"}],["hidden tab",{visible:false}],["guided wellbeing",{section:"loosenup",active:true}],["deck",{section:"deck"}],["install route",{section:"get"}]];
for(const [label,override] of cases)assert.equal(releaseFor({...ios,...override},fixtures),null,label);
for(const url of ["http://apps.apple.com/app/id123","https://example.com/app/id123","https://apps.apple.com.evil.example/app/id123","https://apps.apple.com/app/no-id","https://user:pass@apps.apple.com/app/id123"])assert.equal(releaseFor(ios,{ios:{...fixtures.ios,url}}),null,url);
assert.equal(releaseFor(android,{android:{...fixtures.android,url:"https://play.google.com/store/apps/details?id=invalid"}}),null);
assert.equal(releaseFor(ios,{ios:{...fixtures.ios,official:false}}),null);
console.log("Acquisition policy: all "+(cases.length+13)+" eligibility and destination checks passed");
