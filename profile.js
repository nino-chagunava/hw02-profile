// profile.js - my profile card

const firstName = "Nino";
const city = "Batumi";
const course = "Front-End Development - 10x";

let age = 26;
let lessons = 1;
let finished = false;

lessons = lessons + 1;

console.log(`Hi, I am ${firstName}.
I am ${age} years old and I live in ${city}.
I study ${course}.
Lessons: ${lessons}
Finished: ${finished}`);

console.log(typeof firstName, typeof age, typeof finished);
