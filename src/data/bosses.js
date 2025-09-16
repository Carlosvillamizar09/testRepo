// src/data/bosses.js
const { v4: uuidv4 } = require("uuid");

module.exports = [
  {
    id: uuidv4(),
    name: "Mewtwo",
    type: "Psíquico",
    level: 70,
    maxHp: 300,
    atk: 150,
    def: 120,
    spd: 150,
    sprite: [
      "   (•_•)",
      "  🔮 Mewtwo",
      "   /|  |\\"
    ],
    moves: [
      { name: "Psíquico", type: "Psíquico", power: 90, accuracy: 100, pp: 15 },
      { name: "Bola Sombra", type: "Fantasma", power: 80, accuracy: 100, pp: 15 },
      { name: "Puño Fuego", type: "Fuego", power: 75, accuracy: 100, pp: 15 },
      { name: "Onda Mental", type: "Psíquico", power: 60, accuracy: 100, pp: 20 }
    ],
    entryMessage: "🌌 Una presencia psíquica aplasta tu mente… ¡Mewtwo ha aparecido!",
    color: "magentaBright"
  },
  {
    id: uuidv4(),
    name: "Rayquaza",
    type: ["Dragón", "Volador"],
    level: 70,
    maxHp: 350,
    atk: 170,
    def: 130,
    spd: 140,
    sprite: [
      "   ︵‿︵‿︵",
      "   🐉 Rayquaza",
      "   ‿︵‿︵‿"
    ],
    moves: [
      { name: "Enfado", type: "Dragón", power: 120, accuracy: 100, pp: 10 },
      { name: "Vuelo", type: "Volador", power: 70, accuracy: 95, pp: 15 },
      { name: "Hiperrayo", type: "Normal", power: 120, accuracy: 90, pp: 5 },
      { name: "Rayo Solar", type: "Planta", power: 120, accuracy: 75, pp: 5 }
    ],
    entryMessage: "⚡ Los cielos se parten en dos… ¡El legendario Rayquaza desciende!",
    color: "greenBright"
  },
  {
    id: uuidv4(),
    name: "Arceus",
    type: "Normal",
    level: 80,
    maxHp: 400,
    atk: 180,
    def: 150,
    spd: 160,
    sprite: [
      "   ✨👑✨",
      "   🐴 Arceus",
      "   ✨👑✨"
    ],
    moves: [
      { name: "Juicio", type: "Normal", power: 120, accuracy: 100, pp: 10 },
      { name: "Terremoto", type: "Tierra", power: 100, accuracy: 100, pp: 10 },
      { name: "Trueno", type: "Eléctrico", power: 110, accuracy: 70, pp: 10 },
      { name: "Llamarada", type: "Fuego", power: 110, accuracy: 85, pp: 10 }
    ],
    entryMessage: "🌟 El universo se inclina… ¡El dios Pokémon Arceus ha descendido!",
    color: "yellowBright"
  },
  {
    id: uuidv4(),
    name: "Giratina",
    type: ["Fantasma", "Dragón"],
    level: 70,
    maxHp: 370,
    atk: 160,
    def: 150,
    spd: 120,
    sprite: [
      "   👁👁",
      "   🐉 Giratina",
      "   👁👁"
    ],
    moves: [
      { name: "Sombra Vil", type: "Fantasma", power: 80, accuracy: 100, pp: 15 },
      { name: "Garra Dragón", type: "Dragón", power: 80, accuracy: 100, pp: 15 },
      { name: "Cometa Draco", type: "Dragón", power: 130, accuracy: 90, pp: 5 },
      { name: "Pulso Umbrío", type: "Siniestro", power: 80, accuracy: 100, pp: 15 }
    ],
    entryMessage: "🌑 Un portal oscuro se abre… ¡Giratina emerge desde la Distorsión!",
    color: "redBright"
  }
];
