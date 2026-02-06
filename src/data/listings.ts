export interface Listing {
    id: string;
    fundName: string;
    gpName: string;
    vintageYear: number;
    assetClass: string;
    metrics: {
        moic: number;
        dpi: number;
        rvpi: number;
        lastNav: number;
    };
    chartData: { date: string; nav: number }[];
    teaserDocs: { name: string; url: string }[];
    indicativeValuation?: { low: number; high: number };
}

export const LISTINGS: Listing[] = [
    {
        id: '1',
        fundName: 'Sequoia Capital Global Growth Fund III',
        gpName: 'Sequoia Capital',
        vintageYear: 2018,
        assetClass: 'VC',
        metrics: {
            moic: 2.4,
            dpi: 0.15,
            rvpi: 2.25,
            lastNav: 1250000,
        },
        chartData: [
            { date: '2019-Q1', nav: 0.95 },
            { date: '2019-Q3', nav: 1.05 },
            { date: '2020-Q1', nav: 1.2 },
            { date: '2020-Q3', nav: 1.4 },
            { date: '2021-Q1', nav: 1.8 },
            { date: '2021-Q3', nav: 2.1 },
            { date: '2022-Q1', nav: 2.3 },
            { date: '2022-Q3', nav: 2.25 },
            { date: '2023-Q1', nav: 2.4 },
        ],
        teaserDocs: [
            { name: 'Fund Overview (Teaser).pdf', url: '#' },
            { name: 'Q1 2023 Performance Summary.pdf', url: '#' },
        ],
        indicativeValuation: { low: 1100000, high: 1300000 },
    },
    {
        id: '2',
        fundName: 'Andreessen Horowitz Fund VI',
        gpName: 'a16z',
        vintageYear: 2019,
        assetClass: 'VC',
        metrics: {
            moic: 1.8,
            dpi: 0.0,
            rvpi: 1.8,
            lastNav: 850000,
        },
        chartData: [
            { date: '2020-Q1', nav: 1.0 },
            { date: '2020-Q3', nav: 1.1 },
            { date: '2021-Q1', nav: 1.3 },
            { date: '2021-Q3', nav: 1.6 },
            { date: '2022-Q1', nav: 1.7 },
            { date: '2022-Q3', nav: 1.75 },
            { date: '2023-Q1', nav: 1.8 },
        ],
        teaserDocs: [
            { name: 'Fund VI Teaser.pdf', url: '#' },
        ],
        indicativeValuation: { low: 750000, high: 820000 },
    },
    {
        id: '3',
        fundName: 'Lightspeed Venture Partners XIII',
        gpName: 'Lightspeed',
        vintageYear: 2020,
        assetClass: 'VC',
        metrics: {
            moic: 1.4,
            dpi: 0.05,
            rvpi: 1.35,
            lastNav: 500000,
        },
        chartData: [
            { date: '2021-Q1', nav: 1.0 },
            { date: '2021-Q3', nav: 1.1 },
            { date: '2022-Q1', nav: 1.25 },
            { date: '2022-Q3', nav: 1.3 },
            { date: '2023-Q1', nav: 1.4 },
        ],
        teaserDocs: [], // Available soon
        indicativeValuation: { low: 450000, high: 490000 },
    }
];
