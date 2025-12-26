// nginx-proxy.spec.js
const { test, expect, request } = require('@playwright/test');

test.describe('NGINX Proxy CLI Tests', () => {
  test('Service 1 responds correctly', async () => {
    const apiContext = await request.newContext({
      baseURL: 'http://localhost',
    });

    const response = await apiContext.get('/service1');
    expect(response.ok()).toBeTruthy();
    const content = await response.text();
    expect(content).toContain('Hello from Service 1!');
  });

  test('Service 2 responds correctly', async () => {
    const apiContext = await request.newContext({
      baseURL: 'http://localhost',
    });

    const response = await apiContext.get('/service2');
    expect(response.ok()).toBeTruthy();
    const content = await response.text();
    expect(content).toContain('Hello from Service 2!');
  });

  test('Service 3 responds correctly', async () => {
    const apiContext = await request.newContext({
      baseURL: 'http://localhost',
    });

    const response = await apiContext.get('/service3');
    expect(response.ok()).toBeTruthy();
    const content = await response.text();
    expect(content).toContain('Hello from Service 3!');
  });
});