
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Team from './models/Team.js';

dotenv.config();

const checkTeam = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const teams = await Team.find({});
        console.log('--- Teams ---');
        teams.forEach(team => {
            console.log(`Team ID: ${team._id}`);
            console.log(`Name: ${team.name}`);
            console.log('Members:');
            team.members.forEach(m => {
                console.log(`  - User ID: ${m.user}, Role: ${m.role}`);
            });
            console.log('----------------');
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

checkTeam();
