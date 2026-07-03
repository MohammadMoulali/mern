const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const names1=[];
/*
function hello(req,res){
    res.json({message:"Hello World"});
}

function add(req,res){

    const a=parseInt(req.query.a);
    const b=parseInt(req.query.b);
    const sum=a+b;
    res.json({sum:sum});
}
function volumesphere(req,res){
    const r=Number(req.query.r);
    const pi=3.14;
const vol=(4/3)*pi*(r**3);
res.json({volume:vol});
}

function names(req,res){
    const {name}=req.body;
    if (!name){
        return res.json({
            error:"please add the name",
        });
    }
    names1.push(name);
    res.json({
        message:"success",
        data:names1,
    });
   

}


app.get("/",hello);
app.get("/add",add);
app.get("/vol",volumesphere);
*/
app.post("/name",(req,res)=>{
    const {name}=req.body;
    if (!name){
        return res.status(400).json({
            error:"please add the name",
        });
    }
    names1.push(name);
    res.status(200).json({
        message:"name added successfully",
        data:names1,
    });
});


app.get("/names",(req,res)=>{
    res.status(200).json({
        message:"success",
        data:names1,
    });
});

app.get("/names/:index",(req,res)=>{
    const index=parseInt(req.params.index);
    if (index<0 || index>=names1.length){
        return res.status(404).json({
            error:"index out of bounds",
        });
    }
    res.status(200).json({
        message:"success",
        data:names1[index],
    });
});

app.put("/names/:index",(req,res)=>{
    const index=parseInt(req.params.index);
    const {name}=req.body;  
    if (!name){
        return res.status(400).json({
            error:"please provide a name",
        });
    }
    names1[index]=name;
    res.status(200).json({
        message:"name updated successfully",
        data:names1[index],
    });
});

app.delete("/names/:index",(req,res)=>{
    const index=parseInt(req.params.index);
    if (index<0 || index>=names1.length){
        return res.status(404).json({
            error:"index out of bounds",
        });
    }
    names1.splice(index,1);
    res.status(200).json({
        message:"name deleted successfully",
        data:names1,
    });
});
app.listen(PORT);

