const express = require('express')
const dotenv = require('dotenv')
const connecteurDB = require('./config/db')
const authRoutes = require('./routes/auth.route')
const testRoutes = require('./routes/test.route')
const categorieRoutes = require('./routes/categorie.route')
const tachesRoutes = require('./routes/tache.route')

dotenv.config()

//Connexion to Atlas.....
connecteurDB();
//express using
const app = express()

//Thes middlewares....
app.use(express.json());

//Les routes.....
app.use('/api/auth',authRoutes);
app.use('/api/test', testRoutes);
app.use('/api/categorie', categorieRoutes);
app.use('/api/tache', tachesRoutes)


//Runing the server.....
app.listen(process.env.PORT,() => {
    console.log(`✅👍 Server run on :${process.env.PORT}`)

})