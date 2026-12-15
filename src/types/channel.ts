export type ThemeMode = 'dark' | 'light'

export interface ChannelSettings {
  /** Názov kanála, napr. PixelPlay */
  name: string
  /** Handle kanála, napr. @pixelplay */
  handle: string
  /** Koľko videí chce tvorca zverejniť za mesiac */
  monthlyGoal: number
  theme: ThemeMode
}
