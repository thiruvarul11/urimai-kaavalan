import { createServer } from './server';
import { config } from '@urimai-kaavalan/config';

const app = createServer();
const PORT = config.PORT || 3001;

app.listen(PORT, () => {
  console.log(`[URIMAI KAVALAN API] Running on port ${PORT} [Env: ${config.APP_ENV}]`);
});
