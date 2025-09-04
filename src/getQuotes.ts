import { promises as fs } from "fs";
import path from "path";


export async function getQuotes() {
    try {
        const dataPath = path.join(__dirname, 'data', 'quotes.json');
        const data = await fs.readFile(dataPath, "utf8");
        const quote = getRandomQuote(data);
        return quote;
    } catch (err) {
        console.error('error', err);
        return err;
    }
}


function getRandomQuote(data: string) {
    const quotes = JSON.parse(data);
    const index = Math.floor(Math.random() * quotes.length);
    console.log("index", index, "quote:", quotes[index]);
    console.log("index", index, "quote:", quotes[index]);
    return quotes[index];
}

