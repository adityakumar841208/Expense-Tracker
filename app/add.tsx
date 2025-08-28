import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Add() {
    // State variables to hold the form data
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [note, setNote] = useState('');
    const [date, setDate] = useState(new Date().toISOString().substring(0, 10)); // Default to today's date

    // Function to handle saving the expense to AsyncStorage
    const handleSaveExpense = async () => {
        // Basic validation
        if (!amount || !category) {
            alert('Please enter at least an amount and category.');
            return;
        }
        
        // Create an expense object
        const newExpense = {
            id: Math.random().toString(), // Use a more robust ID in a real app
            amount: parseFloat(amount),
            category,
            note,
            date,
        };

        try {
            // 1. Get existing expenses from storage
            const existingExpenses = await AsyncStorage.getItem('expenses');
            
            // 2. Parse them or initialize an empty array
            const expenses = existingExpenses ? JSON.parse(existingExpenses) : [];
            
            // 3. Add the new expense to the array
            expenses.push(newExpense);
            
            // 4. Save the updated array back to storage
            await AsyncStorage.setItem('expenses', JSON.stringify(expenses));

            console.log('Saving Expense:', newExpense);

            // Clear the form after saving
            setAmount('');
            setCategory('');
            setNote('');
            setDate(new Date().toISOString().substring(0, 10));
            
            // Optional: Provide feedback to the user
            alert('Expense saved successfully!');

        } catch (error) {
            console.error('Failed to save expense:', error);
            alert('An error occurred while saving the expense.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add a New Expense</Text>
            
            {/* Input for Amount */}
            <TextInput
                style={styles.input}
                placeholder="Amount (e.g., 50.00)"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
            />

            {/* Input for Category */}
            <TextInput
                style={styles.input}
                placeholder="Category (e.g., Food, Transport)"
                value={category}
                onChangeText={setCategory}
            />

            {/* Input for Note */}
            <TextInput
                style={[styles.input, styles.multilineInput]}
                placeholder="Note (Optional)"
                value={note}
                onChangeText={setNote}
                multiline
            />

            {/* Input for Date */}
            <TextInput
                style={styles.input}
                placeholder="Date (YYYY-MM-DD)"
                value={date}
                onChangeText={setDate}
            />

            {/* Save Button */}
            <Button title="Save Expense" onPress={handleSaveExpense} />
        </View>
    );
}

// Styles for the component
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5', // A light grey background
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
        textAlignVertical: 'top', // For Android
    },
});
