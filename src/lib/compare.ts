import type { CountyData, UserProfile } from '../../data/schema';

export type Category =
    | 'cost'
    | 'safety'
    | 'economy'
    | 'healthcare'
    | 'transport'
    | 'environment'
    | 'education'
    | 'childFriendliness'
    | 'housing'
    | 'community'
    | 'workLife'
    | 'lifestyle'
    | 'social'
    | 'jobMarket'
    | 'networking'
    | 'wellbeing'
    | 'future';

export interface MetricRow {
    label: string;
    category: Category;
    values: string[];
    rawValues: (number | null)[];
    bestIdx: number;
    worstIdx: number;
    unit?: string;
    lowerIsBetter: boolean;
}

export interface ScoreRow {
    label: string;
    category: Category;
    scores: number[];
    max: number;
    bestIdx: number;
}

export interface MultiComparisonResult {
    counties: CountyData[];
    profile: UserProfile;
    metrics: MetricRow[];
    scores: ScoreRow[];
}

export const CATEGORY_META: Record<Category, { title: string; icon: string }> = {
    cost: { title: 'Cost of Living', icon: '💶' },
    safety: { title: 'Safety', icon: '🛡️' },
    economy: { title: 'Income vs Expenses', icon: '💰' },
    healthcare: { title: 'Healthcare', icon: '🏥' },
    transport: { title: 'Transport & Mobility', icon: '🚗' },
    environment: { title: 'Environment & Air Quality', icon: '🏝️' },
    education: { title: 'Education', icon: '🎓' },
    childFriendliness: { title: 'Child-Friendliness', icon: '👨‍👩‍👧' },
    housing: { title: 'Housing', icon: '🏡' },
    community: { title: 'Community & Integration', icon: '🤝' },
    workLife: { title: 'Work-Life Balance', icon: '⚖️' },
    lifestyle: { title: 'Lifestyle & Entertainment', icon: '🎭' },
    social: { title: 'Social Scene', icon: '🎉' },
    jobMarket: { title: 'Job Market', icon: '💼' },
    networking: { title: 'Networking', icon: '🔗' },
    wellbeing: { title: 'Emotional Wellbeing', icon: '🧘' },
    future: { title: 'Future Stability', icon: '🔮' },
};

export const CATEGORY_ORDER: Category[] = [
    'cost',
    'safety',
    'economy',
    'healthcare',
    'transport',
    'environment',
    'education',
    'childFriendliness',
    'housing',
    'community',
    'workLife',
    'lifestyle',
    'social',
    'jobMarket',
    'networking',
    'wellbeing',
    'future',
];

const n = (v: number | null) => (v !== null ? `${v}` : '—');
const eur = (v: number | null) => (v !== null ? `€${v.toLocaleString('en-IE')}` : '—');
const pct = (v: number | null) => (v !== null ? `${v}%` : '—');

function bestOf(vals: (number | null)[], lower: boolean): number {
    let best = -1,
        bestVal: number | null = null;
    vals.forEach((v, i) => {
        if (v === null) return;
        if (bestVal === null || (lower ? v < bestVal : v > bestVal)) {
            best = i;
            bestVal = v;
        }
    });
    return best;
}

function worstOf(vals: (number | null)[], lower: boolean): number {
    return bestOf(vals, !lower);
}

function addM(
    arr: MetricRow[],
    label: string,
    cat: Category,
    C: CountyData[],
    extract: (c: CountyData) => number | null,
    format: (v: number | null) => string,
    lower: boolean,
    unit?: string,
) {
    const raw = C.map(extract);
    if (raw.every((v) => v === null)) return;
    arr.push({
        label,
        category: cat,
        values: raw.map(format),
        rawValues: raw,
        bestIdx: bestOf(raw, lower),
        worstIdx: worstOf(raw, lower),
        unit,
        lowerIsBetter: lower,
    });
}

function addS(
    arr: ScoreRow[],
    label: string,
    cat: Category,
    C: CountyData[],
    extract: (c: CountyData) => number,
    max = 10,
) {
    const scores = C.map(extract);
    arr.push({
        label,
        category: cat,
        scores,
        max,
        bestIdx: bestOf(scores, false),
    });
}

function addStr(
    arr: MetricRow[],
    label: string,
    cat: Category,
    C: CountyData[],
    extract: (c: CountyData) => string,
) {
    arr.push({
        label,
        category: cat,
        values: C.map(extract),
        rawValues: C.map(() => null),
        bestIdx: -1,
        worstIdx: -1,
        lowerIsBetter: false,
    });
}

export function compareMultiple(
    counties: CountyData[],
    profile: UserProfile,
): MultiComparisonResult {
    const m: MetricRow[] = [];
    const s: ScoreRow[] = [];
    const C = counties;

    // ── COST OF LIVING ──
    addM(m, 'Avg house price', 'cost', C, (c) => c.costOfLiving.avgHousePrice, eur, true);
    addM(
        m,
        'Rent (1-bed)',
        'cost',
        C,
        (c) => c.costOfLiving.avgRent1Bed,
        (v) => (v !== null ? `€${v}/mo` : '—'),
        true,
        '/mo',
    );
    addM(
        m,
        'Rent (3-bed)',
        'cost',
        C,
        (c) => c.costOfLiving.avgRent3Bed,
        (v) => (v !== null ? `€${v}/mo` : '—'),
        true,
        '/mo',
    );
    addM(
        m,
        'Utilities',
        'cost',
        C,
        (c) => c.costOfLiving.utilities,
        (v) => (v !== null ? `€${v}/mo` : '—'),
        true,
        '/mo',
    );
    addM(m, 'Groceries index', 'cost', C, (c) => c.costOfLiving.groceryIndex, n, true);
    if (profile.hasKids)
        addM(
            m,
            'Childcare',
            'cost',
            C,
            (c) => c.costOfLiving.childcareMonthlyCost,
            (v) => (v !== null ? `€${v}/mo` : '—'),
            true,
            '/mo',
        );
    addM(
        m,
        'Transport cost',
        'cost',
        C,
        (c) => c.costOfLiving.transportMonthlyCost,
        (v) => (v !== null ? `€${v}/mo` : '—'),
        true,
        '/mo',
    );
    addM(
        m,
        'Pint price',
        'cost',
        C,
        (c) => c.costOfLiving.pintPrice,
        (v) => (v !== null ? `€${v.toFixed(2)}` : '—'),
        true,
    );
    addM(
        m,
        'Coffee price',
        'cost',
        C,
        (c) => c.costOfLiving.coffeePrice,
        (v) => (v !== null ? `€${v.toFixed(2)}` : '—'),
        true,
    );

    // ── SAFETY ──
    addM(m, 'Crime rate /1k', 'safety', C, (c) => c.safety.crimeRatePer1000, n, true);
    addM(m, 'Violent crime rate', 'safety', C, (c) => c.safety.violentCrimeRate, n, true);
    addM(m, 'Theft rate', 'safety', C, (c) => c.safety.theftRate, n, true);
    addS(s, 'Night safety', 'safety', C, (c) => c.safety.nightSafetyScore);
    addS(s, "Women's safety", 'safety', C, (c) => c.safety.womenSafetyScore);
    addS(s, 'Overall safety', 'safety', C, (c) => c.safety.overallScore);

    // ── ECONOMY ──
    addM(m, 'Avg salary', 'economy', C, (c) => c.economy.avgSalary, eur, false, '/yr');
    addM(
        m,
        'Median household income',
        'economy',
        C,
        (c) => c.economy.medianHouseholdIncome,
        eur,
        false,
        '/yr',
    );
    addM(
        m,
        'Monthly expenses',
        'economy',
        C,
        (c) => c.economy.avgMonthlyExpenses,
        (v) => (v !== null ? `€${v.toLocaleString()}/mo` : '—'),
        true,
    );
    addM(m, 'Disposable income', 'economy', C, (c) => c.economy.disposableIncomePct, pct, false);
    addM(m, 'Unemployment', 'economy', C, (c) => c.economy.unemploymentRate, pct, true);

    // ── HEALTHCARE ──
    addM(m, 'Hospitals', 'healthcare', C, (c) => c.healthcare.hospitals, n, false);
    addM(m, 'GPs per 10k', 'healthcare', C, (c) => c.healthcare.gpPer10000, n, false);
    addM(
        m,
        'Wait time',
        'healthcare',
        C,
        (c) => c.healthcare.avgWaitWeeks,
        (v) => (v !== null ? `${v} wks` : '—'),
        true,
    );
    addM(
        m,
        'Emergency response',
        'healthcare',
        C,
        (c) => c.healthcare.emergencyResponseMin,
        (v) => (v !== null ? `${v} min` : '—'),
        true,
    );
    addStr(m, 'Specialist access', 'healthcare', C, (c) => c.healthcare.specialistAccess);
    addM(
        m,
        'Mental health services /100k',
        'healthcare',
        C,
        (c) => c.healthcare.mentalHealthServices,
        n,
        false,
    );
    addM(m, 'Pharmacies', 'healthcare', C, (c) => c.healthcare.pharmacies, n, false);
    addS(s, 'Healthcare score', 'healthcare', C, (c) => c.healthcare.healthcareScore);

    // ── TRANSPORT ──
    addM(
        m,
        'Avg commute',
        'transport',
        C,
        (c) => c.transport.avgCommuteMins,
        (v) => (v !== null ? `${v} min` : '—'),
        true,
    );
    addM(m, 'Congestion', 'transport', C, (c) => c.transport.congestionIndex, n, true);
    addM(m, 'Bus routes', 'transport', C, (c) => c.transport.busRoutes, n, false);
    addM(m, 'Train stations', 'transport', C, (c) => c.transport.trainStations, n, false);
    addM(
        m,
        'Airport distance',
        'transport',
        C,
        (c) => c.transport.nearestAirportKm,
        (v) => (v !== null ? `${v} km` : '—'),
        true,
    );
    addS(s, 'Public transport', 'transport', C, (c) => c.transport.publicTransportScore);
    addS(s, 'Walkability', 'transport', C, (c) => c.transport.walkabilityScore);
    addS(s, 'Cycling', 'transport', C, (c) => c.transport.cyclingScore);

    // ── ENVIRONMENT ──
    addM(m, 'Air quality index', 'environment', C, (c) => c.environment.airQualityIndex, n, true);
    addM(m, 'Green space', 'environment', C, (c) => c.environment.greenSpacePct, pct, false);
    addM(m, 'Beaches', 'environment', C, (c) => c.environment.beaches, n, false);
    addM(m, 'Blue flag beaches', 'environment', C, (c) => c.environment.blueFlagBeaches, n, false);
    addM(
        m,
        'Annual rainfall',
        'environment',
        C,
        (c) => c.environment.annualRainfallMm,
        (v) => (v !== null ? `${v} mm` : '—'),
        true,
    );
    addM(m, 'Sunshine hours', 'environment', C, (c) => c.environment.avgSunshineHours, n, false);
    addS(s, 'Noise (quietness)', 'environment', C, (c) => c.environment.noisePollutionScore);
    addS(s, 'Cleanliness', 'environment', C, (c) => c.environment.cleanlinessScore);

    // ── EDUCATION ──
    if (profile.hasKids || profile.lifeStage === 'family') {
        addM(m, 'Primary schools', 'education', C, (c) => c.education.primarySchools, n, false);
        addM(m, 'Secondary schools', 'education', C, (c) => c.education.secondarySchools, n, false);
        addM(
            m,
            'Third-level institutions',
            'education',
            C,
            (c) => c.education.thirdLevelInstitutions,
            n,
            false,
        );
        addM(
            m,
            'Student-teacher ratio',
            'education',
            C,
            (c) => c.education.studentTeacherRatio,
            (v) => (v !== null ? `${v}:1` : '—'),
            true,
        );
        addStr(m, 'Special needs support', 'education', C, (c) => c.education.specialNeedsSupport);
        addS(s, 'School quality', 'education', C, (c) => c.education.schoolQualityScore);
    }

    // ── CHILD-FRIENDLINESS ──
    if (profile.hasKids || profile.lifeStage === 'family') {
        addM(
            m,
            'Playgrounds',
            'childFriendliness',
            C,
            (c) => c.childFriendliness.playgrounds,
            n,
            false,
        );
        addM(
            m,
            'Libraries',
            'childFriendliness',
            C,
            (c) => c.childFriendliness.libraries,
            n,
            false,
        );
        addM(
            m,
            'Sports facilities',
            'childFriendliness',
            C,
            (c) => c.childFriendliness.sportsFacilities,
            n,
            false,
        );
        addM(
            m,
            'Swimming pools',
            'childFriendliness',
            C,
            (c) => c.childFriendliness.swimmingPools,
            n,
            false,
        );
        addM(
            m,
            'Family events / year',
            'childFriendliness',
            C,
            (c) => c.childFriendliness.familyEventsPerYear,
            n,
            false,
        );
        addS(
            s,
            'Safe neighbourhoods',
            'childFriendliness',
            C,
            (c) => c.childFriendliness.safeNeighbourhoodScore,
        );
        addS(
            s,
            'Overall child score',
            'childFriendliness',
            C,
            (c) => c.childFriendliness.overallScore,
        );
    }

    // ── HOUSING ──
    addM(
        m,
        'Avg home size',
        'housing',
        C,
        (c) => c.housing.avgHomeSizeSqm,
        (v) => (v !== null ? `${v} m²` : '—'),
        false,
    );
    addM(m, 'Homes with garden', 'housing', C, (c) => c.housing.gardenPct, pct, false);
    addM(m, 'New builds /1k', 'housing', C, (c) => c.housing.newBuildRatePer1000, n, false);
    addM(m, 'Vacancy rate', 'housing', C, (c) => c.housing.vacancyRate, pct, false);
    addS(s, 'Housing score', 'housing', C, (c) => c.housing.housingScore);

    // ── COMMUNITY ──
    addM(m, 'Community groups', 'community', C, (c) => c.community.communityGroups, n, false);
    addM(m, 'Volunteer rate', 'community', C, (c) => c.community.volunteerRatePct, pct, false);
    addM(m, 'Churches', 'community', C, (c) => c.community.churches, n, false);
    addM(m, 'Mosques', 'community', C, (c) => c.community.mosques, n, false);
    addS(s, 'Diversity', 'community', C, (c) => c.community.diversityIndex);
    addS(s, 'Integration', 'community', C, (c) => c.community.integrationScore);
    addS(s, 'Social cohesion', 'community', C, (c) => c.community.socialCohesionScore);
    addS(s, 'Religious freedom', 'community', C, (c) => c.community.religiousFreedomScore);

    // ── WORK-LIFE BALANCE ──
    if (profile.workPattern !== 'remote' || profile.lifeStage !== 'retiree') {
        addM(
            m,
            'Avg work hours/wk',
            'workLife',
            C,
            (c) => c.workLifeBalance.avgWorkingHoursPerWeek,
            n,
            true,
        );
        addM(m, 'Remote work %', 'workLife', C, (c) => c.workLifeBalance.remoteWorkPct, pct, false);
        addM(
            m,
            'Commute stress',
            'workLife',
            C,
            (c) => c.workLifeBalance.avgCommuteStressMins,
            (v) => (v !== null ? `${v} min` : '—'),
            true,
        );
        addS(s, 'Work-life score', 'workLife', C, (c) => c.workLifeBalance.workLifeScore);
    }

    // ── LIFESTYLE ──
    addM(m, 'Restaurants', 'lifestyle', C, (c) => c.lifestyle.restaurants, n, false);
    addM(m, 'Cafes', 'lifestyle', C, (c) => c.lifestyle.cafes, n, false);
    addM(m, 'Pubs', 'lifestyle', C, (c) => c.lifestyle.pubs, n, false);
    addM(m, 'Nightclubs', 'lifestyle', C, (c) => c.lifestyle.nightclubs, n, false);
    addM(m, 'Gyms', 'lifestyle', C, (c) => c.lifestyle.gyms, n, false);
    addM(
        m,
        'Cultural events / yr',
        'lifestyle',
        C,
        (c) => c.lifestyle.culturalEventsPerYear,
        n,
        false,
    );
    addS(s, 'Nightlife', 'lifestyle', C, (c) => c.lifestyle.nightlifeScore);
    addS(s, 'Dining', 'lifestyle', C, (c) => c.lifestyle.diningScore);
    addS(s, 'Cultural scene', 'lifestyle', C, (c) => c.lifestyle.culturalScore);

    // ── SOCIAL SCENE ──
    if (profile.lifeStage === 'single' || profile.lifeStage === 'couple') {
        addM(m, 'Meetup groups', 'social', C, (c) => c.socialScene.meetupGroups, n, false);
        addM(m, 'Median age', 'social', C, (c) => c.socialScene.medianAge, n, false);
        addM(
            m,
            'Young population (18-35)',
            'social',
            C,
            (c) => c.socialScene.youngPopulationPct,
            pct,
            false,
        );
        addS(s, 'Social vibrancy', 'social', C, (c) => c.socialScene.socialVibrancyScore);
        addS(s, 'Dating scene', 'social', C, (c) => c.socialScene.datingScore);
    }

    // ── JOB MARKET ──
    addM(
        m,
        'Job openings',
        'jobMarket',
        C,
        (c) => c.jobMarket.jobOpenings,
        (v) => (v !== null ? v.toLocaleString() : '—'),
        false,
    );
    addM(
        m,
        'Tech jobs',
        'jobMarket',
        C,
        (c) => c.jobMarket.techJobs,
        (v) => (v !== null ? v.toLocaleString() : '—'),
        false,
    );
    addM(m, 'Salary growth', 'jobMarket', C, (c) => c.jobMarket.avgSalaryGrowthPct, pct, false);
    addM(m, 'Coworking spaces', 'jobMarket', C, (c) => c.jobMarket.coworkingSpaces, n, false);
    addS(s, 'Startup scene', 'jobMarket', C, (c) => c.jobMarket.startupScore);

    // ── NETWORKING ──
    if (profile.lifeStage !== 'retiree') {
        addM(
            m,
            'Conference venues',
            'networking',
            C,
            (c) => c.networking.conferenceVenues,
            n,
            false,
        );
        addM(m, 'Tech meetups', 'networking', C, (c) => c.networking.techMeetups, n, false);
        addM(
            m,
            'Industry events / yr',
            'networking',
            C,
            (c) => c.networking.industryEventsPerYear,
            n,
            false,
        );
        addS(s, 'Networking score', 'networking', C, (c) => c.networking.networkingScore);
    }

    // ── EMOTIONAL WELLBEING ──
    addS(s, 'Pace of life (relaxed)', 'wellbeing', C, (c) => c.emotionalWellbeing.paceOfLifeScore);
    addS(s, 'Low loneliness', 'wellbeing', C, (c) => c.emotionalWellbeing.lonelinessIndex);
    addM(
        m,
        'Mental health support /10k',
        'wellbeing',
        C,
        (c) => c.emotionalWellbeing.mentalHealthSupportPer10k,
        n,
        false,
    );
    addS(
        s,
        'Community belonging',
        'wellbeing',
        C,
        (c) => c.emotionalWellbeing.communityBelongingScore,
    );
    addS(s, 'Low stress', 'wellbeing', C, (c) => c.emotionalWellbeing.overallStressScore);

    // ── FUTURE STABILITY ──
    addS(s, 'Economic outlook', 'future', C, (c) => c.futureStability.economicOutlookScore);
    addS(s, 'Climate risk (low)', 'future', C, (c) => c.futureStability.climateRiskScore);
    addS(
        s,
        'Housing market stability',
        'future',
        C,
        (c) => c.futureStability.housingMarketStability,
    );
    addS(
        s,
        'Infrastructure investment',
        'future',
        C,
        (c) => c.futureStability.infrastructureInvestment,
    );
    addS(s, 'Future score', 'future', C, (c) => c.futureStability.futureScore);

    return { counties, profile, metrics: m, scores: s };
}
