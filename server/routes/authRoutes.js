
const router=require('express').Router();
router.post('/login',(req,res)=>res.json({token:'jwt-token'}));
module.exports=router;
