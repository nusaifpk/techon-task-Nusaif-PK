import mongoose from "mongoose";


const saleScheama = new mongoose.Schema({
    date: String,
    person: String,
    branch: String,
    amount: Number,
    note: String,
})

const saleModel = mongoose.model('sales',saleScheama)
export default saleModel;   