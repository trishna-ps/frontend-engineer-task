'use client';

import { ChevronLeft, ChevronRight, MapPin, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function PropertyListView({ propertyData, onPropertyClick, selectedProperty, isPanel = false }: {
    propertyData: { projects: Array<{ id: string; name: string; micromarket: string; city: string; propscore: number }> };
    onPropertyClick: (property: any) => void;
    selectedProperty: { id: string } | null;
    isPanel?: boolean;
}) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    const propertiesArray = propertyData?.projects || [];

    const totalPages = Math.ceil(propertiesArray.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentProperties = propertiesArray.slice(startIndex, endIndex);

    // const formatPrice = (price) => {
    //     if (price >= 10000000) {
    //         return `₹${(price / 10000000).toFixed(2)} Cr`;
    //     }
    //     return `₹${(price / 100000).toFixed(2)} L`;
    // }; commented out as price is not used currently

    interface Property {
        id: string;
        name: string;
        micromarket: string;
        city: string;
        propscore: number;
    }

    interface PropertyData {
        projects: Property[];
    }

    const goToPage = (page: number): void => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className={`max-h-screen bg-gray-50 overflow-y-auto ${isPanel ? '' : ''}`}>
            <div className='bg-white border-b sticky top-0 z-10 shadow-sm'>
                <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-start justify-between gap-4`}>
                    <div>
                        <h1 className='text-2xl sm:text-3xl font-bold text-gray-900'>Property Listings</h1>
                        <p className='text-gray-600 mt-1'>{propertiesArray.length} properties</p>
                    </div>
                </div>

                {totalPages > 1 && (
                    <div className='flex items-center w-full justify-between px-8 pb-8'>
                        <button
                            onClick={() => goToPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className='p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            <ChevronLeft className='w-5 h-5' />
                        </button>

                        <div className='flex gap-1'>
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum;
                                if (totalPages <= 5) {
                                    pageNum = i + 1;
                                } else if (currentPage <= 3) {
                                    pageNum = i + 1;
                                } else if (currentPage >= totalPages - 2) {
                                    pageNum = totalPages - 4 + i;
                                } else {
                                    pageNum = currentPage - 2 + i;
                                }

                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => goToPage(pageNum)}
                                        className={`px-3 py-1 rounded ${
                                            currentPage === pageNum
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-white border border-gray-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => goToPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className='p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            <ChevronRight className='w-5 h-5' />
                        </button>
                    </div>
                )}
            </div>

            <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
                <ul className='space-y-3'>
                    {currentProperties.map((property) => (
                        <li
                            key={property.id}
                            data-marker-id={property.name}
                            className={`bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow cursor-pointer ${
                                selectedProperty?.id === property.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'
                            }`}
                            onClick={() => onPropertyClick(property)}
                        >
                            <div className='flex items-center gap-4'>
                                <div className='flex-1 min-w-0'>
                                    <h3 className='font-semibold text-gray-900 truncate'>{property.name}</h3>
                                    <div className='flex items-center gap-4 mt-1 text-sm text-gray-600'>
                                        <div className='flex items-center gap-1'>
                                            <MapPin className='w-3 h-3' />
                                            <span>
                                                {property.micromarket}, {property.city}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className='flex items-center gap-6 shrink-0'>
                                    <div className='flex items-center gap-1 bg-gray-50 px-3 py-1 rounded'>
                                        <TrendingUp className='w-4 h-4 text-gray-400' />
                                        <span className='font-semibold text-gray-900'>{property.propscore.toFixed(1)}</span>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}