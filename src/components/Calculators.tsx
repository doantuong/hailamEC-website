import React, { useRef, useState } from 'react';
import { CalculatorType, trackEvent } from '../utils/analytics';

function isValidNumber(val: string): { valid: boolean; num: number } {
  if (val.trim() === '') return { valid: false, num: NaN };
  const num = Number(val);
  return { valid: Number.isFinite(num), num };
}

function VoltageDropTool({
  lang,
  onInteract,
}: {
  lang: 'vi' | 'en';
  onInteract?: () => void;
}) {
  const [voltageStr, setVoltageStr] = useState<string>('400');
  const [currentStr, setCurrentStr] = useState<string>('100');
  const [lengthStr, setLengthStr] = useState<string>('50');
  const [areaStr, setAreaStr] = useState<string>('35');

  const v = isValidNumber(voltageStr);
  const i = isValidNumber(currentStr);
  const l = isValidNumber(lengthStr);
  const a = isValidNumber(areaStr);

  let errorMsg = '';
  if (!v.valid || !i.valid || !l.valid || !a.valid) {
    errorMsg = lang === 'vi' ? 'Vui lòng nhập đầy đủ giá trị số hợp lệ.' : 'Please enter valid numeric values for all fields.';
  } else if (v.num <= 0 || a.num <= 0) {
    errorMsg = lang === 'vi' ? 'Điện áp hệ thống và tiết diện cáp phải lớn hơn 0.' : 'System voltage and cable cross-section must be greater than 0.';
  } else if (i.num < 0 || l.num < 0) {
    errorMsg = lang === 'vi' ? 'Dòng điện và chiều dài cáp không được âm.' : 'Load current and cable length cannot be negative.';
  }

  // Simplified formula for 3-phase copper cable: Vd = (sqrt(3) * I * L * 0.0225) / Area
  const vDrop = errorMsg ? null : (Math.sqrt(3) * i.num * l.num * 0.0225) / a.num;
  const vDropPercent = vDrop !== null ? (vDrop / v.num) * 100 : null;

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-slate-200 text-slate-800">
      <h2 className="text-lg sm:text-xl font-bold mb-4">Voltage Drop Calculator</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="vd-voltage" className="block text-sm font-medium mb-1">System Voltage (V)</label>
          <input id="vd-voltage" type="number" min="1" step="any" value={voltageStr} onChange={e => { onInteract?.(); setVoltageStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="vd-current" className="block text-sm font-medium mb-1">Load Current (A)</label>
          <input id="vd-current" type="number" min="0" step="any" value={currentStr} onChange={e => { onInteract?.(); setCurrentStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="vd-length" className="block text-sm font-medium mb-1">Cable Length (m)</label>
          <input id="vd-length" type="number" min="0" step="any" value={lengthStr} onChange={e => { onInteract?.(); setLengthStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="vd-area" className="block text-sm font-medium mb-1">Cable Cross-Section (mm²)</label>
          <input id="vd-area" type="number" min="0.1" step="any" value={areaStr} onChange={e => { onInteract?.(); setAreaStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded" aria-live="polite">
        {errorMsg ? (
          <p className="text-sm font-semibold text-[#B91C1C]" role="alert">{errorMsg}</p>
        ) : (
          <>
            <div className="font-medium">Voltage Drop: <span className="font-bold text-[#B91C1C]">{vDrop!.toFixed(2)} V</span></div>
            <div className="font-medium">Percentage: <span className={`font-bold ${vDropPercent! > 5 ? 'text-[#B91C1C]' : 'text-[#087F65]'}`}>{vDropPercent!.toFixed(2)} %</span></div>
          </>
        )}
        <p className="text-xs text-slate-600 mt-2">* Simplified estimation for 3-phase copper cables (ρ ≈ 0.0225 Ω·mm²/m). Verify reactance and IEC 60364 limits for final design.</p>
      </div>
    </div>
  );
}

function AnalogScalingTool({
  lang,
  onInteract,
}: {
  lang: 'vi' | 'en';
  onInteract?: () => void;
}) {
  const [rawMinStr, setRawMinStr] = useState<string>('4000');
  const [rawMaxStr, setRawMaxStr] = useState<string>('20000');
  const [euMinStr, setEuMinStr] = useState<string>('0');
  const [euMaxStr, setEuMaxStr] = useState<string>('100');
  const [rawValStr, setRawValStr] = useState<string>('12000');

  const rMin = isValidNumber(rawMinStr);
  const rMax = isValidNumber(rawMaxStr);
  const eMin = isValidNumber(euMinStr);
  const eMax = isValidNumber(euMaxStr);
  const rVal = isValidNumber(rawValStr);

  let errorMsg = '';
  if (!rMin.valid || !rMax.valid || !eMin.valid || !eMax.valid || !rVal.valid) {
    errorMsg = lang === 'vi' ? 'Vui lòng nhập đầy đủ giá trị số hợp lệ.' : 'Please enter valid numeric values for all fields.';
  } else if (rMax.num === rMin.num) {
    errorMsg = lang === 'vi' ? 'Raw Max phải khác Raw Min để tránh chia cho 0.' : 'Raw Max must differ from Raw Min to avoid division by zero.';
  }

  const scaledVal = errorMsg ? null : ((rVal.num - rMin.num) / (rMax.num - rMin.num)) * (eMax.num - eMin.num) + eMin.num;

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-slate-200 text-slate-800">
      <h2 className="text-lg sm:text-xl font-bold mb-4">PLC Analog Scaling (Raw to EU)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sc-raw-min" className="block text-sm font-medium mb-1">Raw Min</label>
          <input id="sc-raw-min" type="number" step="any" value={rawMinStr} onChange={e => { onInteract?.(); setRawMinStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="sc-raw-max" className="block text-sm font-medium mb-1">Raw Max</label>
          <input id="sc-raw-max" type="number" step="any" value={rawMaxStr} onChange={e => { onInteract?.(); setRawMaxStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="sc-eu-min" className="block text-sm font-medium mb-1">EU Min</label>
          <input id="sc-eu-min" type="number" step="any" value={euMinStr} onChange={e => { onInteract?.(); setEuMinStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="sc-eu-max" className="block text-sm font-medium mb-1">EU Max</label>
          <input id="sc-eu-max" type="number" step="any" value={euMaxStr} onChange={e => { onInteract?.(); setEuMaxStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="sc-raw-val" className="block text-sm font-medium mb-1">Input Raw Value</label>
        <input id="sc-raw-val" type="number" step="any" value={rawValStr} onChange={e => { onInteract?.(); setRawValStr(e.target.value); }} className="w-full p-2 border rounded bg-slate-50" />
      </div>
      <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded" aria-live="polite">
        {errorMsg ? (
          <p className="text-sm font-semibold text-[#B91C1C]" role="alert">{errorMsg}</p>
        ) : (
          <div className="font-medium">Scaled Value (EU): <span className="font-bold text-[#124E40]">{scaledVal!.toFixed(2)}</span></div>
        )}
      </div>
    </div>
  );
}

function MotorCurrentTool({
  lang,
  onInteract,
}: {
  lang: 'vi' | 'en';
  onInteract?: () => void;
}) {
  const [powerStr, setPowerStr] = useState<string>('55');
  const [voltageStr, setVoltageStr] = useState<string>('400');
  const [effStr, setEffStr] = useState<string>('0.92');
  const [cosStr, setCosStr] = useState<string>('0.85');

  const p = isValidNumber(powerStr);
  const v = isValidNumber(voltageStr);
  const eff = isValidNumber(effStr);
  const cos = isValidNumber(cosStr);

  let errorMsg = '';
  if (!p.valid || !v.valid || !eff.valid || !cos.valid) {
    errorMsg = lang === 'vi' ? 'Vui lòng nhập đầy đủ giá trị số hợp lệ.' : 'Please enter valid numeric values for all fields.';
  } else if (p.num < 0 || v.num <= 0) {
    errorMsg = lang === 'vi' ? 'Công suất không được âm và điện áp phải lớn hơn 0.' : 'Motor power cannot be negative and voltage must be greater than 0.';
  } else if (eff.num <= 0 || eff.num > 1 || cos.num <= 0 || cos.num > 1) {
    errorMsg = lang === 'vi' ? 'Hiệu suất (η) và hệ số công suất (cos φ) phải nằm trong khoảng (0, 1].' : 'Efficiency and power factor (cos φ) must be within (0, 1].';
  }

  const ratedCurrent = errorMsg ? null : (p.num * 1000) / (Math.sqrt(3) * v.num * eff.num * cos.num);

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-slate-200 text-slate-800">
      <h2 className="text-lg sm:text-xl font-bold mb-4">Motor Rated Current Calculator</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="mc-power" className="block text-sm font-medium mb-1">Motor Power (kW)</label>
          <input id="mc-power" type="number" min="0" step="any" value={powerStr} onChange={e => { onInteract?.(); setPowerStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="mc-voltage" className="block text-sm font-medium mb-1">Voltage (V)</label>
          <input id="mc-voltage" type="number" min="1" step="any" value={voltageStr} onChange={e => { onInteract?.(); setVoltageStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="mc-eff" className="block text-sm font-medium mb-1">Efficiency (0.01 - 1.0)</label>
          <input id="mc-eff" type="number" min="0.01" max="1" step="0.01" value={effStr} onChange={e => { onInteract?.(); setEffStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="mc-cos" className="block text-sm font-medium mb-1">Power Factor (cos φ: 0.01 - 1.0)</label>
          <input id="mc-cos" type="number" min="0.01" max="1" step="0.01" value={cosStr} onChange={e => { onInteract?.(); setCosStr(e.target.value); }} className="w-full p-2 border rounded" />
        </div>
      </div>
      <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded" aria-live="polite">
        {errorMsg ? (
          <p className="text-sm font-semibold text-[#B91C1C]" role="alert">{errorMsg}</p>
        ) : (
          <div className="font-medium">Calculated Full Load Current (FLA): <span className="font-bold text-[#B91C1C]">{ratedCurrent!.toFixed(2)} A</span></div>
        )}
      </div>
    </div>
  );
}

export default function Calculators({ lang }: { lang: 'vi' | 'en' }) {
  const [activeTab, setActiveTab] = useState<'voltage' | 'scaling' | 'motor'>('voltage');
  const trackedCalculatorsRef = useRef<Set<CalculatorType>>(new Set());

  const tabToCalculatorType = (tab: 'voltage' | 'scaling' | 'motor'): CalculatorType => {
    if (tab === 'scaling') return 'plc_analog_scaling';
    if (tab === 'motor') return 'motor_rated_current';
    return 'voltage_drop';
  };

  const markCalculatorUsed = (tab: 'voltage' | 'scaling' | 'motor') => {
    const calculatorType = tabToCalculatorType(tab);
    if (trackedCalculatorsRef.current.has(calculatorType)) return;
    trackedCalculatorsRef.current.add(calculatorType);
    trackEvent('calculator_used', {
      page_language: lang,
      calculator_type: calculatorType,
    });
  };

  const handleTabSelect = (tab: 'voltage' | 'scaling' | 'motor') => {
    setActiveTab(tab);
    markCalculatorUsed(tab);
  };

  return (
    <div className="max-w-5xl mx-auto my-6 sm:my-12 px-3 sm:px-4">
      <div className="shadow-sm pb-8 sm:pb-10 bg-white rounded-lg text-slate-800">
        <div className="mb-6 sm:mb-8 pt-6 sm:pt-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#124E40] mb-2 px-4 sm:px-8">Engineering SaaS Tools</h1>
          <p className="text-sm sm:text-base text-slate-600 px-4 sm:px-8">
            {lang === 'vi' 
              ? 'Các công cụ tính toán chạy trực tiếp trên trình duyệt. Website không lưu dữ liệu kỹ thuật của người dùng trên server.'
              : 'Calculation tools run directly in the browser. Client data is not stored on any server.'}
          </p>
        </div>

        <div className="flex border-b border-slate-200 mb-6 sm:mb-8 px-4 sm:px-8 flex-wrap gap-1">
          <button 
            type="button"
            className={`py-3 px-3 sm:px-6 min-h-[44px] text-sm sm:text-base font-medium transition-colors border-b-2 ${activeTab === 'voltage' ? 'border-[#124E40] text-[#124E40] font-semibold' : 'border-transparent text-slate-600 hover:text-slate-900'}`}
            onClick={() => handleTabSelect('voltage')}
          >
            {lang === 'vi' ? 'Độ sụt áp (Voltage Drop)' : 'Voltage Drop'}
          </button>
          <button 
            type="button"
            className={`py-3 px-3 sm:px-6 min-h-[44px] text-sm sm:text-base font-medium transition-colors border-b-2 ${activeTab === 'scaling' ? 'border-[#124E40] text-[#124E40] font-semibold' : 'border-transparent text-slate-600 hover:text-slate-900'}`}
            onClick={() => handleTabSelect('scaling')}
          >
            {lang === 'vi' ? 'PLC Scaling (Analog)' : 'PLC Scaling'}
          </button>
          <button 
            type="button"
            className={`py-3 px-3 sm:px-6 min-h-[44px] text-sm sm:text-base font-medium transition-colors border-b-2 ${activeTab === 'motor' ? 'border-[#124E40] text-[#124E40] font-semibold' : 'border-transparent text-slate-600 hover:text-slate-900'}`}
            onClick={() => handleTabSelect('motor')}
          >
            {lang === 'vi' ? 'Dòng điện động cơ (Motor FLA)' : 'Motor FLA'}
          </button>
        </div>

        <div className="px-4 sm:px-8">
          {activeTab === 'voltage' && <VoltageDropTool lang={lang} onInteract={() => markCalculatorUsed('voltage')} />}
          {activeTab === 'scaling' && <AnalogScalingTool lang={lang} onInteract={() => markCalculatorUsed('scaling')} />}
          {activeTab === 'motor' && <MotorCurrentTool lang={lang} onInteract={() => markCalculatorUsed('motor')} />}
        </div>
      </div>
    </div>
  );
}
