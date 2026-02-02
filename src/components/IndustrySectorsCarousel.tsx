import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IndustrySectorsCarouselProps {
  language: string;
}

const content = {
  en: {
    title: "Industry sectors",
    description: "Regardless of your industry, your commodity, or your key markets, Maersk offers global and local logistics solutions that enable small and large businesses to grow.",
    industries: [
      {
        id: 'fmcg',
        name: 'FMCG',
        color: 'bg-gradient-to-br from-pink-100 to-pink-200',
        iconColor: 'text-pink-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Desk */}
            <div className="absolute bottom-8 w-16 h-8 bg-amber-700 rounded-sm shadow-md"></div>
            {/* Chair */}
            <div className="absolute bottom-8 right-6 w-8 h-12 bg-green-800 rounded-t-full shadow-md"></div>
            {/* Documents */}
            <div className="absolute top-12 left-8 w-4 h-5 bg-green-200 rounded-sm shadow-sm transform rotate-12"></div>
            <div className="absolute top-16 left-10 w-4 h-5 bg-white rounded-sm shadow-sm transform -rotate-6"></div>
            {/* House icon */}
            <div className="absolute top-8 right-8 w-6 h-6 bg-green-700 transform rotate-45 shadow-lg"></div>
            <div className="absolute top-6 right-8 w-6 h-4 bg-green-900 rounded-t-full"></div>
          </div>
        )
      },
      {
        id: 'retail',
        name: 'Retail',
        color: 'bg-gradient-to-br from-green-100 to-green-200',
        iconColor: 'text-green-800',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Bottles/containers */}
            <div className="absolute bottom-10 left-8 w-4 h-12 bg-red-500 rounded-full shadow-md"></div>
            <div className="absolute bottom-12 left-12 w-3 h-8 bg-orange-400 rounded-full shadow-md"></div>
            <div className="absolute bottom-8 right-8 w-5 h-10 bg-red-400 rounded-full shadow-md"></div>
            
            {/* Geometric shapes */}
            <div className="absolute top-8 left-6 w-6 h-6 border-4 border-red-600 bg-transparent"></div>
            <div className="absolute top-12 right-6 w-4 h-4 bg-orange-500 rounded-full shadow-md"></div>
            <div className="absolute top-6 center w-8 h-2 bg-red-500 rounded-full shadow-md"></div>
          </div>
        )
      },
      {
        id: 'fashion',
        name: 'Fashion & Lifestyle',
        color: 'bg-gradient-to-br from-cyan-100 to-cyan-200',
        iconColor: 'text-cyan-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Computer/laptop */}
            <div className="absolute bottom-8 w-12 h-8 bg-green-700 rounded-lg shadow-md"></div>
            <div className="absolute bottom-12 w-10 h-6 bg-green-800 rounded-t-lg shadow-md"></div>
            
            {/* Books/documents */}
            <div className="absolute bottom-8 right-6 w-6 h-8 bg-amber-600 rounded-sm shadow-md"></div>
            <div className="absolute bottom-10 right-8 w-4 h-6 bg-red-500 rounded-sm shadow-md"></div>
            
            {/* Decorative elements */}
            <div className="absolute top-8 left-8 w-3 h-3 bg-yellow-400 rounded-full shadow-md"></div>
            <div className="absolute top-12 right-8 w-4 h-4 bg-orange-400 transform rotate-45 shadow-md"></div>
          </div>
        )
      },
      {
        id: 'chemicals',
        name: 'Chemicals',
        color: 'bg-gradient-to-br from-purple-100 to-purple-200',
        iconColor: 'text-purple-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Shopping bag */}
            <div className="absolute bottom-8 w-10 h-12 bg-pink-400 rounded-b-lg shadow-md"></div>
            <div className="absolute bottom-18 w-10 h-2 bg-pink-500 rounded-t-full shadow-md"></div>
            
            {/* Handles */}
            <div className="absolute bottom-16 left-4 w-1 h-4 bg-pink-600 rounded-full"></div>
            <div className="absolute bottom-16 right-4 w-1 h-4 bg-pink-600 rounded-full"></div>
            
            {/* Decorative stripes */}
            <div className="absolute bottom-12 w-8 h-1 bg-pink-600 rounded-full"></div>
            <div className="absolute bottom-10 w-6 h-1 bg-pink-500 rounded-full"></div>
            
            {/* Background elements */}
            <div className="absolute top-8 left-6 w-4 h-4 bg-yellow-300 rounded-full shadow-md"></div>
            <div className="absolute top-6 right-8 w-3 h-6 bg-red-400 rounded-full shadow-md"></div>
          </div>
        )
      },
      {
        id: 'perishables',
        name: 'Perishables',
        color: 'bg-gradient-to-br from-green-100 to-green-200',
        iconColor: 'text-green-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Boxes */}
            <div className="absolute bottom-8 left-6 w-8 h-6 bg-yellow-400 rounded shadow-md"></div>
            <div className="absolute bottom-12 right-6 w-6 h-8 bg-orange-400 rounded shadow-md"></div>
            <div className="absolute bottom-10 center w-7 h-5 bg-pink-400 rounded shadow-md"></div>
            
            {/* Small packages */}
            <div className="absolute top-8 left-8 w-4 h-3 bg-red-400 rounded shadow-sm"></div>
            <div className="absolute top-12 right-8 w-3 h-4 bg-green-600 rounded shadow-sm"></div>
            <div className="absolute top-6 center w-5 h-3 bg-purple-400 rounded shadow-sm"></div>
            
            {/* Dots */}
            <div className="absolute top-16 left-12 w-2 h-2 bg-green-500 rounded-full"></div>
            <div className="absolute top-14 right-12 w-2 h-2 bg-yellow-500 rounded-full"></div>
          </div>
        )
      },
      {
        id: 'automotive',
        name: 'Automotive',
        color: 'bg-gradient-to-br from-red-100 to-red-200',
        iconColor: 'text-red-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Car body */}
            <div className="absolute bottom-10 w-16 h-6 bg-red-500 rounded-lg shadow-md"></div>
            {/* Wheels */}
            <div className="absolute bottom-8 left-2 w-4 h-4 bg-gray-800 rounded-full shadow-md"></div>
            <div className="absolute bottom-8 right-2 w-4 h-4 bg-gray-800 rounded-full shadow-md"></div>
            {/* Windows */}
            <div className="absolute bottom-14 left-4 w-8 h-4 bg-green-400 rounded-t-lg shadow-sm"></div>
            {/* Tools */}
            <div className="absolute top-8 left-8 w-3 h-8 bg-gray-600 rounded shadow-sm"></div>
            <div className="absolute top-6 right-8 w-4 h-4 bg-orange-400 rounded-full shadow-sm"></div>
          </div>
        )
      },
      {
        id: 'technology',
        name: 'Technology',
        color: 'bg-gradient-to-br from-indigo-100 to-indigo-200',
        iconColor: 'text-indigo-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Laptop */}
            <div className="absolute bottom-8 w-14 h-8 bg-gray-700 rounded shadow-md"></div>
            <div className="absolute bottom-12 w-12 h-6 bg-gray-800 rounded-t shadow-md"></div>
            {/* Circuit elements */}
            <div className="absolute top-8 left-8 w-3 h-3 bg-green-400 rounded-full shadow-sm"></div>
            <div className="absolute top-6 right-8 w-4 h-4 bg-green-700 rounded shadow-sm"></div>
            {/* Connecting lines */}
            <div className="absolute top-10 center w-8 h-0.5 bg-green-500"></div>
            <div className="absolute top-14 left-10 w-0.5 h-4 bg-green-700"></div>
          </div>
        )
      },
      {
        id: 'healthcare',
        name: 'Healthcare',
        color: 'bg-gradient-to-br from-teal-100 to-teal-200',
        iconColor: 'text-teal-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Medical cross */}
            <div className="absolute center w-2 h-12 bg-red-500 rounded shadow-md"></div>
            <div className="absolute center w-12 h-2 bg-red-500 rounded shadow-md"></div>
            {/* Pills */}
            <div className="absolute top-8 left-8 w-3 h-6 bg-green-600 rounded-full shadow-sm"></div>
            <div className="absolute bottom-6 right-8 w-4 h-4 bg-green-400 rounded-full shadow-sm"></div>
            {/* Medical bag */}
            <div className="absolute bottom-6 left-6 w-8 h-6 bg-white rounded shadow-md border-2 border-red-500"></div>
          </div>
        )
      },
      {
        id: 'energy',
        name: 'Energy',
        color: 'bg-gradient-to-br from-yellow-100 to-yellow-200',
        iconColor: 'text-yellow-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Oil barrels */}
            <div className="absolute bottom-8 left-6 w-6 h-10 bg-gray-700 rounded shadow-md"></div>
            <div className="absolute bottom-8 right-6 w-6 h-10 bg-gray-800 rounded shadow-md"></div>
            {/* Solar panel */}
            <div className="absolute top-8 center w-12 h-8 bg-green-800 rounded shadow-md"></div>
            <div className="absolute top-10 center w-10 h-4 bg-green-900 rounded shadow-sm"></div>
            {/* Lightning bolt */}
            <div className="absolute top-12 right-8 w-2 h-6 bg-yellow-400 transform rotate-12 shadow-sm"></div>
          </div>
        )
      },
      {
        id: 'textiles',
        name: 'Textiles',
        color: 'bg-gradient-to-br from-violet-100 to-violet-200',
        iconColor: 'text-violet-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Fabric roll */}
            <div className="absolute bottom-8 w-12 h-8 bg-purple-400 rounded-full shadow-md"></div>
            <div className="absolute bottom-10 w-10 h-4 bg-purple-500 rounded shadow-md"></div>
            {/* Thread spools */}
            <div className="absolute top-8 left-8 w-3 h-6 bg-pink-400 rounded shadow-md"></div>
            <div className="absolute top-6 right-8 w-3 h-6 bg-green-600 rounded shadow-md"></div>
            {/* Needle */}
            <div className="absolute top-12 center w-0.5 h-6 bg-gray-600 rounded shadow-sm"></div>
            {/* Pattern dots */}
            <div className="absolute bottom-12 left-10 w-1 h-1 bg-red-400 rounded-full"></div>
            <div className="absolute bottom-14 right-10 w-1 h-1 bg-yellow-400 rounded-full"></div>
          </div>
        )
      },
      {
        id: 'construction',
        name: 'Construction',
        color: 'bg-gradient-to-br from-amber-100 to-amber-200',
        iconColor: 'text-amber-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Building blocks */}
            <div className="absolute bottom-8 left-6 w-6 h-4 bg-red-500 rounded shadow-md"></div>
            <div className="absolute bottom-12 left-6 w-6 h-4 bg-red-600 rounded shadow-md"></div>
            <div className="absolute bottom-8 right-6 w-6 h-4 bg-red-500 rounded shadow-md"></div>
            {/* Crane */}
            <div className="absolute top-6 center w-1 h-10 bg-yellow-500 rounded shadow-sm"></div>
            <div className="absolute top-6 center w-8 h-1 bg-yellow-600 rounded shadow-sm"></div>
            {/* Hard hat */}
            <div className="absolute top-8 left-8 w-4 h-3 bg-yellow-400 rounded-t-full shadow-md"></div>
          </div>
        )
      },
      {
        id: 'food-beverage',
        name: 'Food & Beverage',
        color: 'bg-gradient-to-br from-orange-100 to-orange-200',
        iconColor: 'text-orange-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Wine glass */}
            <div className="absolute bottom-8 left-6 w-4 h-10 bg-green-600 rounded-t-full shadow-md"></div>
            <div className="absolute bottom-8 left-7 w-2 h-4 bg-green-700 rounded shadow-sm"></div>
            {/* Food items */}
            <div className="absolute bottom-10 right-6 w-6 h-4 bg-red-400 rounded-full shadow-md"></div>
            <div className="absolute bottom-12 center w-5 h-3 bg-yellow-400 rounded shadow-md"></div>
            {/* Grains */}
            <div className="absolute top-8 left-8 w-2 h-2 bg-amber-500 rounded-full shadow-sm"></div>
            <div className="absolute top-6 right-8 w-2 h-2 bg-amber-600 rounded-full shadow-sm"></div>
            <div className="absolute top-10 center w-2 h-2 bg-amber-400 rounded-full shadow-sm"></div>
          </div>
        )
      }
    ]
  },
  es: {
    title: "Sectores industriales",
    description: "Independientemente de su industria, su producto básico o sus mercados clave, Maersk ofrece soluciones logísticas globales y locales que permiten crecer a pequeñas y grandes empresas.",
    industries: [
      {
        id: 'fmcg',
        name: 'FMCG',
        color: 'bg-gradient-to-br from-pink-100 to-pink-200',
        iconColor: 'text-pink-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Desk */}
            <div className="absolute bottom-8 w-16 h-8 bg-amber-700 rounded-sm shadow-md"></div>
            {/* Chair */}
            <div className="absolute bottom-8 right-6 w-8 h-12 bg-green-800 rounded-t-full shadow-md"></div>
            {/* Documents */}
            <div className="absolute top-12 left-8 w-4 h-5 bg-green-200 rounded-sm shadow-sm transform rotate-12"></div>
            <div className="absolute top-16 left-10 w-4 h-5 bg-white rounded-sm shadow-sm transform -rotate-6"></div>
            {/* House icon */}
            <div className="absolute top-8 right-8 w-6 h-6 bg-green-700 transform rotate-45 shadow-lg"></div>
            <div className="absolute top-6 right-8 w-6 h-4 bg-green-900 rounded-t-full"></div>
          </div>
        )
      },
      {
        id: 'retail',
        name: 'Comercio minorista',
        color: 'bg-gradient-to-br from-green-100 to-green-200',
        iconColor: 'text-green-800',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Bottles/containers */}
            <div className="absolute bottom-10 left-8 w-4 h-12 bg-red-500 rounded-full shadow-md"></div>
            <div className="absolute bottom-12 left-12 w-3 h-8 bg-orange-400 rounded-full shadow-md"></div>
            <div className="absolute bottom-8 right-8 w-5 h-10 bg-red-400 rounded-full shadow-md"></div>
            
            {/* Geometric shapes */}
            <div className="absolute top-8 left-6 w-6 h-6 border-4 border-red-600 bg-transparent"></div>
            <div className="absolute top-12 right-6 w-4 h-4 bg-orange-500 rounded-full shadow-md"></div>
            <div className="absolute top-6 center w-8 h-2 bg-red-500 rounded-full shadow-md"></div>
          </div>
        )
      },
      {
        id: 'fashion',
        name: 'Moda y estilo de vida',
        color: 'bg-gradient-to-br from-cyan-100 to-cyan-200',
        iconColor: 'text-cyan-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Computer/laptop */}
            <div className="absolute bottom-8 w-12 h-8 bg-green-700 rounded-lg shadow-md"></div>
            <div className="absolute bottom-12 w-10 h-6 bg-green-800 rounded-t-lg shadow-md"></div>
            
            {/* Books/documents */}
            <div className="absolute bottom-8 right-6 w-6 h-8 bg-amber-600 rounded-sm shadow-md"></div>
            <div className="absolute bottom-10 right-8 w-4 h-6 bg-red-500 rounded-sm shadow-md"></div>
            
            {/* Decorative elements */}
            <div className="absolute top-8 left-8 w-3 h-3 bg-yellow-400 rounded-full shadow-md"></div>
            <div className="absolute top-12 right-8 w-4 h-4 bg-orange-400 transform rotate-45 shadow-md"></div>
          </div>
        )
      },
      {
        id: 'chemicals',
        name: 'Químicos',
        color: 'bg-gradient-to-br from-purple-100 to-purple-200',
        iconColor: 'text-purple-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Shopping bag */}
            <div className="absolute bottom-8 w-10 h-12 bg-pink-400 rounded-b-lg shadow-md"></div>
            <div className="absolute bottom-18 w-10 h-2 bg-pink-500 rounded-t-full shadow-md"></div>
            
            {/* Handles */}
            <div className="absolute bottom-16 left-4 w-1 h-4 bg-pink-600 rounded-full"></div>
            <div className="absolute bottom-16 right-4 w-1 h-4 bg-pink-600 rounded-full"></div>
            
            {/* Decorative stripes */}
            <div className="absolute bottom-12 w-8 h-1 bg-pink-600 rounded-full"></div>
            <div className="absolute bottom-10 w-6 h-1 bg-pink-500 rounded-full"></div>
            
            {/* Background elements */}
            <div className="absolute top-8 left-6 w-4 h-4 bg-yellow-300 rounded-full shadow-md"></div>
            <div className="absolute top-6 right-8 w-3 h-6 bg-red-400 rounded-full shadow-md"></div>
          </div>
        )
      },
      {
        id: 'perishables',
        name: 'Perecederos',
        color: 'bg-gradient-to-br from-green-100 to-green-200',
        iconColor: 'text-green-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Boxes */}
            <div className="absolute bottom-8 left-6 w-8 h-6 bg-yellow-400 rounded shadow-md"></div>
            <div className="absolute bottom-12 right-6 w-6 h-8 bg-orange-400 rounded shadow-md"></div>
            <div className="absolute bottom-10 center w-7 h-5 bg-pink-400 rounded shadow-md"></div>
            
            {/* Small packages */}
            <div className="absolute top-8 left-8 w-4 h-3 bg-red-400 rounded shadow-sm"></div>
            <div className="absolute top-12 right-8 w-3 h-4 bg-green-600 rounded shadow-sm"></div>
            <div className="absolute top-6 center w-5 h-3 bg-purple-400 rounded shadow-sm"></div>
            
            {/* Dots */}
            <div className="absolute top-16 left-12 w-2 h-2 bg-green-500 rounded-full"></div>
            <div className="absolute top-14 right-12 w-2 h-2 bg-yellow-500 rounded-full"></div>
          </div>
        )
      },
      {
        id: 'automotive',
        name: 'Automotriz',
        color: 'bg-gradient-to-br from-red-100 to-red-200',
        iconColor: 'text-red-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Car body */}
            <div className="absolute bottom-10 w-16 h-6 bg-red-500 rounded-lg shadow-md"></div>
            {/* Wheels */}
            <div className="absolute bottom-8 left-2 w-4 h-4 bg-gray-800 rounded-full shadow-md"></div>
            <div className="absolute bottom-8 right-2 w-4 h-4 bg-gray-800 rounded-full shadow-md"></div>
            {/* Windows */}
            <div className="absolute bottom-14 left-4 w-8 h-4 bg-green-400 rounded-t-lg shadow-sm"></div>
            {/* Tools */}
            <div className="absolute top-8 left-8 w-3 h-8 bg-gray-600 rounded shadow-sm"></div>
            <div className="absolute top-6 right-8 w-4 h-4 bg-orange-400 rounded-full shadow-sm"></div>
          </div>
        )
      },
      {
        id: 'technology',
        name: 'Tecnología',
        color: 'bg-gradient-to-br from-indigo-100 to-indigo-200',
        iconColor: 'text-indigo-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Laptop */}
            <div className="absolute bottom-8 w-14 h-8 bg-gray-700 rounded shadow-md"></div>
            <div className="absolute bottom-12 w-12 h-6 bg-gray-800 rounded-t shadow-md"></div>
            {/* Circuit elements */}
            <div className="absolute top-8 left-8 w-3 h-3 bg-green-400 rounded-full shadow-sm"></div>
            <div className="absolute top-6 right-8 w-4 h-4 bg-green-700 rounded shadow-sm"></div>
            {/* Connecting lines */}
            <div className="absolute top-10 center w-8 h-0.5 bg-green-500"></div>
            <div className="absolute top-14 left-10 w-0.5 h-4 bg-green-700"></div>
          </div>
        )
      },
      {
        id: 'healthcare',
        name: 'Salud',
        color: 'bg-gradient-to-br from-teal-100 to-teal-200',
        iconColor: 'text-teal-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Medical cross */}
            <div className="absolute center w-2 h-12 bg-red-500 rounded shadow-md"></div>
            <div className="absolute center w-12 h-2 bg-red-500 rounded shadow-md"></div>
            {/* Pills */}
            <div className="absolute top-8 left-8 w-3 h-6 bg-green-600 rounded-full shadow-sm"></div>
            <div className="absolute bottom-6 right-8 w-4 h-4 bg-green-400 rounded-full shadow-sm"></div>
            {/* Medical bag */}
            <div className="absolute bottom-6 left-6 w-8 h-6 bg-white rounded shadow-md border-2 border-red-500"></div>
          </div>
        )
      },
      {
        id: 'energy',
        name: 'Energía',
        color: 'bg-gradient-to-br from-yellow-100 to-yellow-200',
        iconColor: 'text-yellow-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Oil barrels */}
            <div className="absolute bottom-8 left-6 w-6 h-10 bg-gray-700 rounded shadow-md"></div>
            <div className="absolute bottom-8 right-6 w-6 h-10 bg-gray-800 rounded shadow-md"></div>
            {/* Solar panel */}
            <div className="absolute top-8 center w-12 h-8 bg-green-800 rounded shadow-md"></div>
            <div className="absolute top-10 center w-10 h-4 bg-green-900 rounded shadow-sm"></div>
            {/* Lightning bolt */}
            <div className="absolute top-12 right-8 w-2 h-6 bg-yellow-400 transform rotate-12 shadow-sm"></div>
          </div>
        )
      },
      {
        id: 'textiles',
        name: 'Textiles',
        color: 'bg-gradient-to-br from-violet-100 to-violet-200',
        iconColor: 'text-violet-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Fabric roll */}
            <div className="absolute bottom-8 w-12 h-8 bg-purple-400 rounded-full shadow-md"></div>
            <div className="absolute bottom-10 w-10 h-4 bg-purple-500 rounded shadow-md"></div>
            {/* Thread spools */}
            <div className="absolute top-8 left-8 w-3 h-6 bg-pink-400 rounded shadow-md"></div>
            <div className="absolute top-6 right-8 w-3 h-6 bg-green-600 rounded shadow-md"></div>
            {/* Needle */}
            <div className="absolute top-12 center w-0.5 h-6 bg-gray-600 rounded shadow-sm"></div>
            {/* Pattern dots */}
            <div className="absolute bottom-12 left-10 w-1 h-1 bg-red-400 rounded-full"></div>
            <div className="absolute bottom-14 right-10 w-1 h-1 bg-yellow-400 rounded-full"></div>
          </div>
        )
      },
      {
        id: 'construction',
        name: 'Construcción',
        color: 'bg-gradient-to-br from-amber-100 to-amber-200',
        iconColor: 'text-amber-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Building blocks */}
            <div className="absolute bottom-8 left-6 w-6 h-4 bg-red-500 rounded shadow-md"></div>
            <div className="absolute bottom-12 left-6 w-6 h-4 bg-red-600 rounded shadow-md"></div>
            <div className="absolute bottom-8 right-6 w-6 h-4 bg-red-500 rounded shadow-md"></div>
            {/* Crane */}
            <div className="absolute top-6 center w-1 h-10 bg-yellow-500 rounded shadow-sm"></div>
            <div className="absolute top-6 center w-8 h-1 bg-yellow-600 rounded shadow-sm"></div>
            {/* Hard hat */}
            <div className="absolute top-8 left-8 w-4 h-3 bg-yellow-400 rounded-t-full shadow-md"></div>
          </div>
        )
      },
      {
        id: 'food-beverage',
        name: 'Alimentos y Bebidas',
        color: 'bg-gradient-to-br from-orange-100 to-orange-200',
        iconColor: 'text-orange-600',
        illustration: (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Wine glass */}
            <div className="absolute bottom-8 left-6 w-4 h-10 bg-green-600 rounded-t-full shadow-md"></div>
            <div className="absolute bottom-8 left-7 w-2 h-4 bg-green-700 rounded shadow-sm"></div>
            {/* Food items */}
            <div className="absolute bottom-10 right-6 w-6 h-4 bg-red-400 rounded-full shadow-md"></div>
            <div className="absolute bottom-12 center w-5 h-3 bg-yellow-400 rounded shadow-md"></div>
            {/* Grains */}
            <div className="absolute top-8 left-8 w-2 h-2 bg-amber-500 rounded-full shadow-sm"></div>
            <div className="absolute top-6 right-8 w-2 h-2 bg-amber-600 rounded-full shadow-sm"></div>
            <div className="absolute top-10 center w-2 h-2 bg-amber-400 rounded-full shadow-sm"></div>
          </div>
        )
      }
    ]
  }
};

export const IndustrySectorsCarousel: React.FC<IndustrySectorsCarouselProps> = ({ language }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  
  const t = content[language as keyof typeof content] || content.en;
  const itemsPerView = window.innerWidth >= 1024 ? 5 : window.innerWidth >= 768 ? 3 : window.innerWidth >= 640 ? 2 : 1;
  const totalItems = t.industries.length;

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay || isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex + 1 >= totalItems ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay, isPaused, totalItems]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex + 1 >= totalItems ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? totalItems - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
    setIsPaused(!isPaused);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-2">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Auto-play Controls */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleAutoPlay}
            className="flex items-center gap-2 touch-target"
          >
            {isAutoPlay && !isPaused ? (
              <>
                <Pause className="w-4 h-4" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span className="hidden sm:inline">Play</span>
              </>
            )}
          </Button>
        </div>

        {/* Industries Carousel */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            ref={carouselRef}
            className="flex gap-4 sm:gap-6 overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div 
              className="flex gap-4 sm:gap-6 transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
                width: `${totalItems * (100 / itemsPerView)}%`
              }}
            >
              {t.industries.map((industry, index) => (
                <div 
                  key={industry.id}
                  className="flex-shrink-0"
                  style={{ width: `${100 / totalItems}%` }}
                >
                  <div className="text-center group cursor-pointer touch-target">
                    {/* Circular Icon Container */}
                    <div className={`relative w-24 h-24 sm:w-32 sm:h-32 lg:w-48 lg:h-48 mx-auto mb-4 sm:mb-6 rounded-full ${industry.color} 
                      shadow-lg group-hover:shadow-xl transition-all duration-300 
                      group-hover:scale-105 overflow-hidden`}>
                      <div className="absolute inset-2 sm:inset-4">
                        {industry.illustration}
                      </div>
                    </div>
                    
                    {/* Industry Name */}
                    <h3 className="text-sm sm:text-base lg:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {industry.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 
              bg-background/80 backdrop-blur-sm border-border/50 hover:bg-accent z-10 touch-target"
            onClick={prevSlide}
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 
              bg-background/80 backdrop-blur-sm border-border/50 hover:bg-accent z-10 touch-target"
            onClick={nextSlide}
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-8 sm:mt-12 gap-2">
          {Array.from({ length: totalItems }).map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 touch-target ${
                currentIndex === index
                  ? 'bg-primary w-6 sm:w-8'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-6 sm:mt-8 w-full max-w-md mx-auto">
          <div className="w-full bg-muted rounded-full h-1">
            <div 
              className="bg-primary h-1 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / totalItems) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs sm:text-sm text-muted-foreground">
            <span>{currentIndex + 1}</span>
            <span>{totalItems}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
