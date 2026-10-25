import express from 'express';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import { z } from 'zod';

// A self-contained health-check example; generated IDL clients are no longer shipped.
const healthRequestSchema = z.object({ env: z.string().optional() });
const healthResponseSchema = z.object({ code: z.number(), data: z.string() });
const router = express.Router();
router.get('/api/health', (req, res) => {
    const data = healthRequestSchema.parse(req.query);
    const response: z.infer<typeof healthResponseSchema> = {
        code: 0,
        data: data.env ?? 'bestlyg',
    };
    res.json(response);
});

const server = express().use(router).listen(0, '127.0.0.1');
try {
    await once(server, 'listening');
    const { port } = server.address() as AddressInfo;
    const url = new URL(`http://127.0.0.1:${port}/api/health`);
    url.searchParams.set('env', '111');
    const response = await fetch(url);
    console.log(healthResponseSchema.parse(await response.json()));
} finally {
    await new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
    });
}
