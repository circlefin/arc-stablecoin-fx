// SPDX-License-Identifier: Apache-2.0

export function formatTradeTime(createdAt: string, hydrated: boolean) {
  const date = new Date(createdAt);
  return hydrated ? date.toLocaleString() : date.toUTCString();
}
