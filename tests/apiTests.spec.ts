import {test,expect,request} from '@playwright/test';
import { existingUser } from '../test-data/testData'

const loginEmail = existingUser.email;
const loginPassword = existingUser.password;

test('API-01: GET - Get All Products List', async () => {

    const apiContext = await request.newContext({baseURL: process.env.BASE_URL});
    const responseponse  = await apiContext.get('/api/productsList');

    expect(responseponse.status()).toBe(200);

    const body = await responseponse.json();
    expect(body).toHaveProperty('responseCode', 200);
    expect(body).toHaveProperty('products');

    // Validate first product
    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('category');

    await apiContext.dispose();
});

test('API-02: GET - Get All Brands List', async () => {
    const apiContext = await request.newContext({baseURL: process.env.BASE_URL});
    const response  = await apiContext.get('/api/brandsList');
 
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('responseCode', 200);
    expect(body).toHaveProperty('brands');
 
    // Validate first brand
    const firstBrand = body.brands[0];
    expect(firstBrand).toHaveProperty('id');
    expect(firstBrand).toHaveProperty('brand');
 
    await apiContext.dispose();
});

test('API -3: POST - Verify Login', () => {
    test('API Test1: POST - Verify login with valid credentials', async () => {
    const apiContext = await request.newContext({baseURL: process.env.BASE_URL});
    const response  = await apiContext.post('/api/verifyLogin', {
      form: { email: loginEmail, password: loginPassword },
    });
 
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('responseCode', 200);
    expect(body.message).toMatch(/correct/i);
    await apiContext.dispose();
  });
})