import { z } from 'zod';

const optionalNumber = z.preprocess(
    (val) => (val === "" || val === null || val === undefined) ? undefined : Number(val),
    z.number().optional()
);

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
    vintageYear: optionalNumber.refine((val) => !val || val >= 1900, {
        message: "Year must be 1900 or later"
    }).refine((val) => !val || val <= new Date().getFullYear() + 1, {
        message: "Future year invalid"
    }),

    // Step 2: Position Info (Optional)
    commitmentAmount: optionalNumber,
    paidInCapital: optionalNumber,
    unfundedCommitment: optionalNumber,
    lastReportedNav: optionalNumber,
    lastStatementDate: z.string().optional(),

    // Step 3: Documents
    // Step 4: Preferences
    sellPreference: z.enum(["SELL_FAST", "MAX_PRICE", "NOT_SURE"]),
    sellSize: z.enum(["FULL", "PARTIAL"]),
    partialSellAmount: optionalNumber,
    pricePreferenceType: z.enum(["RECOMMENDED", "CUSTOM"]),
    customPriceTarget: optionalNumber,

    // Step 5: Review
    authorizedToSell: z.literal(true, {
        message: "Authorization is required",
    }),
    permissionToContactGP: z.literal(true, {
        message: "Permission is required",
    }),
}).superRefine((data, ctx) => {
    if (data.sellSize === 'PARTIAL' && !data.partialSellAmount) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Amount is required for partial sale",
            path: ["partialSellAmount"],
        });
    }
    if (data.pricePreferenceType === 'CUSTOM' && !data.customPriceTarget) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Target price is required",
            path: ["customPriceTarget"],
        });
    }
});

export type SellIntakeFormData = z.infer<typeof sellIntakeSchema>;

export const defaultValues: Partial<SellIntakeFormData> = {
    assetClass: 'VC',
    sellPreference: 'NOT_SURE',
    sellSize: 'FULL',
    pricePreferenceType: 'RECOMMENDED',
};
