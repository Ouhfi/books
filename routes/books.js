const express = require("express");
const Joi = require("joi");

const routes = express.Router();

const books = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        year: 2008
    },
    {
        id: 2,
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        year: 1999
    },
    {
        id: 3,
        title: "JavaScript: The Good Parts",
        author: "Douglas Crocked",
        year: 2008
    }
];

routes.get("/" , (req , res) => {
    res.status(200).json(books);
})

routes.get("/:id" , (req , res) => {
    const book = books.find( b  => b.id === parseInt(req.params.id))
    if (book) {
        res.status(200).json(book);
    }
    else 
    {
        res.status(404).json({message : "book is not found "});
    }

    res.json(book);
});



routes.post("/", (req, res) => {
const schema = Joi.object({
    title: Joi.string().trim().min(3).max(100).required(),
    author: Joi.string().trim().min(3).max(100).required(),
    year: Joi.number().min(0).required(),
});

  const {error} = schema.validate(req.body);
  if(error)
    {
        res.status(400).json({message: error.details[0].message});
    } 
    console.log(req.body);

    const book = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        year: req.body.year,
    };

    books.push(book);

    res.status(201).json(book);
});

module.exports = routes;