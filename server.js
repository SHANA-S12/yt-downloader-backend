const express = require('express');
const ytdlp = require('yt-dlp-exec');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/fetch', async (req, res) => {
    const url = req.query.url;
    try {
        const info = await ytdlp(url, {dumpSingleJson: true});
        const formats = info.formats.map(f => ({format: f.format_note || f.format_id, url: f.url}));
        res.json({title: info.title, formats});
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
