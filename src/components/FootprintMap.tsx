import { useMemo, useState } from 'react'
import { geoNaturalEarth1, geoMercator, geoPath, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import countriesAtlas from 'world-atlas/countries-110m.json'
import { ArrowLeft, ArrowRight, Expand, MapPin } from 'lucide-react'
import { PHOTO_JOURNAL, type Lang, type PhotoItem } from '../data/content'
import { MAP_STOPS, WORLD_HUBS, type MapScope } from '../data/mapStops'

interface FootprintMapProps {
  lang: Lang
  onSelectPhoto: (photo: PhotoItem) => void
}

const VIEW_W = 760
const VIEW_H = 440

const MAP_COPY = {
  scopes: [
    { key: 'world' as MapScope, label: { en: 'Pacific Arc', zh: '跨洋全景' } },
    { key: 'rockies' as MapScope, label: { en: 'Canadian Rockies', zh: '落基山脉 (6)' } },
    { key: 'east-asia' as MapScope, label: { en: 'HK & East China', zh: '香港与华东 (5)' } },
  ],
  framesSuffix: { en: 'frames', zh: '张影像' },
  openFullscreen: { en: 'Open Fullscreen', zh: '全屏查看原图' },
  zoomRegion: { en: 'Inspect Region', zh: '展开该区域坐标' },
  pacificHint: {
    en: 'Click a hub or switch region to explore all 11 stops',
    zh: '点击坐标圆点或切换区域，沿足迹浏览全部 11 处拍摄地',
  },
  arcLabel: {
    en: 'HKG ↔ ROCKIES · 10,800 KM',
    zh: '香港 ↔ 落基山脉 · 10,800 KM',
  },
}

export function FootprintMap({ lang, onSelectPhoto }: FootprintMapProps) {
  const [scope, setScope] = useState<MapScope>('world')
  const [selectedStopId, setSelectedStopId] = useState<string>('banff-moraine')
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0)

  const countriesGeo = useMemo(() => {
    const topo = countriesAtlas as unknown as Topology<{ countries: GeometryCollection }>
    return feature(topo, topo.objects.countries)
  }, [])

  const selectedStop =
    MAP_STOPS.find((stop) => stop.id === selectedStopId) ?? MAP_STOPS[0]

  const stopPhotos = useMemo(
    () =>
      selectedStop.photoIds
        .map((id) => PHOTO_JOURNAL.find((p) => p.id === id))
        .filter((p): p is PhotoItem => Boolean(p)),
    [selectedStop]
  )

  const currentPhoto = stopPhotos[activePhotoIndex] ?? stopPhotos[0]

  const handleSelectStop = (stopId: string) => {
    setSelectedStopId(stopId)
    setActivePhotoIndex(0)
  }

  const handleCycleStop = (dir: -1 | 1) => {
    const pool =
      scope === 'world'
        ? MAP_STOPS
        : MAP_STOPS.filter((s) => s.region === scope)
    const idx = pool.findIndex((s) => s.id === selectedStop.id)
    const nextIdx = idx === -1 ? 0 : (idx + dir + pool.length) % pool.length
    handleSelectStop(pool[nextIdx].id)
  }

  // Build projection & SVG paths per scope
  const mapRender = useMemo(() => {
    if (scope === 'world') {
      // Pacific-centered projection showing East Asia (left) and North America (right)
      const projection = geoNaturalEarth1()
        .rotate([-178, 0])
        .scale(225)
        .translate([VIEW_W / 2, VIEW_H * 0.62])

      const pathGen = geoPath(projection)
      const landPath = pathGen(countriesGeo) ?? ''
      const graticulePath = pathGen(geoGraticule10()) ?? ''

      // Geodesic great-circle arc between Hong Kong and Canadian Rockies
      const arcGeo = {
        type: 'LineString' as const,
        coordinates: [
          [114.17, 22.29],
          [-115.95, 51.25],
        ],
      }
      const arcPath = pathGen(arcGeo) ?? ''

      const hubs = WORLD_HUBS.map((hub) => {
        const pt = projection(hub.coords)
        return {
          ...hub,
          x: pt ? pt[0] : 0,
          y: pt ? pt[1] : 0,
        }
      })

      return { landPath, graticulePath, arcPath, hubs, stops: [] }
    }

    if (scope === 'east-asia') {
      const projection = geoMercator()
        .center([117.6, 27.6])
        .scale(1550)
        .translate([VIEW_W / 2, VIEW_H / 2])

      const pathGen = geoPath(projection)
      const landPath = pathGen(countriesGeo) ?? ''
      const graticulePath = pathGen(geoGraticule10()) ?? ''

      const stops = MAP_STOPS.filter((s) => s.region === 'east-asia').map((stop) => {
        const pt = projection(stop.coords) ?? [0, 0]
        const [ox, oy] = stop.regionalOffset ?? [0, 0]
        return {
          ...stop,
          x: pt[0] + ox,
          y: pt[1] + oy,
        }
      })

      return { landPath, graticulePath, arcPath: '', hubs: [], stops }
    }

    // Canadian Rockies regional topographic map (pure precision coordinate projection)
    // Bounds: lon -116.95 to -114.75, lat 50.35 to 51.75
    const lonMin = -116.85
    const lonMax = -114.85
    const latMin = 50.42
    const latMax = 51.72

    const projectRockies = ([lon, lat]: [number, number]): [number, number] => {
      const x = 72 + ((lon - lonMin) / (lonMax - lonMin)) * (VIEW_W - 144)
      const y = 56 + ((latMax - lat) / (latMax - latMin)) * (VIEW_H - 112)
      return [x, y]
    }

    const stops = MAP_STOPS.filter((s) => s.region === 'rockies').map((stop) => {
      const [bx, by] = projectRockies(stop.coords)
      const [ox, oy] = stop.regionalOffset ?? [0, 0]
      return {
        ...stop,
        x: bx + ox,
        y: by + oy,
      }
    })

    return {
      landPath: '',
      graticulePath: '',
      arcPath: '',
      hubs: [],
      stops,
      projectRockies,
    }
  }, [scope, countriesGeo])

  const visibleStops =
    scope === 'world' ? MAP_STOPS : MAP_STOPS.filter((s) => s.region === scope)

  return (
    <div className="map-shell">
      <div className="map-toolbar">
        <div className="map-scope-tabs" role="tablist" aria-label="Map region">
          {MAP_COPY.scopes.map((item) => {
            const active = scope === item.key
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`map-scope-btn ${active ? 'active' : ''}`}
                onClick={() => {
                  setScope(item.key)
                  if (item.key !== 'world' && selectedStop.region !== item.key) {
                    const first = MAP_STOPS.find((s) => s.region === item.key)
                    if (first) handleSelectStop(first.id)
                  }
                }}
              >
                {item.label[lang]}
              </button>
            )
          })}
        </div>

        <span className="map-toolbar-hint">{MAP_COPY.pacificHint[lang]}</span>
      </div>

      <div className="map-layout">
        {/* Left: Crisp Monochrome Vector Map Canvas */}
        <div className="map-canvas-wrap">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="map-svg"
            role="img"
            aria-label={lang === 'zh' ? '个人摄影足迹地图' : 'Field photography footprint map'}
          >
            <rect width={VIEW_W} height={VIEW_H} fill="#F7F7F5" />

            {/* World & East Asia Natural Earth Geography */}
            {scope !== 'rockies' && (
              <>
                <path
                  d={mapRender.graticulePath}
                  fill="none"
                  stroke="#EBEBE7"
                  strokeWidth="0.65"
                />
                <path
                  d={mapRender.landPath}
                  fill="#FFFFFF"
                  stroke="#CFCFC9"
                  strokeWidth="0.85"
                />
              </>
            )}

            {/* Canadian Rockies Minimalist Topographic Coordinate Sheet */}
            {scope === 'rockies' && (
              <>
                {/* Latitude / Longitude hairlines */}
                <g stroke="#E9E9E4" strokeWidth="0.8">
                  {[120, 240, 360, 480, 600, 700].map((x) => (
                    <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={VIEW_H} />
                  ))}
                  {[85, 170, 255, 340].map((y) => (
                    <line key={`hy-${y}`} x1={0} y1={y} x2={VIEW_W} y2={y} />
                  ))}
                </g>

                {/* Stylized Continental Divide & Bow Valley contour lines */}
                <path
                  d="M 110 38 C 195 110, 255 180, 355 268 C 430 332, 505 375, 625 412"
                  fill="none"
                  stroke="#C9C9C2"
                  strokeWidth="1.25"
                  strokeDasharray="5 5"
                />
                <path
                  d="M 185 20 C 260 95, 345 155, 445 215 C 535 268, 635 300, 735 335"
                  fill="none"
                  stroke="#DEDED8"
                  strokeWidth="1"
                />
                <path
                  d="M 65 95 C 155 170, 240 245, 330 315 C 405 372, 470 402, 540 432"
                  fill="none"
                  stroke="#E3E3DD"
                  strokeWidth="1"
                />

                <g fill="#9A9A94" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1.2">
                  <text x="24" y="34">BRITISH COLUMBIA</text>
                  <text x="736" y="34" textAnchor="end">ALBERTA · ROCKIES</text>
                  <text x="24" y="422">50.4° N — 51.7° N</text>
                  <text x="736" y="422" textAnchor="end">CONTINENTAL DIVIDE ---</text>
                </g>
              </>
            )}

            {/* Trans-Pacific Great Circle Arc (World view) */}
            {scope === 'world' && mapRender.arcPath && (
              <>
                <path
                  d={mapRender.arcPath}
                  fill="none"
                  stroke="#111111"
                  strokeWidth="1.15"
                  strokeDasharray="4 4"
                  strokeOpacity="0.65"
                />
                <text
                  x={VIEW_W / 2}
                  y={22}
                  textAnchor="middle"
                  fill="#7E7E79"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  letterSpacing="1.4"
                >
                  {MAP_COPY.arcLabel[lang]}
                </text>
              </>
            )}

            {/* World Overview Hubs */}
            {scope === 'world' &&
              mapRender.hubs.map((hub) => {
                const isActive =
                  (hub.id === 'hub-rockies' && selectedStop.region === 'rockies') ||
                  (hub.id === 'hub-hk' &&
                    (selectedStop.id === 'hk-harbour' || selectedStop.id === 'hk-lantau')) ||
                  (hub.id === 'hub-east-china' &&
                    (selectedStop.id === 'hz-westlake' ||
                      selectedStop.id === 'zj-wuzhen' ||
                      selectedStop.id === 'nj-study'))

                return (
                  <g
                    key={hub.id}
                    className="map-pin-group"
                    transform={`translate(${hub.x}, ${hub.y})`}
                    onClick={() => {
                      handleSelectStop(hub.defaultStopId)
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={hub.label[lang]}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectStop(hub.defaultStopId)
                      }
                    }}
                  >
                    {isActive && (
                      <circle r="15" fill="none" stroke="#111111" strokeWidth="1" strokeOpacity="0.35" className="pin-pulse" />
                    )}
                    <circle
                      r={isActive ? 7.5 : 6}
                      fill={isActive ? '#111111' : '#FFFFFF'}
                      stroke="#111111"
                      strokeWidth="1.75"
                    />
                    {isActive && <circle r="2.2" fill="#FFFFFF" />}
                    <text
                      x={hub.labelOffset[0]}
                      y={hub.labelOffset[1]}
                      textAnchor={hub.labelAnchor}
                      fill="#111111"
                      fontFamily="Inter, Noto Sans SC, sans-serif"
                      fontSize="11.5"
                      fontWeight={isActive ? '600' : '500'}
                    >
                      {hub.label[lang]} ({hub.frameCount})
                    </text>
                  </g>
                )
              })}

            {/* Regional Individual Pins (Rockies & HK/East China) */}
            {scope !== 'world' &&
              mapRender.stops.map((stop) => {
                const isActive = stop.id === selectedStop.id
                const labelOnLeft = stop.x > VIEW_W * 0.68
                return (
                  <g
                    key={stop.id}
                    className="map-pin-group"
                    transform={`translate(${stop.x}, ${stop.y})`}
                    onClick={() => handleSelectStop(stop.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={stop.name[lang]}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectStop(stop.id)
                      }
                    }}
                  >
                    {isActive && (
                      <circle r="15" fill="none" stroke="#111111" strokeWidth="1" strokeOpacity="0.35" className="pin-pulse" />
                    )}
                    <circle
                      r={isActive ? 7 : 5.5}
                      fill={isActive ? '#111111' : '#FFFFFF'}
                      stroke="#111111"
                      strokeWidth="1.7"
                    />
                    {isActive && <circle r="2" fill="#FFFFFF" />}
                    <text
                      x={labelOnLeft ? -13 : 13}
                      y={4}
                      textAnchor={labelOnLeft ? 'end' : 'start'}
                      fill="#111111"
                      fontFamily="Inter, Noto Sans SC, sans-serif"
                      fontSize="11.5"
                      fontWeight={isActive ? '600' : '500'}
                    >
                      {stop.shortName[lang]}
                    </text>
                  </g>
                )
              })}
          </svg>

          {/* Borderless Minimalist Coordinate Text Index */}
          <nav className="map-index-line" aria-label="Locations">
            {visibleStops.map((stop, idx) => {
              const isActive = stop.id === selectedStop.id
              return (
                <span key={stop.id} className="map-index-entry">
                  {idx > 0 && (
                    <span className="map-index-dot" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    className={`map-index-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectStop(stop.id)}
                  >
                    {stop.shortName[lang]}
                  </button>
                </span>
              )
            })}
          </nav>
        </div>

        {/* Right: Editorial Coordinate Inspector Card */}
        {currentPhoto && (
          <aside className="map-inspector">
            <div className="map-inspector-head">
              <div>
                <div className="map-coords-line">
                  <MapPin size={12} strokeWidth={1.7} aria-hidden="true" />
                  <span>{selectedStop.coordsLabel}</span>
                </div>
                <h3 className="map-stop-title">{selectedStop.name[lang]}</h3>
              </div>

              <div className="map-cycle-btns">
                <button
                  type="button"
                  className="map-cycle-btn"
                  onClick={() => handleCycleStop(-1)}
                  aria-label="Previous stop"
                >
                  <ArrowLeft size={14} strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  className="map-cycle-btn"
                  onClick={() => handleCycleStop(1)}
                  aria-label="Next stop"
                >
                  <ArrowRight size={14} strokeWidth={1.7} />
                </button>
              </div>
            </div>

            <button
              type="button"
              className="map-preview-frame"
              onClick={() => onSelectPhoto(currentPhoto)}
              aria-label={currentPhoto.title[lang]}
            >
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title[lang]}
                className="editorial-photo"
              />
            </button>

            <div className="map-preview-meta">
              <div className="map-photo-title">{currentPhoto.title[lang]}</div>
              <p className="map-photo-caption">{currentPhoto.caption[lang]}</p>
            </div>

            {stopPhotos.length > 1 && (
              <div className="map-thumb-strip" role="group" aria-label="Photos at this location">
                {stopPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    className={`map-thumb-btn ${idx === activePhotoIndex ? 'active' : ''}`}
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={photo.title[lang]}
                  >
                    <img src={photo.src} alt="" className="editorial-photo" />
                  </button>
                ))}
              </div>
            )}

            <div className="map-inspector-actions">
              <button
                type="button"
                className="text-link"
                style={{ marginTop: 0 }}
                onClick={() => onSelectPhoto(currentPhoto)}
              >
                <Expand size={13} strokeWidth={1.7} aria-hidden="true" />
                <span>{MAP_COPY.openFullscreen[lang]}</span>
              </button>

              {scope === 'world' && (
                <button
                  type="button"
                  className="map-zoom-link"
                  onClick={() => setScope(selectedStop.region)}
                >
                  {MAP_COPY.zoomRegion[lang]} →
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
