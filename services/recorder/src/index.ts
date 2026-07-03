import 'dotenv/config';
import { buildService } from './app';

const app = buildService();
const port = Number(process.env.PORT ?? 4001);

app.listen({ port, host: '0.0.0.0' }).then(() => {
  app.log.info({ port }, 'Recorder service is running');
});
