require("dotenv").config();

const express = require('express');
const app = express();
const swaggerSpec = require("./src/config/swagger/index")
const swaggerUi = require('swagger-ui-express')
const {connectToDatabase} = require("./src/config/connection/index");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");

const MONGODB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT;

if (!MONGODB_URI || !PORT) {
  console.error(
    "Missing required environment variables: MONGODB_URI, NODE_ENV, PORT",
    {
      MONGODB_URI,
      PORT,
    }
  );
  process.exit(1);
}
app.use(helmet());
app.use(morgan("dev"));

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/",(req,res)=>{
    res.send("Welcome to Ecommerce-backend");
})
app.use("/auth",require("./src/routes/auth/index"))


connectToDatabase(MONGODB_URI);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT} `);
})