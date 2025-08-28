import { FontAwesome } from '@expo/vector-icons';
import { Tabs } from 'expo-router/tabs';

export default function Layout() {
  return (
    // Use the Tabs component to create bottom tab navigation.
    // Each Tabs.Screen represents a tab.
    <Tabs
      screenOptions={{
        // This sets the color for the active tab icon and label.
        tabBarActiveTintColor: 'red',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: "Aditya's Expense Tracker",
          title: 'Home', // This is the label for the tab.
          tabBarIcon: ({ color, size }) => (
            // This function returns the icon for the tab.
            <FontAwesome name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          headerTitle: 'Add Expense',
          title: 'Add Expense',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="plus-square" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          headerTitle: 'All Expenses',
          title: 'Expenses',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="list" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="setting"
        options={{
          headerTitle: 'Settings',
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="cog" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="edit-expense/[id]"
        options={{
            title: 'Edit Expense',
            href: null, // This hides it from the tab bar
        }}
        />
    </Tabs>
  );
}
