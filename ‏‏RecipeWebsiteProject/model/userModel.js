import mongoose from 'mongoose';

const userModel = mongoose.Schema({
    // _id: {
    //     type: String,
    //     required: true,
    // },
    NameUser: {
        type: String,
        required: true,
    },
    PassUser: {
        type: String,
        required: true,
        unique: true
    },
    PhonUser: {
        type: String,
        required: false,
    },
    AddressUser: {
        type: String,
        required: false,
    },
    IsManasser: {
        type: Boolean,
        required: false,
    },
    FavoriteRecipes: [{
    type: String,
    ref: 'recipeController'
}]

})

export default mongoose.model('usercollection', userModel);
