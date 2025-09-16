// src/data/pokedex.js
const { v4: uuidv4 } = require("uuid");

module.exports = [
  {
    id: uuidv4(),
    name: "Pikachu",
    type: "Electrico",
    level: 50,
    maxHp: 100,
    atk: 55,
    def: 40,
    spd: 90,
    sprite: [
      " (o^_^o)",
      " (\\_._/) Pikachu",
      "  ⚡"
    ],
    moves: [
      { name: "Impactrueno", type: "Electrico", power: 40, accuracy: 100, pp: 15 },
      { name: "Rayo", type: "Electrico", power: 90, accuracy: 90, pp: 10 },
      { name: "Ataque Rápido", type: "Normal", power: 40, accuracy: 100, pp: 20 },
      { name: "Trueno", type: "Electrico", power: 110, accuracy: 70, pp: 5 }
    ]
  },
  {
    id: uuidv4(),
    name: "Charizard",
    type: ["Fuego", "Volador"],
    level: 50,
    maxHp: 150,
    atk: 84,
    def: 78,
    spd: 100,
    sprite: [
      "   /\\_/\\",
      "  (•_• )🔥 Charizard",
      "  /   \\"
    ],
    moves: [
      { name: "Lanzallamas", type: "Fuego", power: 90, accuracy: 100, pp: 10 },
      { name: "Garra Dragón", type: "Normal", power: 80, accuracy: 100, pp: 15 },
      { name: "Ascuas", type: "Fuego", power: 40, accuracy: 100, pp: 20 },
      { name: "Vuelo", type: "Volador", power: 70, accuracy: 95, pp: 10 }
    ]
  },
  {
    id: uuidv4(),
    name: "Blastoise",
    type: "Agua",
    level: 50,
    maxHp: 160,
    atk: 83,
    def: 100,
    spd: 78,
    sprite: [
      "  (•_•)",
      " (︠•︡︠ )💧 Blastoise",
      "  /|  |\\"
    ],
    moves: [
      { name: "Hidrobomba", type: "Agua", power: 110, accuracy: 80, pp: 5 },
      { name: "Cascada", type: "Agua", power: 80, accuracy: 100, pp: 15 },
      { name: "Pistola Agua", type: "Agua", power: 40, accuracy: 100, pp: 25 },
      { name: "Cabezazo", type: "Normal", power: 70, accuracy: 100, pp: 15 }
    ]
  },
  {
    id: uuidv4(),
    name: "Venusaur",
    type: ["Planta", "Veneno"],
    level: 50,
    maxHp: 155,
    atk: 82,
    def: 83,
    spd: 80,
    sprite: [
      "   (•ᴗ•)",
      " <🌺> Venusaur",
      "  /   \\"
    ],
    moves: [
      { name: "Hoja Afilada", type: "Planta", power: 55, accuracy: 95, pp: 25 },
      { name: "Rayo Solar", type: "Planta", power: 120, accuracy: 75, pp: 5 },
      { name: "Látigo Cepa", type: "Planta", power: 45, accuracy: 100, pp: 25 },
      { name: "Bomba Lodo", type: "Veneno", power: 90, accuracy: 100, pp: 10 }
    ]
  },
  {
    id: uuidv4(),
    name: "Gengar",
    type: ["Fantasma", "Veneno"],
    level: 50,
    maxHp: 120,
    atk: 65,
    def: 60,
    spd: 110,
    sprite: [
      "   (◣_◢)",
      "  👻 Gengar",
      "   /   \\"
    ],
    moves: [
      { name: "Bola Sombra", type: "Fantasma", power: 80, accuracy: 100, pp: 15 },
      { name: "Lengüetazo", type: "Fantasma", power: 40, accuracy: 100, pp: 20 },
      { name: "Psíquico", type: "Psíquico", power: 90, accuracy: 100, pp: 10 },
      { name: "Veneno", type: "Veneno", power: 50, accuracy: 100, pp: 20 }
    ]
  },
  {
    id: uuidv4(),
    name: "Snorlax",
    type: "Normal",
    level: 50,
    maxHp: 210,
    atk: 110,
    def: 65,
    spd: 30,
    sprite: [
      "  ( -_-) Zzz",
      "  💤 Snorlax",
      "  (___)"
    ],
    moves: [
      { name: "Hiperrayo", type: "Normal", power: 120, accuracy: 90, pp: 5 },
      { name: "Cabezazo", type: "Normal", power: 70, accuracy: 100, pp: 15 },
      { name: "Pisotón", type: "Normal", power: 65, accuracy: 100, pp: 20 },
      { name: "Descanso", type: "Normal", power: 0, accuracy: 100, pp: 10 }
    ]
  },
  {
    id: uuidv4(),
    name: "Dragonite",
    type: ["Dragón", "Volador"],
    level: 50,
    maxHp: 180,
    atk: 134,
    def: 95,
    spd: 80,
    sprite: [
      "   (•_•)",
      "  🐉 Dragonite",
      "   /   \\"
    ],
    moves: [
      { name: "Garra Dragón", type: "Dragón", power: 80, accuracy: 100, pp: 15 },
      { name: "Vuelo", type: "Volador", power: 70, accuracy: 95, pp: 15 },
      { name: "Hiperrayo", type: "Normal", power: 120, accuracy: 90, pp: 5 },
      { name: "Puño Trueno", type: "Electrico", power: 75, accuracy: 100, pp: 15 }
    ]
  },
  {
    id: uuidv4(),
    name: "Mewtwo",
    type: "Psíquico",
    level: 50,
    maxHp: 170,
    atk: 110,
    def: 90,
    spd: 130,
    sprite: [
      "   (•_•)",
      "  🔮 Mewtwo",
      "   /|  |\\"
    ],
    moves: [
      { name: "Psíquico", type: "Psíquico", power: 90, accuracy: 100, pp: 10 },
      { name: "Bola Sombra", type: "Fantasma", power: 80, accuracy: 100, pp: 15 },
      { name: "Puño Fuego", type: "Fuego", power: 75, accuracy: 100, pp: 15 },
      { name: "Onda Mental", type: "Psíquico", power: 50, accuracy: 100, pp: 20 }
    ]
  },
  {
    id: uuidv4(),
    name: "Eevee",
    type: "Normal",
    level: 50,
    maxHp: 95,
    atk: 55,
    def: 50,
    spd: 55,
    sprite: [
      " (=^_^=)",
      "   Eevee",
      "  /   \\"
    ],
    moves: [
      { name: "Placaje", type: "Normal", power: 40, accuracy: 100, pp: 35 },
      { name: "Mordisco", type: "Normal", power: 60, accuracy: 100, pp: 25 },
      { name: "Doble Equipo", type: "Normal", power: 0, accuracy: 100, pp: 15 },
      { name: "Ataque Rápido", type: "Normal", power: 40, accuracy: 100, pp: 30 }
    ]
  },
  {
    id: uuidv4(),
    name: "Arcanine",
    type: "Fuego",
    level: 50,
    maxHp: 150,
    atk: 110,
    def: 80,
    spd: 95,
    sprite: [
      "  (U•_•U)",
      "  🐕 Arcanine",
      "   /   \\"
    ],
    moves: [
      { name: "Lanzallamas", type: "Fuego", power: 90, accuracy: 100, pp: 15 },
      { name: "Mordisco", type: "Normal", power: 60, accuracy: 100, pp: 25 },
      { name: "Colmillo Ígneo", type: "Fuego", power: 65, accuracy: 95, pp: 15 },
      { name: "Velocidad Extrema", type: "Normal", power: 80, accuracy: 100, pp: 5 }
    ]
  },
  {
    id: uuidv4(),
    name: "Alakazam",
    type: "Psíquico",
    level: 50,
    maxHp: 120,
    atk: 50,
    def: 45,
    spd: 120,
    sprite: [
      "  (•_•)> ",
      "  🔮 Alakazam",
      "   /   \\"
    ],
    moves: [
      { name: "Psíquico", type: "Psíquico", power: 90, accuracy: 100, pp: 15 },
      { name: "Confusión", type: "Psíquico", power: 50, accuracy: 100, pp: 25 },
      { name: "Puño Hielo", type: "Hielo", power: 75, accuracy: 100, pp: 15 },
      { name: "Onda Mental", type: "Psíquico", power: 60, accuracy: 100, pp: 20 }
    ]
  },
  {
    id: uuidv4(),
    name: "Machamp",
    type: "Lucha",
    level: 50,
    maxHp: 160,
    atk: 130,
    def: 80,
    spd: 55,
    sprite: [
      "  (ง •_•)ง",
      "  💪 Machamp",
      "   /   \\"
    ],
    moves: [
      { name: "Puño Dinámico", type: "Lucha", power: 100, accuracy: 50, pp: 5 },
      { name: "Golpe Karate", type: "Lucha", power: 50, accuracy: 100, pp: 25 },
      { name: "Cuerpo Pesado", type: "Acero", power: 80, accuracy: 100, pp: 15 },
      { name: "Sumisión", type: "Lucha", power: 80, accuracy: 80, pp: 10 }
    ]
  },
  {
    id: uuidv4(),
    name: "Gyarados",
    type: ["Agua", "Volador"],
    level: 50,
    maxHp: 170,
    atk: 125,
    def: 79,
    spd: 81,
    sprite: [
      "  ~~~(><)",
      "  🐉 Gyarados",
      "   /   \\"
    ],
    moves: [
      { name: "Cascada", type: "Agua", power: 80, accuracy: 100, pp: 15 },
      { name: "Hidrobomba", type: "Agua", power: 110, accuracy: 80, pp: 5 },
      { name: "Hiperrayo", type: "Normal", power: 120, accuracy: 90, pp: 5 },
      { name: "Mordisco", type: "Normal", power: 60, accuracy: 100, pp: 25 }
    ]
  },
  {
    id: uuidv4(),
    name: "Jigglypuff",
    type: ["Normal", "Hada"],
    level: 50,
    maxHp: 115,
    atk: 45,
    def: 30,
    spd: 25,
    sprite: [
      " (•ᴗ•) ♫",
      "  🎤 Jigglypuff",
      "   /   \\"
    ],
    moves: [
      { name: "Canto", type: "Normal", power: 0, accuracy: 55, pp: 15 },
      { name: "Desenrollar", type: "Normal", power: 30, accuracy: 90, pp: 20 },
      { name: "Doble Bofetón", type: "Normal", power: 15, accuracy: 85, pp: 10 },
      { name: "Beso Drenaje", type: "Hada", power: 50, accuracy: 100, pp: 10 }
    ]
  },
  {
    id: uuidv4(),
    name: "Onix",
    type: ["Roca", "Tierra"],
    level: 50,
    maxHp: 120,
    atk: 45,
    def: 160,
    spd: 70,
    sprite: [
      "   OOO",
      "  🪨 Onix",
      "   OOO"
    ],
    moves: [
      { name: "Lanzarrocas", type: "Roca", power: 50, accuracy: 90, pp: 15 },
      { name: "Terremoto", type: "Tierra", power: 100, accuracy: 100, pp: 10 },
      { name: "Placaje", type: "Normal", power: 40, accuracy: 100, pp: 35 },
      { name: "Triturar", type: "Normal", power: 80, accuracy: 100, pp: 15 }
    ]
  },
  {
    id: uuidv4(),
    name: "Scyther",
    type: ["Bicho", "Volador"],
    level: 50,
    maxHp: 125,
    atk: 110,
    def: 80,
    spd: 105,
    sprite: [
      "  (•_•)✂",
      "  🪓 Scyther",
      "   /   \\"
    ],
    moves: [
      { name: "Corte", type: "Normal", power: 50, accuracy: 100, pp: 30 },
      { name: "Ala de Acero", type: "Acero", power: 70, accuracy: 90, pp: 15 },
      { name: "Ataque Ala", type: "Volador", power: 60, accuracy: 100, pp: 25 },
      { name: "Doble Equipo", type: "Normal", power: 0, accuracy: 100, pp: 15 }
    ]
  },
  {
    id: uuidv4(),
    name: "Lapras",
    type: ["Agua", "Hielo"],
    level: 50,
    maxHp: 170,
    atk: 85,
    def: 80,
    spd: 60,
    sprite: [
      "  (•ᴗ•)ﾉ",
      "  🐚 Lapras",
      "   /   \\"
    ],
    moves: [
      { name: "Surf", type: "Agua", power: 90, accuracy: 100, pp: 15 },
      { name: "Rayo Hielo", type: "Hielo", power: 90, accuracy: 100, pp: 10 },
      { name: "Canto", type: "Normal", power: 0, accuracy: 55, pp: 15 },
      { name: "Pisotón", type: "Normal", power: 65, accuracy: 100, pp: 20 }
    ]
  },
  {
    id: uuidv4(),
    name: "Kabutops",
    type: ["Roca", "Agua"],
    level: 50,
    maxHp: 135,
    atk: 115,
    def: 105,
    spd: 80,
    sprite: [
      "  (•_•)/",
      "  🦀 Kabutops",
      "   /   \\"
    ],
    moves: [
      { name: "Hidropulso", type: "Agua", power: 60, accuracy: 100, pp: 20 },
      { name: "Tijera X", type: "Bicho", power: 80, accuracy: 100, pp: 15 },
      { name: "Avalancha", type: "Roca", power: 75, accuracy: 90, pp: 10 },
      { name: "Corte", type: "Normal", power: 50, accuracy: 100, pp: 30 }
    ]
  },
  {
    id: uuidv4(),
    name: "Zapdos",
    type: ["Electrico", "Volador"],
    level: 50,
    maxHp: 160,
    atk: 90,
    def: 85,
    spd: 100,
    sprite: [
      "  (•_•)⚡",
      "  🦅 Zapdos",
      "   /   \\"
    ],
    moves: [
      { name: "Rayo", type: "Electrico", power: 90, accuracy: 100, pp: 15 },
      { name: "Trueno", type: "Electrico", power: 110, accuracy: 70, pp: 10 },
      { name: "Ataque Ala", type: "Volador", power: 60, accuracy: 100, pp: 25 },
      { name: "Pico Taladro", type: "Volador", power: 80, accuracy: 100, pp: 15 }
    ]
  }
];
