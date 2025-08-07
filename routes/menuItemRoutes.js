const express = require('express');
const router = express.Router();
//const Person = require('./../person');
const MenuItem = require('./../menu');


//post route to aDD a menu to store the value of menu by post method
router.post('/',async(req,res)=>{
  try{
    console.log(req.body);
    const menudata = req.body;
    const newmenudata =new MenuItem(menudata);
    const response = await newmenudata.save();
    console.log("data saved");
    res.status(200).json(response);
  }catch{
      console.log(err);
      res.status(500).json({error:"internal server error...!"})
  }
});

router.get('/', async(req,res)=>{
  try{
    const data =await MenuItem.find();
  console.log('data fetched');
  res.status(200).json(data);
  }catch{
    console.log(err);
    res.status(500).json({error: 'internal server error...!'})
    
  }
});

    router.get('/:tasteType',async(req,res)=>{
      try{
        const tasteType = req.params.tasteType;
        if(tasteType=='spicy' || tasteType=='sour'||tasteType=='sweet'){
          const response = await MenuItem.find({taste:tasteType});
          console.log('menuitem data fetched as tasteType');
          res.status(200).json(response);
        }else{
          res.status(404).json({error:'invallid tasteType'});
        }
      }catch(err){
        console.log(err);
        res.status(500).json({error:'internal server error'})
      }
    })

    router.put('/:id',async(req,res)=>{
    try{
        const menuID = req.params.id;
    const updateMenuData = req.body;
    const response = await MenuItem.findByIdAndUpdate(menuID,updateMenuData,{
        new: true,
        runValidators: true,
    });
    if(!response){
        return res.status(404).json({error:'Menuitem not found'});
    }
    console.log('menun Updated...!');
    res.status(200).json(response);
    }catch{
        console.log(err);
        res.status(500).json({error:'Internal server error...!'});
    }

    router.delete('/:id',async(req,res)=>{
        try{
            const menuID = req.params.id;// Extract the id  from the URL parameter
            //assuming you have MenuItem Modal(table name)....
            const response = await MenuItem.findByIdAndDelete(menuID);// at mongoDB operation
            if(!response){
                return res.status(404).json({error:'menuItem not found'});
            }
            console.log('menuItem updated');
            res.status(200).json(response);
        }catch{
            console.log(err);
            res.status(500).json({error: 'internal server error....!'});
        }
    });

    
});

module.exports = router;