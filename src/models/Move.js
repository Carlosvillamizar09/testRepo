// src/models/Move.js
class Move {
  constructor({ name, type, power, accuracy, pp }) {
    this.name = name;
    this.type = type;
    this.power = power; // 0 = status/no damage
    this.accuracy = accuracy;
    this.maxPp = pp;
    this.pp = pp;
  }

  use() {
    if (this.pp <= 0) return false;
    this.pp -= 1;
    return true;
  }

  hasPP() {
    return this.pp > 0;
  }
}

module.exports = Move;
