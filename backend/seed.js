import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB Atlas');

        // Clear existing users
        await User.deleteMany({});
        console.log('🗑️  Cleared existing users');

        const salt = await bcrypt.genSalt(10);

        const users = [
            {
                name: 'Admin User',
                username: 'admin',
                email: 'admin@gasnova.com',
                password: await bcrypt.hash('admin123', salt),
                role: 'admin',
            },
            {
                name: 'Test User',
                username: 'testuser',
                email: 'test@gasnova.com',
                password: await bcrypt.hash('test123', salt),
                role: 'user',
            },
        ];

        await User.insertMany(users);
        console.log('✅ Seeded users:');
        console.log('   👤 username: testuser  | password: test123  | role: user');
        console.log('   🛡️  username: admin     | password: admin123 | role: admin');

        await mongoose.disconnect();
        console.log('✅ Done! Check Atlas → gasnova → users collection.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seed failed:', err.message);
        process.exit(1);
    }
};

seed();
