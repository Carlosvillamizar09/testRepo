const Move = require("./Move");
const { renderHP } = require("../utils/render");
const chalk = require("chalk");

class Pokemon {
  constructor(def) {
    this.id = def.id;
    this.name = def.name;
    this.type = def.type;
    this.level = def.level || 1;
    this.maxHp = def.maxHp;
    this.hp = def.maxHp;
    this.atk = def.atk;
    this.def = def.def;
    this.spd = def.spd;
    this.sprite = def.sprite || [];
    // create Move instances
    this.moves = def.moves.map((m) => new Move(m));
  }

  isFainted() {
    return this.hp <= 0;
  }

  heal(amount) {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  takeDamage(amount) {
    this.hp = Math.max(0, Math.round(this.hp - amount));
  }

  getMoveList() {
    return this.moves.map((m, idx) => ({
      idx,
      name: m.name,
      type: m.type,
      power: m.power,
      accuracy: m.accuracy,
      pp: m.pp,
      maxPp: m.maxPp,
    }));
  }

  hasUsableMove() {
    return this.moves.some((m) => m.pp > 0 && m.power > 0);
  }

  // 🔥 Nuevo método
  showStatus() {
    console.log(
      `\n${chalk.bold(this.name)} (Lvl ${this.level}, Tipo: ${this.type})\n${renderHP(
        this.hp,
        this.maxHp
      )}`
    );
  }
}

module.exports = Pokemon;
