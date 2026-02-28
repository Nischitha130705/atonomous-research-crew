// researcher.js
async function researchTask(topic) {
    console.log(`Researcher: Searching facts about "${topic}"...`);

    let searchResults = [];

    const lowerTopic = topic.toLowerCase();

    if (lowerTopic.includes("social media")) {
        searchResults = [
            { source: "PubMed", info: "Excessive social media use can increase anxiety and depression." },
            { source: "WHO Report", info: "Social media affects sleep patterns negatively in teenagers." },
            { source: "Nature Article", info: "Social media can both positively and negatively impact mental health depending on usage." }
        ];
    } else if (lowerTopic.includes("sleep")) {
        searchResults = [
            { source: "PubMed", info: "Poor sleep quality increases stress and anxiety levels." },
            { source: "WHO Report", info: "Sleep deprivation affects memory and cognitive performance." },
            { source: "Nature Article", info: "Regular sleep improves emotional regulation and mental well-being." }
        ];
    } else if (lowerTopic.includes("ai") && lowerTopic.includes("education")) {
        searchResults = [
            { source: "PubMed", info: "AI helps personalize learning and improves student performance." },
            { source: "WHO Report", info: "AI tools support teachers in grading and feedback." },
            { source: "Nature Article", info: "AI in education can reduce administrative workload and enhance engagement." }
        ];
    } else {
        // Default generic facts for other topics
        searchResults = [
            { source: "PubMed", info: `Research shows that ${topic} has significant impacts.` },
            { source: "WHO Report", info: `Studies indicate that ${topic} affects multiple outcomes.` },
            { source: "Nature Article", info: `Scientific evidence suggests ${topic} can influence society.` }
        ];
    }

    console.log("Researcher: Search complete.");
    return searchResults;
}

module.exports = { researchTask };