import express from "express";
import dotenv from "dotenv";

const app = express();

// middleware to parse the body of the request
app.use(express.json());

dotenv.config();

const PORT = process.env.PORT || 3400;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
