/**
 * Logic Module: Katalog, Filter, dan Pencarian Tanaman GreenLeaf
 * Mencakup Fitur 4 (Pencarian dan Filter Tanaman)
 */

/**
 * Filter dan pencarian katalog tanaman
 */
export function filterAndSearchPlants(plantsList, { category = 'all', searchQuery = '', sortOption = 'default' } = {}) {
    if (!Array.isArray(plantsList)) return [];

    let filtered = [...plantsList];

    // 1. Filter Kategori
    if (category && category !== 'all') {
        filtered = filtered.filter(
            (p) => Array.isArray(p.categories) && p.categories.includes(category.toLowerCase())
        );
    }

    // 2. Pencarian Nama dan Deskripsi
    if (searchQuery && searchQuery.trim() !== '') {
        const query = searchQuery.trim().toLowerCase();
        filtered = filtered.filter(
            (p) =>
                (p.name && p.name.toLowerCase().includes(query)) ||
                (p.description && p.description.toLowerCase().includes(query))
        );
    }

    // 3. Pengurutan (Sorting)
    if (sortOption === 'price-low') {
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortOption === 'price-high') {
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortOption === 'name-asc') {
        filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }

    return filtered;
}
