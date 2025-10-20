export const BASE_PRICE = 249
export const SPONGE_PRICE = 39

export function calcTotal(soapQty: number, spongeQty: number) {
  const s = Math.max(1, Math.floor(soapQty))
  const sp = Math.max(0, Math.floor(spongeQty))
  return s * BASE_PRICE + sp * SPONGE_PRICE
}
