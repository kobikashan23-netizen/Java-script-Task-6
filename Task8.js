
let foodItems = [
    { foodName: "Rice", quantity: 20 },
    { foodName: "Kottu", quantity: 10 },
    { foodName: "Pizza", quantity: 5 },
    { foodName: "Burger", quantity: 8 },
    { foodName: "Noodles", quantity: 0 }
];

let orders = [
    { customer: "Gobi", food: "Rice", quantity: 3 },
    { customer: "Mathu", food: "Kottu", quantity: 5 },
    { customer: "Pavi", food: "Pizza", quantity: 7 },
    { customer: "Hithu", food: "Burger", quantity: 4 },
    { customer: "Dasha", food: "Rice", quantity: 10 },
    { customer: "Aasith", food: "Noodles", quantity: 2 }
];

for (let i = 0; i < orders.length; i++) {

    console.log("Customer Name: " + orders[i].customer);
    console.log("Food Item: " + orders[i].food);
    console.log("Ordered Quantity: " + orders[i].quantity);

    let foodFound = false;

    for (let j = 0; j < foodItems.length; j++) {

        if (foodItems[j].foodName == orders[i].food) {

            foodFound = true;

            let availableQuantity = foodItems[j].quantity;

            console.log("Available Quantity: " + availableQuantity);

            if (availableQuantity == 0) {

                console.log("Status: Item Out of Stock");

            }
            else if (availableQuantity >= orders[i].quantity) {

                console.log("Status: Order Confirmed");

                foodItems[j].quantity = availableQuantity - orders[i].quantity;

                console.log("Remaining Quantity: " + foodItems[j].quantity);

            }
            else {

                console.log("Status: Order Rejected");

                console.log("Insufficient Quantity Available");

            }

            break;
        }
    }

    if (foodFound == false) {
        console.log("Status: Food Item Not Found");
    }

    console.log("-----------------------------");
}

console.log("Final Remaining Food Quantity");

for (let j = 0; j < foodItems.length; j++) {

    console.log(
        foodItems[j].foodName + ": " + foodItems[j].quantity
    );

}
