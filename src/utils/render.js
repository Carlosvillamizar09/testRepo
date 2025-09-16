import chalk from "chalk";

/**
 * Renderiza la barra de vida con colores
 */
export function renderHP(current, max) {
  const totalBars = 20;
  const filledBars = Math.round((current / max) * totalBars);
  const emptyBars = totalBars - filledBars;

  const bar =
    chalk.green("█".repeat(filledBars)) + chalk.gray("░".repeat(emptyBars));

  return `[${bar}] ${current}/${max}`;
}

/**
 * Opciones de menú coloreadas
 */
export const menuOptions = {
  atacar: chalk.red("⚔️ Atacar"),
  huir: chalk.gray("🏃 Huir"),
  objeto: chalk.yellow("🎒 Usar objeto"),
  cambiar: chalk.cyan("🔄 Cambiar Pokémon"),
};
