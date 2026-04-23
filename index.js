import mysql2 from 'mysql2'
import express from 'express'
const port=8001
const app=express()
app.use(express.json())
const connection=mysql2.createConnection({
    host:"localhost",
    port:3306,
    database:"retail",
    user:"root",
    password:"root",
    
})
connection.connect((err) => {
  if (err) return console.error(err.message);
  console.log('Connected to the MySQL server.');
});

app.post('/add-suplier',(req,res)=>{
  const {name,contact_number}=req.body
  const query="insert into supliers (name,contact_number) values(?,?) "
  connection.execute(query,[name,contact_number],(err,result)=>{
    if(err)
        return res.status(500).json({error:err.message})
    res.status(201).json({message:"supplier added successfully!"})
  })
})

app.post('/add-products',(req,res)=>{
  const values=req.body.products.map(p=>[p.name,p.price,p.quantity,p.suplier_id])

  const query="insert into products (name,price,quantity,suplier_id) values ?"
  connection.query(query,[values],(err,result)=>{
        if(err)
        return res.status(500).json({error:err.message})
    res.status(201).json({message:"products added successfully!"})

  })
})

app.patch('/update-product/:id',(req,res)=>{
  const {price}=req.body
  const{id}=req.params
  const query="update products set price=? where id=?"
  connection.execute(query,[price,id],(err,result)=>{
      if(err)
        return res.status(500).json({error:err.message})
      if(result.affectedRows===0)
        return res.status(404).json({message:"product not found"})
      res.status(201).json({message:"product updated successfully!"})

  })
})

  app.delete('/delete-product/:id',(req,res)=>{
  const{id}=req.params
  const query="delete from products where id=?"
  connection.execute(query,[id],(err,result)=>{
      if(err)
        return res.status(500).json({error:err.message})
      if(result.affectedRows===0)
        return res.status(404).json({message:"product not found"})
      res.status(201).json({message:"product deleted successfully!"})

  })
})
//////don't
app.get('/product-quantity',(req,res)=>{
    const query="select  name, quantity from products"
    connection.execute(query,[],(err,result)=>{
       if(err)
        return res.status(500).json({error:err.message})
      res.status(201).json({message:"your data",result})
    })
})


app.get('/max-sold',(req,res)=>{
  const query="select name from products  where id=(select max(quantity_sold) from sales)"
  connection.execute(query,[],(err,result)=>{
      if(err)
        return res.status(500).json({error:err.message})
      const maxProduct=result[0].name
      res.status(201).json({message:"the max product sold is ",maxProduct})
    })
})




app.post('/sold',(req,res)=>{
  const {product_id,quantity_sold}=req.body
  const query="insert into sales (product_id ,quantity_sold) values(?,?)"
  connection.execute(query,[product_id,quantity_sold],(err,result)=>{
      if(err)
        return res.status(500).json({error:err.message})
      res.status(201).json({message:"sales added to product successfully!"})

  })
})

app.get('/supliers',(req,res)=>{
  const query='select * from supliers where name like "f%"  '
  connection.execute(query,[],(err,result)=>{
      if(err)
        return res.status(500).json({error:err.message})
      res.status(201).json({data:result})
  })
})


 app.listen(port,()=>{
 console.log(`server is running on port:${port}`)
 })



























// app.post('/register',(req,res)=>{
//   const{first_name,last_name,email,password,date_of_birth}=req.body
//   //check email
//   const query="select * from users where email=?"
//   connection.execute(query,[email],(err,result)=>{
//     if(err)
//       return res.status(500).json({error:err.message})
//     if(result.length>0)
//       res.status(500).json({message:"email already exist"})
//     //insert user
//     const insertQuery='insert into users(first_name,last_name,email,password,date_of_birth) values(?,?,?,?,?)'
//     connection.execute(insertQuery,
//       [first_name,last_name,email,password,date_of_birth],
//       (err,result)=>{
//        if(err)
//          return res.status(500).json({error:err.message})
//        res.status(201).json({message:"user created successfully!"})
      
//     })
    
//   })
  
// })



// //login
// app.post('/login',(req,res)=>{
//   const{email,password}=req.body
//   const query="select * from users where email=? and password=?"
//   connection.execute(query,[email,password],(err,result)=>{
//     if(err)
//       return res.status(500).json({error:err.message})
//     if(result.length===0)
//       return res.status(404).json({message:"User not found"})
//     res.status(200).json({message:"login successfully",result})

//   })
// })



// app.get('/get-profile/:id',(req,res)=>{
//   const {id}=req.params
//   const query="select first_name , last_name , email , year(curdate())-year(date_of_birth) as age from users where id=?"
//   connection.execute(query,[id],(err,result)=>{
//     if(err)
//       return res.status(500).json({error:err.message})
//     if(result.length===0)
//       return res.status(404).json({message:"User not found"})
//     res.status(200).json({message:"user profile:",result})
    
//   })

// })


// app.patch('/update/:id',(req,res)=>{
//   const{id}=req.params
//   const {first_name,last_name}=req.body
//   const query="update users set first_name=? , last_name=? where id=?"
//   connection.execute(query,[first_name,last_name,id],(err,result)=>{
//     if(err)
//       return res.status(500).json({error:err.message})
//     if(result.affectedRows===0)
//       return res.status(404).json({message:"User not found"})
//     res.status(200).json({message:"User updated successfully",result})
//   })
// })
// 
//**********************************************************************
// CREATE table IF NOT EXISTS products(
//     id int(11) PRIMARY KEY NOT null AUTO_INCREMENT,
//     name varchar(255) not null ,
//     price int(11) NOT null,
//     quantity int(11) ,
//     supplier_id varchar(255),
//     FOREIGN key(supplier_id) REFERENCES supplier(id),
//     createAt timestamp DEFAULT CURRENT_TIMESTAMP,
//     updateAt timestamp DEFAULT CURRENT_TIMESTAMP,
//     deletAt timestamp DEFAULT null
    

    
//     )
/*
MY Queries:
1.
2.
3.alter TABLE supliers modify contactNumber varchar(15);

*/