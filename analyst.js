// analyst.js
const fs = require("fs");
const path = require("path");

async function analyzeTask(task) {
    console.log("Analyst: Formatting report...");

    let reportContent = `${task.title}\n`;
    reportContent += `Generated on: ${new Date().toLocaleString()}\n\n`;

    task.inputData.forEach((item, index) => {
        reportContent += `${index + 1}. Source: ${item.source}\n   Fact: ${item.info}\n\n`;
    });

    const outputDir = path.join(__dirname, "output");
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

    const fileName = task.format === "pdf" ? "AI_Research_Report.pdf" : "AI_Research_Report.txt";
    const filePath = path.join(outputDir, fileName);

    fs.writeFileSync(filePath, reportContent);

    console.log(`Analyst: Report saved at ${filePath}`);
    return filePath;
}

module.exports = { analyzeTask };