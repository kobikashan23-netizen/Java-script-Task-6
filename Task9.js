
let customers = [
    { name: "Gobi", usage: 3 },
    { name: "Mathu", usage: 6 },
    { name: "Pavi", usage: 9 },
    { name: "Hithu", usage: 10 },
    { name: "Dasha", usage: 12 },
    { name: "Aasith", usage: 4 }
];

let limitReachedCount = 0;
let totalData = 0;

for (let i = 0; i < customers.length; i++) {

    console.log("Customer Name: " + customers[i].name);
    console.log("Data Usage: " + customers[i].usage + " GB");

    if (customers[i].usage < 5) {
        console.log("Status: Low Usage");
    }
    else if (customers[i].usage >= 5 && customers[i].usage < 10) {
        console.log("Status: Normal Usage");
    }
    else {
        console.log("Status: Data Limit Reached");
        limitReachedCount++;
    }

    totalData = totalData + customers[i].usage;

    console.log("-----------------------------");
}

console.log("Total Customers Reached Data Limit: " + limitReachedCount);
console.log("Total Data Consumed: " + totalData + " GB");
