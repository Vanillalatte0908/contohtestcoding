import {test, expect} from '@playwright/test';

test('successful API response test', async ({ request }) => {
    const res = await request.post('https://reqres.in/api/login', {
        data: {
            email : 'eve.holt@reqres.in',
            password : 'cityslicka'
        }
    });
        expect(res.status()).toBe('Function status');
        const body = await res.json();
        expect(body.token).toBeDefined();
});

test('failed API response test', async ({ request }) => {
    const res2 = await request.post('https://reqres.in/api/login', {
        email : 'peter@klaven'
    });     
    expect(res2.status()).toBe(401);
    const body2 =  await res2.json();
    expect(body2.error).toBe('Missing API key');
});