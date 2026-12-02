// console.log("Welcome to CoreStack!");
// console.log("My Backend Journey Starts Today!");
// console.log(10 + 20);



const express = require ('express');
const app = express();


// midddle

app.use(express.urlencoded ({extended : true}));

// HTML Form
app.get('/', (req, res) => {
    res.send(`
        <form action="/data" method="POST">
            <input name="username" placeholder="Your Name">
            <input name="email" placeholder="Your Email">
            <button type="submit">Submit</button>
        </form>
    `);
});

// Data Receive
app.post('/data', (req, res) => {
    console.log(req.body);
    res.send("Data Received!");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});