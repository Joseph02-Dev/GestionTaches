const mongoose = require('mongoose')

const connecteurDB = async() => {
    try{
        const uri = process.env.MONGODB_URI
        await mongoose.connect(uri,{
            useNewUrlParser: true,
            useUnifiedTopology: true,
        })
        console.log('✅👍 Connexion à MongoDB Atlas réussie')
    }
    catch(err){
        console.error(`❌😔 Erreur lors de la connexion:${err.message}`)
        process.exit(1)
    }
 }

 module.exports = connecteurDB;
