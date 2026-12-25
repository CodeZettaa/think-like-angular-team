import { pattern, required, schema } from "@angular/forms/signals";


import type { Phone } from '../login.model'

export const phoneSchema = schema<Phone>(path => {
    required(path.number, {
        message: "Phone number is required"
    });
    pattern(path.number, /^[0-9]{11}$/, {
        message: "Phone number must contain 11 digits"
    })
})