import React from 'react';
import { 
  PlusSquare, 
  Users, 
  MessageCircle, 
  Search, 
  SlidersHorizontal, 
  Music, 
  Flame, 
  Image as ImageIcon 
} from 'lucide-react';

// --- COMPONENTES UI ESPECÍFICOS ---

// 1. Tarjeta Vertical "Story" (Los Masis)
const StoryCard = ({ title }: { title: string }) => (
  <div className="min-w-[140px] h-[280px] bg-gradient-to-b from-gray-100 to-gray-200 rounded-2xl relative overflow-hidden cursor-pointer group shadow-sm hover:shadow-md transition-all">
    {/* Header Interno */}
    <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
      <Music size={14} className="text-black" />
      <span className="font-bold text-black text-sm">{title}</span>
    </div>

    {/* Placeholder de Imagen Central */}
    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
       <ImageIcon size={24} />
    </div>

    {/* Footer Interno (Fuego + Barra) */}
    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
      <Flame size={16} className="text-red-500 fill-red-500" />
      {/* Barra de progreso simulada */}
      <div className="h-1 bg-white/50 flex-1 rounded-full overflow-hidden">
        <div className="h-full w-3/4 bg-white rounded-full"></div>
      </div>
      <span className="text-[10px] text-gray-500 font-mono">15:20</span>
    </div>
  </div>
);

// 2. Tarjeta de Categoría Geométrica (Azul)
const CategoryCard = ({ label }: { label: string }) => (
  <div className="bg-primary h-28 rounded-2xl relative overflow-hidden cursor-pointer active:scale-95 transition-transform shadow-sm">
    {/* Texto e Icono Superior */}
    <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
      <Music size={16} className="text-white" />
      <span className="font-bold text-white text-lg">{label}</span>
    </div>

    {/* La Figura Geométrica Gris (Cuadrado rotado) */}
    <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-gray-300/90 rounded-2xl transform rotate-[25deg] flex items-center justify-center shadow-inner">
       {/* Icono dentro de la figura */}
       <div className="transform -rotate-[25deg] -translate-x-1 -translate-y-2 text-gray-600/50">
          <ImageIcon size={20} />
       </div>
    </div>
  </div>
);

export default function Explore() {
  return (
    <div className="min-h-screen bg-white pb-24 font-sans">
      
      {/* 1. Header (Igual que en Home) */}
      <div className="px-5 pt-6 pb-2 flex justify-between items-center bg-white sticky top-0 z-30">
        <h1 className="text-xl font-black tracking-tight text-black">ConTart</h1>
        <div className="flex gap-4 text-black">
          <button className="hover:opacity-70"><PlusSquare size={24} strokeWidth={1.5} /></button>
          <button className="hover:opacity-70"><Users size={24} strokeWidth={1.5} /></button>
          <button className="hover:opacity-70"><MessageCircle size={24} strokeWidth={1.5} /></button>
        </div>
      </div>

      {/* 2. Barra de Búsqueda */}
      <div className="px-5 mt-4 mb-8">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Encuentra" 
            className="w-full bg-white border border-gray-200 rounded-full py-3 pl-10 pr-10 text-sm text-gray-700 shadow-sm focus:outline-none focus:border-primary transition-all placeholder:text-gray-400"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <SlidersHorizontal className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-primary" size={18} />
        </div>
      </div>

      {/* 3. Sección Historias (Scroll Horizontal) */}
      <div className="pl-5 mb-8">
        {/* Contenedor con scroll */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide pr-5">
          <StoryCard title="Los Masis" />
          <StoryCard title="Los Masis" />
          <StoryCard title="Los Masis" />
          <StoryCard title="Grupo X" />
        </div>
      </div>

      {/* 4. Grilla de Categorías (Azules) */}
      <div className="px-5 grid grid-cols-2 gap-4 mb-8">
        <CategoryCard label="Nacional" />
        <CategoryCard label="Nacional" />
        <CategoryCard label="Nacional" />
        <CategoryCard label="Nacional" />
        <CategoryCard label="Nacional" />
        <CategoryCard label="Nacional" />
      </div>

    </div>
  );
}