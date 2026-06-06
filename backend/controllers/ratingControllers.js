const db = require("../config/db");
//Add rating
exports.addRating =
async (req,res)=>{

    const {store_id, rating} = req.body;

    const userId = req.user.id;

    const [existing] = await db.execute(`SELECT * FROM rating WHERE user_id=? AND store_id=? `,[ userId, store_id ]);

    if(existing.length > 0)
    {
        return res.status(400)
        .json({message:"Already Rated"});
    }

    await db.execute(`INSERT INTO rating(user_id, store_id, rating) VALUES (?,?,?) `,[ userId,store_id,rating]);

    res.status(201).json({message:"Rating Added"});
};

//Update Rating
exports.updateRating =
async (req,res)=>{

    const { id } =req.params;

    const {rating} = req.body;

    await db.execute(`UPDATE rating SET rating=?,WHERE id=?`,[rating,id]);

    res.json({message:"Rating Updated"});
};

//Delete Ratng
exports.deleteRating =
async (req,res)=>{

    const { id } =req.params;

    await db.execute(`DELETE FROM rating WHERE id=?`,[id]);

    res.json({message:"Rating Deleted"});
};

//Get Rating ofr stores
exports.getStoreRatings =
async (req,res)=>{

    const { storeId } = req.params;

    const [ratings] = await db.execute(`SELECT r.id, r.rating, u.name FROM ratings r JOIN users u ON r.user_id=u.id WHERE r.store_id=?`,[storeId]);

    res.json(ratings);
};

//Get Owner Ratings
exports.getOwnerRatings =
async (req,res)=>{

    const ownerId = req.user.id;

    const [ratings] = await db.execute(` SELECT s.name AS store_name, r.rating FROM ratings r JOIN stores s ON r.store_id=s.id WHERE s.owner_id=? `, [ownerId]);

};