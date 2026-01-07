// Konversi ArrayBuffer -> Base64
function arrayBufferToBase64(buffer) {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

// Base64 -> ArrayBuffer
function base64ToArrayBuffer(base64) {
    const binary = atob(base64);
    const buffer = new ArrayBuffer(binary.length);
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return buffer;
}

// ------------------------------------
// ENKRIPSI
// ------------------------------------
function encryptFile() {
    const file = document.getElementById("fileEncrypt").files[0];
    const password = document.getElementById("passwordEncrypt").value;

    if (!file || !password) {
        alert("Pilih file dan masukkan password!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        const arrayBuffer = e.target.result;
        const base64Data = arrayBufferToBase64(arrayBuffer);

        const key = CryptoJS.SHA256(password).toString();
        const encrypted = CryptoJS.AES.encrypt(base64Data, key).toString();

        const blob = new Blob([encrypted], { type: "text/plain" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = file.name + ".enc";
        a.click();

        alert("File berhasil dienkripsi!");
    };

    reader.readAsArrayBuffer(file);
}

// ------------------------------------
// DEKRIPSI
// ------------------------------------
function decryptFile() {
    const file = document.getElementById("fileDecrypt").files[0];
    const password = document.getElementById("passwordDecrypt").value;

    if (!file || !password) {
        alert("Pilih file .enc dan masukkan password!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        const encryptedText = e.target.result;

        const key = CryptoJS.SHA256(password).toString();
        const decrypted = CryptoJS.AES.decrypt(encryptedText, key);

        const base64Data = decrypted.toString(CryptoJS.enc.Utf8);

        if (!base64Data) {
            alert("Password salah atau file rusak!");
            return;
        }

        const buffer = base64ToArrayBuffer(base64Data);

        const originalName = file.name.replace(".enc", "");
        const blob = new Blob([buffer]);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = originalName;
        a.click();

        alert("File berhasil didekripsi!");
    };

    reader.readAsText(file);
}
