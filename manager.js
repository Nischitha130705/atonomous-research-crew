// manager.js
// Coordinates handoff between Researcher and Analyst

async function manageTask(searchResults) {
    console.log("Manager: Assigning task to Analyst...");
    
    const taskForAnalyst = {
        title: "AI Research Report",
        inputData: searchResults
    };

    return taskForAnalyst;
}

module.exports = { manageTask };