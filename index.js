const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();

server.use(jsonServer.defaults());

const router = jsonServer.router(
  path.join(__dirname, 'db.json')
);

server.use(router);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});