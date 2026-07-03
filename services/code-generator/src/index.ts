import 'dotenv/config';
import { buildService } from './app';

const app = buildService();
const port = Number(process.env.PORT ?? 4003);

app.listen({ port, host: '0.0.0.0' }).then(() => {
  app.log.info({ port }, 'Code generator service is running');
});
