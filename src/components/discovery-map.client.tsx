'use client';

// Done:  When zooming out, property nodes overlap and become cluttered.
// Improve visual spacing for a better UI/UX.

import 'leaflet/dist/leaflet.css';

// Done : This import gives "window is not defined" error in the terminal. Fix it.
import 'leaflet-defaulticon-compatibility';

// Done : Clicking a marker should ideally open the popup with the selected property details. Currently not implemented. Implement it.

import Image from 'next/image';
import Link from 'next/link';
import { JSX, useEffect, useRef, useState } from 'react';
import { LayersControl, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import { BudgetIcon } from '@/assets/budget-icon';
import { HouseIcon } from '@/assets/house-icon';
import { LocationIcon } from '@/assets/location-icon';
import { PropscoreRating } from '@/assets/PropsochRating';
import { CalendarIcon } from '@/assets/utility';
import { LocationType, projectListing } from '@/types/types';
import { cn, concatenateTypologies, formatDate, formatPrice, para } from '@/utils/helpers';
import L from 'leaflet';
import { renderToString } from 'react-dom/server';
import { Badge } from './badge';

import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import MarkerClusterGroup from 'react-leaflet-cluster';

interface Location {
    lat: number;
    lon: number;
    name: string;
    id: number;
}

export const renderIcon = (icon: JSX.Element, ariaLabel: string, transform = 'translate(-8px, -4px)') =>
    `<div style="transform: ${transform}" aria-label="${ariaLabel}" role="button">${renderToString(icon)}</div>`;

function getOtherLocationIcon(label: string, isSelected: boolean, icon = true): L.DivIcon {
    return L.divIcon({
        html: renderIcon(
            <Badge
                variant={'white'}
                className={cn('w-max whitespace-nowrap', isSelected && 'ring-2 ring-blue-500 border-blue-500')}
            >
                {label}
            </Badge>,
            label,
            isSelected ? 'translate(-10px, -20px)' : 'translate(-15px, -20px)',
        ),
    });
}

function MapClickHandler({ onClick }: { onClick: () => void }) {
    useMapEvents({
        click: () => onClick(),
    });
    return null;
}

function MapController({
    selectedLocation,
}: Readonly<{
    selectedLocation: Location | null;
}>) {
    const map = useMap();

    useEffect(() => {
        if (selectedLocation) {
            map.panTo([selectedLocation.lat, selectedLocation.lon], {
                animate: true,
                duration: 1.5,
            });
        }
    }, [selectedLocation, map]);

    return null;
}

export default function DiscoveryMap({
    allFilteredData,
    selectedProperty,
    selectedLocation,
    setSelectedLocation,
    setSelectedProperty,
}: Readonly<{
    allFilteredData: any;
    selectedProperty: projectListing | null;
    selectedLocation: LocationType | null;
    setSelectedLocation: (location: LocationType | null) => void;
    setSelectedProperty: (property: projectListing | null) => void;
}>) {
    const sectionRef = useRef(null);

    useEffect(() => {
        if (selectedLocation) {
            const found = allFilteredData.projects.find((prop: projectListing) => prop.id === selectedLocation.id);
            setSelectedProperty(found);
            const el = document.querySelector(`[data-marker-id="${selectedLocation.id}"]`) as HTMLElement | null;
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }, [selectedLocation, allFilteredData.projects, setSelectedProperty]);

    const [viewportWidth, setViewportWidth] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 1024);

    useEffect(() => {
        const onResize = () => setViewportWidth(window.innerWidth);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const handleMarkerClick = (project: projectListing) => {
        setSelectedProperty(project);
        setSelectedLocation({
            lat: project.latitude,
            lon: project.longitude,
            name: project.name,
            id: project.id,
            distance: 0,
            duration: 0,
        });
    };

    return (
        <section
            ref={sectionRef}
            style={{ fontFamily: 'Arial, sans-serif' }}
            className='flex aspect-auto h-full flex-col gap-4 overflow-hidden'
            aria-label={`Project discovery via map`}
        >
            <div className='relative size-full overflow-hidden'>
                <MapContainer
                    center={[12.97, 77.59]}
                    zoom={12}
                    scrollWheelZoom={true}
                    dragging={true}
                    touchZoom={true}
                    className='border-lightborder z-10 w-full h-full rounded-lg border object-cover'
                    aria-label='Map view'
                >
                    <LayersControl position='bottomleft'>
                        <LayersControl.BaseLayer
                            checked
                            name='Street View'
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                            />
                        </LayersControl.BaseLayer>

                        <LayersControl.BaseLayer name='Satellite View'>
                            <TileLayer
                                url='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            />
                        </LayersControl.BaseLayer>
                    </LayersControl>
                    <MapClickHandler onClick={() => setSelectedLocation(null)} />
                    <MapController selectedLocation={selectedLocation} />


                    {allFilteredData && allFilteredData.projects.length > 0 ? (
                        <MarkerClusterGroup
                            chunkedLoading
                            maxClusterRadius={60}
                            spiderfyOnMaxZoom={true}
                            showCoverageOnHover={false}
                            zoomToBoundsOnClick={true}
                        >
                            {allFilteredData.projects.map((project: projectListing) => (
                                <Marker
                                    position={[project.latitude, project.longitude]}
                                    key={project.id}
                                    icon={getOtherLocationIcon(project.name, selectedProperty?.id === project.id)}
                                    eventHandlers={{
                                        click: () => handleMarkerClick(project),
                                    }}
                                />
                            ))}
                        </MarkerClusterGroup>
                    ) : null}

                    {selectedLocation && selectedProperty && (
                        <Popup
                            position={[selectedLocation.lat, selectedLocation.lon]}
                            autoClose={false}
                            closeOnClick={false}
                            offset={[0, -20]}
                            closeOnEscapeKey
                            minWidth={viewportWidth < 640 ? 260 : 400}
                            maxWidth={viewportWidth < 640 ? 380 : 600}
                            className={viewportWidth < 640 ? 'mobile-popup' : ''}
                            closeButton
                        >
                            <Link
                                href={`/property-for-sale-in/${selectedProperty.city.toLowerCase()}/${selectedProperty.slug.toLowerCase()}/${
                                    selectedProperty.id
                                }`}
                                target='_blank'
                            >
                                <div className='flex w-full flex-col gap-3'>
                                    <Image
                                        src={selectedProperty.image}
                                        alt={selectedProperty.alt}
                                        width={viewportWidth < 640 ? 360 : 500}
                                        height={viewportWidth < 640 ? 200 : 500}
                                        loading='lazy'
                                        className={cn(
                                            'aspect-video w-full rounded-lg object-cover transition-all duration-400 ease-in-out',
                                            selectedProperty.projectStatus === 'soldOut' && 'grayscale',
                                        )}
                                    />
                                    <h3 className={cn(para({ size: 'lg', color: 'dark' }), 'font-semibold')}>{selectedProperty.name}</h3>

                                    <div className='flex flex-col gap-3 whitespace-nowrap'>
                                        <div className='flex w-full items-center justify-between'>
                                            <span className={cn(para({ color: 'dark', size: 'sm' }), 'flex w-full items-center gap-2')}>
                                                <LocationIcon
                                                    width={20}
                                                    height={20}
                                                />
                                                <span>{selectedProperty.micromarket}</span>
                                            </span>
                                            <span
                                                className={cn(
                                                    para({ color: 'dark', size: 'sm' }),
                                                    'flex w-full items-center justify-end gap-2',
                                                )}
                                            >
                                                <PropscoreRating
                                                    rating={selectedProperty.propscore}
                                                    width={110}
                                                    height={24}
                                                    className={'ml-auto w-max max-w-40'}
                                                />
                                            </span>
                                        </div>
                                        <div className='flex w-full items-center justify-between gap-3'>
                                            <span
                                                className={cn(
                                                    para({ color: 'dark', size: 'sm' }),
                                                    'flex w-full max-w-40 items-center gap-2 truncate',
                                                )}
                                            >
                                                <BudgetIcon
                                                    width={20}
                                                    height={20}
                                                />
                                                {formatPrice(selectedProperty.minPrice, false)} -{' '}
                                                {formatPrice(selectedProperty.maxPrice, false)}
                                            </span>
                                            <span
                                                className={cn(
                                                    para({ color: 'dark', size: 'sm' }),
                                                    'flex w-full items-center justify-end gap-2',
                                                )}
                                            >
                                                <CalendarIcon
                                                    height={20}
                                                    width={20}
                                                />
                                                {formatDate(selectedProperty.possessionDate)}
                                            </span>
                                        </div>
                                        <div className='flex w-full items-center justify-between gap-3'>
                                            <span
                                                className={cn(
                                                    para({ color: 'dark', size: 'sm' }),
                                                    'flex w-full max-w-40 items-center gap-2 truncate',
                                                )}
                                            >
                                                <HouseIcon
                                                    width={20}
                                                    height={20}
                                                />
                                                <span className='w-32 max-w-32 truncate'>
                                                    {concatenateTypologies(selectedProperty.typologies)}
                                                </span>
                                            </span>
                                            <span
                                                className={cn(
                                                    para({ color: 'dark', size: 'sm' }),
                                                    'flex w-full items-center justify-end gap-2',
                                                )}
                                            >
                                                {selectedProperty.minSaleableArea} - {selectedProperty.maxSaleableArea} sqft
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </Popup>
                    )}
                </MapContainer>
            </div>
        </section>
    );
}