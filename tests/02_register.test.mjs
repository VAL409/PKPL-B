import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { validateRegisterForm, registerUser } from '../src/logic/auth.js';

describe('Fitur 2: Register (AuthPage.jsx)', () => {
    it('TC-REG-01: Registrasi akun baru berhasil dan memanggil notification mock (Positif)', () => {
        // Arrange
        const userDatabase = [];
        // Test Double: Mock Object untuk memverifikasi pemanggilan method
        const notificationMock = {
            sendWelcomeNotification: mock.fn(),
        };

        const newUserData = {
            name: 'Ahmad Dahlan',
            emailOrPhone: 'dahlan@mail.com',
            phone: '081298765432',
            password: 'secretPassword123',
            confirmPassword: 'secretPassword123',
            termsAgreed: true,
        };

        // Act
        const result = registerUser(newUserData, userDatabase, notificationMock);

        // Assert
        assert.strictEqual(result.success, true);
        assert.strictEqual(result.message, 'Pendaftaran akun GreenLeaf berhasil.');
        assert.strictEqual(userDatabase.length, 1);
        assert.strictEqual(userDatabase[0].email, 'dahlan@mail.com');

        // Verifikasi interaksi Mock (Test Double)
        assert.strictEqual(notificationMock.sendWelcomeNotification.mock.callCount(), 1);
        const callArgs = notificationMock.sendWelcomeNotification.mock.calls[0].arguments[0];
        assert.strictEqual(callArgs.email, 'dahlan@mail.com');
    });

    it('TC-REG-02: Registrasi ditolak jika konfirmasi kata sandi tidak cocok (Negatif)', () => {
        // Arrange
        const invalidData = {
            name: 'Ahmad Dahlan',
            emailOrPhone: 'dahlan@mail.com',
            password: 'secretPassword123',
            confirmPassword: 'differentPassword!',
            termsAgreed: true,
        };

        // Act
        const result = validateRegisterForm(invalidData);

        // Assert
        assert.strictEqual(result.isValid, false);
        assert.strictEqual(result.message, 'Konfirmasi kata sandi tidak cocok.');
    });

    it('TC-REG-03: Registrasi ditolak jika email sudah terdaftar sebelumnya (Negatif)', () => {
        // Arrange
        const existingDatabase = [{ name: 'Existing', email: 'registered@mail.com', password: 'password123' }];
        const duplicateData = {
            name: 'User Baru',
            emailOrPhone: 'registered@mail.com',
            password: 'newPassword123',
            confirmPassword: 'newPassword123',
            termsAgreed: true,
        };

        // Act
        const result = registerUser(duplicateData, existingDatabase);

        // Assert
        assert.strictEqual(result.success, false);
        assert.match(result.message, /sudah terdaftar/i);
    });
});
