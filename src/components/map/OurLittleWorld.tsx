
import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { motion } from 'motion/react'
import { Heart, MapPin, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'
import { places } from '../../data/places'
import 'leaflet/dist/leaflet.css'
import { useMap } from 'react-leaflet'
import type { LatLngExpression } from 'leaflet'

interface MapFlyToProps {
    position: LatLngExpression | null
}

function MapFlyTo({ position }: MapFlyToProps) {
    const map = useMap()

    useEffect(() => {
        if (!position) return

        map.flyTo(position, 15, {
            duration: 1.5,
            easeLinearity: 0.25,
        })
    }, [map, position])

    return null
}

interface OurLittleWorldProps {
    onContinue: () => void
}

export function OurLittleWorld({ onContinue }: OurLittleWorldProps) {
    const [selectedPlace, setSelectedPlace] = useState<number | null>(null)
    const [flyPosition, setFlyPosition] =
        useState<[number, number] | null>(null)

    const availablePlaces = places.filter(
        (place) =>
            place.latitude !== null &&
            place.longitude !== null &&
            Number.isFinite(place.latitude) &&
            Number.isFinite(place.longitude),
    )

    const selected = places.find((place) => place.id === selectedPlace)

    return (
        <main className="min-h-screen overflow-hidden bg-blush px-4 py-16 sm:px-8">
            <div className="mx-auto max-w-6xl">
                {/* Heading */}
                <motion.header
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-10 text-center"
                >
                    <Sparkles className="mx-auto mb-4 text-rose" size={25} />

                    <p className="mb-3 font-body text-[10px] uppercase tracking-[0.3em] text-rose">
                        Every place has a story
                    </p>

                    <h1 className="font-display text-5xl italic text-text sm:text-6xl">
                        Our little world
                        <span className="ml-2 text-rose">♡</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-md font-body text-sm leading-7 text-text/60">
                        A map of places that became a part of our story.
                    </p>
                </motion.header>

                {/* Map */}
                <motion.section
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="overflow-hidden rounded-2xl border border-pink-muted/50 bg-cream p-2 shadow-[0_15px_45px_rgba(167,93,123,0.12)] sm:p-3"
                >
                    {availablePlaces.length > 0 ? (
                        <MapContainer
                            center={[
                                availablePlaces[0].latitude!,
                                availablePlaces[0].longitude!,
                            ]}
                            zoom={13}
                            scrollWheelZoom={false}
                            className="h-95 w-full rounded-xl sm:h-125"
                        >
                            <MapFlyTo position={flyPosition} />
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            {availablePlaces.map((place) => (
                                <CircleMarker
                                    key={place.id}
                                    center={[place.latitude!, place.longitude!]}
                                    radius={11}
                                    pathOptions={{
                                        color: '#A75D7B',
                                        fillColor: '#EAB8C9',
                                        fillOpacity: 1,
                                        weight: 3,
                                    }}
                                    eventHandlers={{
                                        click: () => setSelectedPlace(place.id),
                                    }}
                                >
                                    <Popup>
                                        <div className="min-w-32 text-center">
                                            <p className="font-body text-[10px] uppercase tracking-widest text-rose">
                                                A special place ♡
                                            </p>
                                            <h3 className="font-display text-xl italic text-text">
                                                {place.name}
                                            </h3>
                                            <p className="font-body text-sm text-text/70">
                                                {place.description || 'A little memory waiting to be added.'}
                                            </p>
                                            {place.image && (
                                                <img
                                                    src={place.image}
                                                    alt={place.name}
                                                    className="max-h-42 w-full rounded-lg object-cover"
                                                />
                                            )}
                                        </div>
                                    </Popup>
                                </CircleMarker>
                            ))}
                        </MapContainer>
                    ) : (
                        <div className="flex min-h-95 flex-col items-center justify-center rounded-xl bg-linear-to-br from-[#FFF5F7] via-[#FFF9F1] to-[#F9DDE7] px-6 text-center sm:min-h-125">
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <MapPin size={48} strokeWidth={1.2} className="text-rose" />
                            </motion.div>

                            <h2 className="mt-5 font-display text-3xl italic text-text">
                                Our map is waiting for us
                            </h2>

                            <p className="mt-3 max-w-sm font-body text-sm leading-7 text-text/60">
                                Soon, all our favorite places will appear here.
                                Every little pin will hold a special memory.
                            </p>

                            <span className="mt-5 rounded-full border border-pink-muted/60 px-4 py-2 font-body text-xs text-rose-dark">
                                {availablePlaces.length} of {places.length} places added
                            </span>
                        </div>
                    )}
                </motion.section>

                {/* Selected place */}
                {selected && (
                    <motion.div
                        key={selected.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-5 rounded-xl border border-pink-muted/50 bg-cream p-5"
                    >
                        <p className="font-body text-[10px] uppercase tracking-widest text-rose">
                            A special place ♡
                        </p>
                        <h3 className="mt-2 font-display text-2xl italic text-text">
                            {selected.name}
                        </h3>
                        <p className="mt-2 font-body text-sm text-text/70">
                            {selected.description || 'A little memory waiting to be added.'}
                        </p>
                        {selected.image && (
                            <img
                                src={selected.image}
                                alt={selected.name}
                                className="mt-4 max-h-64 w-full rounded-lg object-cover"
                            />
                        )}
                    </motion.div>
                )}

                {/* Place list */}
                <section className="mt-12">
                    <div className="mb-6 text-center">
                        <p className="font-body text-[10px] uppercase tracking-[0.3em] text-rose">
                            Little pieces of us
                        </p>
                        <h2 className="mt-2 font-display text-3xl italic text-text">
                            Places in our story
                        </h2>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {places.map((place, index) => (
                            <motion.button
                                key={place.id}
                                type="button"
                                onClick={() => {
                                    setSelectedPlace(place.id)

                                    if (place.latitude !== null && place.longitude !== null) {
                                        setFlyPosition([place.latitude, place.longitude])

                                        document
                                            .querySelector('.leaflet-container')
                                            ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                                    }
                                }}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.06 }}
                                className={`flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${selectedPlace === place.id
                                    ? 'border-rose bg-pink-soft/60'
                                    : 'border-pink-muted/40 bg-cream hover:border-rose/60'
                                    }`}
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pink-soft text-rose">
                                    <Heart size={19} />
                                </span>

                                <span className="min-w-0">
                                    <span className="block truncate font-display text-lg italic text-text">
                                        {place.name}
                                    </span>
                                    <span className="mt-1 block font-body text-xs text-text/50">
                                        {place.latitude !== null && place.longitude !== null
                                            ? 'View on map'
                                            : 'A memory waiting to happen ♡'}
                                    </span>
                                </span>
                            </motion.button>
                        ))}
                    </div>
                </section>

                {/* Continue */}
                <div className="mt-16 text-center">
                    <Heart className="mx-auto mb-4 text-rose" size={22} fill="currentColor" />

                    <p className="mb-7 font-display text-2xl italic text-rose-dark">
                        And there are so many places left to discover...
                    </p>

                    <Button onClick={onContinue}>
                        Continue our story ♡
                    </Button>
                </div>
            </div>
        </main>
    )
}
