const express = require("express");
const cors = require("cors"); 

const clientesRoutes = require("./src/routes/clientes.routes.js");
const produtosRoutes = require("./src/routes/produtos.routes.js");
const pedidosRoutes = require("./src/routes/pedidos.routes.js");

const app = express();

app.use(cors());
app.use(express.json());

app.use(clientesRoutes);
app.use(produtosRoutes);
app.use(pedidosRoutes);

app.listen(3000, () => {
   console.log("Servidor Online na porta 3000");
});