import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.get('/health', (req, res) => res.json({ ok: true }));
// Placeholder: generate endpoint
app.post('/generate', async (req, res) => {
const { prompt = '', stylePreset = 'default', seed = null, aspect = '1:1' } = req.body || {};
// TODO: call provider adapter in ../worker/providers/replicate.js (future)
const id = Math.random().toString(36).slice(2);
return res.json({ id, status: 'completed', imageUrl: null, meta: { prompt, stylePreset, seed, aspect, provider: 'placeholder' } });
});
const port = process.env.PORT || 4000;
app.listen(port, () => console.log([api] listening on :${port}));
