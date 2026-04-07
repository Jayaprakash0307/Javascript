// date_objects = objects that contain values that represents date and time .These date objects can be changed and formatted
//example:
//const date = new Date("2025-10-29T09:05:20Z");
//console.log(date);
const date1= new Date();
const year = date1.getFullYear();
date1.setFullYear(2026);
console.log(date1);