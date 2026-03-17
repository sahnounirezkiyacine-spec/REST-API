const mongoose = require('mongoose');

// Définition du schéma User
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Le nom est requis'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'L\'email est requis'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez fournir un email valide']
    },
    age: {
        type: Number,
        min: [0, 'L\'âge ne peut pas être négatif'],
        max: [100, 'L\'âge maximum est 100']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Export du modèle
module.exports = mongoose.model('User', userSchema);