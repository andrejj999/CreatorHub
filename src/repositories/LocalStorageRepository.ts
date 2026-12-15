import type { Repository } from './Repository'

/** Ukladá dáta ako JSON do localStorage prehliadača pod zadaným kľúčom. */
export class LocalStorageRepository<T> implements Repository<T> {
  private readonly key: string

  constructor(key: string) {
    this.key = key
  }

  load(): T | null {
    try {
      const raw = localStorage.getItem(this.key)
      return raw ? (JSON.parse(raw) as T) : null
    } catch {
      // Poškodené alebo nedostupné dáta – aplikácia použije predvolené hodnoty
      return null
    }
  }

  save(data: T): void {
    try {
      localStorage.setItem(this.key, JSON.stringify(data))
    } catch {
      // Úložisko je plné alebo zakázané (napr. súkromný režim) – dáta zostanú len v pamäti
    }
  }

  clear(): void {
    try {
      localStorage.removeItem(this.key)
    } catch {
      // nič – úložisko nie je dostupné
    }
  }
}
