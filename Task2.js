let transactions = [
    { customer: "Gobi", amount: 60000 },
    { customer: "Aasith", amount: 25000 },
    { customer: "Donald", amount: 5000 },
    { customer: "Hithu", amount: 75000 },
    { customer: "Dasha", amount: 15000 },
    { customer: "Ameen", amount: 8000 }
];

let highRiskCount = 0;
let totalAmount = 0;

for (let i = 0; i < transactions.length; i++) {

    let amount = transactions[i].amount;

    console.log("Customer: " + transactions[i].customer);
    console.log("Transaction Amount: Rs. " + amount);

    if (amount > 50000) {

        console.log("Status: High Risk Transaction");

        highRiskCount++;

    }
    else if (amount >= 10000 && amount <= 50000) {

        console.log("Status: Needs Verification");

    }
    else {

        console.log("Status: Normal Transaction");

    }

    totalAmount = totalAmount + amount;

    console.log("-------------------------");
}

console.log("Total High Risk Transactions: " + highRiskCount);

console.log("Total Transaction Amount: Rs. " + totalAmount);