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
    const db = mongoose.connection.db;
    const cols = await db.listCollections().toArray();
    console.log('Coleções no DB:', cols.map(c => c.name));
    const alunos = db.collection('alunos');
    const count = await alunos.countDocuments();
    console.log('Quantidade de documentos em `alunos`:', count);
    const docs = await alunos.find().limit(5).toArray();
    console.log('Amostra:', JSON.stringify(docs, null, 2));
    process.exit(0);
  })
  .catch(err => {
    console.error('Erro ao conectar/consultar:', err);
    process.exit(1);
  });
