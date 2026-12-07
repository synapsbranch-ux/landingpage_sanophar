import { createServer } from 'node:http';
import serve from 'serve-handler';

const port = Number(process.env.PORT ?? 3000);
const config = {
  public: 'out',
  directoryListing: false,
  headers: [{
    source: '_next/static/**',
    headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
  }],
};

createServer((request, response) => {
  serve(request, response, config).catch(error => {
    console.error(error);
    if (!response.headersSent) response.writeHead(500);
    response.end();
  });
}).listen(port, '0.0.0.0');
