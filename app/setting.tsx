import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Switch } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome } from '@expo/vector-icons';

export default function Settings() {
    // State for the theme toggle switch
    const [isDarkTheme, setIsDarkTheme] = React.useState(false);

    // Function to handle resetting all data
    const handleResetData = async () => {
        try {
            // Clear the 'expenses' key from AsyncStorage
            await AsyncStorage.removeItem('expenses');
            Alert.alert('Success', 'All expense data has been reset.');
        } catch (error) {
            console.error('Failed to reset data:', error);
            Alert.alert('Error', 'Failed to reset data.');
        }
    };

    // Confirmation dialog for resetting data
    const confirmReset = () => {
        Alert.alert(
            "Confirm Reset",
            "Are you sure you want to delete all your expense data? This action cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Reset", onPress: handleResetData, style: "destructive" }
            ]
        );
    };
    
    // Toggle the theme state
    const toggleTheme = () => {
        setIsDarkTheme(previousState => !previousState);
        // In a real app, you would save this preference and apply the theme
        Alert.alert("Theme Changed", isDarkTheme ? "Switched to Light Theme" : "Switched to Dark Theme");
    };

    // Placeholder for currency change functionality
    const handleChangeCurrency = () => {
        Alert.alert("Change Currency", "This feature is coming soon!");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Settings</Text>

            {/* --- General Section --- */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>General</Text>
                <TouchableOpacity style={styles.row} onPress={handleChangeCurrency}>
                    <FontAwesome name="money" size={20} color="#495057" style={styles.icon} />
                    <Text style={styles.rowLabel}>Currency</Text>
                    <Text style={styles.rowValue}>USD</Text>
                    <FontAwesome name="chevron-right" size={16} color="#adb5bd" />
                </TouchableOpacity>
            </View>

            {/* --- Appearance Section --- */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Appearance</Text>
                <View style={styles.row}>
                    <FontAwesome name="paint-brush" size={20} color="#495057" style={styles.icon} />
                    <Text style={styles.rowLabel}>Dark Theme</Text>
                    <Switch
                        trackColor={{ false: "#767577", true: "#81b0ff" }}
                        thumbColor={isDarkTheme ? "#f5dd4b" : "#f4f3f4"}
                        onValueChange={toggleTheme}
                        value={isDarkTheme}
                    />
                </View>
            </View>

            {/* --- Data Management Section --- */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Data Management</Text>
                <TouchableOpacity style={[styles.row, styles.resetRow]} onPress={confirmReset}>
                    <FontAwesome name="trash" size={20} color="#DC3545" style={styles.icon} />
                    <Text style={[styles.rowLabel, styles.resetLabel]}>Reset All Data</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// Styles for the component
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        paddingVertical: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#343a40',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    section: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6c757d',
        paddingHorizontal: 20,
        marginBottom: 10,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    icon: {
        marginRight: 15,
    },
    rowLabel: {
        flex: 1,
        fontSize: 18,
        color: '#495057',
    },
    rowValue: {
        fontSize: 18,
        color: '#6c757d',
        marginRight: 10,
    },
    resetRow: {
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
    },
    resetLabel: {
        color: '#DC3545',
        fontWeight: 'bold',
    },
});
