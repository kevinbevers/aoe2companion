export interface ICivMatchup {
    civName: string;
    civ?: number;
    civImageUrl?: string;
    strongUnits?: number[];
    deathBall?: number[];
    UnitsAvailable?: number[];
    weakAgainstUnits?: number[];
    strengthsText?: string;
}

export const civList: ICivMatchup[] = [
    {
        civName: 'Armenians',
        strongUnits: [1795, 1802, 567, 359],
        weakAgainstUnits: [1753],
        strengthsText: 'Infantry, archers, monks, ships',
    },
    {
        civName: 'Aztecs',
    },
    {
        civName: 'Bengalis',
    },
    {
        civName: 'Berber',
    },
    {
        civName: 'Bohemians',
    },
    {
        civName: 'Britons',
    },
    {
        civName: 'Bulgarians',
    },
    {
        civName: 'Burgundians',
    },
    {
        civName: 'Burmese',
    },
    {
        civName: 'Byzantines',
    },
];

export function getCivMatchup(civName?: string): ICivMatchup | undefined {
    if (!civName) return undefined;
    return civList.find((c) => c.civName.toLowerCase() === civName.toLowerCase());
}
