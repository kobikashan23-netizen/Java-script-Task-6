let issues = [
    { issueId: "I001", employee: "Kamal", priority: 1, expectedTime: 2, resolutionTime: 3 },
    { issueId: "I002", employee: "Nimal", priority: 2, expectedTime: 3, resolutionTime: 2 },
    { issueId: "I003", employee: "Saman", priority: 3, expectedTime: 4, resolutionTime: 5 },
    { issueId: "I004", employee: "Amal", priority: 1, expectedTime: 2, resolutionTime: 1 },
    { issueId: "I005", employee: "Ravi", priority: 4, expectedTime: 3, resolutionTime: 5 },
    { issueId: "I006", employee: "Kumar", priority: 1, expectedTime: 3, resolutionTime: 4 }
];

let criticalCount = 0;
let delayedCount = 0;

for (let i = 0; i < issues.length; i++) {

    console.log("Issue ID: " + issues[i].issueId);
    console.log("Employee Name: " + issues[i].employee);
    console.log("Priority Level: " + issues[i].priority);
    console.log("Expected Resolution Time: " + issues[i].expectedTime + " Hours");
    console.log("Actual Resolution Time: " + issues[i].resolutionTime + " Hours");

    if (issues[i].priority == 1) {
        console.log("Priority Status: Critical - Immediate Action Required");
        criticalCount++;

        if (issues[i].resolutionTime > 2) {
            console.log("Warning: Resolution Delay Warning");
        }
    }
    else if (issues[i].priority == 2) {
        console.log("Priority Status: High Priority");
    }
    else if (issues[i].priority == 3) {
        console.log("Priority Status: Medium Priority");
    }
    else if (issues[i].priority == 4) {
        console.log("Priority Status: Low Priority");
    }
    else {
        console.log("Priority Status: Invalid Priority Level");
    }

    if (issues[i].resolutionTime > issues[i].expectedTime) {
        console.log("Resolution Status: Delayed");
        delayedCount++;
    }
    else {
        console.log("Resolution Status: Within Expected Time");
    }

    console.log("-----------------------------");
}

console.log("Total Critical Issues: " + criticalCount);
console.log("Total Delayed Issues: " + delayedCount);