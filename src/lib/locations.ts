import type { CountyData, Province } from '../../data/schema';
import { counties } from '../../data/counties';

export function getAllCounties(): CountyData[] {
    return counties;
}

export function getCountyById(id: string): CountyData | undefined {
    return counties.find((c) => c.id === id);
}

export function getCountiesByProvince(province: Province): CountyData[] {
    return counties.filter((c) => c.province === province);
}

export function getCountyOptions(): {
    id: string;
    name: string;
    province: Province;
}[] {
    return counties.map((c) => ({
        id: c.id,
        name: c.name,
        province: c.province,
    }));
}
