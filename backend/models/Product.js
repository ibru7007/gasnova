import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    weight: {
        type: String,
    },
    type: {
        type: String,
        enum: ['domestic', 'commercial'],
        default: 'domestic',
    },
    stock: {
        type: Number,
        default: 0,
    },
    description: {
        type: String,
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});

const Product = mongoose.model('Product', productSchema);
export default Product;
