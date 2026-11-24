import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

import isSatSun from './15-exportFunc.js' 

const today = dayjs();
const fiveDayLater = today.add(5,'day')

// 15a 
console.log(fiveDayLater.format('MM DD'));

// 15b 
console.log(today.add(1,'month').format('MM DD'));

// 15c 
console.log(today.subtract(1,'month').format('MM DD'));

// 15d 
console.log(today.format('dddd'))

// 15e 


console.log(isSatSun(today))
console.log(isSatSun(today.add(5,'month')))
console.log(isSatSun(today.add(4,'day')))



