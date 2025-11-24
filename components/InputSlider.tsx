import React from 'react';

interface InputSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  isCurrency?: boolean;
  tooltip?: string;
  className?: string;
}

export const InputSlider: React.FC<InputSliderProps> = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = '',
  isCurrency = false,
  tooltip,
  className = ''
}) => {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // Allow empty string to let user delete content, default to 0 for calculations if empty
    const numVal = val === '' ? 0 : parseFloat(val);
    onChange(numVal);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="flex justify-between items-end mb-2">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        
        {/* Input Wrapper */}
        <div className="flex items-center bg-blue-50 border border-blue-100 rounded-lg px-2 focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-500 transition-all hover:border-blue-300">
           {isCurrency && <span className="text-blue-600 font-bold text-sm mr-1 select-none">$</span>}
           
           <input
             type="number"
             value={value === 0 ? '' : value} 
             onChange={handleInputChange}
             placeholder="0"
             className="w-24 bg-transparent text-right font-bold text-blue-700 text-sm outline-none py-1 placeholder-blue-300"
             step={step}
           />
           
           {!isCurrency && unit && <span className="text-blue-600 font-bold text-sm ml-1 select-none">{unit}</span>}
        </div>
      </div>
      
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
      />
      
      {tooltip && (
        <p className="text-xs text-slate-400 mt-1 italic">{tooltip}</p>
      )}
    </div>
  );
};