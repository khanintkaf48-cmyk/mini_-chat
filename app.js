const express = require("express");
const app = express();
const Expresserror = require ("./Expresserror");

// middlewear

// app.use ((req, res, next) => {
//     console.log("hii i am 1st middelwear");
//      next();
// });

// app.use ((req, res, next) => {
//     console.log("hii i am second middelwear");
//      next();
// });

// Logger milddelwear information

app.use("/api", (req, res, next) => {
    let {token} = req.query;

    if (token === "giveaccess") {
        next();
    }
    throw new Expresserror (401, "ACCESS DENTID!");
})

app.get("/api", (req, res)=> {
    res.send("data!");
});

 

app.get ("/random", (req, res) => {
    res.send("this is a rendom page");
});

app.get("/err", (req, res, next) => {
    absc = abdx;
});

app.get("/admin", (req, res) => {
    throw new Expresserror(403, "Acess to admin in forbdin!");
});



app.get ("/", (req, res) => {
    res.send("hii i am root");
});

app.use((err, req, res, next) => {
    let {status, massage} = err;

    res.status(status).send(massage);

     
});

app.listen(8080, () => {
    console.log("server Listing to port 8080:");
});