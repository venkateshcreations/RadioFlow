import { RadioBrowserApi, Station } from 'radio-browser-api'
import { Track } from '../types'

let api: RadioBrowserApi | null = null

// Initialize API client (with a custom app name string required by the API)
function getApi() {
  if (!api) {
    api = new RadioBrowserApi('MyRadioApp')
  }
  return api
}

// Convert RadioBrowser Station format to our internal Track format
function mapStationToTrack(station: Station): Track {
  return {
    id: station.id,
    title: station.name || 'Unknown Station',
    artist: station.country || 'International', // Using country as secondary info
    duration: 0, // Live streams don't have a fixed duration
    coverUrl: station.favicon || 'https://images.unsplash.com/photo-1598555819779-16b7be352b21?w=300&q=80', // Fallback cover
    genre: station.tags && station.tags.length > 0 ? station.tags[0] : 'Various',
    streamUrl: station.urlResolved,
  }
}

export async function fetchTopStations(limit = 20): Promise<Track[]> {
  try {
    const client = getApi()
    const stations = await client.searchStations({
      limit,
      order: 'votes',
      reverse: true,
      hideBroken: true,
    })
    return stations.map(mapStationToTrack)
  } catch (error) {
    console.error('Failed to fetch stations:', error)
    return []
  }
}

export async function fetchStationsByTag(tag: string, limit = 20): Promise<Track[]> {
    try {
      const client = getApi()
      const stations = await client.searchStations({
        tag,
        limit,
        order: 'votes',
        reverse: true,
        hideBroken: true,
      })
      return stations.map(mapStationToTrack)
    } catch (error) {
      console.error(`Failed to fetch stations for tag ${tag}:`, error)
      return []
    }
}
