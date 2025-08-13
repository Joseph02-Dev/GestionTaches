const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const utilisateurSchema = new mongoose.Schema({
    nom:{
        type: String,
        required: true,
        minlength: 3,
        unique: true,
        trim: true
    },
    motDePasse:{
        type: String,
        required: true,
        minlength: 8
    },
    role:{
        type: String,
        enum: ['ADMIN','CHEF_DE_CATEGORIE','UTILISATEUR','MEMBRE'],
        default: 'MEMBRE'
    },
    categorie:{
        type:mongoose.Schema.Types.ObjectId, //explication
        ref:'Categorie',
        default: null
    }
})
//masquer le mot de passe avant de l'enregistrer.....explication
utilisateurSchema.pre('save', async function (next){
    if (!this.isModified('motDePasse')) return next();
    const salt = await bcrypt.genSalt(10);
    this.motDePasse = await bcrypt.hash(this.motDePasse, salt);
    next();
})
//comparaison de mot de passe en connexion....
utilisateurSchema.methods.matchPassword = async function (motDePasseEntre){
    return await bcrypt.compare(motDePasseEntre, this.motDePasse)
};

module.exports = mongoose.model('utilisateur', utilisateurSchema);

