/**
 * Logic Module: Pengelolaan Keranjang Belanja GreenLeaf
 * Mencakup Fitur 5 (Pengelolaan Keranjang)
 */

/**
 * Menambahkan item tanaman ke dalam keranjang
 */
export function addToCart(cart, plant, quantity = 1) {
    if (!plant || !plant.id) return cart;
    const qtyToAdd = Math.max(1, quantity);
    const existingIndex = cart.findIndex((item) => item.id === plant.id);

    if (existingIndex > -1) {
        const updated = [...cart];
        const currentQty = updated[existingIndex].quantity || 1;
        const maxStock = plant.stockCount || 999;
        updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(currentQty + qtyToAdd, maxStock),
        };
        return updated;
    }

    return [
        ...cart,
        {
            id: plant.id,
            name: plant.name,
            price: plant.price,
            image: plant.image,
            quantity: Math.min(qtyToAdd, plant.stockCount || 999),
            stockCount: plant.stockCount || 999,
        },
    ];
}

/**
 * Memperbarui kuantitas item dalam keranjang (dengan batas stok)
 */
export function updateCartQuantity(cart, plantId, newQuantity, stockLimit = 999) {
    if (!Array.isArray(cart)) return [];
    if (newQuantity <= 0) {
        return cart.filter((item) => item.id !== plantId);
    }
    const finalQty = Math.min(newQuantity, stockLimit);
    return cart.map((item) => (item.id === plantId ? { ...item, quantity: finalQty } : item));
}

/**
 * Menghapus item dari keranjang
 */
export function removeFromCart(cart, plantId) {
    if (!Array.isArray(cart)) return [];
    return cart.filter((item) => item.id !== plantId);
}

/**
 * Menghitung subtotal keranjang belanja
 */
export function calculateSubtotal(cart) {
    if (!Array.isArray(cart) || cart.length === 0) return 0;
    return cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
}
