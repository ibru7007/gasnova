import mongoose from 'mongoose';

const distributorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    area: {
        type: String,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

const Distributor = mongoose.model('Distributor', distributorSchema);
export default Distributor;
