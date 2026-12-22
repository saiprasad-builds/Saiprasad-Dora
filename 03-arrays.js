
const programmingLanguages = [
    "JavaScript",
    "Java",
    "Python",
    "C++",
    "C"
];

console.log("My programming languages:");

programmingLanguages.forEach((language, index) => {
    console.log(`${index + 1}. ${language}`);
});

console.log("Total languages:", programmingLanguages.length);
