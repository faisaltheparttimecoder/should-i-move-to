import { useMemo, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { UserProfile, CountyData } from '../../data/schema';
import { getCountyById } from '../lib/locations';
import { compareMultiple, CATEGORY_ORDER, CATEGORY_META } from '../lib/compare';
import type { MetricRow, ScoreRow } from '../lib/compare';
import { loadProfile, encodeProfile } from '../lib/profile';
import ProfilePanel from '../components/ProfilePanel';

const LOC_COLORS = ['text-emerald-400', 'text-violet-400', 'text-amber-300', 'text-rose-300'];
const DOT_COLORS = ['bg-emerald-400', 'bg-violet-400', 'bg-amber-300', 'bg-rose-300'];
const CARD_ACCENT = [
    'border-l-emerald-400/40',
    'border-l-violet-400/40',
    'border-l-amber-300/40',
    'border-l-rose-300/40',
];

/** Clean data table for a category — county columns, metric rows */
function CategoryTable({
    metrics,
    scores,
    locNames,
    count,
}: {
    metrics: MetricRow[];
    scores: ScoreRow[];
    locNames: string[];
    count: number;
}) {
    const rows: { label: string; unit?: string; values: string[]; bestIdx: number }[] = [
        ...metrics.map((m) => ({
            label: m.label,
            unit: m.unit,
            values: m.values,
            bestIdx: m.bestIdx,
        })),
        ...scores.map((s) => ({
            label: s.label,
            values: s.scores.map((v) => `${v}/${s.max}`),
            bestIdx: s.bestIdx,
        })),
    ];

    return (
        <div className="overflow-x-auto -mx-4 px-4 pb-2">
            <table className="w-full min-w-[420px]">
                <thead>
                    <tr className="border-b border-surface/20">
                        <th className="text-left pb-3 pr-6 w-[30%]">
                            <span className="text-[10px] font-body text-text-muted/50 uppercase tracking-wider">
                                Metric
                            </span>
                        </th>
                        {locNames.map((name, i) => (
                            <th key={i} className="text-right pb-3 px-2">
                                <div className="flex items-center justify-end gap-1.5">
                                    <span
                                        className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[i]} inline-block`}
                                    />
                                    <span
                                        className={`text-[11px] font-body font-medium ${LOC_COLORS[i]}`}
                                    >
                                        {name}
                                    </span>
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, ri) => (
                        <tr
                            key={ri}
                            className={`border-b border-surface/[0.06] ${ri % 2 === 0 ? 'bg-bg-elevated/[0.15]' : ''} hover:bg-bg-elevated/30 transition-colors`}
                        >
                            <td className="py-2.5 pr-6 text-[12px] font-body text-text-secondary/90">
                                {row.label}
                                {row.unit && (
                                    <span className="text-text-muted/80 ml-1 text-[10px]">
                                        {row.unit}
                                    </span>
                                )}
                            </td>
                            {row.values.map((val, i) => (
                                <td
                                    key={i}
                                    className={`py-2.5 px-2 text-right text-[13px] font-body tabular-nums whitespace-nowrap ${
                                        i === row.bestIdx
                                            ? `${LOC_COLORS[i]} font-semibold`
                                            : 'text-text-secondary/70'
                                    }`}
                                >
                                    {val}
                                    {i === row.bestIdx && count > 2 && (
                                        <span className="ml-0.5 text-[8px] opacity-50">★</span>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function ComparePage() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const [profile, setProfile] = useState<UserProfile>(loadProfile);
    const [copied, setCopied] = useState(false);

    const ids = useMemo(() => {
        const path = pathname.replace(/^\/compare\/?/, '');
        return path.split('/').filter(Boolean).slice(0, 4);
    }, [pathname]);

    const counties = useMemo(() => ids.map(getCountyById).filter(Boolean) as CountyData[], [ids]);
    const locNames = counties.map((c) => c.name);

    const comparison = useMemo(() => {
        if (counties.length < 2) return null;
        return compareMultiple(counties, profile);
    }, [counties, profile]);

    const handleProfileChange = useCallback((p: UserProfile) => setProfile(p), []);

    const handleCopy = useCallback(() => {
        const token = encodeProfile(profile);
        const url = `${window.location.origin}${window.location.pathname}#/compare/${ids.join('/')}?profile=${token}`;
        navigator.clipboard
            .writeText(url)
            .then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            })
            .catch(() => window.prompt('Copy this link:', url));
    }, [ids, profile]);

    if (counties.length < 2) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] px-4">
                <div className="text-center space-y-4">
                    <div className="text-4xl mb-4">🗺️</div>
                    <h2 className="font-display text-2xl text-text">Need more counties</h2>
                    <p className="text-sm text-text-muted">
                        Select at least 2 counties to compare.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="text-sm font-body text-accent hover:underline"
                    >
                        Go back
                    </button>
                </div>
            </div>
        );
    }

    if (!comparison) return null;

    const sections = CATEGORY_ORDER.map((cat) => ({
        cat,
        meta: CATEGORY_META[cat],
        metrics: comparison.metrics.filter((m) => m.category === cat),
        scores: comparison.scores.filter((s) => s.category === cat),
    })).filter((s) => s.metrics.length > 0 || s.scores.length > 0);

    return (
        <div className="pb-20">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 pt-8 pb-4">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                    <div>
                        <h1 className="font-display text-2xl sm:text-3xl tracking-tight text-text">
                            {locNames.join(' vs ')}
                        </h1>
                        <p className="text-sm text-text-muted mt-1 font-body">
                            {counties
                                .map((c) => c.province)
                                .filter((v, i, a) => a.indexOf(v) === i)
                                .join(', ')}{' '}
                            · {counties.length} counties compared
                        </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <ProfilePanel onProfileChange={handleProfileChange} />
                        <button
                            onClick={handleCopy}
                            className="text-xs font-body px-4 py-2 rounded-full bg-bg-card border border-surface/50 text-text-secondary hover:text-accent hover:border-accent/30 transition-all"
                        >
                            {copied ? 'Copied!' : 'Share'}
                        </button>
                    </div>
                </div>
            </div>

            {/* County summary cards */}
            <div className="max-w-7xl mx-auto px-4 pb-6">
                <div
                    className={`grid gap-3 ${counties.length <= 2 ? 'grid-cols-2' : counties.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}
                >
                    {counties.map((county, i) => (
                        <div
                            key={county.id}
                            className={`glass-card p-4 border-l-2 ${CARD_ACCENT[i]}`}
                        >
                            <span className={`text-lg font-display font-semibold ${LOC_COLORS[i]}`}>
                                {county.name}
                            </span>
                            <p className="text-[11px] text-text-muted font-body mt-0.5">
                                {county.province} · {county.capital}
                            </p>
                            <p className="text-[11px] text-text-muted font-body">
                                {county.population.toLocaleString()} people ·{' '}
                                {county.areaKm2.toLocaleString()} km²
                            </p>
                            <p className="text-[11px] text-text-muted/70 font-body mt-1.5 leading-tight">
                                {county.tagline}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Category sections */}
            <div className="max-w-7xl mx-auto px-4">
                {sections.map((section, si) => (
                    <section
                        key={section.cat}
                        className={`pt-6 ${si < sections.length - 1 ? 'pb-4 border-b border-surface/15' : 'pb-6'}`}
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-lg">{section.meta.icon}</span>
                            <h2 className="font-display text-base text-text">
                                {section.meta.title}
                            </h2>
                            <span className="text-[10px] tag">
                                {section.metrics.length + section.scores.length}
                            </span>
                        </div>

                        {/* Major employers for job market */}
                        {section.cat === 'jobMarket' && (
                            <div
                                className={`grid gap-3 mb-4 ${counties.length <= 2 ? 'grid-cols-2' : counties.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}
                            >
                                {counties.map((county, i) => (
                                    <div
                                        key={county.id}
                                        className="bg-bg-elevated/40 rounded-xl p-3"
                                    >
                                        <p
                                            className={`text-[10px] uppercase tracking-wider mb-1.5 font-body ${LOC_COLORS[i]}`}
                                        >
                                            {county.name}
                                        </p>
                                        <div className="flex flex-wrap gap-1">
                                            {county.jobMarket.majorEmployers
                                                .slice(0, 4)
                                                .map((e) => (
                                                    <span key={e} className="tag text-[9px]">
                                                        {e}
                                                    </span>
                                                ))}
                                        </div>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {county.jobMarket.keyIndustries
                                                .slice(0, 3)
                                                .map((ind) => (
                                                    <span
                                                        key={ind}
                                                        className="text-[9px] text-text-muted/70"
                                                    >
                                                        {ind}
                                                    </span>
                                                ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <CategoryTable
                            metrics={section.metrics}
                            scores={section.scores}
                            locNames={locNames}
                            count={counties.length}
                        />
                    </section>
                ))}
            </div>
        </div>
    );
}

export default ComparePage;
