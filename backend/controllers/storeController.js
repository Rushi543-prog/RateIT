const db = require("../utils/db");
// Creating a new store
exports. createStore = async(req,res)=>{
    try{
        const {name,address,owner_id}=req.body;
        await db.execute('INSERT INTO stores (name, address, owner_id) VALUES (?,?,?)',[name,address,owner_id]);
        res.status(201).json({message: 'Store created successfully'});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

//Getting all Stores
exports.getAllStores = async(req,res)=>{
    const [stores]=await db.execute('SELECT * FROM stores');
    res.json(stores);
};

//Get Store By ID
exports.getStoreById =async(req,res)=>{
    const {id}= req.params;
    const [store]=await db.execute('SELECT * FROM stores WHERE id=?',[id]);
    res.json(store[0]);
}
