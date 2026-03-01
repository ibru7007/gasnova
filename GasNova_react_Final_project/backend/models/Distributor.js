import mongoose from 'mongoose';

const distributorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    email: {
        type: String,
    },
    location: {
        lat: { type: Number },
        lng: { type: Number },
    },
    serviceArea: {
        type: String,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});

const Distributor = mongoose.model('Distributor', distributorSchema);
export default Distributor;
