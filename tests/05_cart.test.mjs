import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { addToCart, updateCartQuantity, removeFromCart, calculateSubtotal } from '../src/logic/cart.js';

describe('Fitur 5: Pengelolaan Keranjang Belanja (CartDrawer.jsx)', () => {
    // Test Double: Fake Cart Repository (in-memory cart simulator)
    class FakeCartStorage {
        constructor() {
            this.storage = [];
        }
        getCart() {
            return [...this.storage];
        }
        setCart(newCart) {
            this.storage = [...newCart];
        }
    }

    const samplePlant = {
        id: 101,
        name: 'Aglaonema Suksom',
        price: 85000,
        stockCount: 5,
    };

    it('TC-CRT-01: Menambahkan item baru ke keranjang belanja (Positif)', () => {
        // Arrange
        const cartRepo = new FakeCartStorage();
        const initialCart = cartRepo.getCart();

        // Act
        const updatedCart = addToCart(initialCart, samplePlant, 1);
        cartRepo.setCart(updatedCart);

        // Assert
        assert.strictEqual(updatedCart.length, 1);
        assert.strictEqual(updatedCart[0].id, 101);
        assert.strictEqual(updatedCart[0].quantity, 1);
        assert.strictEqual(calculateSubtotal(updatedCart), 85000);
    });

    it('TC-CRT-02: Membatasi penambahan kuantitas agar tidak melebihi stok maksimum (BVA Max)', () => {
        // Arrange
        let cart = [{ id: 101, name: 'Aglaonema Suksom', price: 85000, quantity: 4, stockCount: 5 }];

        // Act: Tambah 3 lagi (seharusnya mentok di stok 5)
        cart = updateCartQuantity(cart, 101, 7, 5);

        // Assert
        assert.strictEqual(cart[0].quantity, 5);
        assert.strictEqual(calculateSubtotal(cart), 425000);
    });

    it('TC-CRT-03: Menghapus item dari keranjang saat kuantitas diset ke 0 (Positif)', () => {
        // Arrange
        let cart = [{ id: 101, name: 'Aglaonema Suksom', price: 85000, quantity: 1, stockCount: 5 }];

        // Act
        cart = updateCartQuantity(cart, 101, 0);

        // Assert
        assert.strictEqual(cart.length, 0);
        assert.strictEqual(calculateSubtotal(cart), 0);
    });

    it('TC-CRT-04: Menghapus item secara langsung via removeFromCart (Positif)', () => {
        // Arrange
        let cart = [
            { id: 101, name: 'Plant 1', price: 50000, quantity: 1 },
            { id: 102, name: 'Plant 2', price: 70000, quantity: 2 },
        ];

        // Act
        cart = removeFromCart(cart, 101);

        // Assert
        assert.strictEqual(cart.length, 1);
        assert.strictEqual(cart[0].id, 102);
        assert.strictEqual(calculateSubtotal(cart), 140000);
    });
});
