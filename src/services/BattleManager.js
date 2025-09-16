// src/services/BattleManager.js
const inquirer = require("inquirer");
const chalk = require("chalk");
const PokemonModel = require("../models/Pokemon");

/**
 * BattleManager - maneja la batalla 1v1
 * Recibe playerTeam (array de defs) y enemyDef (def)
 */
class BattleManager {
  constructor(playerTeam, enemyDef) {
    this.playerTeam = playerTeam.map((d) => new PokemonModel(d));
    this.enemy = new PokemonModel(enemyDef);
    this.active = this.playerTeam[0];
    this.inventory = { potion: 3, superpotion: 1 };
    this.battleLog = [];
    this.maxLog = 6;
  }

  logEvent(msg, colorFn = (s) => s) {
    const colored = colorFn(msg);
    this.battleLog.push(colored);
    if (this.battleLog.length > this.maxLog) this.battleLog.shift();
  }

  typeEffectiveness(moveType, targetType) {
    const chart = {
      Fuego: { Planta: 2, Agua: 0.5, Fuego: 0.5 },
      Agua: { Fuego: 2, Planta: 0.5, Agua: 0.5 },
      Planta: { Agua: 2, Fuego: 0.5, Planta: 0.5 },
      Electrico: { Agua: 2, Planta: 0.5, Electrico: 0.5 },
      Normal: {}
    };
    return (chart[moveType] && chart[moveType][targetType]) || 1;
  }

  calculateDamage(attacker, defender, move) {
    if (move.power === 0) return { damage: 0, missed: false, crit: false, effective: 1 };
    if (Math.random() * 100 > move.accuracy) {
      return { damage: 0, missed: true, crit: false, effective: 1 };
    }
    const crit = Math.random() < 1 / 16;
    const levelFactor = (2 * (attacker.level || 1)) / 5 + 2;
    const base = ((levelFactor * move.power * (attacker.atk / (defender.def || 1))) / 50) + 2;
    const stab = attacker.type === move.type ? 1.5 : 1;
    const te = this.typeEffectiveness(move.type, defender.type);
    const randomFactor = Math.random() * (1 - 0.85) + 0.85;
    const critMult = crit ? 1.5 : 1;
    const modifier = stab * te * randomFactor * critMult;
    const rawDamage = base * modifier;
    const damage = Math.max(1, Math.round(rawDamage));
    return { damage, missed: false, crit, effective: te };
  }

  getHpBar(p) {
    const total = 20;
    const ratio = p.hp / p.maxHp;
    const filled = Math.round(total * ratio);
    const empty = total - filled;
    let colorFn = chalk.green;
    if (ratio <= 0.3) colorFn = chalk.red;
    else if (ratio <= 0.6) colorFn = chalk.yellow;
    return colorFn("█".repeat(filled)) + chalk.gray("░".repeat(empty));
  }

  showSpritesSideBySide(player, enemy) {
    const left = player.sprite || [];
    const right = enemy.sprite || [];
    const maxLines = Math.max(left.length, right.length);
    for (let i = 0; i < maxLines; i++) {
      const L = left[i] || "";
      const R = right[i] || "";
      process.stdout.write(L.padEnd(36, " "));
      console.log("   " + R);
    }
  }

  showBattlefield() {
    console.clear();
    console.log(chalk.bold.cyan("=== CAMPO DE BATALLA ===\n"));
    this.showSpritesSideBySide(this.active, this.enemy);
    console.log("\n");
    console.log(
      chalk.green.bold(this.active.name) +
        "  " +
        this.getHpBar(this.active) +
        "  " +
        chalk.white(`${this.active.hp}/${this.active.maxHp}`)
    );
    console.log(
      chalk.red.bold(this.enemy.name) +
        "  " +
        this.getHpBar(this.enemy) +
        "  " +
        chalk.white(`${this.enemy.hp}/${this.enemy.maxHp}`)
    );
    console.log("\n" + chalk.yellow.bold("--- Últimos eventos ---"));
    if (this.battleLog.length === 0) {
      console.log(chalk.gray(" (Sin eventos aún)"));
    } else {
      this.battleLog.forEach((e) => console.log(e));
    }
    console.log(chalk.yellow.bold("-----------------------\n"));
  }

  async playerTurn() {
    const choices = [
      { name: chalk.red("⚔️  Atacar"), value: "attack" },
      { name: chalk.yellow("🎒 Usar objeto"), value: "item" },
      { name: chalk.cyan("🔄 Cambiar Pokémon"), value: "switch" },
      { name: chalk.gray("🏃 Huir"), value: "run" }
    ];
    const { action } = await inquirer.prompt({
      type: "list",
      name: "action",
      message: "¿Qué acción deseas hacer?",
      choices
    });
    switch (action) {
      case "attack": await this.handleAttack(this.active, this.enemy, true); break;
      case "item": await this.handleItem(); break;
      case "switch": await this.switchPokemon(); break;
      case "run": await this.handleRun(); break;
    }
  }

  async enemyTurn() {
    if (this.enemy.isFainted()) return;
    const usable = this.enemy.moves.filter((m) => m.pp > 0 && m.power >= 0);
    if (usable.length === 0) {
      this.logEvent(`${this.enemy.name} no tiene movimientos útiles.`, chalk.gray);
      return;
    }
    const move = usable[Math.floor(Math.random() * usable.length)];
    move.use && move.use();
    const res = this.calculateDamage(this.enemy, this.active, move);
    if (res.missed) {
      this.logEvent(`${this.enemy.name} falló ${move.name}.`, chalk.gray);
    } else {
      this.active.takeDamage(res.damage);
      let msg = `${this.enemy.name} usó ${move.name}. `;
      if (res.crit) msg += chalk.magenta("¡GOLPE CRÍTICO! ");
      if (res.effective > 1) msg += chalk.cyan("¡Es super efectivo! ");
      if (res.effective < 1) msg += chalk.gray("No es muy efectivo... ");
      msg += `${chalk.red(`${res.damage} de daño.`)}`;
      this.logEvent(msg, chalk.red);
    }
  }

  async handleAttack(attacker, defender, isPlayer) {
    const moveChoices = attacker.moves.map((m, idx) => {
      const typeColor =
        m.type === "Fuego" ? chalk.red :
        m.type === "Agua" ? chalk.blue :
        m.type === "Planta" ? chalk.green :
        m.type === "Electrico" ? chalk.yellow :
        chalk.white;
      const label = `${typeColor(m.name)} (Tipo: ${m.type} | Pwr: ${m.power} | Acc: ${m.accuracy}% | PP: ${m.pp}/${m.maxPp})`;
      return { name: label, value: idx, disabled: m.pp <= 0 ? "Sin PP" : false };
    });
    const { moveIdx } = await inquirer.prompt({
      type: "list",
      name: "moveIdx",
      message: "Elegir movimiento:",
      choices: moveChoices
    });
    const move = attacker.moves[moveIdx];
    if (typeof move.use === "function") move.use();
    else move.pp = Math.max(0, (move.pp || move.maxPp) - 1);
    const res = this.calculateDamage(attacker, defender, move);
    if (res.missed) {
      this.logEvent(`${attacker.name} falló ${move.name}.`, chalk.gray);
      return;
    }
    defender.takeDamage(res.damage);
    let msg = `${attacker.name} usó ${move.name}. `;
    if (res.crit) msg += chalk.magenta("¡GOLPE CRÍTICO! ");
    if (res.effective > 1) msg += chalk.cyan("¡Es super efectivo! ");
    if (res.effective < 1) msg += chalk.gray("No es muy efectivo... ");
    msg += `${chalk.red(`${res.damage} de daño.`)}`;
    this.logEvent(msg, isPlayer ? chalk.green : chalk.red);
  }

  async handleRun() {
    const baseChance = 0.5;
    const speedFactor = (this.active.spd || 1) / (this.enemy.spd || 1);
    const chance = Math.min(0.95, baseChance * speedFactor);
    if (Math.random() < chance) {
      this.logEvent("¡Huiste con éxito! Fin del combate.", chalk.green);
      this.enemy.hp = 0;
    } else {
      this.logEvent("¡No pudiste escapar!", chalk.red);
      await this.enemyTurn();
    }
  }

  async handleItem() {
    const itemChoices = [];
    if (this.inventory.potion > 0) itemChoices.push({ name: `Poción (+30 HP) x${this.inventory.potion}`, value: "potion" });
    if (this.inventory.superpotion > 0) itemChoices.push({ name: `Superpoción (+60 HP) x${this.inventory.superpotion}`, value: "superpotion" });
    if (itemChoices.length === 0) {
      this.logEvent("No tienes objetos.", chalk.yellow);
      return;
    }
    const { item } = await inquirer.prompt({
      type: "list",
      name: "item",
      message: "Selecciona un objeto:",
      choices: [...itemChoices, { name: "Cancelar", value: "cancel" }]
    });
    if (item === "cancel") {
      this.logEvent("Cancelado uso de objeto.", chalk.gray);
      return;
    }
    if (item === "potion") {
      this.active.heal(30);
      this.inventory.potion -= 1;
      this.logEvent(`${this.active.name} recuperó 30 HP.`, chalk.green);
    } else if (item === "superpotion") {
      this.active.heal(60);
      this.inventory.superpotion -= 1;
      this.logEvent(`${this.active.name} recuperó 60 HP.`, chalk.green);
    }
    if (!this.enemy.isFainted()) {
      await this.enemyTurn();
    }
  }

  async switchPokemon() {
    const options = this.playerTeam
      .map((p, idx) => ({ name: `${p.name} (HP: ${p.hp}/${p.maxHp})`, value: idx, disabled: p.isFainted() ? "K.O." : false }))
      .filter(Boolean);
    const { idx } = await inquirer.prompt({
      type: "list",
      name: "idx",
      message: "Selecciona pokémon:",
      choices: options
    });
    this.active = this.playerTeam[idx];
    this.logEvent(`Cambiaste a ${this.active.name}!`, chalk.cyan);
    if (!this.enemy.isFainted()) {
      await this.enemyTurn();
    }
  }

  async forceSwitch() {
    const alive = this.playerTeam.filter((p) => !p.isFainted());
    if (alive.length === 0) {
      this.logEvent("¡Todos tus Pokémon han caído!", chalk.red);
      return;
    }
    const choices = alive.map((p) => ({ name: `${p.name} (HP: ${p.hp}/${p.maxHp})`, value: p }));
    const { next } = await inquirer.prompt({
      type: "list",
      name: "next",
      message: "Selecciona el próximo Pokémon:",
      choices
    });
    this.active = next;
    this.logEvent(`¡Adelante, ${this.active.name}!`, chalk.green);
  }

  // 🔥 battleLoop corregido
  async battleLoop() {
    this.logEvent(`Comienza la batalla: ${this.active.name} vs ${this.enemy.name}`, chalk.bold);
    while (!this.enemy.isFainted() && this.playerTeam.some((p) => !p.isFainted())) {
      this.showBattlefield();

      // turno jugador
      await this.playerTurn();

      // check enemigo derrotado
      if (this.enemy.isFainted()) {
        this.logEvent(`${this.enemy.name} ha sido derrotado!`, chalk.green);
        this.showBattlefield();
        break;
      }

      // turno enemigo
      await this.enemyTurn();

      // check si tu activo cayó
      if (this.active.isFainted()) {
        this.logEvent(`${this.active.name} ha caído.`, chalk.red);
        await this.forceSwitch();
      }
    }

    this.showBattlefield();
    if (this.enemy.isFainted()) {
      console.log(chalk.greenBright("\n🎉 ¡Victoria!"));
    } else if (!this.playerTeam.some((p) => !p.isFainted())) {
      console.log(chalk.redBright("\n💀 Derrota..."));
    } else {
      console.log(chalk.gray("\nLa batalla terminó."));
    }
  }
}

module.exports = BattleManager;
