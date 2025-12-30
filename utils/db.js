const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../database.json');

const initialData = {
    config: {
        mediatorRole: null,
        mediatorChannel: null,
        queueChannels: {} // { mode: channelId }
    },
    mediators: {}, // { userId: { pix: "key", online: false } }
    queues: [], // Array of queue objects
    activeMatches: []
};

// Initialize or update DB
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 4));
} else {
    const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    let updated = false;
    for (const key in initialData) {
        if (!data.hasOwnProperty(key)) {
            data[key] = initialData[key];
            updated = true;
        }
    }
    if (updated) {
        fs.writeFileSync(dbPath, JSON.stringify(data, null, 4));
    }
}

function readDb() {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

function writeDb(data) {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 4));
}

module.exports = {
    get: (key) => {
        const data = readDb();
        return key ? data[key] : data;
    },
    set: (key, value) => {
        const data = readDb();
        data[key] = value;
        writeDb(data);
    },
    update: (callback) => {
        const data = readDb();
        const newData = callback(data);
        writeDb(newData || data);
    }
};
