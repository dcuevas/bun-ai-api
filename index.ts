const server = Bun.serve({
    port: process.env.PORT ?? 3000,
    async fetch(req) {
        return new Response("API de Bun funcionando OK\n");
    }
});

console.log(`Server running at ${server.url}`);