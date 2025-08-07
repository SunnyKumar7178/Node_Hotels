// const notes= require('./notes.js');
// var _=require('lodash');
// var fs=require('fs');
// var os=require('os');
// var _= require('lodash');
// var user=os.userInfo();
// console.log(user);
// console.log(user.username);
// fs.appendFile('sunny.txt','hello'+user.username+'!\n',function(){
//     console.log("file is created");
// });
// fs.appendFile('notes.js',"",function(){
//     console.log("hello notes");
// });

// console.log(notes.age);
// console.log(notes.c);
// var data=["person","person",1,2,1,2,'name','age',"2"];
// var filter=_.uniq(data);
// console.log(filter);
// console.log(_.isString(true));

// const jasonString ='{"name":"sunny", "age":23, "city":"patna"}';
// const objjson = JSON.parse(jasonString);
// console.log(objjson.city);

// const JsObjToConvertjson = {
//     name: "Sunny",
//     age: 25
// };
// const jsonFormet = JSON.stringify(JsObjToConvertjson);
// console.log(jsonFormet);
// console.log(typeof jsonFormet);

















// const express = require('express');
// const db = require('./db');

// // here app performed as  application for express library
// // now we have store the blueprint of express in app variable
// const app = express(); 


// // get is a method and it use for only take the data to server and nor update,delete or neither any type of modification


// // app.get('/',function(req, res){   
// //     res.send('Welcome to my hotel!!');
// //     console.log("server is created");
    
// // });

// // app.get('/chicken',(req,res)=>{
// //     res.send('chicken is avilable');
// // });

// // app.get('/idli',(req,res)=>{
// //     var customised_idli = {
// //         name: "Rava idli",
// //         size: "10 cm diameter",
// //         shambhar: true,
// //         chutney:false
// //     }
// //     res.send(customised_idli);
// // });

// // here my server locate at this port no. and my port no. is 3000
// app.listen(3000,()=>{
//     console.log('listning on port number 3000');
// });







//const Person = require('./person');
//const MenuItem = require('./menu');




// // Define routes
// app.get('/', (req, res) => {
//   res.send('Welcome to my hotel!!');
// });

 

// app.get('/chicken', (req, res) => {
//   res.send('Chicken is available');
// });

// app.get('/idli', (req, res) => {
//   res.send({
//     name: "Rava idli",
//     size: "10 cm diameter",
//     shambhar: true,
//     chutney: false
//   });
// });

// server.js
const express = require('express');

// 🔗 Connect to MongoDB

// Setup Express
const app = express();
const db = require('./db');  // This runs db.js and establishes the connection
require('dotenv').config();

const bodyparser=require('body-parser');
app.use(bodyparser.json()); //req.body
 

// import the router files
 const menuItemRoutes= require('./routes/menuItemRoutes');
 const personRoutes= require('./routes/personRoutes');

// use the routers
  app.use('/menu',menuItemRoutes);
  app.use('/person',personRoutes);

// Start the server
//const PORT = 3000;
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


