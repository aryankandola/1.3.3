import React from "react";

/* ===== Base Class ===== */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    return `Hello, my name is ${this.name}.`;
  }

  getRole() {
    return "Person";
  }
}

/* ===== Student Class ===== */
class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  // Method Overriding
  introduce() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }

  getRole() {
    return "Student";
  }
}

/* ===== Teacher Class ===== */
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  // Method Overriding
  introduce() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }

  getRole() {
    return "Teacher";
  }
}

function App() {
  // Polymorphism: different objects, same method calls
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ];

  return (
    <div className="app">
      <h1>Person Class Hierarchy</h1>

      <div className="container">
        {people.map((person, index) => (
          <div className="card" key={index}>
            <h2>
              {person.name} ({person.getRole()})
            </h2>

            <p><strong>Age:</strong> {person.age}</p>

            <p className="intro">{person.introduce()}</p>

            {person instanceof Student && (
              <p><strong>Major:</strong> {person.major}</p>
            )}

            {person instanceof Teacher && (
              <p><strong>Teaching:</strong> {person.subject}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
