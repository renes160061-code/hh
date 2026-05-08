const express = require('express');
const app = express();

const LUARMOR_API_KEY = process.env.LUARMOR_API_KEY;
const LUARMOR_PROJECT_ID = process.env.LUARMOR_PROJECT_ID;

app.use(express.json());

app.use('/luarmor', async (req, res) => {
  try {
    const path = req.url.replace('{projectId}', LUARMOR_PROJECT_ID);
    const target = `https://api.luarmor.net${path}`;
    const r = await fetch(target, {
      method: req.method,
      headers: {
        'Authorization': LUARMOR_API_KEY,
        'Content-Type': 'application/json',
      },
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body),
    });
    const text = await r.text();
    res.status(r.status).type(r.headers.get('content-type') || 'application/json').send(text);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => console.log(`proxy on ${PORT}`));
