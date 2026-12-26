let students = [
    { studentId: 101, name: "Gobi", attendance: 85, marks: 60 },
    { studentId: 102, name: "Mathu", attendance: 70, marks: 50 },
    { studentId: 103, name: "Pavi", attendance: 80, marks: 35 },
    { studentId: 104, name: "Hithu", attendance: 75, marks: 40 },
    { studentId: 105, name: "Dasha", attendance: 60, marks: 30 },
    { studentId: 106, name: "Aasith", attendance: 90, marks: 55 }
];

let eligibleCount = 0;

for (let i = 0; i < students.length; i++) {

    console.log("Student ID: " + students[i].studentId);
    console.log("Student Name: " + students[i].name);
    console.log("Attendance: " + students[i].attendance + "%");
    console.log("Assignment Marks: " + students[i].marks);

    if (students[i].attendance >= 75 && students[i].marks >= 40) {

        console.log("Status: Eligible for Examination");

        eligibleCount++;

    }
    else {

        console.log("Status: Not Eligible for Examination");

    }

    console.log("-------------------------");
}

console.log("Total Eligible Students: " + eligibleCount);