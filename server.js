const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
app.use(express.json());

// ===== HTTP SERVER =====
const server = http.createServer(app);

// ===== WEBSOCKET SERVER =====
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
    console.log('WebSocket client connected');

    ws.on('close', () => {
        console.log('WebSocket client disconnected');
    });
});

// ===== HTTP NOTIFY ENDPOINT =====
app.get('/notify', (req, res) => {
    console.log('Notify received (GET)');

    const message = JSON.stringify({
        type: 'REFRESH_BARANG'
    });

    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });

    res.json({
        success: true,
        message: 'Notification sent to WebSocket clients'
    });
});

// ===== START SERVER =====
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`WebSocket server running on ws://localhost:${PORT}`);
    console.log(`HTTP notify endpoint: http://localhost:${PORT}/notify`);
});
