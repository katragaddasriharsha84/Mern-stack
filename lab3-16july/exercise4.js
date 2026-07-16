"use strict";
// to write  a program demonstrating the class 
class Student {
    // Properties with access specifiers
    id; // accessible only inside the class
    name; // accessible everywhere
    course; // accessible in class and its subclasses
    // Constructor to initialize properties
    constructor(id, name, course) {
        this.id = id;
        this.name = name;
        this.course = course;
    }
    // Public method to display student details
    displayDetails() {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Course: ${this.course}`);
    }
    // Private method to show internal info
    getInternalCode() {
        return `STU-${this.id}-${this.course}`;
    }
    // Public method to access private method
    showInternalCode() {
        console.log("Internal Code:", this.getInternalCode());
    }
}
// Subclass to demonstrate protected access
class GraduateStudent extends Student {
    specialization;
    constructor(id, name, course, specialization) {
        super(id, name, course);
        this.specialization = specialization;
    }
    displayGraduateDetails() {
        // Accessing protected member from base class
        console.log(`${this.name} is specializing in ${this.specialization} under ${this.course} program.`);
    }
}
// Create object of Student class
let student1 = new Student(54, "Harsha", "Computer Science");
student1.displayDetails();
student1.showInternalCode();
// Create object of GraduateStudent class
let gradStudent = new GraduateStudent(55, "Mounika", "Engineering", "CSE");
gradStudent.displayGraduateDetails();
