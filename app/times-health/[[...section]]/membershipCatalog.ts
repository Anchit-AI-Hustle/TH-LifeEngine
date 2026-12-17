// Historical public benchmark, NOT live checkout inventory.
export const yogaMembership={monthly:499,annual:2999,currency:"INR",status:"historical-reference",source:"https://economictimes.indiatimes.com/magazines/panache/time-health-a-product-that-goes-beyond-monetization-a-product-that-builds-a-culture-that-celebrates-wellness-that-is-easily-accessible/articleshow/121972509.cms",checkout:"https://timeshealthplus.com/TH/plans",benefits:["Expert-led daily online yoga","Guided pranayama and meditation","Mobility and joint-health programmes","Nutrition and mindful-eating sessions","Yogic meditation masterclass"]} as const;
export const annualComparison=yogaMembership.monthly*12;
export const annualSaving=annualComparison-yogaMembership.annual;
export const annualSavingPercent=Math.floor(annualSaving/annualComparison*100);
export const inr=(n:number)=>"₹"+new Intl.NumberFormat("en-IN",{maximumFractionDigits:0}).format(n);
