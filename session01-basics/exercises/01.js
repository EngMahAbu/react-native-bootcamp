// Exercise 1: Seconds-to-time converter
// total seconds
let totalSeconds = 9313; // 2:35:13 7200:2100:13
// remove hours
const remainingMinsAndSecs = totalSeconds % (60 * 60);
// remove minutes
const seconds = remainingMinsAndSecs % 60; 
// get minutes total
const minutes = remainingMinsAndSecs - seconds;
// get hours total
const hours = totalSeconds - minutes - seconds;
console.log(`${hours / (60 * 60)}:${minutes / 60}:${seconds}`);

// regular approach could be used with Math.floor to remove the fraction digits
