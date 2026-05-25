const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('MONGO_URI não definida');
  process.exit(1);
}

mongoose.connect(uri)
  .then(async () => {
    console.log('Conectado ao MongoDB');
    const admin = mongoose.connection.db.admin();
    const dbs = await admin.listDatabases();
    console.log('Databases encontrados:');
    dbs.databases.forEach(d => console.log('-', d.name));

    for (const d of dbs.databases) {
      try {
        const db = mongoose.connection.client.db(d.name);
        const coll = await db.listCollections({ name: 'alunos' }).toArray();
        if (coll.length) {
          const count = await db.collection('alunos').countDocuments();
          console.log(`Coleção 'alunos' no DB '${d.name}': ${count} documentos`);
          const docs = await db.collection('alunos').find().limit(5).toArray();
          console.log('Amostra:', JSON.stringify(docs, null, 2));
        }
      } catch (err) {
        console.error('Erro ao checar DB', d.name, err.message);
      }
    }

    process.exit(0);
  })
  .catch(err => {
    console.error('Erro ao conectar/inspecionar:', err);
    process.exit(1);
  });
