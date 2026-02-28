// index.js
const readline = require("readline");
const { researchTask } = require("./researcher");
const { manageTask } = require("./manager");
const { analyzeTask } = require("./analyst");

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Function to ask a question and return a promise
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, answer => resolve(answer)));
}

async function runWorkflow() {
    console.log("=== Autonomous Research Crew Workflow Started ===\n");

    // Ask only topic and optional format
    const topic = await askQuestion("Enter the research topic: ");
    const format = await askQuestion("Enter report format (text/pdf): ");

    console.log("\nUser Input:");
    console.log({ topic, format });

    // Step 1: Researcher searches for facts
    const searchResults = await researchTask(topic);

    // Step 2: Manager assigns task to Analyst
    const taskForAnalyst = await manageTask(searchResults);

    // Include format in task
    taskForAnalyst.format = format;

    // Step 3: Analyst generates report
    const reportFile = await analyzeTask(taskForAnalyst);

    console.log("\n=== Workflow Completed ===");
    console.log(`Report file location: ${reportFile}`);

    rl.close();
}

runWorkflow();