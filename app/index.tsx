import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import { PieChart } from 'react-native-chart-kit';
import { FontAwesome } from '@expo/vector-icons';

// Get the screen width for chart dimensions
const screenWidth = Dimensions.get('window').width;

export default function Index() {
    const [expenses, setExpenses] = useState([]);
    const isFocused = useIsFocused();

    // Function to load expenses from AsyncStorage
    const loadExpenses = async () => {
        try {
            const existingExpenses = await AsyncStorage.getItem('expenses');
            const parsedExpenses = existingExpenses ? JSON.parse(existingExpenses) : [];
            setExpenses(parsedExpenses);
        } catch (error) {
            console.error('Failed to load expenses:', error);
            Alert.alert('Error', 'Failed to load expenses.');
        }
    };

    // Load expenses whenever the screen is focused
    useEffect(() => {
        if (isFocused) {
            loadExpenses();
        }
    }, [isFocused]);

    // --- Data Processing for Charts ---

    // Calculate the total sum of all expenses
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    // Process data for the pie chart (expenses by category)
    const getPieChartData = () => {
        if (expenses.length === 0) return [];

        const expensesByCategory = expenses.reduce((acc, expense) => {
            acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
            return acc;
        }, {});

        const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];
        
        return Object.keys(expensesByCategory).map((category, index) => ({
            name: category,
            population: expensesByCategory[category],
            color: colors[index % colors.length],
            legendFontColor: '#7F7F7F',
            legendFontSize: 15,
        }));
    };

    const pieChartData = getPieChartData();

    // --- Render Logic ---

    if (expenses.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <FontAwesome name="inbox" size={60} color="#adb5bd" />
                <Text style={styles.emptyText}>No Expenses Yet</Text>
                <Text style={styles.emptySubText}>Add your first expense to see your dashboard.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Dashboard</Text>

            {/* Total Expenses Card */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Total Expenses</Text>
                <Text style={styles.totalAmount}>${totalExpenses.toFixed(2)}</Text>
            </View>

            {/* Spending by Category Chart */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Spending by Category</Text>
                <PieChart
                    data={pieChartData}
                    width={screenWidth - 40} // from react-native
                    height={220}
                    chartConfig={{
                        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                    }}
                    accessor={"population"}
                    backgroundColor={"transparent"}
                    paddingLeft={"15"}
                    absolute
                />
            </View>
        </ScrollView>
    );
}

// Styles for the component
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#343a40',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 20,
        marginHorizontal: 20,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#495057',
        marginBottom: 10,
    },
    totalAmount: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#28a745',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        padding: 20,
    },
    emptyText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#6c757d',
        marginTop: 15,
    },
    emptySubText: {
        fontSize: 16,
        color: '#adb5bd',
        marginTop: 8,
        textAlign: 'center',
    },
});
