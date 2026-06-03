import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import { router } from "expo-router";

export default function Alunos() {
  const [cursoSelecionado, setCursoSelecionado] = useState("");
  const [pesquisa, setPesquisa] = useState("");

  const alunos = [
    {
      nome: "João Silva",
      curso: "Informática",
      foto: "https://i.pravatar.cc/150?img=1",
    },
    {
      nome: "Marília Santos",
      curso: "Informática",
      foto: "https://i.pravatar.cc/150?img=2",
    },
    {
      nome: "Pedro Lima",
      curso: "Informática",
      foto: "https://i.pravatar.cc/150?img=3",
    },
    {
      nome: "Carol Oliveira",
      curso: "ADS",
      foto: "https://i.pravatar.cc/150?img=4",
    },
    {
      nome: "Lucas Ferreira",
      curso: "ADS",
      foto: "https://i.pravatar.cc/150?img=5",
    },
    {
      nome: "Amanda Costa",
      curso: "ADS",
      foto: "https://i.pravatar.cc/150?img=6",
    },
    {
      nome: "Ana Clara",
      curso: "Energias Renováveis",
      foto: "https://i.pravatar.cc/150?img=7",
    },
    {
      nome: "Carlos Souza",
      curso: "Energias Renováveis",
      foto: "https://i.pravatar.cc/150?img=8",
    },
    {
      nome: "Vitória Lima",
      curso: "Energias Renováveis",
      foto: "https://i.pravatar.cc/150?img=9",
    },
  ];

  const alunosFiltrados = alunos.filter(
    (aluno) =>
      (cursoSelecionado === "" ||
        aluno.curso === cursoSelecionado) &&
      aluno.nome.toLowerCase().includes(
        pesquisa.toLowerCase()
      )
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Alunos</Text>

      <TextInput
        style={styles.search}
        placeholder="Pesquisar aluno..."
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      <View style={styles.cursos}>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => setCursoSelecionado("")}
        >
          <Text style={styles.botaoTexto}>Todos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => setCursoSelecionado("Informática")}
        >
          <Text style={styles.botaoTexto}>Informática</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() =>
            setCursoSelecionado("Energias Renováveis")
          }
        >
          <Text style={styles.botaoTexto}>
            Energias Renováveis
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => setCursoSelecionado("ADS")}
        >
          <Text style={styles.botaoTexto}>ADS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {alunosFiltrados.map((aluno, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => router.push("/perfil-aluno")}
          >
            <Image
              source={{ uri: aluno.foto }}
              style={styles.foto}
            />

            <View>
              <Text style={styles.nome}>
                {aluno.nome}
              </Text>

              <Text style={styles.curso}>
                {aluno.curso}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#DCEAF5",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#244A69",
    marginBottom: 15,
  },

  search: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },

  cursos: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },

  botao: {
    backgroundColor: "#244A69",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },

  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  foto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#244A69",
  },

  curso: {
    marginTop: 5,
    color: "#666",
  },
});