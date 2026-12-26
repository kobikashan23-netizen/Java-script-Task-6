
let today = new Date("2026-12-23");
let fiveDaysLater = new Date("2026-12-28");

let products = [
    { name: "Milk", expiryDate: "2026-12-20" },
    { name: "Bread", expiryDate: "2026-12-23" },
    { name: "Yogurt", expiryDate: "2026-12-25" },
    { name: "Juice", expiryDate: "2026-12-27" },
    { name: "Biscuit", expiryDate: "2027-01-10" },
    { name: "Cheese", expiryDate: "2026-12-18" }
];

let expiredCount = 0;

for (let i = 0; i < products.length; i++) {

    let expiryDate = new Date(products[i].expiryDate);

    console.log("Product Name: " + products[i].name);
    console.log("Expiry Date: " + products[i].expiryDate);

    if (expiryDate < today) {
        console.log("Status: Expired Product");
        expiredCount++;
    }
    else if (expiryDate.getTime() == today.getTime()) {
        console.log("Status: Expires Today");
    }
    else if (expiryDate > today && expiryDate <= fiveDaysLater) {
        console.log("Status: Expiring Soon");
    }
    else {
        console.log("Status: Safe to Sell");
    }

    console.log("-----------------------------");
}

console.log("Total Expired Products: " + expiredCount);
