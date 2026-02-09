import { useState } from 'react';
import { Alert, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Calculator() {
    const [distance, setDistance] = useState("");
    const [time, setTime] = useState("");
    const [result, setResult] = useState({
        total: 0,
        distance: 0,
        time: 0,
    });

    const calculate = () => {
        Keyboard.dismiss();

        if (distance === "" || time === "") {
            Alert.alert("กรุณากรอกข้อมูลให้ครบ");
            return;
        }
        if (isNaN(Number(distance)) || isNaN(Number(time))) {
            Alert.alert("กรุณากรอกข้อมูลให้เป็นตัวเลข");
            return;
        }
        const baseFare = 35;
        const timeCharge = Number(time) * 3;
        const d = Number(distance);
        let distanceCharge = 0; // ค่าโดยสารจากระยะทาง (รวม 35 บาทกม.แรก)

        if (d <= 1) {
            distanceCharge = baseFare;
        } else if (d <= 10) {
            // กม.แรก 35 บาท + กม.ที่ 2-10 ละ 6.50
            distanceCharge = baseFare + ((d - 1) * 6.50);
        } else if (d <= 20) {
            // กม.2-10 = 9*6.50, กม.10-20 ละ 7.00
            distanceCharge = baseFare + (9 * 6.50) + ((d - 10) * 7.00);
        } else if (d <= 40) {
            // + กม.20-40 ละ 8.00
            distanceCharge = baseFare + (9 * 6.50) + (10 * 7.00) + ((d - 20) * 8.00);
        } else if (d <= 60) {
            // + กม.40-60 ละ 8.50
            distanceCharge = baseFare + (9 * 6.50) + (10 * 7.00) + (20 * 8.00) + ((d - 40) * 8.50);
        } else if (d <= 80) {
            // + กม.60-80 ละ 9.00
            distanceCharge = baseFare + (9 * 6.50) + (10 * 7.00) + (20 * 8.00) + (20 * 8.50) + ((d - 60) * 9.00);
        } else {
            // เกิน 80 กม. ละ 10.50
            distanceCharge = baseFare + (9 * 6.50) + (10 * 7.00) + (20 * 8.00) + (20 * 8.50) + (20 * 9.00) + ((d - 80) * 10.50);
        }

        const total = distanceCharge + timeCharge;
        setResult({
            total: total,
            distance: distanceCharge,
            time: timeCharge,
        });
    }

    const reset = () => {
        setDistance("");
        setTime("");
        setResult({
            total: 0,
            distance: 0,
            time: 0,
        });
    }
    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
        >
            <ScrollView>
                <View style={styles.container}>
                    <Image source={require('../assets/images/taxi.png')} style={styles.image} />
                    <Text style={styles.title}>คำนวณค่าแท็กซี่</Text>
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>ระยะทาง (กิโลเมตร)</Text>
                        <TextInput style={styles.input} keyboardType="numeric" placeholder="0.0" value={distance} onChangeText={setDistance} />
                        <Text style={styles.inputLabel}>เวลารถติด (นาที)</Text>
                        <TextInput style={styles.input} keyboardType="numeric" placeholder="0" value={time} onChangeText={setTime} />
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity style={styles.buttonCalculate} onPress={calculate}>
                                <Text style={styles.buttonCalculateText}>คำนวณราคา</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.buttonReset} onPress={reset}>
                                <Text style={styles.buttonResetText}>ล้างค่า</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.resultContainer}>
                        <Text style={styles.resultLabel}>ค่าโดยสารโดยประมาณ</Text>
                        <View style={styles.resultValueContainer}>
                            <Text style={styles.resultValue}>{result.total.toFixed(2)}</Text>
                            <Text style={styles.BahtText}>บาท</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.resultItem}>
                            <Text style={styles.resultItemLabel}>ค่าโดยสาร</Text>
                            <Text style={styles.resultItemValue}>{result.distance.toFixed(2)} ฿</Text>
                        </View>
                        <View style={styles.resultItem}>
                            <Text style={styles.resultItemLabel}>ค่ารถติด</Text>
                            <Text style={styles.resultItemValue}>{result.time.toFixed(2)} ฿</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: "5%",
    },
    image: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        marginBottom: 20,
        color: '#DBB229',
    },
    inputContainer: {
        width: '90%',
        borderRadius: 20,
        padding: 20,
        backgroundColor: '#ffffff',
    },
    inputLabel: {
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        marginBottom: 10,
    },
    input: {
        borderRadius: 10,
        padding: 10,
        width: '100%',
        backgroundColor: '#E4E3E2',
        marginBottom: 10,
    },
    buttonContainer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 20,
        flexDirection: 'row',
        gap: 10,
    },
    buttonCalculateText: {
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        color: '#ffffff',
        textAlign: 'center',
    },
    buttonCalculate: {
        width: '60%',
        padding: 10,
        borderRadius: 10,
        backgroundColor: '#3AB471',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonReset: {
        width: '36%',
        padding: 10,
        borderRadius: 10,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#ff0000',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonResetText: {
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        color: '#ff0000',
        textAlign: 'center',
    },
    resultContainer: {
        backgroundColor: '#383838',
        width: '90%',
        padding: 20,
        alignItems: 'center',
        marginTop: 20,
        gap: 10,
        borderRadius: 10,
    },
    resultLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        color: '#868686',
    },
    resultValueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
    },
    resultValue: {
        fontSize: 40,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        color: '#DBB229',
        paddingBottom: 30,
    },
    BahtText: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        color: '#DBB229',
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#868686',
    },
    resultItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    resultItemLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        color: '#868686',
    },
    resultItemValue: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'NotoSansThai_700Bold',
        color: '#ffffff',
    },
})