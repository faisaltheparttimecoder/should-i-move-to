import { useState, useEffect } from 'react';
import type { UserProfile, LifeStage } from '../../data/schema';
import { loadProfile, saveProfile } from '../lib/profile';

interface ProfilePanelProps {
    onProfileChange: (profile: UserProfile) => void;
}

const pill = (active: boolean) =>
    `px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-200 ${
        active
            ? 'bg-accent text-bg shadow-[0_0_12px_rgba(110,231,183,0.2)]'
            : 'bg-surface/50 text-text-secondary hover:bg-surface hover:text-text border border-surface/60'
    }`;

function ProfilePanel({ onProfileChange }: ProfilePanelProps) {
    const [profile, setProfile] = useState<UserProfile>(loadProfile);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        saveProfile(profile);
        onProfileChange(profile);
    }, [profile, onProfileChange]);

    const update = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
        setProfile((prev) => ({ ...prev, [key]: value }));
    };

    const summary = [
        profile.lifeStage,
        profile.hasKids ? `${profile.kidsCount} kid${profile.kidsCount > 1 ? 's' : ''}` : null,
        profile.workPattern,
        profile.hasCar ? 'car' : null,
        profile.hasPets ? 'pets' : null,
    ]
        .filter(Boolean)
        .join(', ');

    return (
        <div className="relative">
            <button
                onClick={() => setOpen((o) => !o)}
                className="text-xs font-body px-4 py-2 rounded-full bg-bg-card border border-surface/50 text-text-secondary hover:text-accent hover:border-accent/30 transition-all"
            >
                {summary}
            </button>

            {open && (
                <>
                    <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
                    <div className="absolute top-full mt-2 right-0 z-40 glass-card glow-border p-5 w-80 space-y-5">
                        <h4 className="text-sm font-display text-accent">Your situation</h4>

                        <div>
                            <label className="block text-[11px] text-text-muted uppercase tracking-wider mb-2 font-body">
                                Life stage
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {(['single', 'couple', 'family', 'retiree'] as LifeStage[]).map(
                                    (h) => (
                                        <button
                                            key={h}
                                            onClick={() => update('lifeStage', h)}
                                            className={pill(profile.lifeStage === h)}
                                        >
                                            {h}
                                        </button>
                                    ),
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] text-text-muted uppercase tracking-wider mb-2 font-body">
                                Children
                            </label>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => {
                                        const c = Math.max(0, profile.kidsCount - 1);
                                        update('kidsCount', c);
                                        update('hasKids', c > 0);
                                    }}
                                    className="w-8 h-8 rounded-full bg-surface/50 text-text-secondary hover:bg-surface hover:text-text transition-colors text-sm"
                                >
                                    −
                                </button>
                                <span className="font-body font-medium text-text w-4 text-center">
                                    {profile.kidsCount}
                                </span>
                                <button
                                    onClick={() => {
                                        const c = Math.min(6, profile.kidsCount + 1);
                                        update('kidsCount', c);
                                        update('hasKids', true);
                                    }}
                                    className="w-8 h-8 rounded-full bg-surface/50 text-text-secondary hover:bg-surface hover:text-text transition-colors text-sm"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] text-text-muted uppercase tracking-wider mb-2 font-body">
                                Work pattern
                            </label>
                            <div className="flex gap-2">
                                {(['office', 'hybrid', 'remote'] as const).map((w) => (
                                    <button
                                        key={w}
                                        onClick={() => update('workPattern', w)}
                                        className={pill(profile.workPattern === w)}
                                    >
                                        {w}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <label className="flex items-center gap-2 cursor-pointer text-sm font-body text-text-secondary">
                                <input
                                    type="checkbox"
                                    checked={profile.hasCar}
                                    onChange={(e) => update('hasCar', e.target.checked)}
                                    className="accent-accent w-4 h-4"
                                />
                                Car
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer text-sm font-body text-text-secondary">
                                <input
                                    type="checkbox"
                                    checked={profile.hasPets}
                                    onChange={(e) => update('hasPets', e.target.checked)}
                                    className="accent-accent w-4 h-4"
                                />
                                Pets
                            </label>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default ProfilePanel;
