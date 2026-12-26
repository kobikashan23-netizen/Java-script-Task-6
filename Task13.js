let parkingSpaces = 5;

let vehicles = [
    "ABC-1234",
    "BCD-2345",
    "CDE-3456",
    "DEF-4567",
    "EFG-5678",
    "FGH-6789",
    "GHI-7890"
];

let parkedCount = 0;

for (let i = 0; i < vehicles.length; i++) {

    console.log("Vehicle Number: " + vehicles[i]);

    if (parkingSpaces > 0) {
        console.log("Status: Vehicle Allowed");

        parkingSpaces--;
        parkedCount++;
    }
    else {
        console.log("Status: Parking Full");
    }

    console.log("Remaining Parking Spaces: " + parkingSpaces);
    console.log("-----------------------------");
}

console.log("Total Successfully Parked Vehicles: " + parkedCount);
console.log("Final Remaining Parking Spaces: " + parkingSpaces);