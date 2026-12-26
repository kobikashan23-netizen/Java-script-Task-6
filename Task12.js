
let students = [
    { name: "Kamal", marks: 85, familyIncome: 30000 },
    { name: "Nimal", marks: 75, familyIncome: 25000 },
    { name: "Saman", marks: 90, familyIncome: 45000 },
    { name: "Amal", marks: 80, familyIncome: 40000 },
    { name: "Ravi", marks: 65, familyIncome: 50000 },
    { name: "Kumar", marks: 95, familyIncome: 35000 }
];

let selectedCount = 0;

for (let i = 0; i < students.length; i++) {

    console.log("Student Name: " + students[i].name);
    console.log("Marks: " + students[i].marks);
    console.log("Family Income: Rs. " + students[i].familyIncome);

    if (students[i].marks >= 80 && students[i].familyIncome <= 40000) {

        console.log("Scholarship Decision: Approved");

        selectedCount++;
    }
    else {
        console.log("Scholarship Decision: Rejected");
    }

    console.log("-----------------------------");
}

console.log("Total Selected Students: " + selectedCount);
