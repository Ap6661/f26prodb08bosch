const mongoose = require("mongoose");


const seaCreatureSchema = mongoose.Schema({
  name: String,
  genusName: String,
  numberOfTeeth: {
    type: Number,
    min: [0, 'Too few teeth']
  },
  isVertebrate: Boolean,
});

module.exports = mongoose.model("SeaCreature", seaCreatureSchema);
