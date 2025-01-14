import saleModel from "../model/sale_schema.js"
import { joiSaleSchema } from "../model/validationSchema.js"

export const createSale = async (req,res) => {
    const {value, error} = joiSaleSchema.validate(req.body)
    const {date, person, branch, amount, note} = value;
    console.log("value",value)

    
    if(error){
        res.status(404).json({
            status:"error",
            message:error.details[0].message
        })
    }
    
    await saleModel.create({
        date,
        person,
        branch,
        amount,
        note,
    })

    return res.status(201).json({
        status: "Success",
        message: "Sale added Successfully..."
    })
} 


export const GetSales = async (req,res) => {
    const allSales = await saleModel.find()

    if(!allSales){
        return res.status(404).json({
            status:"success",
            message:"no sales found"
        })
    }

    else{
        return res.status(200).json({
            status: "success",
            message: "Sales Fetched Successdfully..",
            data: allSales
        })

    }

}