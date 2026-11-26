import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { createOrderConfirmation } from '../src/logic/checkout.js';

describe('Fitur 8: Konfirmasi Pesanan (CheckoutPage.jsx & OrderSuccessPage.jsx)', () => {
    it('TC-ORD-01: Pembuatan pesanan sukses dan merekam data via Spy Repository (Positif)', () => {
        // Arrange
        // Test Double: Spy object untuk memverifikasi eksekusi method save tanpa mengubah fungsionalitas
        const orderRepositorySpy = {
            savedOrders: [],
            save: mock.fn(function (order) {
                this.savedOrders.push(order);
            }),
        };

        const orderPayload = {
            cart: [
                { id: 1, name: 'Peace Lily', price: 95000, quantity: 2 },
                { id: 2, name: 'Monstera Deliciosa', price: 150000, quantity: 1 },
            ],
            shippingData: {
                recipientName: 'Reyvaldi Febryan',
                phone: '081234567890',
                address: 'Jl. Dago Asri No. 12',
                city: 'Bandung',
                postalCode: '40135',
            },
            paymentMethod: 'Transfer Bank (BCA)',
            courierType: 'REGULER',
            orderRepository: orderRepositorySpy,
        };

        // Act
        const result = createOrderConfirmation(orderPayload);

        // Assert
        assert.strictEqual(result.success, true);
        assert.strictEqual(result.message, 'Pesanan berhasil dibuat dan dikonfirmasi.');
        assert.ok(result.order.id.startsWith('GL-'));
        assert.strictEqual(result.order.subtotal, 340000); // (95k * 2) + 150k
        assert.strictEqual(result.order.shippingFee, 0); // Bebas ongkir (>= 250k)
        assert.strictEqual(result.order.total, 340000);

        // Verifikasi Spy (Test Double)
        assert.strictEqual(orderRepositorySpy.save.mock.callCount(), 1);
        assert.strictEqual(orderRepositorySpy.savedOrders.length, 1);
        assert.strictEqual(orderRepositorySpy.savedOrders[0].id, result.order.id);
    });

    it('TC-ORD-02: Pembuatan pesanan gagal jika metode pembayaran belum dipilih (Negatif)', () => {
        // Arrange
        const orderPayload = {
            cart: [{ id: 1, name: 'Peace Lily', price: 95000, quantity: 1 }],
            shippingData: {
                recipientName: 'Reyvaldi',
                phone: '081234567890',
                address: 'Jl. Dago',
                city: 'Bandung',
                postalCode: '40135',
            },
            paymentMethod: '', // Kosong
        };

        // Act
        const result = createOrderConfirmation(orderPayload);

        // Assert
        assert.strictEqual(result.success, false);
        assert.strictEqual(result.message, 'Silakan pilih metode pembayaran yang tersedia.');
        assert.strictEqual(result.order, null);
    });
});
