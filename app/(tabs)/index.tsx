import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import Parse from 'parse/react-native.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuração do Back4App - Substitua pelas suas chaves reais
Parse.setAsyncStorage(AsyncStorage);
Parse.initialize("SUA_APP_ID_AQUI", "SUA_JS_KEY_AQUI");
Parse.serverURL = 'https://pg-app.back4app.com/';

export default function HomeScreen() {
  const [userData, setUserData] = useState<{ nome: string; bio: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        // Busca os dados na classe 'UserInfo' do seu Back4App
        const query = new Parse.Query("UserInfo");
        const result = await query.first();
        if (result) {
          setUserData({
            nome: result.get("nome"),
            bio: result.get("bio"),
          });
        }
      } catch (error) {
        console.error("Erro ao conectar com Back4App:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2c3e50" />
        <Text style={styles.loadingText}>Carregando Perfil...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        <View style={styles.header}>
          <Text style={styles.greeting}>Olá, eu sou</Text>
        </View>

        <View style={styles.profileCard}>
          <Text style={styles.nameText}>
            {userData?.nome || "Thiago Carvalho de Castro"}
          </Text>
          
          <View style={styles.blueDivider} />
          
          <Text style={styles.bioText}>
            {userData?.bio || "Estudante de TI focado em desenvolvimento mobile e fã da lógica clássica, estudante do 4º período de Sistemas para internet e interessado em tecnologia."}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerNote}>Desenvolvido em React Native & Back4App</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f7f6', // Fundo sóbrio e profissional
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f7f6',
  },
  loadingText: {
    marginTop: 12,
    color: '#2c3e50',
    fontSize: 16,
    fontWeight: '500',
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  greeting: {
    fontSize: 16,
    color: '#7f8c8d',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 40,
    alignItems: 'center',
    // Capricho visual com sombras sutis
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  nameText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50', // Tom azul escuro para representar foco e lógica
    textAlign: 'center',
  },
  blueDivider: {
    height: 3,
    width: 50,
    backgroundColor: '#3498db',
    marginVertical: 25,
    borderRadius: 2,
  },
  bioText: {
    fontSize: 17,
    color: '#34495e',
    textAlign: 'center',
    lineHeight: 26,
    fontWeight: '400',
  },
  footer: {
    marginTop: 30,
    alignItems: 'center',
  },
  footerNote: {
    fontSize: 12,
    color: '#bdc3c7',
    fontStyle: 'italic',
  },
});
