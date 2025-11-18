import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native"; // Componentes básicos de UI

import { salvarLivro } from "../../database/livroservice";
import { Button, Alert } from "react-native";

import { deletarLivro } from "../../database/livroservice";

import { SafeAreaView } from "react-native-safe-area-context";

import { router, useLocalSearchParams } from "expo-router"; // Pega parâmetros da rota /detalhes/[id]
import { useEffect, useState } from "react"; // Hooks do React

// URL base para buscar detalhes de um livro pelo ID
const GOOGLE_BOOKS_BY_ID = "https://www.googleapis.com/books/v1/volumes/";

// Componente principal da tela de detalhes
export default function DetalhesLivro() {
  // Pegamos o "id" que veio na URL /detalhes/ALGUM_ID
  // Ex: se navegamos para /detalhes/abc123 → id = "abc123"
  const { id } = useLocalSearchParams<{ id: string }>();

  // Estado para guardar os dados do livro retornado pela API
  const [livro, setLivro] = useState<any | null>(null);

  // Estado para controlar se estamos carregando os dados
  const [loading, setLoading] = useState(true);

  // Estado para guardar uma mensagem de erro (caso algo dê errado)
  const [error, setError] = useState<string | null>(null);

  // useEffect roda quando o componente monta ou quando o "id" muda
  useEffect(() => {
    // Função assíncrona para buscar o livro pelo ID
    const buscarDetalhesLivro = async () => {
      try {
        setLoading(true); // Começamos mostrando o loading
        setError(null); // Limpamos qualquer erro anterior

        // Fazemos a requisição para a API:
        // Ex: https://www.googleapis.com/books/v1/volumes/n3vng7gyGCYC
        const resposta = await fetch(`${GOOGLE_BOOKS_BY_ID}${id}`);

        // Converte a resposta em JSON
        const dados = await resposta.json();

        // Salvamos os dados do livro no estado
        setLivro(dados);
      } catch (erro) {
        console.log("Erro ao buscar detalhes do livro", erro);
        setError("Não foi possível carregar os detalhes do livro.");
      } finally {
        // Seja sucesso ou erro, paramos o loading
        setLoading(false);
      }
    };

    // Só chamamos a função se tivermos um id
    if (id) {
      buscarDetalhesLivro();
    }
  }, [id]); // Dependência: roda de novo se o "id" mudar

  // Enquanto estiver carregando, mostramos um indicador de atividade
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
        <Text style={styles.loadingText}>Carregando detalhes do livro...</Text>
      </View>
    );
  }

  // Se deu erro, mostramos uma mensagem de erro
  if (error) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  // Se não temos livro por algum motivo, mostramos uma mensagem simples
  if (!livro || !livro.volumeInfo) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Livro não encontrado.</Text>
      </View>
    );
  }

  // Para facilitar, pegamos volumeInfo em uma variável
  const info = livro.volumeInfo;

  // Capa do livro (pode ser undefined, então usamos ?.)
  const capa =
    info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail || null;

  // Autores (é um array, juntamos em uma string)
  const autores = info.authors?.join(", ") || "Autor desconhecido";

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Título principal */}
        <Text style={styles.title}>{info.title || "Sem título"}</Text>

        {/* Subtítulo / autores */}
        <Text style={styles.authors}>{autores}</Text>

        {/* Capa do livro, se existir */}
        {capa && (
          <Image
            source={{ uri: capa }} // URL da imagem vinda da API
            style={styles.cover}
            resizeMode="cover"
          />
        )}

        {/* Descrição do livro */}
        <Text style={styles.sectionTitle}>Descrição</Text>
        <Text style={styles.description}>
          {info.description || "Nenhuma descrição disponível."}
        </Text>

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={() => {
            salvarLivro({
              id,
              titulo: info.title || "Sem título",
              autores,
              capa,
              descricao: info.description || "Sem descrição disponível.",
            })
              .then(() => {
                Alert.alert("Sucesso", "Livro salvo com sucesso!");
              })
              .catch(() => {
                Alert.alert("Erro", "Não foi possível salvar o livro.");
              });
          }}
        >
          <Text style={styles.botaoSalvarTexto}>
            Salvar na Minha Biblioteca
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoExcluir}
          onPress={async () => {
            Alert.alert(
              "Excluir livro",
              "Tem certeza que deseja excluir este livro da sua biblioteca?",
              [
                { text: "Cancelar", style: "cancel" },
                {
                  text: "Excluir",
                  style: "destructive",
                  onPress: async () => {
                    const sucesso = await deletarLivro(id as string);

                    if (sucesso) {
                      Alert.alert("Livro removido");
                      router.back(); // volta para Meus Livros
                    } else {
                      Alert.alert("Erro ao remover livro");
                    }
                  },
                },
              ]
            );
          }}
        >
          <Text style={styles.botaoExcluirTexto}>Excluir Livro</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center", // Centraliza horizontalmente
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center", // Centraliza vertical
    alignItems: "center", // Centraliza horizontal
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    color: "red",
    textAlign: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  authors: {
    fontSize: 16,
    marginBottom: 16,
    color: "#555",
    textAlign: "center",
  },
  cover: {
    width: 160,
    height: 240,
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: "#ddd",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    textAlign: "justify",
    color: "#333",
  },

  botaoSalvar: {
    backgroundColor: "#4A90E2", // azul bonito
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 25,
    alignSelf: "stretch", // ocupa a largura
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3, // sombra no Android
  },

  botaoSalvarTexto: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },

  botaoExcluir: {
  backgroundColor: "#ff4d4d",
  paddingVertical: 14,
  paddingHorizontal: 20,
  borderRadius: 10,
  marginTop: 15,
  alignSelf: "stretch",
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.15,
  shadowRadius: 3,
  elevation: 2,
},

botaoExcluirTexto: {
  color: "#fff",
  textAlign: "center",
  fontSize: 16,
  fontWeight: "bold",
},


});
