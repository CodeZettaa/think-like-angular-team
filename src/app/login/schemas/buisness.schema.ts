import { minLength, required, schema } from "@angular/forms/signals";




export const businessSchema = schema<string>(path => {
    required(path, {
        message: "Company name is required"
    });
    minLength(path, 3, {
        message: "Company name is too short"
    })
})