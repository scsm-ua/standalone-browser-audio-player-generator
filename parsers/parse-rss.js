const { DOMParser } = require('xmldom');

function processUrl(url) {
    return url.replace('bharati.ru', 'bharati.info').replace('http://', 'https://');
}

function parseRssToJson(data) {
    const doc = new DOMParser().parseFromString(data, 'text/xml');
    const channel = doc.getElementsByTagName('channel')[0];
    const title = channel.getElementsByTagName('title')[0].textContent;
    const mainImageElement = channel.getElementsByTagName('itunes:image')[0];
    const mainImage = mainImageElement ? processUrl(mainImageElement.getAttribute('href')) : null;
    const items = doc.getElementsByTagName('item');
    const tracks = [];

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const title = item.getElementsByTagName('title')[0].textContent;
        try {
            const link = processUrl(item.getElementsByTagName('link')[0].textContent);
            const mp3 = processUrl(item.getElementsByTagName('enclosure')[0].getAttribute('url'));
            const durationElement = item.getElementsByTagName('itunes:duration')[0];
            let imageElement = item.getElementsByTagName('itunes:image')[0];
            if (!imageElement) {
                const channel = doc.getElementsByTagName('channel')[0];
                imageElement = channel.getElementsByTagName('itunes:image')[0];
            }
    
            const duration = durationElement.textContent;
            const trackImage = imageElement ? processUrl(imageElement.getAttribute('href')) : null;
            const orderElement = item.getElementsByTagName('itunes:order')[0];
            const order = orderElement ? orderElement.textContent : 0;
    
            const track = {
                title,
                link,
                mp3,
                duration,
                image: trackImage,
                order
            };
    
            tracks.push(track);
        } catch (error) {
            console.error('Error parsing track:', title, error);
            continue;
        }
    }

    tracks.sort((a, b) => a.order - b.order);
    tracks.forEach(track => delete track.order);

    return { title, image: mainImage, tracks };
}

module.exports = { parseRssToJson };
