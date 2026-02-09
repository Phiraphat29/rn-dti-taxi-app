import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const router = useRouter();
  useEffect(() => {
    setTimeout(() => {
      router.push('/calculator');
    }, 3000);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={require('../assets/images/taxi.png')} style={styles.cardImage} />
        <Text style={styles.cardTitle}>TAXI METER</Text>
        <Text style={styles.cardDescription}>THAI FARE CALCULATOR</Text>
        <ActivityIndicator size="large" color="#2A9423" style={styles.activityIndicator} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFBB00',
  },
  card: {
    backgroundColor: '#FFD95D',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
  },
  cardImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'NotoSansThai_700Bold',
    paddingBottom: 10,
  },
  cardDescription: {
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'NotoSansThai_700Bold',
    color: '#2A9423',
  },
  activityIndicator: {
    marginTop: 20,
  },
})