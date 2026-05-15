import { useMemo, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { UserProfile, CountyData } from '../../data/schema';
import { getCountyById } from '../lib/locations';
import { compareMultiple, CATEGORY_ORDER, CATEGORY_META } from '../lib/compare';
import type { MetricRow, ScoreRow } from '../lib/compare';
import { loadProfile, encodeProfile } from '../lib/profile';
import ProfilePanel from '../components/ProfilePanel';

const LOC_COLORS = ['text-accent', 'text-purple', 'text-amber', 'text-rose-400'];
const BAR_COLORS = ['bg-accent', 'bg-purple-dim', 'bg-amber-dim', 'bg-rose-400/60'];

function ValueBar({
    value,
    maxVal,
    colorClass,
    isBest,
}: {
    value: number | null;
    maxVal: number;
    colorClass: string;
    isBest: boolean;
}) {
    if (value === null || maxVal === 0)
        return <div className="h-2 rounded-full bg-surface/30 w-full" />;
    const pct = Math.max(8, (value / maxVal) * 100);
    return (
        <div className="h-2 rounded-full bg-surface/20 w-full overflow-hidden">
            <div
                className={`h-full rounded-full transition-all duration-500 ${colorClass} ${isBest ? 'opacity-100' : 'opacity-50'}`}
                style={{ width: `${pct}%` }}
            />
        </div>
    );
}

function MetricCard({
    metric,
    locNames,
    count,
}: {
    metric: MetricRow;
    locNames: string[];
    count: number;
}) {
    const maxRaw = Math.max(...metric.rawValues.filter((v): v is number => v !== null), 1);
    return (
        <div className="py-3 px-4 rounded-xl hover:bg-bg-elevated/50 transition-colors">
            <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-body text-text-muted">{metric.label}</span>
                {metric.unit && (
                    <span className="text-[10px] text-text-muted/60 font-body">{metric.unit}</span>
                )}
            </div>
            <div className="space-y-2">
                {metric.values.map((val, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <span className={`text-[10px] font-body w-16 truncate ${LOC_COLORS[i]}`}>
                            {locNames[i]}
                        </span>
                        <div className="flex-1 min-w-0">
                            <ValueBar
                                value={metric.rawValues[i]}
                                maxVal={maxRaw}
                                colorClass={BAR_COLORS[i]}
                                isBest={i === metric.bestIdx}
                            />
                        </div>
                        <span
                            className={`text-sm font-body font-medium tabular-nums text-right min-w-[60px] ${i === metric.bestIdx ? LOC_COLORS[i] + ' font-semibold' : 'text-text-secondary'}`}
                        >
                            {val}
                            {i === metric.bestIdx && count > 2 && (
                                <span className="ml-1 text-[9px]">★</span>
                            )}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ScoreCard({ score, locNames }: { score: ScoreRow; locNames: string[] }) {
    return (
        <div className="py-3 px-4 rounded-xl hover:bg-bg-elevated/50 transition-colors">
            <span className="text-xs font-body text-text-muted mb-2.5 block">{score.label}</span>
            <div className="space-y-2">
                {score.scores.map((s, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <span className={`text-[10px] font-body w-16 truncate ${LOC_COLORS[i]}`}>
                            {locNames[i]}
                        </span>
                        <div className="flex-1 flex gap-1 items-center">
                            {Array.from({ length: score.max }, (_, dot) => (
                                <div
                                    key={dot}
                                    className={`h-2.5 flex-1 rounded-sm transition-colors ${dot < s ? (i === score.bestIdx ? BAR_COLORS[i] : 'bg-surface-lighter') : 'bg-surface/20'}`}
                                />
                            ))}
                        </div>
                        <span
                            className={`text-sm font-body font-medium tabular-nums min-w-[40px] text-right ${i === score.bestIdx ? LOC_COLORS[i] + ' font-semibold' : 'text-text-secondary'}`}
                        >
                            {s}/{score.max}
                        </span>
                    </div>
                ))}
            </div>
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
                        <div key={county.id} className="glass-card p-4 relative overflow-hidden">
                            <div className={`absolute top-0 left-0 w-1 h-full ${BAR_COLORS[i]}`} />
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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-0">
                            {section.metrics.map((metric, i) => (
                                <MetricCard
                                    key={`m-${section.cat}-${i}`}
                                    metric={metric}
                                    locNames={locNames}
                                    count={counties.length}
                                />
                            ))}
                            {section.scores.map((score, i) => (
                                <ScoreCard
                                    key={`s-${section.cat}-${i}`}
                                    score={score}
                                    locNames={locNames}
                                />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}

export default ComparePage;
