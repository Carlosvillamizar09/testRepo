// src/index.js
const inquirer = require("inquirer");
const chalk = require("chalk");
const pokedex = require("./data/pokedex");
const bosses = require("./data/bosses");
const BattleManager = require("./services/BattleManager");

async function mainMenu() {
  console.clear();
  console.log(chalk.bold.green("=== SIMULADOR RPG: BATALLA POKÉMON CONSOLE ===\n"));

  const { option } = await inquirer.prompt({
    type: "list",
    name: "option",
    message: chalk.cyan("Selecciona una opción:"),
    choices: [
      { name: chalk.yellow("⚔️  Crear equipo (elige 3 pokémon)"), value: "create" },
      { name: chalk.blue("📖 Instrucciones rápidas"), value: "help" },
      { name: chalk.red("❌ Salir"), value: "exit" }
    ]
  });

  if (option === "create") {
    await createTeam();
  } else if (option === "help") {
    console.log(
      chalk.yellow(`
- Escoge 3 pokémon para tu equipo.
- Luego lucharás 1 vs 1 contra un pokémon enemigo aleatorio.
- En cada turno puedes: ${chalk.green("Atacar")}, ${chalk.red("Huir")}, ${chalk.blue("Usar objeto")} o ${chalk.magenta("Cambiar pokémon")}.
- Los movimientos tienen PP, precisión y tipos (Fuego, Agua, Planta, Eléctrico, Normal).
      `)
    );
    await inquirer.prompt({ type: "input", name: "ok", message: chalk.gray("ENTER para continuar") });
    await mainMenu();
  } else {
    console.log(chalk.blue("¡Chao! 👋"));
    process.exit(0);
  }
}

async function createTeam() {
  // Mostrar pokedex con colores según tipo
  const choices = pokedex.map((p, idx) => {
    let colorFn = chalk.white;
    if (p.type.includes("Fuego")) colorFn = chalk.red;
    if (p.type.includes("Agua")) colorFn = chalk.blue;
    if (p.type.includes("Planta")) colorFn = chalk.green;
    if (p.type.includes("Electrico")) colorFn = chalk.yellow;

    return {
      name: colorFn(`${p.name} (Tipo: ${p.type})`),
      value: idx
    };
  });

  const { picks } = await inquirer.prompt({
    type: "checkbox",
    name: "picks",
    message: chalk.cyan("Selecciona 3 pokémon para tu equipo:"),
    choices,
    validate: (ans) => (ans.length === 3 ? true : "Debes seleccionar exactamente 3 pokémon.")
  });

  const team = picks.map(i => pokedex[i]);
  const enemyPool = pokedex.filter((_, idx) => !picks.includes(idx));

  // ⚡ Probabilidad de que aparezca un boss
  const bossChance = 0.50; // 50%
  let enemy;
  let isBoss = false;

  if (Math.random() < bossChance) {
    enemy = bosses[Math.floor(Math.random() * bosses.length)];
    isBoss = true;
  } else {
    enemy = enemyPool[Math.floor(Math.random() * enemyPool.length)];
  }

  console.log(chalk.green("\n✅ Tu equipo:"));
  team.forEach(t => {
    let colorFn = chalk.white;
    if (t.type.includes("Fuego")) colorFn = chalk.red;
    if (t.type.includes("Agua")) colorFn = chalk.blue;
    if (t.type.includes("Planta")) colorFn = chalk.green;
    if (t.type.includes("Electrico")) colorFn = chalk.yellow;

    console.log(`- ${colorFn(t.name)} (${colorFn(t.type)})`);
  });

if (isBoss) {
  const chalkColor = chalk[enemy.color] || chalk.redBright;
  console.log(chalk.bold.bgBlack(`\n⚠️ ¡Un aura poderosa llena el campo!`));
  console.log(chalkColor(`🌌 ${enemy.entryMessage}\n`));
} else {
  console.log(chalk.red(`\n⚔️ Enemigo asignado: ${enemy.name} (${enemy.type})\n`));
}


  const { start } = await inquirer.prompt({
    type: "confirm",
    name: "start",
    message: chalk.cyan("¿Iniciar batalla ahora?"),
    default: true
  });

  if (start) {
    const bm = new BattleManager(team, enemy);
    await bm.battleLoop();
    await inquirer.prompt({ type: "input", name: "fin", message: chalk.gray("Presiona ENTER para volver al menú") });
    await mainMenu();
  } else {
    await mainMenu();
  }
}

mainMenu();
