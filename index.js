"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const myName = 'Kunnikar';
console.log(`Hi my name is ${myName}`);
let age = 48;
let job = 'Student';
let isFantastic = true;
console.log(`Hi I'm ${age} years old and I'm a ${job} It's ${isFantastic} that I feel fantastic today!`);
let faveriteFoods = ['Peking duk', 'Sushi', 'Pad Thai'];
console.log(faveriteFoods);
console.log(`One of my faverite food is ${faveriteFoods[0]}`);
let luckyNumber = [1, 9, 13, 99];
console.log(luckyNumber);
console.log(`My lucky number is ${luckyNumber[1]}`);
const addValues = (a, b) => {
    return a + b;
};
console.log(addValues('Kunnikar', ' Boonbunlu'));
const addNumbers = (num1, num2) => {
    return num1 + num2;
};
console.log(`Sum : ${addNumbers(40, 9)}`);
const Car = {
    id: 1,
    model: 'Mercedes',
    year: 2025,
    colour(gradient) {
        console.log(gradient);
    },
};
console.log(Car.model);
Car.colour('Pink');
const password = (code) => {
    console.log('Password: ' + code);
};
password('1234');
const ClientData = (client) => {
    console.log('Name: ' +
        client.name +
        '\nemail: ' +
        client.email +
        '\nCustomer number: ' +
        client.customerNumber);
};
ClientData({
    name: 'Kunnikar',
    age: 48,
    customerNumber: 9,
    email: 'kunnikar@gmail.com',
});
// enum
var LoginError;
(function (LoginError) {
    LoginError["Unauthorized"] = "unauthorized";
    LoginError["MissingCredentials"] = "missingcredentials";
    LoginError["InternalError"] = "internalerror";
})(LoginError || (LoginError = {}));
const PrintErrMessage = (error) => {
    if (error == LoginError.Unauthorized) {
        console.log('You are not Authorized');
    }
    else if (error === LoginError.MissingCredentials) {
        console.log('You are missing some credentials');
    }
};
PrintErrMessage(LoginError.MissingCredentials);
// Gennetic
const convertToArray = (input) => {
    return input;
};
console.log(convertToArray('Hello Kae'));
// Array Genetic
const arr = [1, 9, 13, 99];
const getIndexofArrayItem = (array, arrayItem) => {
    console.log(array.findIndex((item) => item === arrayItem));
};
getIndexofArrayItem(arr, 99);
//# sourceMappingURL=index.js.map