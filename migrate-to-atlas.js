/**
 * Migrate all local MongoDB data → Atlas
 * Copies every collection from local connecthub to Atlas connecthub
 */
require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const { MongoClient } = require('mongodb');

const LOCAL_URI = 'mongodb://127.0.0.1:27017/connecthub';
const ATLAS_URI = 'mongodb+srv://pavansairouthu:pavan9030668570@cluster0.cwngxy5.mongodb.net/connecthub?appName=Cluster0';

async function migrate() {
  console.log('\n🔄 Starting migration: Local → Atlas\n');

  // Connect to both databases
  const localClient = new MongoClient(LOCAL_URI);
  const atlasClient = new MongoClient(ATLAS_URI);

  try {
    await localClient.connect();
    console.log('✅ Connected to LOCAL MongoDB');

    await atlasClient.connect();
    console.log('✅ Connected to ATLAS MongoDB\n');

    const localDb = localClient.db('connecthub');
    const atlasDb = atlasClient.db('connecthub');

    // Get all collections in local DB
    const collections = await localDb.listCollections().toArray();

    if (collections.length === 0) {
      console.log('📭 No collections found in local DB. Nothing to migrate.');
      return;
    }

    console.log(`📦 Found ${collections.length} collection(s) to migrate:\n`);

    let totalDocs = 0;

    for (const collInfo of collections) {
      const name = collInfo.name;
      const localColl = localDb.collection(name);
      const atlasColl = atlasDb.collection(name);

      const docs = await localColl.find({}).toArray();
      const count = docs.length;

      if (count === 0) {
        console.log(`   ⏭️  ${name}: 0 documents (skipped)`);
        continue;
      }

      // Clear existing data in Atlas collection to avoid duplicates
      await atlasColl.deleteMany({});

      // Insert all documents
      const result = await atlasColl.insertMany(docs);
      totalDocs += result.insertedCount;
      console.log(`   ✅ ${name}: ${result.insertedCount} documents migrated`);
    }

    console.log(`\n🎉 Migration complete! ${totalDocs} total documents moved to Atlas.\n`);

  } catch (err) {
    console.error('\n❌ Migration failed:', err.message);
    if (err.message.includes('ECONNREFUSED')) {
      console.error('   → Make sure local MongoDB is running');
    }
    if (err.message.includes('authentication') || err.message.includes('auth')) {
      console.error('   → Check your Atlas username/password');
    }
  } finally {
    await localClient.close();
    await atlasClient.close();
  }
}

migrate();
