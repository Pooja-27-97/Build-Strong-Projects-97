const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Naruto Shipudden');
});

app.get('/naruto', (req, res) => {
  res.send('Hello, Naruto');
});

app.get('/sasuke', (req, res) => {
  res.send('Hello, Sasuke');
});

// app.get('*', (req, res) => {
//     res.send("Not found!");
// })

// app.use((req, res) => {
//     console.log("request recivied");
//     // res.send({
//     //     name: "Sasuke",
//     //     age: 20,
//     //     gender: "male"
//     // });

//     res.send("<h1>Sasuke Uchiha</h1>")
// });

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});