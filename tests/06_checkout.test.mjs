import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateCheckoutCart, calculateOrderSummary } from '../src/logic/checkout.js';

describe('Fitur 6: Checkout Keranjang (CheckoutPage.jsx)', () => {
    it('TC-CHK-01: Validasi keranjang kosong ditolak saat melanjutkan checkout (Negatif)', () => {
        // Arrange
        const emptyCart = [];

        // Act
        const result = validateCheckoutCart(emptyCart);

        // Assert
        assert.strictEqual(result.isValid, false);
        assert.match(result.message, /keranjang belanja anda kosong/i);
    });

    it('TC-CHK-02: Perhitungan checkout dengan promo Bebas Ongkir (Subtotal >= Rp 250.000) kurir Reguler (Positif)', () => {
        // Arrange
        const subtotal = 300000;
        const courierType = 'REGULER';

        // Act
        const summary = calculateOrderSummary(subtotal, courierType);

        // Assert
        assert.strictEqual(summary.subtotal, 300000);
        assert.strictEqual(summary.shippingFee, 0); // Bebas ongkir
        assert.strictEqual(summary.total, 300000);
        assert.strictEqual(summary.isFreeShipping, true);
    });

    it('TC-CHK-03: Perhitungan checkout dengan promo Bebas Ongkir kurir Express dikenakan tambahan kilat Rp 15.000 (Positif)', () => {
        // Arrange
        const subtotal = 300000;
        const courierType = 'EXPRESS';

        // Act
        const summary = calculateOrderSummary(subtotal, courierType);

        // Assert
        assert.strictEqual(summary.subtotal, 300000);
        assert.strictEqual(summary.shippingFee, 15000); // Surcharge kilat
        assert.strictEqual(summary.total, 315000);
    });

    it('TC-CHK-04: Perhitungan checkout di bawah batas promo (< Rp 250.000) kurir Reguler dikenakan tarif dasar Rp 25.000 (Positif)', () => {
        // Arrange
        const subtotal = 120000;
        const courierType = 'REGULER';

        // Act
        const summary = calculateOrderSummary(subtotal, courierType);

        // Assert
        assert.strictEqual(summary.subtotal, 120000);
        assert.strictEqual(summary.shippingFee, 25000); // Tarif reguler standar
        assert.strictEqual(summary.total, 145000);
        assert.strictEqual(summary.isFreeShipping, false);
    });
});
