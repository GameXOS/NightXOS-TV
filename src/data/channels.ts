import type { CategoryFilter, Channel, CountryFilter, RemotePlaylist } from '../types';

export const CATEGORY_FILTERS: { label: string; value: CategoryFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'National', value: 'National' },
  { label: 'News', value: 'News' },
  { label: 'Sports', value: 'Sports' },
  { label: 'Kids', value: 'Kids' },
  { label: 'Local', value: 'Local' }
];

export const COUNTRY_FILTERS: { label: string; value: CountryFilter }[] = [
  { label: 'All Regions', value: 'all' },
  { label: 'Turkey', value: 'Turkey' },
  { label: 'USA', value: 'USA' },
  { label: 'Bahrain', value: 'Bahrain' },
  { label: 'Iran', value: 'Iran' },
  { label: 'Iraq', value: 'Iraq' }
];

export const FAVORITES_STORAGE_KEY = 'turksatFavorites';

export const remotePlaylists: RemotePlaylist[] = [
  {
    id: 'tr',
    country: 'Turkey',
    label: 'IPTV-Org Turkey public playlist',
    language: 'Turkish',
    url: 'https://iptv-org.github.io/iptv/countries/tr.m3u'
  },
  {
    id: 'us',
    country: 'USA',
    label: 'IPTV-Org USA public playlist',
    language: 'English',
    url: 'https://iptv-org.github.io/iptv/countries/us.m3u'
  },
  {
    id: 'bh',
    country: 'Bahrain',
    label: 'IPTV-Org Bahrain public playlist',
    language: 'Arabic',
    url: 'https://iptv-org.github.io/iptv/countries/bh.m3u'
  },
  {
    id: 'ir',
    country: 'Iran',
    label: 'IPTV-Org Iran public playlist',
    language: 'Persian',
    url: 'https://iptv-org.github.io/iptv/countries/ir.m3u'
  },
  {
    id: 'iq',
    country: 'Iraq',
    label: 'IPTV-Org Iraq public playlist',
    language: 'Arabic',
    url: 'https://iptv-org.github.io/iptv/countries/iq.m3u'
  }
];

const turkeyChannels: Channel[] = [
  { name: 'TRT 1', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT 2', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kanal D', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Show TV', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'ATV', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Star TV', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'NOW', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TV8', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kanal 7', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT Haber', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'CNN Türk', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'NTV', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Habertürk', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'A Haber', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TGRT Haber', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT Spor', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT Belgesel', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'A Spor', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Sports TV', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'beIN SPORTS 1', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'No public internet stream available; official Digiturk subscription stream required' },
  { name: 'beIN SPORTS 2', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'No public internet stream available; official Digiturk subscription stream required' },
  { name: 'beIN SPORTS 3', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'No public internet stream available; official Digiturk subscription stream required' },
  { name: 'beIN SPORTS 4', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'No public internet stream available; official Digiturk subscription stream required' },
  { name: 'beIN SPORTS 5', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'No public internet stream available; official Digiturk subscription stream required' },
  { name: 'beIN SPORTS MAX 1', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'No public internet stream available; official Digiturk subscription stream required' },
  { name: 'beIN SPORTS MAX 2', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'No public internet stream available; official Digiturk subscription stream required' },
  { name: 'beIN SPORTS HABER', category: 'Sports', language: 'Turkish', country: 'Turkey', source: '', note: 'Official public stream URL required' },
  { name: 'beIN SPORTS XTRA', category: 'Sports', language: 'English', country: 'USA', source: '', note: 'Free public internet live stream' },
  { name: 'beIN SPORTS XTRA en Español', category: 'Sports', language: 'Spanish', country: 'USA', source: '', note: 'Free public internet live stream' },
  { name: 'TRT Çocuk', category: 'Kids', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Minika Çocuk', category: 'Kids', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Minika GO', category: 'Kids', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kral Pop TV', category: 'Music', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Dream Türk', category: 'Music', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT Müzik', category: 'Music', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: '24 TV', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Beyaz TV', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Tele 1', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Halk TV', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Bloomberg HT', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Ülke TV', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kanal B', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Flash Haber', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TV 100', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Ekotürk', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT Avaz', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT Türk', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'TRT World', category: 'News', language: 'English', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kanal 24', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Dost TV', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Semerkand TV', category: 'National', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kon TV', category: 'Local', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kanal 26', category: 'Local', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kayseri TV', category: 'Local', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Çay TV', category: 'Local', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Kanal Urfa', category: 'Local', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Bengütürk TV', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Akit TV', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' },
  { name: 'Ulusal Kanal', category: 'News', language: 'Turkish', country: 'Turkey', source: '', note: 'Official stream URL required' }
];

const usaChannels: Channel[] = [
  // News
  { name: 'ABC News Live', category: 'News', language: 'English', country: 'USA', source: '', note: 'Free public internet HLS stream' },
  { name: 'CBS News 24/7', category: 'News', language: 'English', country: 'USA', source: '', note: 'Free public internet HLS stream' },
  { name: 'NBC News NOW', category: 'News', language: 'English', country: 'USA', source: '', note: 'Free public internet HLS stream' },
  { name: 'CNN', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'CNN International', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Fox News Channel', category: 'News', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'Fox Business', category: 'News', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'MSNBC', category: 'News', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'CNBC', category: 'News', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'Bloomberg TV', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'PBS NewsHour', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Scripps News', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'NewsNation', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'C-SPAN', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Weather Channel', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Newsmax TV', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'LiveNOW from FOX', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'VOA TV', category: 'News', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  // National & Other
  { name: 'ABC', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'CBS', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'NBC', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'FOX', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'PBS', category: 'National', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'The CW', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'NASA TV', category: 'National', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Smithsonian Channel', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'Discovery Channel', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'National Geographic', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'History Channel', category: 'National', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'ESPN', category: 'Sports', language: 'English', country: 'USA', source: '', note: 'Official subscription stream required' },
  { name: 'CBS Sports HQ', category: 'Sports', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'FOX Sports', category: 'Sports', language: 'English', country: 'USA', source: '', note: 'Official subscription stream required' },
  { name: 'PBS Kids', category: 'Kids', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Cartoon Network', category: 'Kids', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'Nickelodeon', category: 'Kids', language: 'English', country: 'USA', source: '', note: 'Official stream URL required' },
  { name: 'MTV Classic', category: 'Music', language: 'English', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Univision', category: 'National', language: 'Spanish', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' },
  { name: 'Telemundo', category: 'National', language: 'Spanish', country: 'USA', source: '', note: 'Load USA public playlist or paste official stream URL' }
];

const bahrainChannels: Channel[] = [
  { name: 'Bahrain TV', category: 'National', language: 'Arabic', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' },
  { name: 'Bahrain International', category: 'News', language: 'English', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' },
  { name: 'Bahrain Sports 1', category: 'Sports', language: 'Arabic', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' },
  { name: 'Bahrain Sports 2', category: 'Sports', language: 'Arabic', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' },
  { name: 'Bahrain Quran', category: 'National', language: 'Arabic', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' },
  { name: 'Bahrain Live', category: 'News', language: 'Arabic', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' },
  { name: 'Lualua TV', category: 'News', language: 'Arabic', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' },
  { name: 'Bahrain Radio & TV', category: 'National', language: 'Arabic', country: 'Bahrain', source: '', note: 'Load Bahrain public playlist or paste official stream URL' }
];

const iranChannels: Channel[] = [
  { name: 'IRIB TV1', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB TV2', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB TV3', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB TV4', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB TV5 (Tehran)', category: 'Local', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB News (IRINN)', category: 'News', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'Press TV', category: 'News', language: 'English', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'Al-Alam News', category: 'News', language: 'Arabic', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'HispanTV', category: 'News', language: 'Spanish', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB Varzesh', category: 'Sports', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'iFilm Persian', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'iFilm English', category: 'National', language: 'English', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB Nasim', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB Mostanad', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB Pooya & Nahal', category: 'Kids', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB Ofogh', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB Amoozesh', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'IRIB Tamasha', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'Sahar TV', category: 'National', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'Iran International', category: 'News', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'BBC Persian', category: 'News', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' },
  { name: 'VOA Persian', category: 'News', language: 'Persian', country: 'Iran', source: '', note: 'Load Iran public playlist or paste official stream URL' }
];

const iraqChannels: Channel[] = [
  { name: 'Al Iraqiya', category: 'National', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Iraqiya News', category: 'News', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Iraqiya Sports', category: 'Sports', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Sharqiya', category: 'National', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Sharqiya News', category: 'News', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Sumaria', category: 'National', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Dijlah TV', category: 'News', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Rasheed TV', category: 'National', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'UTV Iraq', category: 'National', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Taghier', category: 'News', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Ahad TV', category: 'News', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Forat TV', category: 'News', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Al Fallujah TV', category: 'News', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Samarra TV', category: 'Local', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Karbala TV', category: 'Local', language: 'Arabic', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Rudaw', category: 'News', language: 'Kurdish', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Kurdistan 24', category: 'News', language: 'Kurdish', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Kurdsat', category: 'National', language: 'Kurdish', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Kurdsat News', category: 'News', language: 'Kurdish', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'NRT TV', category: 'News', language: 'Kurdish', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' },
  { name: 'Ava Media', category: 'National', language: 'Kurdish', country: 'Iraq', source: '', note: 'Load Iraq public playlist or paste official stream URL' }
];

const baseChannels: Channel[] = [
  ...turkeyChannels,
  ...usaChannels,
  ...bahrainChannels,
  ...iranChannels,
  ...iraqChannels
];

const publicStreamOverrides: Record<string, { url: string; label: string; note: string }> = {
  'TRT 1': {
    url: 'https://tv-trt1.medya.trt.com.tr/master.m3u8',
    label: 'TRT public web stream',
    note: 'Public internet HLS stream'
  },
  'TRT 2': {
    url: 'https://tv-trt2.medya.trt.com.tr/master.m3u8',
    label: 'TRT public web stream',
    note: 'Public internet HLS stream'
  },
  'TRT Haber': {
    url: 'https://tv-trthaber.medya.trt.com.tr/master.m3u8',
    label: 'TRT public web stream',
    note: 'Public internet HLS stream'
  },
  'TRT Spor': {
    url: 'https://tv-trtspor1.medya.trt.com.tr/master.m3u8',
    label: 'TRT public web stream',
    note: 'Public internet HLS stream'
  },
  'TRT Çocuk': {
    url: 'https://tv-trtcocuk.medya.trt.com.tr/master.m3u8',
    label: 'TRT public web stream',
    note: 'Public internet HLS stream'
  },
  'TRT Müzik': {
    url: 'https://tv-trtmuzik.medya.trt.com.tr/master.m3u8',
    label: 'TRT public web stream',
    note: 'Public internet HLS stream'
  },
  'TRT World': {
    url: 'https://tv-trtworld.medya.trt.com.tr/master.m3u8',
    label: 'TRT public web stream',
    note: 'Public internet HLS stream'
  },
  'beIN SPORTS XTRA': {
    url: 'https://bein-xtra-bein.amagi.tv/playlist.m3u8',
    label: 'beIN SPORTS XTRA public FAST stream',
    note: 'Free public internet HLS stream'
  },
  'beIN SPORTS XTRA en Español': {
    url: 'https://bein-esp-klowdtv.amagi.tv/playlist.m3u8',
    label: 'beIN SPORTS XTRA public FAST stream',
    note: 'Free public internet HLS stream'
  },
  'ABC News Live': {
    url: 'https://abcnews-streams.akamaized.net/hls/live/2023567/abcnewshudson8/master_4000.m3u8',
    label: 'ABC News Live public HLS stream',
    note: 'Free public internet HLS stream'
  },
  'CBS News 24/7': {
    url: 'https://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/5a6b92f6e22a617379789618/master.m3u8',
    label: 'CBS News 24/7 public FAST stream',
    note: 'Free public internet HLS stream'
  },
  'NBC News NOW': {
    url: 'https://d1bl6tskrpq9ze.cloudfront.net/hls/master.m3u8?ads.xumo_channelId=99984003',
    label: 'NBC News NOW public FAST stream',
    note: 'Free public internet HLS stream'
  }
};

export const starterChannels: Channel[] = baseChannels.map((channel) => {
  const override = publicStreamOverrides[channel.name];
  if (!override) return channel;
  return {
    ...channel,
    source: override.url,
    note: override.note,
    sourceLabel: override.label
  };
});
