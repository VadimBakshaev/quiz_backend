export type FormFieldType = {
    name: string,
    element: HTMLInputElement | null,
    regex: RegExp,
    valid: boolean
}