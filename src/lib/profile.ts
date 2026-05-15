import type { UserProfile } from '../../data/schema';
import { DEFAULT_PROFILE } from '../../data/schema';

const STORAGE_KEY = 'shouldimoveto-profile-v2';

export function loadProfile(): UserProfile {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return { ...DEFAULT_PROFILE };
        const parsed = JSON.parse(raw) as Partial<UserProfile>;
        return { ...DEFAULT_PROFILE, ...parsed };
    } catch {
        return { ...DEFAULT_PROFILE };
    }
}

export function saveProfile(profile: UserProfile): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function encodeProfile(profile: UserProfile): string {
    const parts = [
        profile.lifeStage,
        profile.hasKids ? `${profile.kidsCount}kids` : '0kids',
        profile.workPattern,
        profile.hasCar ? 'car' : 'nocar',
        profile.hasPets ? 'pets' : 'nopets',
    ];
    return parts.join('-');
}

export function decodeProfile(token: string): UserProfile {
    const parts = token.split('-');
    if (parts.length < 5) return { ...DEFAULT_PROFILE };

    const lifeStage = (
        ['single', 'couple', 'family', 'retiree'].includes(parts[0]) ? parts[0] : 'couple'
    ) as UserProfile['lifeStage'];

    const kidsMatch = parts[1].match(/^(\d+)kids$/);
    const kidsCount = kidsMatch ? parseInt(kidsMatch[1], 10) : 0;

    const workPattern = (
        ['office', 'hybrid', 'remote'].includes(parts[2]) ? parts[2] : 'hybrid'
    ) as UserProfile['workPattern'];

    const hasCar = parts[3] !== 'nocar';
    const hasPets = parts[4] === 'pets';

    return {
        lifeStage,
        hasKids: kidsCount > 0,
        kidsCount,
        workPattern,
        hasCar,
        hasPets,
        priorities: [],
    };
}
