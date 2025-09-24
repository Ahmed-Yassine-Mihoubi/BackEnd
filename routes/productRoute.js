import express from 'express'

import Product from  '../models/product.js'

const router = express.Router()

router.get('/', async (req, res)=>{
    try{
        const products = await Product.find(req.query)

        if(products.length == 0) return res.status(404).send("no products found")
        res.json(products)
    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
    
})
router.post('/', async(req,res)=>{
    try{
        const product = new Product(req.body)
        await product.save()
        res.status(201).send("product created successfully")

    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
})

router.put("/:id", async(req,res)=>{
    try{
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body,{new: true})
        if(!updatedProduct) return res.status('404').send("no products found")
        res.send("product updated successfully")
    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
})
router.delete('/:id', async(req, res)=>{
    try{
        const deletedProduct = await Product.findByIdAndDelete(req.params.id)
        if(!deletedProduct) return res.status('404').send("no products found")
        res.send("product deleted successfully")
    }catch(err){
        console.error(err)
        res.status(500).json({message: arr})
    }
})

export default router