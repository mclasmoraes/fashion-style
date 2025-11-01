import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const port = 3000;
const publicDir = resolve('.');

function getContentType(filePath) {
    if (filePath.endsWith('.html')) return 'text/html';
    if (filePath.endsWith('.css')) return 'text/css';
    if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) return 'image/jpeg';
    if (filePath.endsWith('.png')) return 'image/png';
    return 'text/plain';
}

const server = createServer((req, res) => {
    const url = req.url === '/' ? '/index.html' : req.url;
    const filePath = resolve(publicDir + url); 

    try {
        const data = readFileSync(filePath);
        const contentType = getContentType(filePath);
        
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);

    } catch (err) {
        if (err.code === 'ENOENT') {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404: Arquivo não encontrado');
        } else {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('500: Erro interno do servidor');
        }
    }
});

server.listen(port, '127.0.0.1', () => {
    console.log(`Servidor rodando em http://127.0.0.1:${port}`);
});