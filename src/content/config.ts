import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const subjectsCollection = defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/subjects" }),
    schema: z.object({
        name: z.string(),
        code: z.string(),
        year: z.number().min(1).max(4),
        semester: z.number().min(1).max(2),
        credits: z.number(),
        teachingGuide: z.string().url().optional(),
        tags: z.array(z.string()).default([]),
        // Sistema de cálculo flexible para cada asignatura
        gradeCalculation: z.object({
            // Componentes de la nota con sus ponderaciones
            components: z.array(
                z.object({
                    name: z.string(),
                    percentage: z.number().min(0).max(100),
                    minimum: z.number().min(0).max(10).optional(), // Nota mínima requerida
                })
            ),
            // Requisitos adicionales
            passingGrade: z.number().min(0).max(10).default(5),
            description: z.string().optional(),
        }),
    }),
});

export const collections = {
    subjects: subjectsCollection,
};
