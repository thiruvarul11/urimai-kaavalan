import { createServer } from './server';
import { config } from '@urimai-kaavalan/config';

const app = createServer();
const PORT = config.PORT || 3001;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[URIMAI KAVALAN API] Running on http://0.0.0.0:${PORT} [Env: ${config.APP_ENV}]`);
});
