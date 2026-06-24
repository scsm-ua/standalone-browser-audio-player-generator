const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { parseRssToJson } = require('../parse-rss');

// Function to read feeds.txt and process each URL
async function processFeeds(feedsFileName = 'feeds.txt') {
    const feedsFilePath = path.join(__dirname, feedsFileName);
    const feeds = fs.readFileSync(feedsFilePath, 'utf-8')
        .split('\n')
        .filter(line => line.trim() && !line.startsWith('#'));
    let allTracks = [];

    console.log(`Found ${feeds.length} feeds to process.`);

    for (const [index, feedUrl] of feeds.entries()) {
        console.log(`Processing feed ${index + 1}/${feeds.length}: ${feedUrl}`);
        try {
            const response = await axios.get(feedUrl);
            console.log(`Successfully fetched feed: ${feedUrl}`);
            const tracks = parseRssToJson(response.data);
            console.log(`Parsed ${tracks.length} tracks from feed: ${feedUrl}`);
            allTracks = allTracks.concat(tracks);
        } catch (error) {
            console.error(`Error fetching or parsing feed ${feedUrl}:`, error);
        }
    }

    const outputFilePath = path.join(__dirname, 'tracks.json');
    fs.writeFileSync(outputFilePath, JSON.stringify(allTracks, null, 2));
    console.log(`Tracks saved to ${outputFilePath}`);
}

// Get the filename from command line arguments if provided
const feedsFileName = process.argv[2] || 'feeds.txt';
processFeeds(feedsFileName);
