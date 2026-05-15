import { useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Province } from '../../data/schema';
import { getAllCounties, getCountyById } from '../lib/locations';

const COLORS = ['text-accent', 'text-purple', 'text-amber', 'text-negative'];
const BG_COLORS = ['bg-accent', 'bg-purple-dim', 'bg-amber-dim', 'bg-negative-dim'];

const PROVINCES: Province[] = ['Leinster', 'Munster', 'Connacht', 'Ulster'];
const PROVINCE_EMOJI: Record<Province, string> = {
    Leinster: '🏰',
    Munster: '⛰️',
    Connacht: '🌊',
    Ulster: '🏔️',
};

const POPULAR = [
    { ids: ['dublin', 'cork'], label: 'Dublin vs Cork' },
    { ids: ['dublin', 'galway', 'cork'], label: 'Dublin vs Galway vs Cork' },
    {
        ids: ['dublin', 'kildare', 'meath', 'wicklow'],
        label: 'Dublin commuter belt',
    },
    {
        ids: ['cork', 'limerick', 'galway', 'waterford'],
        label: 'The big 4 (outside Dublin)',
    },
];

function HomePage() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState<string[]>(['dublin', 'cork']);

    const countyMap = useMemo(() => {
        const all = getAllCounties();
        const grouped: Record<Province, typeof all> = {
            Leinster: [],
            Munster: [],
            Connacht: [],
            Ulster: [],
        };
        all.forEach((c) => grouped[c.province].push(c));
        return grouped;
    }, []);

    const toggle = useCallback((id: string) => {
        setSelected((prev) => {
            if (prev.includes(id)) return prev.filter((s) => s !== id);
            if (prev.length >= 4) return prev;
            return [...prev, id];
        });
    }, []);

    const handleCompare = useCallback(() => {
        if (selected.length >= 2) navigate(`/compare/${selected.join('/')}`);
    }, [selected, navigate]);

    const canCompare = selected.length >= 2;
    const selectedCounties = selected.map(getCountyById).filter(Boolean);

    return (
        <div className="px-4 pb-20">
            {/* Hero */}
            <section className="max-w-4xl mx-auto pt-16 sm:pt-24 pb-12 text-center">
                <div className="relative inline-block mb-8">
                    <div className="absolute -inset-20 bg-glow-accent opacity-50 blur-3xl pointer-events-none" />
                    <h1 className="relative font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-text">
                        Which county suits
                        <br />
                        <span className="text-accent">your life best?</span>
                    </h1>
                </div>
                <p className="text-base sm:text-lg text-text-secondary max-w-xl mx-auto leading-relaxed mb-10">
                    Compare up to 4 of Ireland's 32 counties across 17 categories — cost of living,
                    safety, healthcare, jobs, lifestyle and much more.
                </p>
            </section>

            {/* County selector by province */}
            <section className="max-w-5xl mx-auto mb-12">
                <div className="glass-card glow-border p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-sm font-display text-text">
                            Select counties{' '}
                            <span className="text-text-muted font-body text-xs ml-1">
                                ({selected.length}/4)
                            </span>
                        </h3>
                        {selected.length > 0 && (
                            <button
                                onClick={() => setSelected([])}
                                className="text-[11px] font-body text-text-muted hover:text-text transition-colors"
                            >
                                Clear all
                            </button>
                        )}
                    </div>

                    <div className="space-y-4 mb-6">
                        {PROVINCES.map((prov) => (
                            <div key={prov}>
                                <p className="text-[11px] text-text-muted uppercase tracking-wider mb-2 font-body">
                                    {PROVINCE_EMOJI[prov]} {prov}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {countyMap[prov].map((county) => {
                                        const idx = selected.indexOf(county.id);
                                        const isSelected = idx !== -1;
                                        const isFull = selected.length >= 4 && !isSelected;
                                        return (
                                            <button
                                                key={county.id}
                                                onClick={() => toggle(county.id)}
                                                disabled={isFull}
                                                className={`px-3 py-1.5 rounded-xl text-xs font-body transition-all duration-200 border ${
                                                    isSelected
                                                        ? `${BG_COLORS[idx]} text-bg border-transparent shadow-lg font-medium`
                                                        : isFull
                                                          ? 'bg-surface/20 text-text-muted/40 border-surface/20 cursor-not-allowed'
                                                          : 'bg-bg-card text-text-secondary border-surface/50 hover:border-accent/30 hover:text-text cursor-pointer'
                                                }`}
                                            >
                                                {isSelected && (
                                                    <span className="mr-1 text-[10px]">
                                                        #{idx + 1}
                                                    </span>
                                                )}
                                                {county.name}
                                                {county.isNorthernIreland && (
                                                    <span className="ml-1 text-[9px] opacity-60">
                                                        NI
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Selected county cards */}
                    {selectedCounties.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                            {selectedCounties.map(
                                (county, i) =>
                                    county && (
                                        <div
                                            key={county.id}
                                            className="flex items-start gap-2 px-3 py-2 rounded-lg bg-bg-elevated/50"
                                        >
                                            <span
                                                className={`text-xs font-bold ${COLORS[i]} mt-0.5`}
                                            >
                                                #{i + 1}
                                            </span>
                                            <div className="min-w-0">
                                                <span
                                                    className={`text-sm font-medium ${COLORS[i]}`}
                                                >
                                                    {county.name}
                                                </span>
                                                <span className="text-[10px] text-text-muted ml-1.5">
                                                    {county.province}
                                                </span>
                                                <p className="text-[11px] text-text-muted truncate">
                                                    {county.tagline}
                                                </p>
                                            </div>
                                        </div>
                                    ),
                            )}
                        </div>
                    )}

                    <button
                        onClick={handleCompare}
                        disabled={!canCompare}
                        className={`w-full sm:w-auto px-8 py-3 rounded-full font-body text-sm font-semibold tracking-wide uppercase transition-all duration-300 ${
                            canCompare
                                ? 'bg-accent text-bg hover:bg-accent-dim hover:shadow-[0_0_30px_rgba(110,231,183,0.3)] cursor-pointer'
                                : 'bg-surface text-text-muted cursor-not-allowed'
                        }`}
                    >
                        {selected.length < 2
                            ? 'Select at least 2 counties'
                            : `Compare ${selected.length} counties`}
                    </button>
                </div>
            </section>

            {/* Popular comparisons */}
            <section className="max-w-4xl mx-auto text-center">
                <h3 className="text-xs font-body text-text-muted uppercase tracking-widest mb-4">
                    Popular comparisons
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                    {POPULAR.map((link) => (
                        <button
                            key={link.label}
                            onClick={() => navigate(`/compare/${link.ids.join('/')}`)}
                            className="text-xs font-body px-4 py-2 rounded-full bg-bg-card border border-surface/50 text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-200"
                        >
                            {link.label}
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default HomePage;
