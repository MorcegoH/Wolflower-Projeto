import 'dotenv/config';
import express from 'express';
import { serveFrontend } from './server/frontend.ts';
import { leadsRouter } from './server/leads/router.ts';

const app = express();
const port = Number(process.env.PORT || 3000);

app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});
app.use('/api/leads', leadsRouter);

await serveFrontend(app);

app.listen(port, '0.0.0.0', () => {
  console.log(`Wolflower disponível em http://localhost:${port}`);
});
