/**
 * Logic Module: Autentikasi Pengguna GreenLeaf
 * Mencakup Fitur 1 (Login), Fitur 2 (Register), dan Fitur 3 (Forgot Password)
 */

/**
 * Validasi form login
 */
export function validateLoginForm({ emailOrPhone, password }) {
    if (!emailOrPhone || !emailOrPhone.trim()) {
        return { isValid: false, message: 'Email atau nomor telepon wajib diisi.' };
    }
    if (!password) {
        return { isValid: false, message: 'Kata sandi wajib diisi.' };
    }
    return { isValid: true, message: 'Format input valid.' };
}

/**
 * Autentikasi akun pengguna dengan user database
 */
export function authenticateUser({ emailOrPhone, password }, userDatabase) {
    const val = validateLoginForm({ emailOrPhone, password });
    if (!val.isValid) {
        return { success: false, message: val.message, user: null };
    }

    const cleanInput = emailOrPhone.trim().toLowerCase();
    const user = userDatabase.find(
        (u) =>
            u.email.toLowerCase() === cleanInput ||
            (u.phone && u.phone.replace(/[^0-9]/g, '') === cleanInput.replace(/[^0-9]/g, ''))
    );

    if (!user) {
        return { success: false, message: 'Akun dengan email/nomor telepon tersebut tidak ditemukan.', user: null };
    }

    if (user.password !== password) {
        return { success: false, message: 'Kata sandi yang Anda masukkan salah.', user: null };
    }

    return {
        success: true,
        message: 'Login berhasil.',
        user: { name: user.name, email: user.email, phone: user.phone },
    };
}

/**
 * Validasi form registrasi
 */
export function validateRegisterForm({ name, emailOrPhone, password, confirmPassword, termsAgreed }) {
    if (!name || !name.trim()) {
        return { isValid: false, message: 'Nama lengkap wajib diisi.' };
    }
    if (!emailOrPhone || !emailOrPhone.trim()) {
        return { isValid: false, message: 'Email atau nomor telepon wajib diisi.' };
    }
    const isEmail = emailOrPhone.includes('@');
    if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailOrPhone.trim())) {
        return { isValid: false, message: 'Format alamat email tidak valid.' };
    }
    if (!password || password.length < 8) {
        return { isValid: false, message: 'Kata sandi minimal 8 karakter.' };
    }
    if (password !== confirmPassword) {
        return { isValid: false, message: 'Konfirmasi kata sandi tidak cocok.' };
    }
    if (!termsAgreed) {
        return { isValid: false, message: 'Anda harus menyetujui syarat & ketentuan.' };
    }
    return { isValid: true, message: 'Data registrasi valid.' };
}

/**
 * Registrasi pengguna baru
 */
export function registerUser(userData, userDatabase, notificationService = null) {
    const val = validateRegisterForm(userData);
    if (!val.isValid) {
        return { success: false, message: val.message, user: null };
    }

    const cleanEmail = userData.emailOrPhone.trim().toLowerCase();
    const isExisting = userDatabase.some((u) => u.email.toLowerCase() === cleanEmail);
    if (isExisting) {
        return { success: false, message: 'Email sudah terdaftar. Silakan masuk atau gunakan email lain.', user: null };
    }

    const newUser = {
        name: userData.name.trim(),
        email: cleanEmail,
        phone: userData.phone || '',
        password: userData.password,
        createdAt: new Date().toISOString(),
    };

    userDatabase.push(newUser);

    if (notificationService && typeof notificationService.sendWelcomeNotification === 'function') {
        notificationService.sendWelcomeNotification(newUser);
    }

    return {
        success: true,
        message: 'Pendaftaran akun GreenLeaf berhasil.',
        user: { name: newUser.name, email: newUser.email },
    };
}

/**
 * Verifikasi email untuk alur reset kata sandi
 */
export function verifyResetEmail(email, userDatabase) {
    if (!email || !email.trim()) {
        return { isValid: false, message: 'Silakan masukkan alamat email akun Anda.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    const user = userDatabase.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user) {
        return { isValid: false, message: 'Alamat email tidak terdaftar dalam sistem.' };
    }
    return { isValid: true, message: 'Email terverifikasi. Silakan masukkan kata sandi baru.', user };
}

/**
 * Reset kata sandi pengguna
 */
export function resetPassword({ email, newPassword, confirmNewPassword }, userDatabase) {
    const verify = verifyResetEmail(email, userDatabase);
    if (!verify.isValid) {
        return { success: false, message: verify.message };
    }
    if (!newPassword || newPassword.length < 8) {
        return { success: false, message: 'Kata sandi baru minimal harus 8 karakter.' };
    }
    if (newPassword !== confirmNewPassword) {
        return { success: false, message: 'Konfirmasi kata sandi baru tidak cocok.' };
    }

    verify.user.password = newPassword;
    return { success: true, message: 'Kata sandi akun Anda berhasil diperbarui.' };
}
