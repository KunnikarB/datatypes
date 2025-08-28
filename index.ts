const myName: string = 'Kunnikar';

console.log(`Hi my name is ${myName}`);

let age: number = 48;
let job: string = 'Student';
let isFantastic: boolean = true;

console.log(
  `Hi I'm ${age} years old and I'm a ${job} It's ${isFantastic} that I feel fantastic today!`
);

let faveriteFoods: string[] = ['Peking duk', 'Sushi', 'Pad Thai'];

console.log(faveriteFoods);
console.log(`One of my faverite food is ${faveriteFoods[0]}`);

let luckyNumber: number[] = [1, 9, 13, 99];

console.log(luckyNumber);
console.log(`My lucky number is ${luckyNumber[1]}`);

const addValues = (a: string, b: string): string => {
  return a + b;
};

console.log(addValues('Kunnikar', ' Boonbunlu'));

const addNumbers = (num1: number, num2: number): number => {
  return num1 + num2;
};

console.log(`Sum : ${addNumbers(40, 9)}`);

// Object
interface CarInterface {
  id: number;
  model: string;
  year?: number;
  colour(gradient: string): void;
}
const Car: CarInterface = {
  id: 1,
  model: 'Mercedes',
  year: 2025,
  colour(gradient) {
    console.log(gradient);
  },
};

console.log(Car.model);

Car.colour('Pink');

// Use type
type PasswordFieldType = number | string;

const password = (code: PasswordFieldType) => {
  console.log('Password: ' + code);
};

password('1234');

// Function
interface Person {
  name: string;
  age: number;
}

interface Customer {
  customerNumber: number;
  email: string;
}

type Client = Person & Customer;

const ClientData = (client: Client): void => {
  console.log(
    'Name: ' +
      client.name +
      '\nemail: ' +
      client.email +
      '\nCustomer number: ' +
      client.customerNumber
  );
};

ClientData({
  name: 'Kunnikar',
  age: 48,
  customerNumber: 9,
  email: 'kunnikar@gmail.com',
});

// enum
enum LoginError {
  Unauthorized = 'unauthorized',
  MissingCredentials = 'missingcredentials',
  InternalError = 'internalerror',
}
const PrintErrMessage = (error: LoginError) => {
  if (error == LoginError.Unauthorized) {
    console.log('You are not Authorized');
  } else if (error === LoginError.MissingCredentials) {
    console.log('You are missing some credentials');
  }
};

PrintErrMessage(LoginError.MissingCredentials);

// Gennetic
const convertToArray = <T>(input: T): T => {
  return input;
};

console.log(convertToArray('Hello Kae'));

// Array Genetic
const arr = [1, 9, 13, 99];

const getIndexofArrayItem = <T>(array: T[], arrayItem: T) => {
  console.log(array.findIndex((item) => item === arrayItem));
};

getIndexofArrayItem(arr, 99);


