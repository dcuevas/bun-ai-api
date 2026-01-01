const server = Bun.serve({
    port: process.env.PORT ?? 3000,
    hostname: "0.0.0.0",
    async fetch(req) {
        return new Response("API de Bun funcionando OK\n");
    }
});

console.log(`Server is running on ${server.url}:${server.port}`);