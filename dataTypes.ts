let age: number = 48;
let name: string = 'Kunnikar'
let isStudent: boolean = true;

age = 28;

// Function
function add(a:number, b:number):number {
  return a + b;
}

console.log(add(3, 4));

const greet = (firstName: string): string => {
  return `Hello ${firstName}`;
}

console.log(greet('Kunnikar'));


let ages: any = [1, '9', true, 99];
let names: string[] = ['Kunniakr', 'Thomas', 'Frank', 'Bruno'];

function toUppercase (a: string, b?: boolean) {
  return b ? a.toUpperCase() : a;
}

console.log(toUppercase('Hi Kae', true));

const nums: number[] = [2, 5, 8];
nums.push(13);
console.log(nums);

const doubled: number[] = nums.map(n => n * 2);
console.log(doubled);

const even: number[] = nums.filter(n => n % 2 === 0);
console.log(even);

// Object
interface Contact {
  email: string;
  phone?: string;
}
interface User {
  id: number;
  firstName: string;
  age: number;
  contact: Contact;
  role: string;
}

const users: User = {
  id: 1,
  firstName: 'Kunnikar',
  age: 48,
  contact: {
    email: 'kunnikarboon@gmail.com'
  },
  role: 'admin'
};

console.log(users.contact.email);


interface Product {
  id: number;
  name: string;
  price: number;
  tags: string[];
}

const products: Product[] = [
  { id: 1, name: 'Laptop', price: 12000, tags: ['work', 'power'] },
  { id: 2, name: 'Mouse', price: 250, tags: ['accessory'] },
  { id: 3, name: 'Keyboard', price: 750, tags: ['accessory', 'work'] }
];

const expensiveProducts = products.filter(p => p.price > 300).map(p => p.name);
console.log(expensiveProducts);
