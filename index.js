// 'use strict';

// function test() {
//   console.log(this);
// }

// // // test();

// const user = {
//   name: 'Anton',
//   getName() {
//     // console.log(user.name)
//     console.log(this.name);
//   },
// };

// // user.getName();

// user.email = 'test@ukr.net';

// // console.log(user);

// user.getTestThis = test;

// // console.log(user);

// test(); // this => window or undefined

// user.getTestThis(); // this => user

// const test2 = () => {
//   console.log(this);
// };

// // test2();

// user.getTestThis2 = test2;

// // console.log(user);

// test2(); // this => window or undefined

// user.getTestThis2(); // this => window or undefined

// const obj = {
//   testMethod() {
//     function testFunc() {
//       console.log('testFunc', this); // window or undefined
//     }

//     testFunc();

//     console.log('testMethod', this); // obj
//   },
// };

// obj.testMethod();

// const obj = {
//   testMethod() {
//     const testFunc = () => {
//       console.log('testFunc', this); // obj
//     };

//     testFunc();

//     console.log('testMethod', this); // obj
//   },
// };

// obj.testMethod();

// const bmw = {
//   brand: 'BMW',
//   speed: 160,
// };

// const audi = {
//   brand: 'Audi',
//   speed: 140,
// };

// function drive(city, name) {
//   console.log(this);
//   console.log(`Hello, ${name}!`);
//   console.log(`${this.brand} drives with speed ${this.speed} to ${city}`);
// }

// drive('Lviv', 'John');

// drive.call(bmw, 'Lviv', 'John');

// drive.apply(audi, ['Kyiv', 'Olha']);

// const bmvDrive = drive.bind(bmw);

// bmvDrive('Odesa', 'Jack');

// const audiDrive = drive.bind(audi);

// audiDrive('Odesa', 'Jack');

// !!! CLASSES !!!

// class Student {
//   constructor() {
//     console.log(this);
//   }
// }

// const student = new Student();

// console.log(student);

// class Student {
//   constructor({ name, age, homeworkResults = [] }) {
//     this.name = name;
//     this.age = age;
//     this.homeworkResults = homeworkResults;
//   }

//   addHomeworkResult(result) {
//     this.homeworkResults.push(result);
//   }
// }

// const student1 = new Student({ name: 'John', age: 15 });
// const student2 = new Student({ age: 20, name: 'Jack' });
// console.log(student1);
// console.log(student2);

// student1.addHomeworkResult({ html: 12 });

// console.log(student1.homeworkResults);

class Student {
  // public
  //   name;
  //   age;
  //   homeworkResults;

  // private
  #id;

  constructor({ name, age, homeworkResults = [] }) {
    this.name = name;
    this.age = age;
    this.homeworkResults = homeworkResults;
    this.#id = Student.generateId();
  }

  addHomeworkResult(result) {
    this.homeworkResults.push(result);
  }

  #showId() {
    console.log(`Student's id is ${this.#id}`);
  }

  showSecret() {
    this.#showId();
  }

  static counter = 0;

  static generateId() {
    return (Student.counter += 1);
  }

  homeworksCount1() {
    return this.homeworkResults.length;
  }

  get homeworksCount() {
    return this.homeworkResults.length;
  }

  homeworksList1(results) {
    if (Array.isArray(results)) {
      this.homeworkResults = results;
    } else {
      console.warn('Results must be an array');
    }
  }

  set homeworksList(results) {
    if (Array.isArray(results)) {
      this.homeworkResults = results;
    } else {
      console.warn('Results must be an array');
    }
  }
}

const student1 = new Student({ name: 'John', age: 15 });
const student2 = new Student({ age: 20, name: 'Jack' });
// console.log(student1);
// // console.log(student2);

student1.addHomeworkResult({ html: 12 });
student1.addHomeworkResult({ css: 10 });

// console.log(student1.homeworkResults);

// console.log(student1.name);

// console.log(student1.#id); // error
// console.log(student1.#showId()); // error

// console.log(student2.counter); // undefined
// console.log(Student.counter); // 2
// console.log(student2.generateId()); // error
// console.log(Student.generateId()); // 3

// student1.showSecret();

// console.log(student1.homeworksCount1());

// console.log(student1.homeworksCount);

// student2.homeworkResults = [{ html: 11 }];

// console.log(student2.homeworkResults);

// student2.homeworksList1(5);
// console.log(student1.homeworkResults);

// student2.homeworksList = [{ js: 10 }];
// student2.homeworksList = true; // warning

// console.log(student2.homeworkResults);

class UniversityStudent extends Student {
  constructor({ name, age, homeworkResults, university }) {
    super({ name, age, homeworkResults });
    this.university = university;
  }

  test() {
    console.log('This is test!');
  }

  addHomeworkResult(result) {
    console.log('Extend method for test!');
    super.addHomeworkResult(result);
  }
}

const superStudent = new UniversityStudent({
  name: 'Ann',
  age: 17,
  university: 'Cambridge',
});

console.log(superStudent);

console.log(superStudent.addHomeworkResult({ ts: 10 }));

console.log(superStudent.homeworkResults);

console.log(superStudent.homeworksCount);

superStudent.test();

console.log(UniversityStudent.counter);
