"use client";

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import DiscoveryMap from './DiscoveryMap';
import PropertyListView from './PropertyListView';

type Project = any;

interface PropertyListing {
    projects?: Project[];
    [key: string]: any;
}

interface PropertyMapProps {
    propertyListing?: PropertyListing;
}

export default function PropertyMap({ propertyListing = {} }: PropertyMapProps) {
    const [selectedProperty, setSelectedProperty] = useState<Project | null>(null);
    const [selectedLocation, setSelectedLocation] = useState<any | null>(null);
    const [isListOpen, setIsListOpen] = useState<boolean>(false);

    const handlePropertyClick = (property: Project) => {
        setSelectedProperty(property);
        setSelectedLocation({
            lat: property.latitude,
            lon: property.longitude,
            name: property.name,
            id: property.id,
        });
        setIsListOpen(false);
    };

    useEffect(() => {
        if (selectedLocation) {
            console.log('selectedLocation: ', selectedLocation);
        }

        if (selectedProperty) {
            console.log('selectedProperty: ', selectedProperty);
        }
    }, [selectedProperty, selectedLocation]);

    return (
        <div className="flex flex-col md:flex-row w-screen h-screen relative">
            <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b">
                <div className="text-lg font-semibold">Discover Properties</div>
                <button
                    aria-label="Open list"
                    className="p-2 rounded-md bg-white border shadow-sm"
                    onClick={() => setIsListOpen(true)}
                >
                    <Menu className="w-5 h-5" />
                </button>
            </div>

            <div className="w-full md:w-2/3 map-mobile">
                <DiscoveryMap
                    allFilteredData={propertyListing}
                    selectedProperty={selectedProperty}
                    selectedLocation={selectedLocation}
                    setSelectedLocation={setSelectedLocation}
                    setSelectedProperty={setSelectedProperty}
                />
            </div>

            <div className="hidden md:block w-full md:w-1/3 h-full overflow-auto bg-gray-50">
                <PropertyListView
                    propertyData={{ ...propertyListing, projects: propertyListing.projects || [] }}
                    onPropertyClick={handlePropertyClick}
                    selectedProperty={selectedProperty}
                />
            </div>

            {isListOpen && (
                <div className="panel-overlay" role="dialog" aria-modal="true">
                    <div className="panel-sheet">
                        <div className="panel-header">
                            <div className="text-lg font-semibold">Property Listings</div>
                            <div className="flex items-center gap-2">
                                <button
                                    aria-label="Close list"
                                    className="p-2 rounded-md bg-white border shadow-sm"
                                    onClick={() => setIsListOpen(false)}
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="h-[65vh] overflow-auto">
                            <PropertyListView
                                isPanel
                                propertyData={{ projects: propertyListing.projects || [] }}
                                onPropertyClick={(p) => {
                                    handlePropertyClick(p);
                                }}
                                selectedProperty={selectedProperty}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}