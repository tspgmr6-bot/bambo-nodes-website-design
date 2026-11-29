import "server-only"

import { randomUUID } from "node:crypto"
import { put } from "@vercel/blob"

const MAX_PAYMENT_PROOF_BYTES = 5 * 1024 * 1024

const supportedImages = {
  "image/jpeg": {
    extension: "jpg",
    matches: (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff,
  },
  "image/png": {
    extension: "png",
    matches: (bytes: Uint8Array) =>
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a,
  },
  "image/webp": {
    extension: "webp",
    matches: (bytes: Uint8Array) =>
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50,
  },
} as const

type SupportedImageType = keyof typeof supportedImages

export async function storePaymentProof(file: File) {
  if (file.size <= 0 || file.size > MAX_PAYMENT_PROOF_BYTES) {
    throw new Error("Upload a screenshot smaller than 5 MB.")
  }

  if (!Object.hasOwn(supportedImages, file.type)) {
    throw new Error("Upload a JPEG, PNG, or WebP screenshot.")
  }

  const imageType = file.type as SupportedImageType
  const image = supportedImages[imageType]
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer())

  if (!image.matches(header)) {
    throw new Error("The uploaded file does not match its image type.")
  }

  const blob = await put(`payment-proofs/${randomUUID()}.${image.extension}`, file, {
    access: "private",
    addRandomSuffix: false,
    contentType: imageType,
    cacheControlMaxAge: 0,
  })

  return {
    pathname: blob.pathname,
    contentType: imageType,
    size: file.size,
  }
}
