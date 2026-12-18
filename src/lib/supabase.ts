import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import * as Crypto from "expo-crypto";
import * as Linking from "expo-linking";
import { Platform } from "react-native";
import { almacenSesion } from "./almacenSesion";

const url =
  process.env.EXPO_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "") ?? "";
const clave = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";
const nativo = Platform.OS !== "web";

export const configurado =
  /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) &&
  /^sb_publishable_[A-Za-z0-9_-]{12,}$/.test(clave);

// Hermes puede carecer de las dos operaciones Web Crypto que usa Supabase para PKCE.
if (configurado && nativo) {
  if (!globalThis.crypto)
    Object.defineProperty(globalThis, "crypto", {
      value: {},
      configurable: true,
    });
  if (!globalThis.crypto.getRandomValues) {
    Object.assign(globalThis.crypto, {
      getRandomValues: Crypto.getRandomValues,
    });
  }
  if (!globalThis.crypto.subtle) {
    Object.assign(globalThis.crypto, {
      subtle: {
        digest(algoritmo: string, bytes: BufferSource) {
          if (algoritmo !== "SHA-256")
            throw new Error("Algoritmo no disponible.");
          return Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, bytes);
        },
      },
    });
  }
}

export const supabase = configurado
  ? createClient(url, clave, {
      auth: {
        ...(nativo ? { storage: almacenSesion } : {}),
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export function urlDeRetorno() {
  return Linking.createURL("acceso");
}

// Los enlaces conservan el verificador al reiniciar, pero su sesión temporal
// permanece en memoria y nunca activa la sesión principal del perfil.
const temporal = new Map<string, string>();
const almacenEnlaces = {
  getItem(k: string) {
    if (!k.endsWith("-code-verifier")) return temporal.get(k) ?? null;
    if (nativo) return almacenSesion.getItem(k);
    return typeof window === "undefined"
      ? null
      : window.localStorage.getItem(k);
  },
  setItem(k: string, valor: string) {
    if (!k.endsWith("-code-verifier")) {
      temporal.set(k, valor);
      return;
    }
    if (nativo) return almacenSesion.setItem(k, valor);
    if (typeof window !== "undefined") window.localStorage.setItem(k, valor);
  },
  removeItem(k: string) {
    if (!k.endsWith("-code-verifier")) {
      temporal.delete(k);
      return;
    }
    if (nativo) return almacenSesion.removeItem(k);
    if (typeof window !== "undefined") window.localStorage.removeItem(k);
  },
};

export const enlaces = configurado
  ? createClient(url, clave, {
      auth: {
        flowType: "pkce",
        storageKey: `hoodstore-${new URL(url).hostname.split(".")[0]}-enlaces`,
        storage: almacenEnlaces,
        persistSession: true,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : null;
