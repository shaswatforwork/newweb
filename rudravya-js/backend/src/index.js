import { buildServer } from './server.js';
import { config } from './config.js';

const app = buildServer();

app.listen(config.port, () => {
  console.log(`Backend listening on http://localhost:${config.port}`);
});
