import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, ShoppingBag, Hash } from 'lucide-react';

function ResultCard({ result, isCaptureMode }) {
  const { persona, stats } = result || {};
  if (!persona) return null;

  return (
    <motion.div 
      whileHover={!isCaptureMode ? { 
        rotateY: 5, 
        rotateX: -5, 
        perspective: 1000 
      } : {}}
      className={`persona-card bg-white ${isCaptureMode ? 'aspect-[9/16]' : 'min-h-[650px]'}`}
      style={{ borderColor: persona.color }}
    >
      {/* Scanning Line Effect */}
      {!isCaptureMode && (
        <motion.div 
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[2px] bg-logitech-teal opacity-20 blur-[1px] z-20 pointer-events-none"
        />
      )}
      {/* Background Gradient Layer */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at top right, ${persona.color}, transparent)`
        }}
      />

      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col justify-between ${isCaptureMode ? 'p-5 py-6' : 'p-6 pt-8'}`}>
        <div className="mb-3">
          <div className="text-white text-[10px] font-black uppercase tracking-[0.2em] bg-black px-2 py-1 inline-block mb-4">
            Special Edition
          </div>
          <h1 className="text-3xl font-black leading-tight mb-2" style={{ color: persona.color }}>
            {persona.name}
          </h1>
          <div className="flex flex-wrap gap-2 mb-4">
            {persona.tags.map((tag, i) => (
              <span key={i} className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 italic">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-4">
          {!isCaptureMode && (
            <p className="text-[13px] text-gray-600 leading-relaxed font-medium mb-4">
              {persona.description}
            </p>
          )}

          {/* Personality Stats */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
             <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 italic">Personality Spectrum</div>
             {[
               { id: 'A', label: '效率專注' },
               { id: 'B', label: '行動極簡' },
               { id: 'C', label: '潮流美學' },
               { id: 'D', label: '溝通影響' }
             ].map(dim => (
               <div key={dim.id} className="space-y-1">
                 <div className="flex justify-between text-[10px] font-bold">
                   <span className="text-gray-500">{dim.label}</span>
                   <span style={{ color: persona.color }}>{stats?.[dim.id]}%</span>
                 </div>
                 <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${stats?.[dim.id]}%` }}
                     transition={{ duration: 1, delay: 0.5 }}
                     className="h-full"
                     style={{ backgroundColor: persona.color }}
                   />
                 </div>
               </div>
             ))}
          </div>
        </div>

        <div className={`border-t-2 border-dashed border-gray-100 ${isCaptureMode ? 'mt-auto pt-4' : 'mt-4 pt-4'}`}>
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-28 h-28 flex-shrink-0 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 overflow-hidden p-2 relative shadow-inner">
              <img 
                src={persona.imageUrl} 
                alt={persona.product} 
                className="max-w-full max-h-full object-contain z-10 transition-transform duration-500 hover:scale-110"
                onError={(e) => {
                  e.target.style.opacity = '0';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="absolute inset-0 flex-col items-center justify-center hidden text-gray-300 bg-gray-50">
                <ShoppingBag size={32} strokeWidth={1} />
                <span className="text-[8px] font-bold mt-1 uppercase opacity-50 text-center px-2">Image Load Error</span>
              </div>
            </div>
            <div className="flex-1 pt-1">
              <div className="text-[10px] font-bold text-logitech-teal uppercase tracking-widest mb-1">Recommended Gear</div>
              <div className="text-lg font-black text-gray-800 leading-[1.2] mb-1">{persona.productZh}</div>
              <div className="text-[10px] font-bold text-gray-400 leading-tight mb-3 uppercase font-tech">{persona.product}</div>
              <div className="inline-block bg-red-50 text-red-500 text-[10px] font-black px-2 py-1 rounded-full border border-red-100 italic">
                {persona.price}
              </div>
            </div>
          </div>

          {!isCaptureMode && (
            <div className="space-y-2 flex-grow mb-6">
              <div className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 italic">Core Features</div>
              {persona.features?.map((feature, i) => (
                <div key={i} className="flex items-start space-x-3 bg-gray-50 p-3 rounded-xl border border-gray-100 hover:border-logitech-teal transition-colors group">
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 group-hover:scale-125 transition-transform" style={{ backgroundColor: persona.color }}></div>
                  <span className="text-[13px] font-bold text-gray-600 leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          )}
          
          {!isCaptureMode && (
            <a 
              href={persona.buyUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full bg-black text-white py-5 rounded-2xl font-bold hover:bg-opacity-80 transition-all shadow-lg active:scale-95"
            >
              <ShoppingBag size={20} />
              <span className="text-[15px]">立即前往校園商店購買</span>
            </a>
          )}
        </div>

        {/* Footer Area */}
        <div className={`${isCaptureMode ? 'mt-2' : 'mt-4'} flex justify-between items-end`}>
          <div>
            <div className="text-[8px] font-bold text-gray-300 uppercase tracking-widest mb-1">Logitech Campus</div>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg" 
              alt="Logitech" 
              className="h-4 opacity-30 grayscale" 
            />
          </div>
          <div className="text-right flex flex-col items-end">
             <div className="text-[10px] font-tech text-gray-300 mb-1">{persona.coupon}</div>
            <div className="text-[32px] font-black italic opacity-5 leading-none select-none">
              #2026
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements for Screenshot */}
      <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
         <div className="absolute top-4 right-[-30px] rotate-45 bg-black text-white text-[8px] font-bold py-1 px-10 shadow-lg">
           M3 CHIP READY
         </div>
      </div>
    </motion.div>
  );
}

export default ResultCard;
