
const developer = {
    name: "E Sai Prasad Dora",
    course: "B.Tech Computer Science",
    interest: "Cyber Security and Web Development"
};

console.log("Hello, GitHub!");

console.log("Developer:", developer.name);
console.log("Course:", developer.course);
console.log("Interests:", developer.interest);

function introduce(name) {
    return `Welcome to my JavaScript journey, ${name}!`;
}

console.log(introduce(developer.name));
