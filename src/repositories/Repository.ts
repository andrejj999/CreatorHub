/**
 * Všeobecné rozhranie pre perzistentné úložisko.
 *
 * Store-y závisia len od tohto rozhrania, nie od konkrétneho úložiska
 * (Dependency Inversion princíp). Ak by sme chceli dáta ukladať na backend,
 * stačí vytvoriť novú triedu, ktorá implementuje toto rozhranie.
 */
export interface Repository<T> {
  load(): T | null
  save(data: T): void
  clear(): void
}
