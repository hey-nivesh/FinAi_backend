// Test script for FinAI API endpoints
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:8000/api/v1';
let accessToken = '';
let userId = '';

// Test user registration
async function testRegister() {
  try {
    const response = await fetch(`${BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: 'Test User',
        email: 'test@example.com',
        username: 'testuser',
        password: 'Password123!'
      }),
    });
    
    const data = await response.json();
    console.log('Register Response:', data);
    
    if (data.success) {
      userId = data.data.user._id;
      console.log('User registered successfully!');
    }
    
    return data;
  } catch (error) {
    console.error('Error in registration:', error);
  }
}

// Test user login
async function testLogin() {
  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'Password123!'
      }),
    });
    
    const data = await response.json();
    console.log('Login Response:', data);
    
    if (data.success) {
      accessToken = data.data.accessToken;
      console.log('User logged in successfully!');
    }
    
    return data;
  } catch (error) {
    console.error('Error in login:', error);
  }
}

// Test creating a transaction
async function testCreateTransaction() {
  try {
    const response = await fetch(`${BASE_URL}/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        amount: 100,
        type: 'income',
        category: 'Salary',
        description: 'Monthly salary'
      }),
    });
    
    const data = await response.json();
    console.log('Create Transaction Response:', data);
    
    if (data.success) {
      console.log('Transaction created successfully!');
    }
    
    return data;
  } catch (error) {
    console.error('Error creating transaction:', error);
  }
}

// Test getting user transactions
async function testGetTransactions() {
  try {
    const response = await fetch(`${BASE_URL}/transactions`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    
    const data = await response.json();
    console.log('Get Transactions Response:', data);
    
    if (data.success) {
      console.log('Transactions fetched successfully!');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching transactions:', error);
  }
}

// Test creating a budget
async function testCreateBudget() {
  try {
    const response = await fetch(`${BASE_URL}/budgets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        category: 'Food',
        amount: 500,
        period: 'monthly'
      }),
    });
    
    const data = await response.json();
    console.log('Create Budget Response:', data);
    
    if (data.success) {
      console.log('Budget created successfully!');
    }
    
    return data;
  } catch (error) {
    console.error('Error creating budget:', error);
  }
}

// Run tests
async function runTests() {
  console.log('Starting API tests...');
  
  // First register a user
  await testRegister();
  
  // Then login
  await testLogin();
  
  // If we have an access token, test other endpoints
  if (accessToken) {
    await testCreateTransaction();
    await testGetTransactions();
    await testCreateBudget();
  }
  
  console.log('API tests completed!');
}

runTests();