export type Province = 'Leinster' | 'Munster' | 'Connacht' | 'Ulster';

// ── 1. Cost of Living ──
export interface CostOfLiving {
    avgHousePrice: number; // €
    avgRent1Bed: number; // €/mo
    avgRent3Bed: number; // €/mo
    utilities: number; // €/mo
    groceryIndex: number; // 100 = national avg
    childcareMonthlyCost: number; // €/mo
    transportMonthlyCost: number; // €/mo
    pintPrice: number; // €
    coffeePrice: number; // €
}

// ── 2. Safety ──
export interface Safety {
    crimeRatePer1000: number;
    violentCrimeRate: number;
    theftRate: number;
    nightSafetyScore: number; // 1-10
    womenSafetyScore: number; // 1-10
    overallScore: number; // 1-10
}

// ── 3. Economy & Income ──
export interface Economy {
    avgSalary: number; // €/yr
    medianHouseholdIncome: number; // €/yr
    avgMonthlyExpenses: number; // €/mo
    disposableIncomePct: number; // % of salary left after expenses
    unemploymentRate: number; // %
    economicGrowthRate: number; // %
}

// ── 4. Healthcare ──
export interface Healthcare {
    hospitals: number;
    gpPer10000: number;
    avgWaitWeeks: number;
    emergencyResponseMin: number;
    specialistAccess: 'good' | 'moderate' | 'limited';
    mentalHealthServices: number; // per 100k
    pharmacies: number;
    healthcareScore: number; // 1-10
}

// ── 5. Transport & Mobility ──
export interface Transport {
    publicTransportScore: number; // 1-10
    congestionIndex: number; // 1-100
    avgCommuteMins: number;
    walkabilityScore: number; // 1-10
    cyclingScore: number; // 1-10
    nearestAirportKm: number;
    busRoutes: number;
    trainStations: number;
}

// ── 6. Environment ──
export interface Environment {
    airQualityIndex: number; // lower = better
    greenSpacePct: number; // %
    noisePollutionScore: number; // 1-10, 10=quietest
    beaches: number;
    blueFlagBeaches: number;
    annualRainfallMm: number;
    avgSunshineHours: number;
    cleanlinessScore: number; // 1-10
}

// ── 7. Education ──
export interface Education {
    primarySchools: number;
    secondarySchools: number;
    thirdLevelInstitutions: number;
    schoolQualityScore: number; // 1-10
    studentTeacherRatio: number;
    specialNeedsSupport: 'excellent' | 'good' | 'moderate' | 'limited';
}

// ── 8. Child-Friendliness ──
export interface ChildFriendliness {
    playgrounds: number;
    libraries: number;
    sportsFacilities: number;
    swimmingPools: number;
    familyEventsPerYear: number;
    safeNeighbourhoodScore: number; // 1-10
    overallScore: number; // 1-10
}

// ── 9. Housing ──
export interface Housing {
    avgHomeSizeSqm: number;
    gardenPct: number; // % homes with garden
    newBuildRatePer1000: number;
    vacancyRate: number; // %
    housingScore: number; // 1-10
}

// ── 10. Community & Integration ──
export interface Community {
    diversityIndex: number; // 1-10
    communityGroups: number;
    volunteerRatePct: number; // %
    integrationScore: number; // 1-10
    socialCohesionScore: number; // 1-10
    religiousFreedomScore: number; // 1-10
    churches: number;
    mosques: number;
    otherWorshipSites: number;
}

// ── 11. Work-Life Balance ──
export interface WorkLifeBalance {
    avgWorkingHoursPerWeek: number;
    remoteWorkPct: number; // %
    avgCommuteStressMins: number;
    workLifeScore: number; // 1-10
}

// ── 12. Lifestyle & Entertainment ──
export interface Lifestyle {
    restaurants: number;
    cafes: number;
    pubs: number;
    nightclubs: number;
    cinemas: number;
    gyms: number;
    shoppingCentres: number;
    culturalEventsPerYear: number;
    nightlifeScore: number; // 1-10
    diningScore: number; // 1-10
    culturalScore: number; // 1-10
}

// ── 13. Social Scene ──
export interface SocialScene {
    meetupGroups: number;
    socialVibrancyScore: number; // 1-10
    medianAge: number;
    youngPopulationPct: number; // % aged 18-35
    datingScore: number; // 1-10
}

// ── 14. Job Market ──
export interface JobMarket {
    jobOpenings: number;
    techJobs: number;
    majorEmployers: string[];
    keyIndustries: string[];
    startupScore: number; // 1-10
    avgSalaryGrowthPct: number; // %
    coworkingSpaces: number;
}

// ── 15. Networking ──
export interface Networking {
    conferenceVenues: number;
    techMeetups: number;
    industryEventsPerYear: number;
    professionalOrgs: number;
    networkingScore: number; // 1-10
}

// ── 16. Emotional Wellbeing ──
export interface EmotionalWellbeing {
    paceOfLifeScore: number; // 1-10, 10=most relaxed
    lonelinessIndex: number; // 1-10, 10=least lonely
    mentalHealthSupportPer10k: number;
    communityBelongingScore: number; // 1-10
    overallStressScore: number; // 1-10, 10=least stressed
}

// ── 17. Future Stability ──
export interface FutureStability {
    economicOutlookScore: number; // 1-10
    climateRiskScore: number; // 1-10, 10=lowest risk
    housingMarketStability: number; // 1-10
    infrastructureInvestment: number; // 1-10
    futureScore: number; // 1-10
}

// ── County Data (main entity) ──
export interface CountyData {
    id: string;
    name: string;
    province: Province;
    isNorthernIreland: boolean;
    capital: string;
    population: number;
    areaKm2: number;
    tagline: string;
    lat: number;
    lng: number;
    costOfLiving: CostOfLiving;
    safety: Safety;
    economy: Economy;
    healthcare: Healthcare;
    transport: Transport;
    environment: Environment;
    education: Education;
    childFriendliness: ChildFriendliness;
    housing: Housing;
    community: Community;
    workLifeBalance: WorkLifeBalance;
    lifestyle: Lifestyle;
    socialScene: SocialScene;
    jobMarket: JobMarket;
    networking: Networking;
    emotionalWellbeing: EmotionalWellbeing;
    futureStability: FutureStability;
}

// ── User Profile ──
export type LifeStage = 'single' | 'couple' | 'family' | 'retiree';

export interface UserProfile {
    lifeStage: LifeStage;
    hasKids: boolean;
    kidsCount: number;
    workPattern: 'office' | 'hybrid' | 'remote';
    hasCar: boolean;
    hasPets: boolean;
    priorities: string[]; // top 3 picked from category keys
}

export const DEFAULT_PROFILE: UserProfile = {
    lifeStage: 'couple',
    hasKids: false,
    kidsCount: 0,
    workPattern: 'hybrid',
    hasCar: true,
    hasPets: false,
    priorities: [],
};
