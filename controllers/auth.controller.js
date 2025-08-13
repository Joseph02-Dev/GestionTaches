const utilisateur = require('../models/utilisateur.model')
const jwt = require('jsonwebtoken');

//Générer un token JWT....

const genererToken = (utilisateurId) =>{
    return jwt.sign({id: utilisateurId}, process.env.JWT_SECRET, {
        expiresIn: '3h',
    })
}

//Inscription d'un utilisateur....

exports.inscription = async (req , res) =>{
    try{
        const { nom, motDePasse, role,categorie } = req.body;
        // Vérification de l'existence de l'utilisateur...
        const utilisateurExistant = await utilisateur.findOne({nom});
        if(utilisateurExistant){
            return res.status(400).json({message: 'Utilisateur existe déçà...!'})

        }
        //Creation d'un nouvel utilisateur...
        const utilisat = await utilisateur.create({
            nom,
            motDePasse,
            role,
            categorie: categorie || null
        });
        res.status(201).json({
            message: '✅ Utilisateur créé avec succès...!',
            utilisat:{
                id: utilisat._id,
                nom: utilisat.nom,
                role: utilisat.role
            },
            token: genererToken(utilisat._id)
        });
    }
    catch(error){
        res.status(500).json({message: '❌ Erreur server', error:error.message})    }
};

//Connexion d'un utilisateur....

exports.connexion = async (req, res) =>{
    try{
        const {nom, motDePasse} = req.body;
        //Vérification de l'existence de l'utilisateur...
        const utilisat = await utilisateur.findOne({nom});
        if(!utilisat){
            return res.status(404).json({message: '❌ Sorry, il n est pas dans DataBases....! '});

        }
        //Vérification du mot de passe...
        const motDePasseValide = await utilisat.matchPassword(motDePasse);
        if(!motDePasseValide){
            return res.status(400).json({message:'Sorry, mot de passe incorect....!'});
    
        }
        res.json({
            message: '✅👍 Connexion réussie',
            utilisat:{
                 id: utilisat._id,
                 nom: utilisat.nom,
                 role: utilisat.role
            },
           token: genererToken(utilisat._id)
        });
        
    }
    catch(error){
        res.status(500).json({message: 'Erreur server', error:error.message})
    }
};