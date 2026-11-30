function Employee(name, role) {
    this.name = name;
    this.role = role;
}

Employee.prototype.displayDetails = function () {
    console.log("Name:", this.name);
    console.log("Role:", this.role);
};

const employee1 = new Employee("Rahul", "Developer");
const employee2 = new Employee("Amit", "Tester");

employee1.displayDetails();
console.log("----------------");
employee2.displayDetails();

console.log(employee1.__proto__ === Employee.prototype);