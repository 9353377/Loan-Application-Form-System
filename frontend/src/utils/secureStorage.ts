import CryptoJS from "crypto-js";

// Safe fallback key for development; override via VITE_STORAGE_SECRET_KEY in production (.env)
const SECRET_KEY =
  import.meta.env.VITE_STORAGE_SECRET_KEY || "loan-app-secure-draft-key-2026";

export const secureStorage = {
  setItem: <T>(key: string, data: T): void => {
    try {
      const jsonString = JSON.stringify(data);
      const encrypted = CryptoJS.AES.encrypt(jsonString, SECRET_KEY).toString();
      localStorage.setItem(key, encrypted);
    } catch (error) {
      console.error("Failed to encrypt and store data:", error);
    }
  },

  getItem: <T>(key: string): T | null => {
    try {
      const encrypted = localStorage.getItem(key);
      if (!encrypted) return null;

      const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY);
      const decryptedString = bytes.toString(CryptoJS.enc.Utf8);

      if (!decryptedString) {
        // Fallback check: handle unencrypted legacy drafts gracefully
        return JSON.parse(encrypted) as T;
      }

      return JSON.parse(decryptedString) as T;
    } catch {
      // If decryption/parsing fails, attempt plain JSON parse as a fallback, otherwise purge
      try {
        const fallback = localStorage.getItem(key);
        return fallback ? (JSON.parse(fallback) as T) : null;
      } catch {
        localStorage.removeItem(key);
        return null;
      }
    }
  },

  removeItem: (key: string): void => {
    localStorage.removeItem(key);
  },
};