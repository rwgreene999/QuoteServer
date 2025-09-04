import express, { Request, Response } from "express";

import cors from 'cors';

import { getQuotes } from "./getQuotes";



console.log("hello");


const app = express();

app.use(cors());

const PORT = process.env.PORT || 3000;

app.get("/quote", async (req: Request, res: Response) => {
  try {
    getQuotes()
      .then((data) => {
        console.log(data);
        res.send(data);
      });
  } catch (err) {
    res.send(err);
  }
});

app.get("/hello", (req: Request, res: Response) => {
  const gmt = new Date().toUTCString();
  res.send(`Hello very happy World!  It's currently ${gmt}`);
});


app.get("*", (req: Request, res: Response) => {
  const gmt = new Date().toUTCString();
  res.send(`Running on port ${PORT}   It's currently ${gmt}`);
});


// app.get("/",   (req: Request, res: Response) => {
//   res.status(404).send("");
// });

// app.listen(3000);

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
