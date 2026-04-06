const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/rsvp", (req, res) => {

let newData = req.body;

let data = [];

if (fs.existsSync("rsvp.json")) {

data =
JSON.parse(
fs.readFileSync("rsvp.json")
);

}

data.push(newData);

fs.writeFileSync(
"rsvp.json",
JSON.stringify(data, null, 2)
);

res.send({ success: true });

});

app.listen(3000, () => {

console.log(
"Server running on port 3000"
);

});