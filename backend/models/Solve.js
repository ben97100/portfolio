const mongoose = require('mongoose');

// Un flag du mini-CTF trouvé par un agent (pseudonyme choisi par le visiteur).
const SolveSchema = new mongoose.Schema({
  pseudo: { type: String, required: true, maxlength: 20 },
  flagId: { type: String, required: true },
}, { timestamps: true });

// Un agent ne marque chaque flag qu'une seule fois.
SolveSchema.index({ pseudo: 1, flagId: 1 }, { unique: true });

module.exports = mongoose.model('Solve', SolveSchema);
