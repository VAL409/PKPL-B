import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { filterAndSearchPlants } from '../src/logic/catalog.js';

describe('Fitur 4: Pencarian dan Filter Tanaman (CatalogPage.jsx)', () => {
    // Dataset tanaman uji
    const mockPlants = [
        { id: 1, name: 'Peace Lily', price: 95000, categories: ['indoor'], description: 'Pembersih udara' },
        { id: 2, name: 'Sansevieria', price: 45000, categories: ['indoor', 'sukulen'], description: 'Lidah mertua kuat' },
        { id: 3, name: 'Monstera Deliciosa', price: 150000, categories: ['indoor', 'unggulan'], description: 'Daun sobek estetis' },
        { id: 4, name: 'Kaktus Centong', price: 30000, categories: ['outdoor', 'sukulen'], description: 'Tahan panas' },
    ];

    it('TC-KAT-01: Filter tanaman berdasarkan kategori "sukulen" (Positif)', () => {
        // Arrange
        const filterCriteria = { category: 'sukulen' };

        // Act
        const result = filterAndSearchPlants(mockPlants, filterCriteria);

        // Assert
        assert.strictEqual(result.length, 2);
        assert.ok(result.every((p) => p.categories.includes('sukulen')));
    });

    it('TC-KAT-02: Pencarian teks tanaman dengan kata kunci "monstera" (Positif)', () => {
        // Arrange
        const searchCriteria = { searchQuery: 'monstera' };

        // Act
        const result = filterAndSearchPlants(mockPlants, searchCriteria);

        // Assert
        assert.strictEqual(result.length, 1);
        assert.strictEqual(result[0].name, 'Monstera Deliciosa');
    });

    it('TC-KAT-03: Pengurutan harga terendah ke tertinggi (price-low)', () => {
        // Arrange
        const sortCriteria = { sortOption: 'price-low' };

        // Act
        const result = filterAndSearchPlants(mockPlants, sortCriteria);

        // Assert
        assert.strictEqual(result[0].price, 30000); // Kaktus Centong
        assert.strictEqual(result[result.length - 1].price, 150000); // Monstera
    });

    it('TC-KAT-04: Mengembalikan array kosong jika tanaman tidak ditemukan (Negatif/Empty State)', () => {
        // Arrange
        // Test Double: Dummy object data yang tidak ada hubungannya
        const dummyQuery = 'tanaman_fiktif_xyz_999';

        // Act
        const result = filterAndSearchPlants(mockPlants, { searchQuery: dummyQuery });

        // Assert
        assert.strictEqual(result.length, 0);
    });
});
