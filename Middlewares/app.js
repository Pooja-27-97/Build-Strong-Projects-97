const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

//middleware
// app.use((req, res, next) => {
//     console.log("Hello, am Middleware");
//     return next();
// });

//logger
// app.use((req, res, next) => {
//     req.time = new Date(Date.now());
//     console.log(req.method, req.time);
//     next();
// });


//callback
// app.use("/random", (req, res, next) => {
//     console.log("am only for random");
//     return next();
// });

app.use("/api", (req, res, next) => {
    let {token} = req.query;
    if(token === "giveaccess") next();
    throw new ExpressError(401, "ACCESS Denaied");
});

app.get("/api", (req, res) => {
    res.send("data");
});

app.get("/", (req, res) => {
    res.send("Am root");
});

app.get("/random", (req, res) => {
    res.send("Am random");
});

app.use((req, res) => {
    res.send("Page not found");
});

app.listen(3000, () => {
    console.log(`Server running on port: ${3000}`);
});