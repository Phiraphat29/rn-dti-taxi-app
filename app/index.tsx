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
      {/* Credits in the most bottom of the screen */}
      <View style={styles.credits}>
        <Text style={styles.creditsText}>
          ID: 6652410029
        </Text>
        <Text style={styles.creditsText}>
          NAME: พีระภัทร ล้ออัศจรรย์
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#Fed700',
  },
  card: {
    backgroundColor: '#fee34c',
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
    fontFamily: 'Kanit_700Bold',
    paddingBottom: 10,
  },
  cardDescription: {
    fontSize: 14,
    fontFamily: 'Kanit_700Bold',
    color: '#2A9423',
  },
  activityIndicator: {
    marginTop: 20,
  },
  credits: {
    position: 'absolute',
    bottom: 80,
    alignItems: 'center',
  },
  creditsText: {
    fontSize: 22,
    fontFamily: 'Kanit_700Bold',
    color: '#5A5757',
    textAlign: 'center',
  },
})