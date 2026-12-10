// Official-source snapshot, verified 2026-12-05. Keep one source of truth for all cards and detail screens.
export const sourceVerifiedOn="2026-12-05";
export const raceSource="https://timeshealthplus.com/times-events/marathon";
export const yogaSource="https://timeshealthplus.com/TH/plans";
export const dietSource="https://timeshealthplus.com/TH/diet-plans";
export const raceEditions=[
 {slug:"bengaluru",city:"Bengaluru",year:2026,date:"2026-12-20",categories:["3K","5K","10K","21K"],source:raceSource+"/bengaluru/2026"},
 {slug:"mumbai",city:"Mumbai",year:2027,date:"2027-02-14",categories:["3K","5K","10K","21K"],source:raceSource+"/mumbai/2027"},
 {slug:"delhi",city:"Delhi",year:2027,date:"2027-03-28",categories:["3K","5K","10K","21K"],source:raceSource+"/delhi/2027"}
] as const;
export const pastRaces=[
 {slug:"hyderabad",city:"Hyderabad",year:2026,date:"2026-10-25",source:"https://m.economictimes.com/news/india/times-internet-half-marathon-hyderabad-celebrating-a-successful-race-and-the-people-behind-it/articleshow/135354745.cms"},
 {slug:"delhi-2026",city:"Delhi",year:2026,date:"2026-03-29",source:raceSource+"/delhi/2026"}
] as const;
export function raceDate(date:string){return new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kolkata"}).format(new Date(date+"T00:00:00+05:30"))}
export function upcomingRaces(now=new Date()){const today=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"Asia/Kolkata"}).format(now);return raceEditions.filter(r=>r.date>=today)}
export const yogaImage=(id:number)=>"https://static.toiimg.com/photo/imgsize-12345%2Cmsid-"+id+"/"+id+".jpg";
export const runPhoto={url:"https://static.toiimg.com/thumb/msid-130642893%2Cimgsize-838452%2Cwidth-400%2Cheight-225%2Cresizemode-4/left-to-right-shivpratap-prajapati-shubham-kumar-and-anil-jindal.jpg",source:"https://timesofindia.indiatimes.com/india/experience-meets-performance-in-3039-age-group-10k-mens-category/articleshow/130642868.cms",caption:"Delhi 2026 · 10K race highlights"};
export const yogaPrograms=[
 {slug:"daily-asana",name:"Daily Yoga Asana Sessions",teacher:"Apurva & Shynee",description:"Daily guided asana practice focused on flexibility and strength.",image:yogaImage(121644504),source:yogaSource},
 {slug:"pranayama",name:"Weekly Pranayama & Meditation",teacher:"The Yoga Institute",description:"Guided breathwork and meditation.",image:yogaImage(121644509),source:yogaSource},
 {slug:"mobility",name:"Joint Health & Mobility Bootcamp",teacher:"The Yoga Institute",description:"Guided mobility and posture practice.",image:yogaImage(121644507),source:yogaSource},
 {slug:"nutrition",name:"Holistic Nutrition & Mindful Eating for Weight Loss",teacher:"The Yoga Institute",description:"Mindful eating and sustainable habits.",image:yogaImage(121644506),source:yogaSource},
 {slug:"meditation",name:"Masterclass on Yogic Meditation & Inner Healing",teacher:"Yogacharya Surakshit Goswami",description:"Explore the official yogic meditation masterclass.",image:yogaImage(121644505),source:yogaSource}
] as const;
