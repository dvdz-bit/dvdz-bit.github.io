import type { BilingualText } from './content'

export type MapScope = 'world' | 'rockies' | 'east-asia'

export interface MapStop {
  id: string
  region: 'rockies' | 'east-asia'
  name: BilingualText
  shortName: BilingualText
  coordsLabel: string
  /** Real [longitude, latitude] */
  coords: [number, number]
  /** Optional display offset [dx, dy] in SVG units for ultra-close neighbours in regional view */
  regionalOffset?: [number, number]
  /** Photo IDs from PHOTO_JOURNAL captured at this stop */
  photoIds: string[]
}

export const MAP_STOPS: MapStop[] = [
  // Hong Kong & East China (5 stops, 10 photos)
  {
    id: 'hk-harbour',
    region: 'east-asia',
    name: { en: 'Victoria Harbour & The Peak', zh: '香港 · 维多利亚港与太平山顶' },
    shortName: { en: 'Victoria Harbour', zh: '维多利亚港' },
    coordsLabel: '22.29° N, 114.17° E',
    coords: [114.17, 22.29],
    regionalOffset: [16, -4],
    photoIds: ['hk-central-dusk', 'hk-harbour-day', 'hk-harbour-sunbeam', 'hk-peak-night'],
  },
  {
    id: 'hk-lantau',
    region: 'east-asia',
    name: { en: 'Lantau Peak & Tian Tan Buddha', zh: '香港 · 大屿山凤凰山' },
    shortName: { en: 'Lantau Peak', zh: '大屿山' },
    coordsLabel: '22.25° N, 113.91° E',
    coords: [113.91, 22.25],
    regionalOffset: [-22, 16],
    photoIds: ['hk-lantau-cloudwave'],
  },
  {
    id: 'hz-westlake',
    region: 'east-asia',
    name: { en: 'West Lake, Hangzhou', zh: '杭州 · 西湖' },
    shortName: { en: 'West Lake', zh: '杭州西湖' },
    coordsLabel: '30.24° N, 120.15° E',
    coords: [120.15, 30.24],
    regionalOffset: [-14, 14],
    photoIds: ['jiangnan-westlake-ink', 'jiangnan-leifeng-pagoda', 'jiangnan-hangzhou-bluehour'],
  },
  {
    id: 'zj-wuzhen',
    region: 'east-asia',
    name: { en: 'Wuzhen Water Town', zh: '浙江 · 乌镇水乡' },
    shortName: { en: 'Wuzhen', zh: '乌镇' },
    coordsLabel: '30.74° N, 120.49° E',
    coords: [120.49, 30.74],
    regionalOffset: [20, -14],
    photoIds: ['jiangnan-wuzhen-canal'],
  },
  {
    id: 'nj-study',
    region: 'east-asia',
    name: { en: 'Nanjing, Historic Study', zh: '南京 · 历史旧址' },
    shortName: { en: 'Nanjing', zh: '南京' },
    coordsLabel: '32.04° N, 118.80° E',
    coords: [118.8, 32.04],
    regionalOffset: [-12, -10],
    photoIds: ['jiangnan-nanjing-study'],
  },

  // Canadian Rockies (6 stops, 13 photos)
  {
    id: 'banff-moraine',
    region: 'rockies',
    name: { en: 'Moraine Lake, Banff', zh: '班夫 · 梦莲湖' },
    shortName: { en: 'Moraine Lake', zh: '梦莲湖' },
    coordsLabel: '51.32° N, 116.19° W',
    coords: [-116.19, 51.32],
    regionalOffset: [-8, 18],
    photoIds: ['rockies-moraine-lake'],
  },
  {
    id: 'banff-lakelouise',
    region: 'rockies',
    name: { en: 'Lake Louise & Bow Valley', zh: '班夫 · 路易斯湖与弓河谷' },
    shortName: { en: 'Lake Louise', zh: '路易斯湖' },
    coordsLabel: '51.43° N, 116.22° W',
    coords: [-116.22, 51.43],
    regionalOffset: [12, -12],
    photoIds: [
      'rockies-lakelouise-cabin',
      'rockies-lake-louise-summer',
      'rockies-lake-louise-bike',
      'rockies-morants-curve',
      'rockies-winter-valley',
    ],
  },
  {
    id: 'yoho-takakkaw',
    region: 'rockies',
    name: { en: 'Takakkaw Falls, Yoho', zh: '幽鹤 · 塔卡考瀑布' },
    shortName: { en: 'Takakkaw Falls', zh: '幽鹤瀑布' },
    coordsLabel: '51.50° N, 116.47° W',
    coords: [-116.47, 51.5],
    regionalOffset: [-24, -18],
    photoIds: ['rockies-takakkaw-falls'],
  },
  {
    id: 'banff-sunshine',
    region: 'rockies',
    name: { en: 'Banff Sunshine Village', zh: '班夫 · 阳光村雪场' },
    shortName: { en: 'Sunshine Village', zh: '阳光村' },
    coordsLabel: '51.08° N, 115.78° W',
    coords: [-115.78, 51.08],
    regionalOffset: [16, -6],
    photoIds: ['rockies-sunshine-powder', 'rockies-ski-clouds', 'rockies-sunshine-sign'],
  },
  {
    id: 'bc-assiniboine',
    region: 'rockies',
    name: { en: 'Mount Assiniboine Boundary, BC', zh: 'BC 省 · 阿西尼博因山' },
    shortName: { en: 'Mt. Assiniboine', zh: '阿西尼博因山' },
    coordsLabel: '50.89° N, 115.65° W',
    coords: [-115.65, 50.89],
    regionalOffset: [-18, 18],
    photoIds: ['rockies-assiniboine-trail'],
  },
  {
    id: 'ab-kananaskis',
    region: 'rockies',
    name: { en: 'Kananaskis & Mountain Passes', zh: '阿尔伯塔 · 卡纳纳斯基斯' },
    shortName: { en: 'Kananaskis', zh: '卡纳纳斯基斯' },
    coordsLabel: '50.62° N, 115.17° W',
    coords: [-115.17, 50.62],
    regionalOffset: [10, 10],
    photoIds: ['rockies-gravel-cycling', 'rockies-rawson-lake'],
  },
]

/** World overview cluster hubs so pins stay crisp and uncrowded on the trans-Pacific projection */
export interface WorldHub {
  id: string
  targetScope: 'rockies' | 'east-asia'
  defaultStopId: string
  label: BilingualText
  coords: [number, number]
  frameCount: number
  labelAnchor: 'start' | 'end'
  labelOffset: [number, number]
}

export const WORLD_HUBS: WorldHub[] = [
  {
    id: 'hub-hk',
    targetScope: 'east-asia',
    defaultStopId: 'hk-harbour',
    label: { en: 'Hong Kong', zh: '香港' },
    coords: [114.17, 22.29],
    frameCount: 5,
    labelAnchor: 'end',
    labelOffset: [-14, 4],
  },
  {
    id: 'hub-east-china',
    targetScope: 'east-asia',
    defaultStopId: 'hz-westlake',
    label: { en: 'Hangzhou · Wuzhen · Nanjing', zh: '杭州 · 乌镇 · 南京' },
    coords: [120.15, 30.8],
    frameCount: 5,
    labelAnchor: 'end',
    labelOffset: [-14, -6],
  },
  {
    id: 'hub-rockies',
    targetScope: 'rockies',
    defaultStopId: 'banff-moraine',
    label: { en: 'Canadian Rockies', zh: '加拿大落基山脉' },
    coords: [-115.95, 51.25],
    frameCount: 13,
    labelAnchor: 'start',
    labelOffset: [14, 4],
  },
]
