const fs = require('fs');
const { parseRssToJson } = require('../parse-rss');

fs.readFile('tracks.rss', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading RSS file:', err);
        return;
    }

    const tracks = parseRssToJson(data);

    fs.writeFile('tracks.json', JSON.stringify(tracks, null, 2), (err) => {
        if (err) {
            console.error('Error writing JSON file:', err);
            return;
        }
        console.log('JSON data has been saved to tracks.json');
    });
});
