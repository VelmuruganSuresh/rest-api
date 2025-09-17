const express = require('express');

const app = express();

app.use(express.json());

const books = [
    {
        id:1,
        title:'book 1'
    },
    {
        id:2,
        title:'book 2'
    },
    {
        id:3,
        title:'book 3'
    }
]

app.get('/',(req,res)=>{
    res.json({
        message:'welcome to book store api'
    });
})

app.get('/get',(req,res)=>{
    res.json(books);
})
//get a single book based on the id
app.get('/get/:id',(req,res)=>{
    const book = books.find(item=>item.id === Number(req.params.id));
    if(book){
        res.json(book);
    }else{
        res.status(404).json
        ({message:'book not found'});
    }
})

//add a new book

app.post('/add',(req,res)=>{
    const newBook = {
        id:books.length + 1,
        title: `Book ${books.length+1}`
    }

    books.push(newBook);
    res.status(200).json({
        data:newBook,
        message:'newBook is added successfully'
    })
})

//update the book

app.put('/update/:id',(req,res)=>{
    const currBook = books.find(item=> item.id === Number(req.params.id));
    if(currBook){
        currBook.title  = req.body.title || currBook.title
        res.status(200).json({
            message:`updated successfully ${req.params.id}`,
            data:currBook
        })
    }else{
        res.status(404).json({
            message:'not found'
        })
    }
})

//delete a book

app.delete('/delete/:id',(req,res)=>{
    const indexfindBook = books.findIndex(item=>item.id === Number(req.params.id));
    if(indexfindBook!==-1){
        const deletedBook = books.splice(indexfindBook,1);
        res.status(200).json({
            message:`successfully deleted the book ${indexfindBook}`,
            data:deletedBook[0]
        })

    }else{
        res.status(404).json({
            message:'book not found'
        })
    }
})

const port = 3000;

app.listen(port,()=>{
    console.log(`server is running ${port}`);
    
})