export interface NormalizedVoter {
    name: string;
    marathiName?: string;
    ward?: number;
    srNo?: number;
    gender?: string;
    age?: number;
    epicNo?: string;
    details?: string;
    acNumber?: number;
    partNumber?: number;
    serialNoInPart?: number;
    boothNumber?: number;
    boothName?: string;
    boothAddress?: string;
    firstName?: string;
    middleName?: string;
    lastName?: string;
    raw?: any;
}

const genderMap: Record<string, string> = {
    M: 'पुरुष',
    F: 'महिला',
    Male: 'पुरुष',
    Female: 'महिला'
};

function toNumber(v: any): number | undefined {
    if (v == null) return undefined;
    const s = String(v).trim();
    if (s === '') return undefined;
    const n = parseFloat(s);
    if (isNaN(n)) return undefined;
    return Math.trunc(n);
}

export function normalizeBackendVoter(raw: any): NormalizedVoter {
    // If already normalized (has epicNo or numeric srNo), return as-is
    if (raw && (raw.epicNo || raw.srNo || raw.raw === undefined && raw.name && raw.epicNo)) {
        return raw as NormalizedVoter;
    }
    const nameFromParts = [raw.FirstName, raw.MiddleName, raw.LastName].filter(Boolean).join(' ');
    const name = String(raw['Voter Name'] || nameFromParts || '').trim();

    return {
        name,
        marathiName: raw['Marathi Name'] ? String(raw['Marathi Name']).trim() : undefined,
        ward: toNumber(raw['SR.No Boothwise']),
        srNo: toNumber(raw['SR.No']),
        gender: genderMap[String(raw['Gender'] || '')] ?? (raw['Gender'] ? String(raw['Gender']).trim() : undefined),
        age: toNumber(raw['Age']),
        epicNo: raw['Epic No.'] ? String(raw['Epic No.']).trim() : undefined,
        details: raw['Details'] ? String(raw['Details']).trim() : undefined,
        acNumber: toNumber(raw['AC Number']),
        partNumber: toNumber(raw['Part Number']),
        serialNoInPart: toNumber(raw['Serial No In Part']),
        boothNumber: toNumber(raw['Booth. Number']),
        boothName: raw['Booth. Name'] ? String(raw['Booth. Name']).trim() : undefined,
        boothAddress: raw['Booth Adress'] ? String(raw['Booth Adress']).trim() : undefined,
        firstName: raw.FirstName ? String(raw.FirstName).trim() : undefined,
        middleName: raw.MiddleName ? String(raw.MiddleName).trim() : undefined,
        lastName: raw.LastName ? String(raw.LastName).trim() : undefined
    };
}
