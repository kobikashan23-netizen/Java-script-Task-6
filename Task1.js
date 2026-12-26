let orders = [
    { orderId: 101, customer: "Gobi", status: "Pending" },
    { orderId: 102, customer: "Mathu", status: "Processing" },
    { orderId: 103, customer: "Pavi", status: "Shipped" },
    { orderId: 104, customer: "Hithu", status: "Delivered" },
    { orderId: 105, customer: "Dasha", status: "Cancelled" },
    { orderId: 106, customer: "Hithu", status: "Pending" },
    { orderId: 107, customer: "Aasith", status: "Shipped" }
];

let eligibleCount = 0;

for (let i = 0; i < orders.length; i++) {

    console.log("Order ID: " + orders[i].orderId);

    if (orders[i].status == "Pending" || orders[i].status == "Processing") {

        console.log("Order can be cancelled.");

        orders[i].status = "Cancelled";

        eligibleCount++;

    }
    else if (orders[i].status == "Cancelled") {

        console.log("Order has already been cancelled.");

    }
    else {

        console.log("Order cannot be cancelled.");

    }

    console.log("Current Status: " + orders[i].status);
    console.log("-------------------------");

}

console.log("Total Orders Eligible for Cancellation: " + eligibleCount);