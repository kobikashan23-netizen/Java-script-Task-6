
let employees = [
    { name: "Gobi", salary: 50000, score: 95 },
    { name: "Mathu", salary: 60000, score: 80 },
    { name: "Pavi", salary: 40000, score: 65 },
    { name: "Hithu", salary: 45000, score: 45 },
    { name: "Dasha", salary: 55000, score: 90 },
    { name: "Aasith", salary: 35000, score: 70 }
];

let totalSalary = 0;

for (let i = 0; i < employees.length; i++) {

    let increment = 0;

    console.log("Employee Name: " + employees[i].name);
    console.log("Basic Salary: Rs. " + employees[i].salary);
    console.log("Performance Score: " + employees[i].score);

    if (employees[i].score >= 90) {
        increment = 15;
    }
    else if (employees[i].score >= 70) {
        increment = 10;
    }
    else if (employees[i].score >= 50) {
        increment = 5;
    }
    else {
        increment = 0;
    }

    let incrementAmount = employees[i].salary * increment / 100;

    let updatedSalary = employees[i].salary + incrementAmount;

    console.log("Increment: " + increment + "%");
    console.log("Increment Amount: Rs. " + incrementAmount);
    console.log("Updated Salary: Rs. " + updatedSalary);

    totalSalary = totalSalary + updatedSalary;

    console.log("-----------------------------");
}

console.log("Total Salary Expenditure: Rs. " + totalSalary);
