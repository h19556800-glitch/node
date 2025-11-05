const express = require('express');
const app = express();
const port = 3000;

app.get('/',(req,res)=>{
    res.status(200).json({message:'this is GET http'});
})

app.post('/',(req,res)=>{
    res.status(200).json({message:'this is POST http'});
})

app.put('/',(req,res)=>{
    res.status(200).json({message:'this is put http'});
})

app.delete('/',(req,res)=>{
    res.status(200).json({message:'this is delete http'});
})


app.get('/:id',(req,res)=>{
    res.status(200).json({message:'this is POST http'});
})

app.listen(port,()=>{
    console.log(`server is running on port (${port})`);
});