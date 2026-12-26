let monthlyRecords = [
    { month: "January", income: 150000, expenses: 100000 },
    { month: "February", income: 120000, expenses: 130000 },
    { month: "March", income: 180000, expenses: 120000 },
    { month: "April", income: 100000, expenses: 100000 },
    { month: "May", income: 200000, expenses: 140000 },
    { month: "June", income: 90000, expenses: 110000 }
];

let totalIncome = 0;
let totalExpenses = 0;

let highestProfit = 0;
let highestProfitMonth = "";

for (let i = 0; i < monthlyRecords.length; i++) {

    console.log("Month: " + monthlyRecords[i].month);
    console.log("Income: Rs. " + monthlyRecords[i].income);
    console.log("Expenses: Rs. " + monthlyRecords[i].expenses);

    if (monthlyRecords[i].income > monthlyRecords[i].expenses) {

        let profit = monthlyRecords[i].income - monthlyRecords[i].expenses;

        console.log("Status: Profit");
        console.log("Profit Amount: Rs. " + profit);

        if (profit > highestProfit) {
            highestProfit = profit;
            highestProfitMonth = monthlyRecords[i].month;
        }
    }
    else if (monthlyRecords[i].expenses > monthlyRecords[i].income) {

        let loss = monthlyRecords[i].expenses - monthlyRecords[i].income;

        console.log("Status: Loss");
        console.log("Loss Amount: Rs. " + loss);
    }
    else {
        console.log("Status: Break Even");
    }

    totalIncome = totalIncome + monthlyRecords[i].income;
    totalExpenses = totalExpenses + monthlyRecords[i].expenses;

    console.log("-----------------------------");
}

console.log("Total Income: Rs. " + totalIncome);
console.log("Total Expenses: Rs. " + totalExpenses);

if (totalIncome > totalExpenses) {
    console.log("Overall Result: Profit");
    console.log("Overall Profit: Rs. " + (totalIncome - totalExpenses));
}
else if (totalExpenses > totalIncome) {
    console.log("Overall Result: Loss");
    console.log("Overall Loss: Rs. " + (totalExpenses - totalIncome));
}
else {
    console.log("Overall Result: Break Even");
}

if (highestProfitMonth != "") {
    console.log("Highest Profit Month: " + highestProfitMonth);
    console.log("Highest Profit Amount: Rs. " + highestProfit);
}
else {
    console.log("No Profit Month Found");
}