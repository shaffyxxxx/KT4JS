// 1 задание
let obj = {
  price1: 100,
  price2: 150,
  price3: 200,
  price4: 100,
  price5: 150,
};
const values = Object.values(obj);
const sum = values.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); 


// 2 задание
let array = [
  {id: 1, name: 'apple'},
  {id: 2, name: 'watermelon'},
  {id: 3, name: 'qiwi'},
  {id: 4, name: 'lemon'}
];
const newArray = array.map(item => Object.values(item));
console.log(newArray);


// 3 задание
function logString(...args) {
  console.log(args.join(' '));
}
logString("Hello", "my", "world!");


// 4 задание
function checkObj(obj) {
  return 'particle' in obj;
}
console.log(checkObj({id: 1, particle: 10})); 
console.log(checkObj({id: 2, name: "tag"}));  

// 5 задание
function generateArray(array) {
  for (let i = 0; i < array.length; i++) {
    if (typeof array[i] === 'object' && array[i] !== null && !Array.isArray(array[i])) {
      array[i] = Object.values(array[i]);
    }
  }
  return array;
}
let array = [[1], {id: 40}, [100], [300], {part: 10}];
console.log(generateArray(array));


// 6 задание
let users = [
  {id: 1, name: 'Alex', lastname: 'Wilyam', age: 20},
  {id: 2, name: 'Steven', lastname: 'King', age: 34}
];

function addUser(name, lastname, age) {
  const newId = users.length + 1;
  users.push({ id: newId, name, lastname, age });
}

function updateUser(id, name, lastname, age) {
  const index = users.findIndex(user => user.id === id);
  if (index !== -1) {
    users[index] = { id, name, lastname, age };
  }
}

function deleteUser(id) {
  users = users.filter(user => user.id !== id);
}

addUser('John', 'Doe', 25);
updateUser(1, 'Alexander', 'Williams', 21);
deleteUser(2);
console.log(users);

// 7 задание
const products = [
  { id: 1, title: 'велосипед', price: 45000, count: 3, marks: [5, 5, 5] },
  { id: 2, title: 'самокат', price: 850, count: 15, marks: [4, 3] },
  { id: 3, title: 'шлем', price: 900, count: 8, marks: [5, 4, 5, 5] },
  { id: 4, title: 'перчатки', price: 750, count: 20, marks: [3, 3, 4] },
  { id: 5, title: 'футболка', price: 1200, count: 5, marks: [5, 5] },
];

const task_1 = products.filter(p => p.count > 10);
const task_2 = products.find(p => p.price >= 800 && p.price <= 900);
const task_3 = [...products].sort((a, b) => b.price - a.price);
const task_4 = products.reduce((total, p) => total + (p.price * p.count), 0);
const task_5 = products
  .map(p => ({ ...p, marks_total: p.marks.reduce((s, m) => s + m, 0) }))
  .sort((a, b) => b.marks_total - a.marks_total);

console.log(task_1);
console.log(task_2);
console.log(task_3);
console.log(task_4);
console.log(task_5);


// 8 задание
class Email {
  constructor(email) {
    this.email = email;
  }

  get isValid() {
    const parts = this.email.split('@');
    if (parts.length !== 2) return false;
    const login = parts[0];
    const domainZone = parts[1].split('.').pop();
    if (/[*#$%^]/.test(login)) return false;
    if (domainZone.length > 3) return false;
    return true;
  }

  set setEmail(partsArray) {
    if (Array.isArray(partsArray) && partsArray.length === 3) {
      this.email = `${partsArray[0]}@${partsArray[1]}.${partsArray[2]}`;
    }
  }
}

const email1 = new Email('test@example.com');
console.log(email1.isValid);

const email2 = new Email('valid_user@mail.ru');
console.log(email2.isValid);
email2.setEmail = ['newEmail', 'gmail', 'com'];
console.log(email2.email);
console.log(email2.isValid);


// 9 задание
class Contact extends Email {
  constructor(email, phone) {
    super(email);
    this.phone = phone;
  }

  get phoneType() {
    let number = this.phone;
    const hasPlus = number.startsWith('+');
    if (hasPlus) {
      number = number.substring(1);
    }
    if (number.length === 12 && !hasPlus) return "Мобильный";
    if (number.length === 18 && !hasPlus) return "Городской";
    return "Неизвестный";
  }
}

const contact1 = new Contact('user@test.io', '+79991234567');
console.log(contact1.phoneType);

const contact2 = new Contact('admin@site.net', '79991234567');
console.log(contact2.phoneType);

const contact3 = new Contact('mobile@test.co', '123456789012');
console.log(contact3.phoneType);

const contact4 = new Contact('city@test.co', '123456789012345678');
console.log(contact4.phoneType);

const contact5 = new Contact('unknown@test.co', '+1234567890');
console.log(contact5.phoneType);