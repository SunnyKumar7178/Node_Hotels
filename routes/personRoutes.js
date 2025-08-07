const express = require('express');
const router = express.Router();
const Person = require('./../person');
//const MenuItem = require('./../menu');

//post route to aDD a person to stotre the value of person by post method
router.post('/', async (req,res)=>{
    
    
    try{
      const NewPersonData =req.body;   //assuming the req.body contains the person data
      const newPerson = new Person(NewPersonData);
      const response = await newPerson.save();
      console.log('data saved ');
      res.status(200).json(response);

    }catch(err){
        console.log(err);
        res.status(500).json({error: 'internal server error'});
        
    }
    
     // newPerson.name=NewPersonData.name;
    // newPerson.age=NewPersonData.age;
    // newPerson.work=NewPersonData.name;
    // newPerson.mobile=NewPersonData.name;
    // newPerson.email=NewPersonData.name;
    // newPerson.address=NewPersonData.name;
    // newPerson.salary=NewPersonData.name;

});
router.get('/',async (req,res)=>{
  try{
    const data =await Person.find();
    console.log("Data fetched...!");
    res.status(200).json(data);
  }catch{
      console.log(err);
      res.status(500).json({error:"Internal server error"})
  }
});

router.get('/:workType',async (req,res)=>{
  try{
      const workType = req.params.workType;  // extract the workType
  if(workType=="Chef"||workType=="Manager" ||workType=="Waiter"){
    const response = await Person.find({work:workType});
    console.log("resonse fetched");
    res.status(200).json(response);
  }else{
    res.status(404).json({error:"invalid work type:"});
  }
  }catch(err){
    console.log(err);
    res.status(500).json({error:"internal server error...!"});
  }
});

// Data update in mongoDB using put method

router.put('/:id',async (req,res)=>{
    try{
        const personID = req.params.id;// Extract the id from the URL parameter
        const updatePersonData = req.body;
        const response = await Person.findByIdAndUpdate(personID,updatePersonData,{
        new:true,//return the updated data
        runValidators: true,// run mongoose validation
    });
    if(!response){
         return res.status(404).json({error:'person not found'});
    }
    console.log('person updated');
    res.status(200).json(response);
    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error...!'});
        
    }
});

router.delete('/:id',async(req,res)=>{
   try{
     const personID= req.params.id;// Extract the id from the URL parameter
    // Assuming you have a person modal
    const response = await Person.findByIdAndDelete(personID);
    if(!response){
        return res.status(404).json({error:'person not found'})
    }
    console.log('person Deleted');
    res.status(200).json(response);
   }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error...!'});
   }
})
module.exports = router;