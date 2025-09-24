const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

const KOMENTE_PATH = path.join(__dirname, 'komente.json');

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Lexo komentet
app.get('/komente', (req, res) => {
    fs.readFile(KOMENTE_PATH, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: "Nuk mund te lexohen komentet." });
        res.json(JSON.parse(data || '[]'));
    });
});

// Shto koment
app.post('/komente', (req, res) => {
    const koment = req.body.koment;
    if (!koment || koment.trim() === '') {
        return res.status(400).json({ error: "Koment bosh!" });
    }

    fs.readFile(KOMENTE_PATH, 'utf8', (err, data) => {
        const lista = err ? [] : JSON.parse(data || '[]');
        lista.push(koment);

        fs.writeFile(KOMENTE_PATH, JSON.stringify(lista, null, 2), (err) => {
            if (err) return res.status(500).json({ error: "Nuk mund te ruhet komenti." });
            res.json({ success: true });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Serveri u startua në http://localhost:${PORT}`);
});
