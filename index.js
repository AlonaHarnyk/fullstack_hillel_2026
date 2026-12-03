// ❗️❗️❗️ Objects

// const book = {
//   title: 'The Last Kingdom',
//   author: 'Bernard Cornwell',
//   genres: ['historical prose', 'adventure'],
//   isPublic: false,
//   rating: 0,
//   data: {
//     a: 1,
//     b: {
//       test: 'test!!!',
//       test1: {
//         d: 10,
//       },
//     },
//     c: 3,
//   },
// };

// const book1 = {
//   title: 'The Last Kingdom',
//   author: 'Bernard Cornwell',
//   genres: ['historical prose', 'adventure'],
//   isPublic: false,
//   rating: 0,
// };

// console.log(book === book1);

// const a = book.title;
// console.log(a);
// console.log(book.data.a); // 1
// console.log(book.data.b.test); // 'test!!!'

// console.log(book.genres);
// console.log(book['genres']);
// console.log(book[genres]); // error

// const x = 'author';

// console.log(book['author']); //  "Bernard Cornwell"
// console.log(book[x]); // "Bernard Cornwell"

// console.log(book.x); // undefined
// console.log(book['x']); // undefined

// console.log(book.data.a); // 1
// console.log(book['data']['a']); // 1

// console.log(book);

// book.isPublic = true;

// console.log(book);

// book.genres.push('tale');
// console.log(book);

// console.log(book.price); // undefined;

// book.price = '10$';
// book['price'] = '10$';
// console.log(book);

// book.data.d = 'd';

// console.log(book);

// book.x = {};

// book.x.y = 'test'; // error (// book.x = {}; first)

// const name = 'Alona';
// const age = 35;
// const a = 'Kyiv';

// const user = {
//   name: name,
//   age: age,
// };

// console.log(user);

// const user = {
//   name,
//   age,
//   city: a,
// };

// console.log(user);

// const student = {
//   name: 'John',
//   email: 'john@gmail.com',
//   homeWorkResults: [],
//   //   getName() {
//   //     // return `Student name is ${student.name}`;
//   //     return `Student name is ${this.name}`;
//   //   },
//   //   getEmail() {
//   //     // console.log(`Student email is ${student.email}`);
//   //     console.log(`Student email is ${this.email}`);
//   //   },
//   addHomeworkResults(topic, success) {
//     // const homework = {
//     //   topic: topic,
//     //   success: success,
//     // };
//     const homework = {
//       topic,
//       success,
//     };
//     // student.homeWorkResults.push(homework);
//     this.homeWorkResults.push(homework);
//   },
// };

// console.log(student.name);
// console.log(student.getName());
// student.getEmail();

// student.addHomeworkResults('JS', false);
// student.addHomeworkResults('HTML', true);
// console.log(student.homeWorkResults);

// for (const key in user) {
//   console.log(key);
//   //   console.log(user.key); // undefined
//   console.log(user[key]);
// }

// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.entries(user));

// const animal = {
//   eyes: 2,
//   legs: 4,
// };

// console.log(animal);

// const dog1 = {};

// console.log(dog1);

// const dog = Object.create(animal);

// // console.log(dog);

// dog.color = 'brown';

// console.log(dog);

// for (const key in dog) {
//   //   console.log(key, dog.hasOwnProperty(key));
//   if (dog.hasOwnProperty(key)) {
//     console.log(key);
//   }
// }

// console.log(Object.getOwnPropertyDescriptors(user));
// console.log(Object.getOwnPropertyDescriptors(dog));

// Object.defineProperty(user, 'job', {
//   value: 'developer',
//   writable: false,
//   configurable: false,
//   enumerable: false,
// });

// console.log(user);

// console.log(Object.keys(user));

// for (const key in user) {
//   console.log(key);
// }

// user.job = 'tutor'; // error
// user.city = 'Lviv';

// console.log(user);

// delete user.city;

// console.log(user);

// delete user.job; // error

// console.log(user);

const book = {
  title: 'Test title',
  author: 'Test author',
  price: '3$',
  test: {
    a: 'test a',
    b: 'test b',
    c: 'test c',
  },
  rating: 5,
};

// console.log(book.title);
// console.log(book.author);
// console.log(book['price']);

// const {
//   title,
//   author: authorName,
//   price,
//   test: { a, b, c },
//   rating,
//   genres = [],
// } = book;
// // const { a, b, c } = test;

// console.log(book);

// console.log(authorName);
// console.log(title);
// console.log(price);
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(rating);
// console.log(genres.push('tale'));
// console.log(genres);

// const users = [
//   { name: 'Olha', age: 19 },
//   { name: 'Ann', age: 45 },
// ];

// for (const user of users) {
//   console.log(user.name);
//   console.log(user.age);
// }

// for (const user of users) {
//   const { name, age } = user;
//   console.log(name);
//   console.log(age);
// }

// for (const { name, age } of users) {
//   console.log(name);
//   console.log(age);
// }

// const colors = ['#567480', '#674839', '#245648'];

// // const [red, green, blue] = colors;

// // console.log(red);
// // console.log(colors[0]);

// const [, , blue] = colors;

// console.log(blue);

// console.log(colors[2]);
