const express = require("express");
const app = express();

const bookPath = require("./routes/books");

app.use(express.json());

app.use("/api/books", bookPath);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});