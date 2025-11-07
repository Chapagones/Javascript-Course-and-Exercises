import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
import {isWeekend as isSatSun} from './exercise-15b.js'

const date = dayjs();
function formatDate(date){
    return date.format('MMMM D');
}

const fiveDays = date.add(5, 'day');
console.log(formatDate(fiveDays));

const aMonth = date.add(1, 'month');
console.log(formatDate(aMonth));

const lastMonth = date.subtract(1, 'month');
console.log(formatDate(lastMonth));

console.log(date.format('dddd'));

console.log(isSatSun(fiveDays));