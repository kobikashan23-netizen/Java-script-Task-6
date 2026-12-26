
let availableRooms = 10;

let bookings = [
    { name: "Kamal", rooms: 2 },
    { name: "Nimal", rooms: 3 },
    { name: "Saman", rooms: 4 },
    { name: "Amal", rooms: 3 },
    { name: "Ravi", rooms: 2 }
];

let confirmedCount = 0;

for (let i = 0; i < bookings.length; i++) {

    console.log("Customer Name: " + bookings[i].name);
    console.log("Requested Rooms: " + bookings[i].rooms);
    console.log("Available Rooms: " + availableRooms);

    if (availableRooms >= bookings[i].rooms) {

        console.log("Booking Status: Booking Confirmed");

        availableRooms = availableRooms - bookings[i].rooms;

        confirmedCount++;

    }
    else {
        console.log("Booking Status: Booking Rejected");
        console.log("Insufficient Rooms Available");
    }

    console.log("Remaining Rooms: " + availableRooms);
    console.log("-----------------------------");
}

console.log("Total Confirmed Bookings: " + confirmedCount);
console.log("Final Available Rooms: " + availableRooms);
