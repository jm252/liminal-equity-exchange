import { z } from 'zod';

export const sellIntakeSchema = z.object({
    // Step 0: Expectations
    expectationsConfirmed: z.literal(true, {
        message: "You must acknowledge the terms to proceed.",
    }),

    // Step 1: Fund Info
    fundName: z.string().min(1, "Fund name is required"),
    gpName: z.string().min(1, "GP name is required"),
    assetClass: z.enum(["VC", "PE", "RE", "CREDIT", "OTHER"], {
        message: "Please select an asset class",
    }),
    vintageYear: z.number().min(1900).max(new Date().getFullYear() + 1).optional(),

    // Step 2: Position Info (Optional)
    commitmentAmount: z.number().optional(),
    paidInCapital: z.number().optional(),
    unfundedCommitment: z.number().optional(),
    lastReportedNav: z.number().optional(),
    lastStatementDate: z.string().optional(),

    // Step 3: Documents (Handled separately via specific upload state usually, but part of flow)
    // For MVP form validation, we can just track if they skipped or uploaded. 
    // We'll keep it loose here.

    // Step 4: Preferences
    sellPreference: z.enum(["SELL_FAST", "MAX_PRICE", "NOT_SURE"]),
    sellSize: z.enum(["FULL", "PARTIAL"]),
    partialSellAmount: z.number().optional(), // Required if sellSize is PARTIAL
    pricePreferenceType: z.enum(["RECOMMENDED", "CUSTOM"]),
    customPriceTarget: z.number().optional(),

    // Step 5: Review
    authorizedToSell: z.literal(true, {
        message: "Authorization is required",
    }),
    permissionToContactGP: z.literal(true, {
        message: "Permission is required",
    }),
});

export type SellIntakeFormData = z.infer<typeof sellIntakeSchema>;

export const defaultValues: Partial<SellIntakeFormData> = {
    assetClass: 'VC',
    sellPreference: 'NOT_SURE',
    sellSize: 'FULL',
    pricePreferenceType: 'RECOMMENDED',
};
