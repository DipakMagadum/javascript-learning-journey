const employee = {
    name: "Rahul",
    role: "Developer"
};

function displayDetails(city, salary) {
    console.log("Name:", this.name);
    console.log("Role:", this.role);
    console.log("City:", city);
    console.log("Salary:", salary);
}

// Using call()
displayDetails.call(employee, "Pune", 50000);