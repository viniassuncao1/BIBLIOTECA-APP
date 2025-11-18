import { useEffect } from "react";
import { createTable } from "../database/database";
import { Stack } from "expo-router";

export default function RootLayout() {

  useEffect(() => {
    createTable();   // cria a tabela quando o app abre
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}