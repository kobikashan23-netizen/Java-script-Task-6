let products = [
    { productName: "Laptop", stock: 10 },
    { productName: "Mobile", stock: 5 },
    { productName: "Keyboard", stock: 0 },
    { productName: "Mouse", stock: 8 }
];

let orders = [
    { customer: "Kamal", product: "Laptop", quantity: 3 },
    { customer: "Nimal", product: "Mobile", quantity: 7 },
    { customer: "Saman", product: "Keyboard", quantity: 2 },
    { customer: "Amal", product: "Mouse", quantity: 4 },
    { customer: "Ravi", product: "Laptop", quantity: 5 }
];

let confirmedCount = 0;

for (let i = 0; i < orders.length; i++) {

    let order = orders[i];

    console.log("Customer: " + order.customer);
    console.log("Product: " + order.product);
    console.log("Requested Quantity: " + order.quantity);

    let productFound = false;

    for (let j = 0; j < products.length; j++) {

        if (products[j].productName == order.product) {

            productFound = true;

            let stock = products[j].stock;

            console.log("Available Stock: " + stock);

            if (stock == 0) {

                console.log("Product Unavailable");

            }
            else if (stock >= order.quantity) {

                console.log("Order Confirmed");

                products[j].stock = stock - order.quantity;

                confirmedCount++;

                console.log("Remaining Stock: " + products[j].stock);

            }
            else {

                console.log("Order Rejected - Insufficient Stock");

            }

            break;
        }
    }

    if (productFound == false) {
        console.log("Product Not Found");
    }

    console.log("-------------------------");
}

console.log("Total Confirmed Orders: " + confirmedCount);

console.log("Final Product Stock:");

for (let i = 0; i < products.length; i++) {

    console.log(products[i].productName + ": " + products[i].stock);

}