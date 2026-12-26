
let deliveries = [
    { orderId: "D001", expectedTime: 10, actualTime: 12 },
    { orderId: "D002", expectedTime: 15, actualTime: 15 },
    { orderId: "D003", expectedTime: 18, actualTime: 16 },
    { orderId: "D004", expectedTime: 12, actualTime: 15 },
    { orderId: "D005", expectedTime: 20, actualTime: 20 },
    { orderId: "D006", expectedTime: 14, actualTime: 19 }
];

let lateCount = 0;
let longestDelay = 0;
let longestDelayOrder = "";

for (let i = 0; i < deliveries.length; i++) {

    console.log("Order ID: " + deliveries[i].orderId);
    console.log("Expected Time: " + deliveries[i].expectedTime);
    console.log("Actual Time: " + deliveries[i].actualTime);

    if (deliveries[i].actualTime > deliveries[i].expectedTime) {

        console.log("Status: Late Delivery");

        let delay = deliveries[i].actualTime - deliveries[i].expectedTime;

        console.log("Delay: " + delay + " Hours");

        lateCount++;

        if (delay > longestDelay) {
            longestDelay = delay;
            longestDelayOrder = deliveries[i].orderId;
        }
    }
    else if (deliveries[i].actualTime == deliveries[i].expectedTime) {

        console.log("Status: Delivered On Time");

    }
    else {

        console.log("Status: Early Delivery");

    }

    console.log("-----------------------------");
}

console.log("Total Late Deliveries: " + lateCount);

if (lateCount > 0) {
    console.log("Longest Delay Order: " + longestDelayOrder);
    console.log("Longest Delay: " + longestDelay + " Hours");
}
else {
    console.log("No Late Deliveries Found");
}
