import * as SQLite from "expo-sqlite";

// abre (ou cria) um banco de forma síncrona
export const db = SQLite.openDatabaseSync("biblioteca.db");

// cria a tabela de forma síncrona
export function createTable() {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS livros (
        id TEXT PRIMARY KEY NOT NULL,
        titulo TEXT,
        autores TEXT,
        capa TEXT,
        descricao TEXT
      );
    `);

    console.log("Tabela criada/verificada com sucesso.");
  } catch (error) {
    console.log("Erro ao criar tabela:", error);
  }
}
