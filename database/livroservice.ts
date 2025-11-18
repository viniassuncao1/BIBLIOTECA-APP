import { db } from "./database";

export async function salvarLivro(livro: {
  id: string;
  titulo: string;
  autores: string;
  capa: string | null;
  descricao: string;
}) {
  try {
    await db.runAsync(
      `
      INSERT INTO livros (id, titulo, autores, capa, descricao)
      VALUES (?, ?, ?, ?, ?)
      `,
      [livro.id, livro.titulo, livro.autores, livro.capa, livro.descricao]
    );

    return true;
  } catch (error) {
    console.log("Erro ao salvar livro:", error);
    return false;
  }
  
}


export async function listarLivros(): Promise<any[]> {
  try {
    const rows = await db.getAllAsync("SELECT * FROM livros");
    return rows;
  } catch (error) {
    console.log("Erro ao listar livros:", error);
    return [];
  }
}

export async function deletarLivro(id: string) {
  try {
    await db.runAsync(
      "DELETE FROM livros WHERE id = ?",
      [id]
    );

    return true;
  } catch (error) {
    console.log("Erro ao deletar livro:", error);
    return false;
  }
}


