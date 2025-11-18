import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Image } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";

import { useEffect, useState } from "react";
import { listarLivros } from "../../database/livroservice"; // importa o service
import { router } from "expo-router";

export default function HomeScreen() {
  // Guarda a lista de livros salvos
  const [livros, setLivros] = useState<any[]>([]);

  const router = useRouter();

  // Carrega livros ao abrir a tela
  useFocusEffect(
    useCallback(() => {
      carregarLivros();
    }, [])
  );

  // Função que pega do banco todos os livros já salvos
  async function carregarLivros() {
    const dados = await listarLivros(); // chama o SQLite
    setLivros(dados); // salva no estado
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>📚 Meus Livros</Text>

      {/* Se não houver livros salvos */}
      {livros.length === 0 && (
        <Text style={styles.emptyText}>Nenhum livro adicionado ainda.</Text>
      )}

      {/* Lista de livros */}
      <FlatList
        data={livros}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => 
               router.push({ pathname: "/detalhes/[id]", params: { id: String(item.id) } })
            }
          >
            {/* Capa do livro */}
            <Image source={{ uri: item.capa }} style={styles.capa} />

            {/* Título e autor */}
            <View style={styles.infoArea}>
              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.cardAuthor}>{item.autores}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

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
  emptyText: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginTop: 20,
  },
  item: {
    padding: 15,
    backgroundColor: "#eee",
    borderRadius: 8,
    marginBottom: 12,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  itemAuthor: {
    fontSize: 14,
    color: "#666",
  },

  card: {
    flexDirection: "row", // imagem + textos lado a lado
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // sombra no Android
  },

  capa: {
    width: 60,
    height: 90,
    borderRadius: 6,
    backgroundColor: "#ddd", // caso não tenha imagem
    marginRight: 12,
  },

  infoArea: {
    flex: 1,
    justifyContent: "center",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },

  cardAuthor: {
    fontSize: 14,
    color: "#666",
  },
});
