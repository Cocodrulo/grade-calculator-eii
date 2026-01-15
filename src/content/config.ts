import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Define a recursive schema for sub-components using z.lazy()
const subComponentSchema: any = z.lazy(() =>
    z.object({
        name: z.string(),
        weight: z.number().min(0).max(1).optional(),
        percentage: z.number().min(0).max(100).optional(),
        minimum: z.number().min(0).max(10).optional(),
        optional: z.boolean().optional(),
        ifFailed: z.string().optional(),
        meanType: z
            .enum(["arithmetic", "geometric", "weighted", "minimum", "maximum"])
            .optional(),
        subComponents: z.array(subComponentSchema).optional(),
        description: z.string().optional(),
    }),
);

const subjectsCollection = defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/subjects" }),
    schema: z.object({
        name: z.string(),
        code: z.string(),
        year: z.number().min(1).max(4),
        semester: z.number().min(1).max(3),
        credits: z.number(),
        teachingGuide: z.string().url().optional(),
        tags: z.array(z.string()).default([]),
        // Multi-convocatoria grade calculation system
        gradeCalculation: z.object({
            // Convocatoria Ordinaria
            ordinaria: z.object({
                available: z.boolean().default(true),
                components: z.array(
                    z.object({
                        name: z.string(),
                        code: z.string().optional(),
                        percentage: z.number().min(0).max(100),
                        minimum: z.number().min(0).max(10).optional(),
                        optional: z.boolean().optional(),
                        ifFailed: z.string().optional(),
                        meanType: z
                            .enum([
                                "arithmetic",
                                "geometric",
                                "weighted",
                                "minimum",
                                "maximum",
                            ])
                            .optional(),
                        subComponents: z.array(subComponentSchema).optional(),
                        description: z.string().optional(),
                    }),
                ),
                passingGrade: z.number().min(0).max(10).default(5),
                formula: z.string().optional(),
                requirements: z.array(z.string()).optional(),
                description: z.string().optional(),
                specialConditions: z
                    .array(
                        z.object({
                            condition: z.string(),
                            formula: z.string(),
                        }),
                    )
                    .optional(),
            }),
            // Convocatoria Extraordinaria
            extraordinaria: z.object({
                available: z.boolean().default(true),
                components: z.array(
                    z.object({
                        name: z.string(),
                        code: z.string().optional(),
                        percentage: z.number().min(0).max(100),
                        minimum: z.number().min(0).max(10).optional(),
                        optional: z.boolean().optional(),
                        ifFailed: z.string().optional(),
                        meanType: z
                            .enum([
                                "arithmetic",
                                "geometric",
                                "weighted",
                                "minimum",
                                "maximum",
                            ])
                            .optional(),
                        subComponents: z.array(subComponentSchema).optional(),
                        description: z.string().optional(),
                    }),
                ),
                passingGrade: z.number().min(0).max(10).default(5),
                formula: z.string().optional(),
                requirements: z.array(z.string()).optional(),
                description: z.string().optional(),
                specialConditions: z
                    .array(
                        z.object({
                            condition: z.string(),
                            formula: z.string(),
                        }),
                    )
                    .optional(),
            }),
            // Convocatoria Especial
            especial: z.object({
                available: z.boolean().default(true),
                components: z.array(
                    z.object({
                        name: z.string(),
                        code: z.string().optional(),
                        percentage: z.number().min(0).max(100),
                        minimum: z.number().min(0).max(10).optional(),
                        optional: z.boolean().optional(),
                        ifFailed: z.string().optional(),
                        meanType: z
                            .enum([
                                "arithmetic",
                                "geometric",
                                "weighted",
                                "minimum",
                                "maximum",
                            ])
                            .optional(),
                        subComponents: z
                            .array(
                                z.object({
                                    name: z.string(),
                                    weight: z.number().min(0).max(1).optional(),
                                    percentage: z
                                        .number()
                                        .min(0)
                                        .max(100)
                                        .optional(),
                                    minimum: z
                                        .number()
                                        .min(0)
                                        .max(10)
                                        .optional(),
                                    optional: z.boolean().optional(),
                                    ifFailed: z.string().optional(),
                                    description: z.string().optional(),
                                }),
                            )
                            .optional(),
                        description: z.string().optional(),
                    }),
                ),
                passingGrade: z.number().min(0).max(10).default(5),
                formula: z.string().optional(),
                requirements: z.array(z.string()).optional(),
                description: z.string().optional(),
                specialConditions: z
                    .array(
                        z.object({
                            condition: z.string(),
                            formula: z.string(),
                        }),
                    )
                    .optional(),
            }),
        }),
    }),
});

export const collections = {
    subjects: subjectsCollection,
};
