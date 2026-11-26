import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateShippingInfo } from '../src/logic/checkout.js';

describe('Fitur 7: Informasi Pengiriman (CheckoutPage.jsx)', () => {
    it('TC-SHP-01: Seluruh data pengiriman valid dan lengkap (Positif)', () => {
        // Arrange
        const validShippingData = {
            recipientName: 'Reyvaldi Febryan',
            phone: '081234567890',
            address: 'Jl. Dago Asri No. 12, Kelurahan Dago',
            city: 'Bandung',
            postalCode: '40135',
        };

        // Act
        const result = validateShippingInfo(validShippingData);

        // Assert
        assert.strictEqual(result.isValid, true);
        assert.strictEqual(Object.keys(result.errors).length, 0);
    });

    it('TC-SHP-02: Validasi gagal jika nama penerima atau alamat kosong (Negatif)', () => {
        // Arrange
        const invalidData = {
            recipientName: '',
            phone: '081234567890',
            address: '   ',
            city: 'Bandung',
            postalCode: '40135',
        };

        // Act
        const result = validateShippingInfo(invalidData);

        // Assert
        assert.strictEqual(result.isValid, false);
        assert.strictEqual(result.errors.recipientName, 'Nama penerima wajib diisi.');
        assert.strictEqual(result.errors.address, 'Alamat lengkap pengiriman wajib diisi.');
    });

    it('TC-SHP-03: Validasi gagal jika kode pos bukan 5 digit angka valid (Negatif)', () => {
        // Arrange
        // Test Double: Dummy object dengan kode pos di luar rentang valid
        const invalidPostalData = {
            recipientName: 'Reyvaldi',
            phone: '081234567890',
            address: 'Jl. Sukajadi',
            city: 'Bandung',
            postalCode: '999', // Hanya 3 digit
        };

        // Act
        const result = validateShippingInfo(invalidPostalData);

        // Assert
        assert.strictEqual(result.isValid, false);
        assert.match(result.errors.postalCode, /5 digit angka/i);
    });
});
