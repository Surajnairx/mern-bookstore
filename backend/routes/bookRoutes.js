import express from 'express';
import {Book} from '../models/bookModel.js';

const router = express.Router();

router.post("/books", async (req, res) => {
    try {
        if (!req.body || !req.body.title || !req.body.author || !req.body.publishYear) {
            return res.status(400).send({ error: "Missing required fields" });
        }

        const { title, author, publishYear } = req.body;
        const book = await Book.create({ title, author, publishYear });
        res.status(201).json(book);
        
    } catch (error) {
        console.error("Error creating book:", error);
        res.status(500).send({ error: "Internal Server Error" });
    }
});

router.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json({
            count: books.length,
            books: books
        });
    } catch (error) {
        console.error("Error fetching books:", error);
        res.status(500).send({ error: "Internal Server Error" });
    }
});


router.get("/books/:id", async (req, res) => {
 
    const {id} = req.params;
    try {
        const book = await Book.findById(id);
        if (!book) {
            return res.status(404).send({ error: "Book not found" });
        }
        res.status(200).json(book);
    } catch (error) {
        console.error("Error fetching book:", error);
        res.status(500).send({ error: "Internal Server Error" });
    }
});

router.put("/books/:id", async (req, res) => {
    try{
        if (!req.body || !req.body.title || !req.body.author || !req.body.publishYear) {
            return res.status(400).send({ error: "Missing required fields" });
        } 
        const {id} = req.params;

        const result = await Book.findByIdAndUpdate(id, req.body, { new: true });

        if (!result) {
            return res.status(404).send({ error: "Book not found" });
        }

        return res.status(200).json("Book updated successfully");
    }
    catch (error) {
        console.error("Error updating book:", error);
        res.status(500).send({ error: "Internal Server Error" });
    }
});

router.delete("/books/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const result = await Book.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).send({ error: "Book not found" });
        }

        return res.status(200).json("Book deleted successfully");
    } catch (error) {
        console.error("Error deleting book:", error);
        res.status(500).send({ error: "Internal Server Error" });
    }
});

export default router;