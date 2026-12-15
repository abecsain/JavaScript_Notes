"use strict";
// Dates

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);

// let myCreatedDate = new Date(2023, 0, 23)
// let myCreatedDate = new Date(2023, 0, 23, 5, 3)
// let myCreatedDate = new Date("2023-01-14")
let myCreatedDate = new Date("01-14-2023")
// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time `

newDate.toLocaleString('default', {
    weekday: "long",
    
})

// // 1. Get current date and time in the system time zone
// const now = Temporal.Now.zonedDateTimeISO();
// console.log(now.toString()); 
// // e.g. "2026-12-15T11:00:00+05:30[Asia/Kolkata]"

// // 2. Date arithmetic (immutable & DST-safe)
// const today = Temporal.PlainDate.from({ year: 2026, month: 12, day: 15 });
// const nextWeek = today.add({ days: 7 });
// console.log(nextWeek.toString()); // "2026-12-22"

// // 3. Convert between time zones
// const meetingIST = Temporal.ZonedDateTime.from("2026-12-20T18:00:00[Asia/Kolkata]");
// const meetingNY = meetingIST.withTimeZone("America/New_York");
// console.log(meetingNY.toString()); // "2026-12-20T07:30:00-05:00[America/New_York]"   // Upcoming Update In ECMAScript 2026 . 
