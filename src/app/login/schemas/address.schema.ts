import { required, schema } from "@angular/forms/signals";

import type { Address } from '../login.model';


export const addressSchema = schema<Address>(path => {
    required(path.city, {
        message: 'City is required'
    });
    required(path.street, {
        message: "Street is required"
    })
})