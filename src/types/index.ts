export type SaleStatus =
    | "SUBMITTED"
    | "POSITION_VERIFICATION"
    | "TRANSFERABILITY_REVIEW"
    | "GP_CONTACTED"
    | "ROFR_WINDOW"
    | "INDICATIVE_VALUATION_SHARED"
    | "INTEREST_COLLECTION"
    | "BUYER_SELECTED"
    | "TRANSFER_DOCS"
    | "COMPLETED";

export type AssetClass = "VC" | "PE" | "RE" | "CREDIT" | "OTHER";
export type SellPreference = "SELL_FAST" | "MAX_PRICE" | "NOT_SURE";
export type SellSize = "FULL" | "PARTIAL";

export type Sale = {
    id: string;
    fundName: string;
    gpName: string;
    assetClass: AssetClass;
    vintageYear?: number;

    commitmentAmount?: number;
    paidInCapital?: number;
    unfundedCommitment?: number;
    lastReportedNav?: number;
    lastStatementDate?: string;

    sellPreference?: SellPreference;
    sellSize?: SellSize;
    partialSellAmount?: number;

    status: SaleStatus;
    indicativeValuation?: { low: number; high: number };

    createdAt: string;
    lastUpdatedAt: string;
};

export type Task = {
    id: string;
    saleId: string;
    title: string;
    description: string;
    ctaLabel: string;
    status: "OPEN" | "DONE";
};

export type Offer = {
    id: string;
    saleId: string;
    amount: number;
    sizeType: "FULL" | "PARTIAL";
    note?: string;
    createdAt: string;
};

export type SaleUpdate = {
    id: string;
    saleId: string;
    timestamp: string;
    type: "STATUS_CHANGE" | "NOTE" | "DOC_REQUEST" | "GP_RESPONSE";
    title: string;
    message?: string;
};

export type Interest = {
    id: string;
    saleId: string;
    fundName: string;
    gpName: string;
    amount: number;
    status: "SUBMITTED" | "UNDER_REVIEW" | "ACCEPTED" | "DECLINED";
    submittedAt: string;
}
