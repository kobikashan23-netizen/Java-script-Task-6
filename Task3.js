let patients = [
    { patientId: 101, name: "Gobi", level: 1 },
    { patientId: 102, name: "Mathu", level: 2 },
    { patientId: 103, name: "Pavi", level: 3 },
    { patientId: 104, name: "Hithu", level: 4 },
    { patientId: 105, name: "Dasha", level: 1 },
    { patientId: 106, name: "Aasith", level: 2 }
];

let emergencyCount = 0;

for (let i = 0; i < patients.length; i++) {

    let level = patients[i].level;

    console.log("Patient ID: " + patients[i].patientId);
    console.log("Patient Name: " + patients[i].name);
    console.log("Priority Level: " + level);

    if (level == 1) {

        console.log("Status: Critical Emergency");

        emergencyCount++;

    }
    else if (level == 2) {

        console.log("Status: High Priority");

    }
    else if (level == 3) {

        console.log("Status: Normal Priority");

    }
    else if (level == 4) {

        console.log("Status: Low Priority");

    }
    else {

        console.log("Invalid Priority Level");

    }

    console.log("-------------------------");
}

console.log("Total Patients Requiring Immediate Emergency Treatment: " + emergencyCount);