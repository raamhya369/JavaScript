let firstname="Jane"
let lastname="Doe"
let birthyear=1990
let isLoggedIn= true

function createUserProfile (userBirthYear,UserName){
    const age = 2025 - userBirthYear;
    const profileSummary= (`welcome ${UserName}! you are ${age} years old`);
    //let userAge = 2025 - userBirthYear;
    return profileSummary;
}
let fullname = firstname + " " + lastname;
let userMessage = createUserProfile(birthyear, fullname);
console.log(userMessage);

console.log(isLoggedIn ? "Status:online": "Status:offline")