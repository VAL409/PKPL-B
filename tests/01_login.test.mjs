import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateLoginForm, authenticateUser } from '../src/logic/auth.js';

describe('Fitur 1: Login (AuthPage.jsx)', () => {
    // Test Double: Fake User Database in-memory
    const fakeUserDatabase = [
        {
            name: 'Reyvaldi Febryan',
            email: 'reyvaldi@mail.com',
            phone: '081234567890',
            password: 'password123',
        },
    ];

    it('TC-LGN-01: Login berhasil dengan email dan password yang valid (Positif)', () => {
        // Arrange
        const credentials = {
            emailOrPhone: 'reyvaldi@mail.com',
            password: 'password123',
        };

        // Act
        const result = authenticateUser(credentials, fakeUserDatabase);

        // Assert
        assert.strictEqual(result.success, true);
        assert.strictEqual(result.message, 'Login berhasil.');
        assert.strictEqual(result.user.name, 'Reyvaldi Febryan');
        assert.strictEqual(result.user.email, 'reyvaldi@mail.com');
    });

    it('TC-LGN-02: Login ditolak jika email tidak terdaftar (Negatif)', () => {
        // Arrange
        const credentials = {
            emailOrPhone: 'unregistered@mail.com',
            password: 'password123',
        };

        // Act
        const result = authenticateUser(credentials, fakeUserDatabase);

        // Assert
        assert.strictEqual(result.success, false);
        assert.match(result.message, /tidak ditemukan/i);
        assert.strictEqual(result.user, null);
    });

    it('TC-LGN-03: Login ditolak jika kata sandi salah (Negatif)', () => {
        // Arrange
        const credentials = {
            emailOrPhone: 'reyvaldi@mail.com',
            password: 'wrongPassword99',
        };

        // Act
        const result = authenticateUser(credentials, fakeUserDatabase);

        // Assert
        assert.strictEqual(result.success, false);
        assert.strictEqual(result.message, 'Kata sandi yang Anda masukkan salah.');
        assert.strictEqual(result.user, null);
    });

    it('TC-LGN-04: Login ditahan jika identifier atau password kosong (Negatif)', () => {
        // Arrange
        const emptyCreds = { emailOrPhone: '', password: '' };

        // Act
        const valResult = validateLoginForm(emptyCreds);

        // Assert
        assert.strictEqual(valResult.isValid, false);
        assert.strictEqual(valResult.message, 'Email atau nomor telepon wajib diisi.');
    });
});
