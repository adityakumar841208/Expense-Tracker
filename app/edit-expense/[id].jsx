import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function EditExpense() {
    const { id } = useLocalSearchParams(); // Get the id from the URL
    const router = useRouter();

    // State for the form fields
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [note, setNote] = useState('');
    const [date, setDate] = useState('');

    // useEffect to load the specific expense data when the component mounts
    useEffect(() => {
        const loadExpenseData = async () => {
            try {
                const existingExpenses = await AsyncStorage.getItem('expenses');
                const expenses = existingExpenses ? JSON.parse(existingExpenses) : [];
                // Find the expense with the matching ID
                const expenseToEdit = expenses.find(expense => expense.id === id);
                if (expenseToEdit) {
                    // Populate the form with the expense data
                    setAmount(expenseToEdit.amount.toString());
                    setCategory(expenseToEdit.category);
                    setNote(expenseToEdit.note);
                    setDate(expenseToEdit.date);
                }
            } catch (error) {
                console.error('Failed to load expense data:', error);
            }
        };
        if (id) {
            loadExpenseData();
        }
    }, [id]);

    // Function to handle updating the expense
    const handleUpdateExpense = async () => {
        if (!amount || !category) {
            Alert.alert('Validation Error', 'Please enter at least an amount and category.');
            return;
        }

        try {
            const existingExpenses = await AsyncStorage.getItem('expenses');
            let expenses = existingExpenses ? JSON.parse(existingExpenses) : [];
            
            // Find the index of the expense to update
            const expenseIndex = expenses.findIndex(expense => expense.id === id);

            if (expenseIndex > -1) {
                // Create the updated expense object
                const updatedExpense = {
                    id,
                    amount: parseFloat(amount),
                    category,
                    note,
                    date,
                };
                // Replace the old expense with the updated one
                expenses[expenseIndex] = updatedExpense;

                // Save the updated list back to storage
                await AsyncStorage.setItem('expenses', JSON.stringify(expenses));
                Alert.alert('Success', 'Expense updated successfully!');
                router.back(); // Go back to the previous screen
            }
        } catch (error) {
            console.error('Failed to update expense:', error);
            Alert.alert('Error', 'An error occurred while updating the expense.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Expense</Text>
            
            <TextInput
                style={styles.input}
                placeholder="Amount"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
            />
            <TextInput
                style={styles.input}
                placeholder="Category"
                value={category}
                onChangeText={setCategory}
            />
            <TextInput
                style={[styles.input, styles.multilineInput]}
                placeholder="Note (Optional)"
                value={note}
                onChangeText={setNote}
                multiline
            />
            <TextInput
                style={styles.input}
                placeholder="Date (YYYY-MM-DD)"
                value={date}
                onChangeText={setDate}
            />

            <Button title="Update Expense" onPress={handleUpdateExpense} />
        </View>
    );
}

// Reusing the styles from the Add Expense screen
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'ios' ? 15 : 10,
        borderRadius: 8,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        fontSize: 16,
    },
    multilineInput: {
        height: 100,
        textAlignVertical: 'top',
    },
});
