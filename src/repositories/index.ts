import type { ChannelSettings } from '@/types/channel'
import type { Video } from '@/types/video'
import { LocalStorageRepository } from './LocalStorageRepository'
import type { Repository } from './Repository'

/*
 * Jediné miesto, kde sa rozhoduje, kam sa dáta ukladajú.
 * Výmena za iné úložisko (napr. REST API) = zmena týchto dvoch riadkov.
 */
export const videoRepository: Repository<Video[]> = new LocalStorageRepository<Video[]>(
  'creatorhub:videos',
)

export const channelRepository: Repository<ChannelSettings> =
  new LocalStorageRepository<ChannelSettings>('creatorhub:channel')
