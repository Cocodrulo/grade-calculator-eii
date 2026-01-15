/**
 * Type definitions for the multi-convocatoria grading system
 */

/**
 * Type of mean used to calculate component grades
 */
export type MeanType =
    | "arithmetic"
    | "geometric"
    | "weighted"
    | "minimum"
    | "maximum";

/**
 * Type of exam session
 */
export type ConvocatoriaType = "ordinaria" | "extraordinaria" | "especial";

/**
 * Sub-component of an evaluation component
 * Used for components that are made up of multiple parts
 * e.g., "Práctica" with multiple lab assignments
 * Now supports recursive nesting - subComponents can have their own subComponents
 */
export interface SubComponent {
    name: string;
    weight?: number; // For weighted mean (0-1), sum should be 1
    percentage?: number; // For percentage-based sub-components
    minimum?: number; // Minimum grade required (0-10)
    optional?: boolean; // If true, this component is not required to be filled
    ifFailed?: string; // Formula to apply if any subcomponent fails, e.g. "min(4, grade)"
    meanType?: MeanType; // How to combine nested sub-components
    subComponents?: SubComponent[]; // Recursive: subComponents can have their own subComponents
    description?: string;
}

/**
 * Main evaluation component
 * Can contain sub-components with their own calculation method
 */
export interface EvaluationComponent {
    name: string;
    code?: string; // Short code like "FE1", "T", "P"
    percentage: number; // Weight in final grade (0-100)
    minimum?: number; // Minimum grade required to pass (0-10)
    optional?: boolean; // If true, this component is not required to be filled
    ifFailed?: string; // Formula to apply if any subcomponent fails, e.g. "min(4, grade)"
    meanType?: MeanType; // How to combine sub-components
    subComponents?: SubComponent[];
    description?: string;
}

/**
 * Grading configuration for a specific convocatoria
 */
export interface ConvocatoriaGrading {
    available: boolean; // Whether this convocatoria exists for the subject
    components: EvaluationComponent[];
    passingGrade: number; // Overall minimum grade to pass (typically 5)
    formula?: string; // Custom formula if not standard weighted sum
    requirements?: string[]; // Additional textual requirements
    description?: string;
    specialConditions?: {
        // For conditional formulas like "if exam < 5, grade = min(4, calculated)"
        condition: string;
        formula: string;
    }[];
}

/**
 * Complete grade calculation configuration for a subject
 */
export interface GradeCalculation {
    ordinaria: ConvocatoriaGrading;
    extraordinaria: ConvocatoriaGrading;
    especial: ConvocatoriaGrading;
}

/**
 * Input values for grade calculation
 */
export interface GradeInput {
    componentCode: string;
    subComponentIndex?: number;
    value: number;
}

/**
 * Result of a grade calculation
 */
export interface GradeResult {
    finalGrade: number;
    passed: boolean;
    componentResults: Array<{
        name: string;
        value: number;
        passed: boolean;
        minimumRequired?: number;
    }>;
    appliedFormula: string;
    warnings?: string[]; // e.g., "Minimum not met in Práctica"
}
