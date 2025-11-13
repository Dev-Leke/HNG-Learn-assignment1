const students = [];

class Person {
  constructor(firstName, lastName, age, height, nickname) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.height = height;
    this.nickname = nickname;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
  get isAdult() {
    return this.age >= 18;
  }

  introduce() {
    console.log(
      `Hi, my name is ${this.firstName} and I am ${this.age} years old.`
    );
  }
}

class Student extends Person {
  constructor(firstName, lastName, age, height, nickname, studentId) {
    super(firstName, lastName, age, height, nickname);
    this.studentId = studentId;
  }

  study() {
    console.log(`${this.firstName} is studying hard for exams`);
  }

  introduce() {
    console.log(
      `Hi, my name is ${this.firstName} and I am ${this.age} years old.My student number is ${this.studentId}.`
    );
  }
}

const student1 = new Student("Ade", "Shola", 19, 1.88, "Sholly", 101);
// students.push(student1);

const student2 = new Student("Leke", "Adeyemo", 22, 1.71, "Don", 102);
// students.push(student2);

const student3 = new Student("Joy", "Lobo", 17, 1.79, "Jolly", 103);
// students.push(student3);

function addStudents(...newStudents) {
  const existing = new Set(students.map((s) => s.studentId));
  const toAdd = newStudents.filter((s) => !existing.has(s.studentId));
  students.push(...toAdd);
  return students;
}

function displayStudentList(list) {
  const allStudents = list.map((student) => {
    return {
      firstName: student.firstName,
      lastName: student.lastName,
      age: student.age,
      studentId: student.studentId,
    };
  });

  console.log("All Students:");
  console.log(allStudents);
}

// function findStudentByID(id) {
//   students.filter((s) => {
//     if (s.studentId === id) console.log(`${s.firstName} found`);
//   });
// }

function searchStudentByID(id) {
  const student = students.find((s) => s.studentId === id) ?? null;

  console.log(`Search result for ID ${id}:`);
  console.log(
    student ? `${student.firstName} ${student.lastName} found!` : "Not found"
  );
}

function studentsOver18() {
  return students.filter((s) => s.isAdult).map((a) => `${a.fullName}`);
}

addStudents(student1, student2, student3);
student1.study();
student2.introduce();

displayStudentList(students);
searchStudentByID(102);

const adults = studentsOver18();
console.log(adults);
