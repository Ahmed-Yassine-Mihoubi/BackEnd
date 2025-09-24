import express from 'express'

import User from  '../models/user.js'

const router = express.Router()

router.get('/', async (req, res)=>{
    try{
        const users = await User.find(req.query)

        if(users.length== 0) return res.status(404).send("no users found")
        res.json(users)
    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
    
})
router.post('/', async(req,res)=>{
    try{
        const user = new User(req.body)
        await user.save()
        res.status(201).send("user created successfully")

    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
})

router.put("/:id", async(req,res)=>{
    try{
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body,{new: true})
        if(!updatedUser) return res.status(404).send("no users found")
        res.send("user updated successfully")
    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
})

router.delete('/:id', async(req, res)=>{
    try{
        const deletedUser = await User.findByIdAndDelete(req.params.id)
        if(!deletedUser) return res.status(404).send("no users found")
        res.send("user deleted successfully")
    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
})

export default router