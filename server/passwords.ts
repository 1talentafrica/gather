const ITERATIONS = 25_000
const KEY_BITS = 256
const encoder = new TextEncoder()

/**
 * A real hash of a throwaway password. Verifying against it for unknown emails
 * keeps login timing roughly flat, so the endpoint does not reveal which
 * addresses have accounts.
 */
const DUMMY_HASH =
  "pbkdf2$25000$e94d26a90878559c297d64694d98db9c$43d998f077e779ecac19abf90681eca949791308415f58d7bf9603ff56e11b87"

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")
}

function fromHex(hex: string): Uint8Array | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) return null
  const bytes = new Uint8Array(hex.length / 2)
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16)
  }
  return bytes
}

async function derive(
  password: string,
  salt: Uint8Array,
  iterations: number,
): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  )
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt as unknown as BufferSource,
      iterations,
      hash: "SHA-256",
    },
    key,
    KEY_BITS,
  )
  return new Uint8Array(bits)
}

function equalBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false
  let difference = 0
  for (let index = 0; index < a.length; index += 1) {
    difference |= a[index] ^ b[index]
  }
  return difference === 0
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await derive(password, salt, ITERATIONS)
  return `pbkdf2$${ITERATIONS}$${toHex(salt)}$${toHex(hash)}`
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  const [scheme, iterationText, saltHex, hashHex] = stored.split("$")
  if (scheme !== "pbkdf2") return false

  const iterations = Number(iterationText)
  if (!Number.isSafeInteger(iterations) || iterations < 1) return false

  const salt = saltHex ? fromHex(saltHex) : null
  const expected = hashHex ? fromHex(hashHex) : null
  if (!salt || !expected) return false

  const actual = await derive(password, salt, iterations)
  return equalBytes(actual, expected)
}

/** Run a real verification even when the email is unknown. */
export async function burnPasswordCheck(password: string): Promise<void> {
  await verifyPassword(password, DUMMY_HASH)
}
