import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { verifyResetEmail, resetPassword } from '../src/logic/auth.js';

describe('Fitur 3: Forgot Password (AuthPage.jsx)', () => {
    it('TC-PWD-01: Verifikasi email terdaftar dan reset password baru sukses (Positif)', () => {
        // Arrange
        // Test Double: Stub database pengguna yang mengembalikan status terdaftar
        const userDatabaseStub = [
            {
                name: 'Budi Santoso',
                email: 'budi@mail.com',
                password: 'oldPassword123',
            },
        ];

        // Act - Step 1: Verifikasi email
        const verifyRes = verifyResetEmail('budi@mail.com', userDatabaseStub);
        // Act - Step 2: Perbarui kata sandi
        const resetRes = resetPassword(
            {
                email: 'budi@mail.com',
                newPassword: 'newBrandPassword2026',
                confirmNewPassword: 'newBrandPassword2026',
            },
            userDatabaseStub
        );

        // Assert
        assert.strictEqual(verifyRes.isValid, true);
        assert.strictEqual(resetRes.success, true);
        assert.strictEqual(resetRes.message, 'Kata sandi akun Anda berhasil diperbarui.');
        assert.strictEqual(userDatabaseStub[0].password, 'newBrandPassword2026');
    });

    it('TC-PWD-02: Verifikasi gagal jika email tidak terdaftar dalam sistem (Negatif)', () => {
        // Arrange
        const userDatabaseStub = [{ email: 'other@mail.com', password: 'pass' }];

        // Act
        const verifyRes = verifyResetEmail('notfound@mail.com', userDatabaseStub);

        // Assert
        assert.strictEqual(verifyRes.isValid, false);
        assert.strictEqual(verifyRes.message, 'Alamat email tidak terdaftar dalam sistem.');
    });

    it('TC-PWD-03: Reset password ditolak jika panjang kata sandi baru < 8 karakter (Negatif)', () => {
        // Arrange
        const userDatabaseStub = [{ email: 'budi@mail.com', password: 'oldPassword123' }];

        // Act
        const resetRes = resetPassword(
            {
                email: 'budi@mail.com',
                newPassword: 'short',
                confirmNewPassword: 'short',
            },
            userDatabaseStub
        );

        // Assert
        assert.strictEqual(resetRes.success, false);
        assert.match(resetRes.message, /minimal harus 8 karakter/i);
    });
});
