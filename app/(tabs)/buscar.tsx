import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

// URL base da API do Google Books
const GOOGLE_BOOKS_API = "https://www.googleapis.com/books/v1/volumes?q=";

// Tela principal
export default function BuscarScreen() {
  // Guarda o texto digitado pelo usuário
  const [query, setQuery] = useState("");

  // Guarda os resultados da API
  const [resultados, setResultados] = useState([]);

  // Loading para mostrar "carregando..."
  const [loading, setLoading] = useState(false);

  // Função que busca os livros na API
  const buscarLivros = async () => {
    // Se o usuário não digitou nada, não busca nada
    if (query.trim().length < 3) {
      return;
    }

    try {
      setLoading(true); // Mostra indicador de carregamento

      // Faz a requisição para a API
      const resposta = await fetch(`${GOOGLE_BOOKS_API}${query}`);

      // Converte a resposta em JSON
      const dados = await resposta.json();

      // Se houver resultados, salva no estado
      setResultados(dados.items || []);
    } catch (erro) {
      console.log("Erro ao buscar livros", erro);
    } finally {
      setLoading(false); // Remove o loading
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Título */}
      <Text style={styles.title}>🔎 Buscar Livro</Text>

      {/* Campo de texto */}
      <TextInput
        style={styles.input}
        placeholder="Digite o nome do livro..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={buscarLivros} // ao apertar Enter, busca
      />

      {/* Botão de buscar */}
      <TouchableOpacity style={styles.button} onPress={buscarLivros}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {/* Lista de resultados */}
      <FlatList
        data={resultados}
        // cada item da lista precisa de uma chave única, usamos o id vindo da API
        keyExtractor={(item: any) => item.id}
        // renderItem diz como desenhar cada livro na tela
        renderItem={({ item }: any) => (
          // Cada linha da lista é um botão
          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              // Vai para a tela de detalhes passando o ID do livro
              router.push({
                pathname: "/detalhes/[id]", // diz ao Expo Router qual rota dinâmica você quer usar
                params: { id: item.id }, // passa o parâmetro corretamente
              });
            }}
          >
            {/* Título do livro */}
            <Text style={styles.itemText}>
              {item.volumeInfo?.title || "Sem título"}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

// Estilos visuais
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#4A90E2",
    padding: 12,
    borderRadius: 6,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },

  itemText: {
    fontSize: 16,
  },
});
