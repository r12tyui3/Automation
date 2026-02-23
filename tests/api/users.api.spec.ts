import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../src/helpers/api.helper';

/**
 * Users API — Integration Tests
 *
 * Target: https://jsonplaceholder.typicode.com
 * Demonstrates API testing using the ApiHelper.
 */

let api: ApiHelper;

test.beforeAll(async () => {
    api = new ApiHelper();
    await api.init();
});

test.afterAll(async () => {
    await api.dispose();
});

test.describe('Users API', () => {

    test('GET /users — should return a list of users', async () => {
        const { status, data } = await api.get<Array<{ id: number; name: string; email: string }>>('/users');

        expect(status).toBe(200);
        expect(Array.isArray(data)).toBeTruthy();
        expect(data.length).toBeGreaterThan(0);

        // Verify first user has expected properties
        expect(data[0]).toHaveProperty('id');
        expect(data[0]).toHaveProperty('name');
        expect(data[0]).toHaveProperty('email');
    });

    test('GET /users/1 — should return a single user', async () => {
        const { status, data } = await api.get<{ id: number; name: string; email: string }>('/users/1');

        expect(status).toBe(200);
        expect(data.id).toBe(1);
        expect(data.name).toBe('Leanne Graham');
        expect(data.email).toBe('Sincere@april.biz');
    });

    test('POST /users — should create a new user', async () => {
        const newUser = {
            name: 'Automation Tester',
            username: 'auto_tester',
            email: 'auto@test.com',
        };

        const { status, data } = await api.post<{ id: number; name: string }>('/users', newUser);

        expect(status).toBe(201);
        expect(data).toHaveProperty('id');
        expect(data.name).toBe(newUser.name);
    });

    test('PUT /users/1 — should update a user', async () => {
        const updatedData = {
            name: 'Updated Name',
            username: 'updated_user',
            email: 'updated@test.com',
        };

        const { status, data } = await api.put<{ name: string }>('/users/1', updatedData);

        expect(status).toBe(200);
        expect(data.name).toBe(updatedData.name);
    });

    test('DELETE /users/1 — should delete a user', async () => {
        const { status } = await api.delete('/users/1');

        expect(status).toBe(200);
    });

    test('GET /users?username=Bret — should filter users by query param', async () => {
        const { status, data } = await api.get<Array<{ username: string }>>('/users', { username: 'Bret' });

        expect(status).toBe(200);
        expect(data.length).toBe(1);
        expect(data[0].username).toBe('Bret');
    });
});
