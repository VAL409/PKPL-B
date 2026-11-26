/**
 * Logic Module: Checkout, Informasi Pengiriman, dan Konfirmasi Pesanan GreenLeaf
 * Mencakup Fitur 6 (Checkout), Fitur 7 (Informasi Pengiriman), dan Fitur 8 (Konfirmasi Pesanan)
 */

/**
 * Validasi kelayakan isi keranjang untuk checkout
 */
export function validateCheckoutCart(cart) {
    if (!Array.isArray(cart) || cart.length === 0) {
        return { isValid: false, message: 'Keranjang belanja Anda kosong. Silakan pilih tanaman terlebih dahulu.' };
    }
    return { isValid: true, message: 'Keranjang belanja valid.' };
}

/**
 * Perhitungan tarif ongkir dan grand total pesanan
 */
export function calculateOrderSummary(subtotal, courierType = 'REGULER') {
    if (typeof subtotal !== 'number' || subtotal <= 0) {
        return { subtotal: 0, shippingFee: 0, total: 0, isFreeShipping: false };
    }

    const isPromoFree = subtotal >= 250000;
    let shippingFee = 0;

    if (isPromoFree) {
        shippingFee = courierType === 'EXPRESS' ? 15000 : 0;
    } else {
        shippingFee = courierType === 'EXPRESS' ? 40000 : 25000;
    }

    return {
        subtotal,
        shippingFee,
        total: subtotal + shippingFee,
        isFreeShipping: isPromoFree && courierType !== 'EXPRESS',
    };
}

/**
 * Validasi form informasi pengiriman (Fitur 7)
 */
export function validateShippingInfo(shippingData) {
    const errors = {};

    if (!shippingData || typeof shippingData !== 'object') {
        return { isValid: false, errors: { general: 'Data pengiriman tidak boleh kosong.' } };
    }

    if (!shippingData.recipientName || !shippingData.recipientName.trim()) {
        errors.recipientName = 'Nama penerima wajib diisi.';
    }

    if (!shippingData.phone || !shippingData.phone.trim()) {
        errors.phone = 'Nomor telepon penerima wajib diisi.';
    } else {
        const cleanPhone = shippingData.phone.replace(/[^0-9]/g, '');
        if (cleanPhone.length < 10 || cleanPhone.length > 14) {
            errors.phone = 'Nomor telepon harus terdiri dari 10-14 digit angka.';
        }
    }

    if (!shippingData.address || !shippingData.address.trim()) {
        errors.address = 'Alamat lengkap pengiriman wajib diisi.';
    }

    if (!shippingData.city || !shippingData.city.trim()) {
        errors.city = 'Kota / Kabupaten pengiriman wajib diisi.';
    }

    if (!shippingData.postalCode || !shippingData.postalCode.trim()) {
        errors.postalCode = 'Kode pos pengiriman wajib diisi.';
    } else {
        const postalNum = Number(shippingData.postalCode);
        if (isNaN(postalNum) || postalNum < 10000 || postalNum > 99999) {
            errors.postalCode = 'Kode pos harus berupa 5 digit angka valid (10000 - 99999).';
        }
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
}

/**
 * Pembuatan konfirmasi pesanan baru (Fitur 8)
 */
export function createOrderConfirmation({ cart, shippingData, paymentMethod, courierType = 'REGULER', orderRepository = null }) {
    const cartVal = validateCheckoutCart(cart);
    if (!cartVal.isValid) {
        return { success: false, message: cartVal.message, order: null };
    }

    const shipVal = validateShippingInfo(shippingData);
    if (!shipVal.isValid) {
        return { success: false, message: 'Data pengiriman tidak lengkap atau tidak valid.', errors: shipVal.errors, order: null };
    }

    if (!paymentMethod || !paymentMethod.trim()) {
        return { success: false, message: 'Silakan pilih metode pembayaran yang tersedia.', order: null };
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
    const summary = calculateOrderSummary(subtotal, courierType);

    const orderId = `GL-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        createdAt: new Date().toISOString(),
        items: [...cart],
        subtotal: summary.subtotal,
        shippingFee: summary.shippingFee,
        total: summary.total,
        paymentMethod,
        courierType,
        shippingData: { ...shippingData },
    };

    if (orderRepository && typeof orderRepository.save === 'function') {
        orderRepository.save(newOrder);
    }

    return {
        success: true,
        message: 'Pesanan berhasil dibuat dan dikonfirmasi.',
        order: newOrder,
    };
}
