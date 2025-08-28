import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // Import useRouter

export default function Expenses() {
    const [expenses, setExpenses] = useState([]);
    const isFocused = useIsFocused();
    const router = useRouter(); // Initialize the router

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

    // useEffect to load expenses when the screen is focused
    useEffect(() => {
        if (isFocused) {
            loadExpenses();
        }
    }, [isFocused]);

    // Function to handle deleting an expense
    const handleDeleteExpense = async (id) => {
        try {
            const updatedExpenses = expenses.filter(expense => expense.id !== id);
            setExpenses(updatedExpenses);
            await AsyncStorage.setItem('expenses', JSON.stringify(updatedExpenses));
            Alert.alert('Success', 'Expense deleted successfully.');
        } catch (error) {
            console.error('Failed to delete expense:', error);
            Alert.alert('Error', 'Failed to delete expense.');
        }
    };

    // Function to confirm deletion with an alert
    const confirmDelete = (id) => {
        Alert.alert(
            "Confirm Delete",
            "Are you sure you want to delete this expense?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "OK", onPress: () => handleDeleteExpense(id) }
            ]
        );
    };

    // Function to handle navigation to the edit screen
    const handleEdit = (id) => {
        // Navigate to the dynamic route for editing, passing the expense ID
        router.push(`/edit-expense/${id}`);
    };

    // Component to render for each item in the FlatList
    const renderExpenseItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <View style={styles.itemDetails}>
                <Text style={styles.itemCategory}>{item.category}</Text>
                <Text style={styles.itemNote}>{item.note}</Text>
                <Text style={styles.itemDate}>{item.date}</Text>
            </View>
            <View style={styles.itemRight}>
                <Text style={styles.itemAmount}>${item.amount.toFixed(2)}</Text>
                <View style={styles.buttonsContainer}>
                    {/* Updated onPress to call handleEdit with the item's id */}
                    <TouchableOpacity onPress={() => handleEdit(item.id)} style={styles.button}>
                        <FontAwesome name="pencil" size={20} color="#007BFF" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => confirmDelete(item.id)} style={styles.button}>
                        <FontAwesome name="trash" size={20} color="#DC3545" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {expenses.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No expenses found.</Text>
                    <Text style={styles.emptySubText}>Add a new expense to see it here.</Text>
                </View>
            ) : (
                <FlatList
                    data={expenses}
                    renderItem={renderExpenseItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                />
            )}
        </View>
    );
}

// Styles for the component
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    list: {
        padding: 10,
    },
    itemContainer: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
    },
    itemDetails: {
        flex: 1,
    },
    itemCategory: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#343a40',
    },
    itemNote: {
        fontSize: 14,
        color: '#6c757d',
        marginTop: 4,
    },
    itemDate: {
        fontSize: 12,
        color: '#adb5bd',
        marginTop: 4,
    },
    itemRight: {
        alignItems: 'flex-end',
    },
    itemAmount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#28a745',
        marginBottom: 10,
    },
    buttonsContainer: {
        flexDirection: 'row',
    },
    button: {
        marginLeft: 15,
        padding: 5,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#6c757d',
    },
    emptySubText: {
        fontSize: 16,
        color: '#adb5bd',
        marginTop: 8,
        textAlign: 'center',
    },
});
