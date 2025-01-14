import express from "express";
import mongoose from "mongoose";
import saleRouter from "./routes/sale_route.js";
import cors from "cors";
import bodyParser from 'body-parser'

const port = 5001;
const app = express();


async function main() {
    try {
      await mongoose.connect('mongodb+srv://nusaifputhiyakath1:nusaifpk@stayfind.83mfia7.mongodb.net/Techon', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("DB Connected...");
    } catch (error) {
      console.error("Error connecting to MongoDB:", error);
      process.exit(1); 
    }
  }
  main()

app.use(bodyParser.json())
app.use(cors());
app.use(express.json());

app.use("/api", saleRouter);

app.listen(port,(error) => {
    if(error){
        console.log("Error while listening to server...!");
    }
    else{
        console.log("Server is listening on http://localhost:" + port);
    }
})


