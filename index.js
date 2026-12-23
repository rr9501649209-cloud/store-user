const { faker } = require('@faker-js/faker');
const express = require("express") ;

const  methodOverride = require('method-override')

const app = express() ;

const mySql  = require('mysql2') ;

const path = require('path') ;

app.set("view engine" , "ejs") ;
app.set("views" , path.join(__dirname , "/views")) ;
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
require("dotenv").config();

const connection = mySql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
});

let users = [] ;

function createRandomUser() {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password()
  ] ;
}


for(let i=0 ; i<100 ; i++){
    users.push(createRandomUser()) ;
}

let values = users.map((user) => [
    user.id,
    user.username,
    user.email,
    user.password
]);

// let q = "INSERT INTO app_users (id , username , email , password ) VALUES ?"

// try {
//    connection.query(q , [users] ,  (err,result)=>{
//     if(err) throw err ;
//     console.log(result) ;
//    });
// } catch (err) {
//   console.log(err);
// }

// connection.end();

// get route 

app.get("/" , (req, res)=>{
  let q = ` SELECT COUNT(*) FROM app_users ` ;
  try{
      connection.query(q , (err,result)=>{
        if (err) {
            console.log("ERROR:", err);
            return res.send("Something went wrong");
        }

        console.log(result[0]["COUNT(*)"]) ;
        // res.send(result[0]["COUNT(*)"]) ;

        let count = result[0]["COUNT(*)"] ;
        res.render("home.ejs", {count}) ;
      })
  }catch(err){
    console.log("ERROR:" , err) ;
    res.send("SOME ERROR IS OCCURED") ;
  }
})

// show users route 

app.get("/user" , (req,res)=>{
  let q = ` SELECT * FROM app_users ` ;
  try{
      connection.query(q , (err,result)=>{
        if (err) {
            console.log("ERROR:", err);
            return res.send("Something went wrong");
        }

        console.log(result) ;
        let arr = result ;
        res.render("show.ejs" ,  {arr}) ;
      })
  }catch(err){
    console.log("ERROR:" , err) ;
    res.send("SOME ERROR IS OCCURED") ;
  }
})
// add new user


app.post("/user", (req, res) => {
    let { id, userName, email, password } = req.body;

    id = id.trim();
    userName = userName.trim();
    email = email.trim();


    if (!id || !userName || !email || !password) {
        return res.send("Empty fields detected. Please provide all details");
    }
   
    if (!email.includes("@") || !email.includes(".")) {
        return res.send("Invalid email");
    }

    let q = `INSERT INTO app_users (id, username, email, password)
             VALUES (?, ?, ?, ?)`;

    connection.query(q, [id, userName, email, password], (err, result) => {
        if (err) {
            console.log("ERROR:", err);
            return res.status(500).send("Some error occurred");
        }

        console.log("User Added");
        res.redirect("/user");
    });
});


// edit user 

app.get("/user/:id/edit" , (req,res)=>{
  let { id } = req.params ;

  let q = `SELECT * FROM app_users WHERE id = '${id}' ` ;

  try{
    connection.query(q , (err ,result)=>{
        if (err) {
            console.log("ERROR:", err);
            return res.send("Something went wrong");
        }

      console.log("This user is going to be changed : " , result[0]) ;

      let user = result[0] ;
      
      res.render("edit.ejs" , {user}) ;
    })
  }catch(err){
    console.log("Error" , err) ;
  }
})

app.patch("/user/:id" , (req,res)=>{
  let id = req.params.id ;
  let { userName } = req.body ;

  console.log(userName) ;
  console.log(id) ;

  let q = `UPDATE app_users  SET username = "${userName}" WHERE id = "${id}" ` ;

  try{
      connection.query(q , (err,result)=>{
        if (err) {
            console.log("ERROR:", err);
            return res.send("Something went wrong");
        }
        
        console.log("The username successfully changed!") ;
        res.redirect("/user") ;
      })
  }catch(err){
    console.log("Error: " , err) ;
  }
})

// delete user 

app.get("/user/:id/delete" , (req,res)=>{
  let { id } = req.params ;

  let q = `SELECT * FROM app_users WHERE id = '${id}' ` ;

  try{
    connection.query(q , (err ,result)=>{
        if (err) {
            console.log("ERROR:", err);
            return res.send("Something went wrong");
        }

      console.log("This user is going to be deleted : " , result[0]) ;

      let user = result[0] ;
      
      res.render("delete.ejs" , {user}) ;
    })
  }catch(err){
    console.log("Error" , err) ;
  }
})

app.delete("/user/:id" , (req,res)=>{
  let id = req.params.id ;
  let { password } = req.body ;

  console.log(id) ;

  let q = `SELECT password FROM app_users  WHERE id = "${id}" ` ;

  try{
      connection.query(q , (err,result)=>{
        if (err) {
            console.log("ERROR:", err);
            return res.send("Something went wrong");
        }

        let realPassword = result[0]["password"] ;


        if (password !== realPassword) {
          return res.send("Incorrect password!");
        }

        
        let q2 = `DELETE FROM app_users WHERE id = ?`;

        connection.query(q2, [id], (err, result) => {

        if (err) {
            console.log("ERROR:", err);
            return res.send("Something went wrong");
        }

        res.redirect("/user") ;

        });
        
      });
  }catch(err){
    console.log("Error: " , err) ;
  }

});

app.listen("8080" , ()=>{
  console.log("server is listning to the port 8080") ;
})

