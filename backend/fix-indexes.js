import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const fixIndexes = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const collection = mongoose.connection.collection('users');

        // List current indexes
        const indexes = await collection.indexes();
        console.log('Current Indexes:', indexes.map(i => i.name));

        // Indexes to drop that don't match our current schema
        const indexesToDrop = ['username_1', 'problemSolved_1'];

        for (const indexName of indexesToDrop) {
            if (indexes.find(i => i.name === indexName)) {
                console.log(`Found conflicting index: ${indexName}. Dropping it...`);
                await collection.dropIndex(indexName);
                console.log(`✅ Successfully dropped index: ${indexName}`);
            } else {
                console.log(`Index ${indexName} not found (already clean).`);
            }
        }

        // List indexes again to verify
        const newIndexes = await collection.indexes();
        console.log('Remaining Indexes:', newIndexes.map(i => i.name));

    } catch (error) {
        console.error('❌ Error fixing indexes:', error);
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
};

fixIndexes();
