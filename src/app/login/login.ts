
import { JsonPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { apply, applyEach, applyWhen, applyWhenValue, debounce, disabled, email, form, FormField, FormRoot, hidden, minLength, pattern, required, submit, validate, validateHttp } from '@angular/forms/signals';
import { LoginModel, Phone } from './login.model';
import { addressSchema } from './schemas/address.schema';
import { phoneSchema } from './schemas/phone.schema';
import { businessSchema } from './schemas/buisness.schema';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login',
  imports: [FormField, JsonPipe, FormRoot],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private http = inject(HttpClient)
  private createInitialModel(): LoginModel {
    return {
      email: '',
      password: '',
      confirmPassword: '',
      accountType: 'personal',
      companyName: '',
      address: {
        city: '',
        street: ''
      },
      phones: [
        {
          id: 1,
          number: ''
        }
      ]
    }
  }
  loginModel = signal<LoginModel>(this.createInitialModel())

  registerationSuccess = signal(false)


  loginForm = form(this.loginModel, path => {
    required(path.email, {
      message: "Email is required"
    }),
      email(path.email, {
        message: 'Enter a valid email address'
      }),
      debounce(path.email, 500);
    validateHttp(path.email, {
      request: ({ value }) => `http://localhost:3000/api/users/check-email?email=${encodeURIComponent(value())}`,
      onSuccess: (response: { data: { available: boolean } }) => {
        return response.data.available ? null : { kind: "emailTaken", message: 'this email already regsiter' }
      },
      onError: () => ({ kind: "serverError", message: 'Could not verfiy this email' })
    })
    required(path.password, {
      message: "Password is required"
    }),
      minLength(path.password, 8, {
        message: "Password must contain at least 8 char"
      });

    validate(path.password, ({ value }) => {
      const password = value();
      if (!password) {
        return null
      }
      const hasNumber = /\d/.test(password);
      if (!hasNumber) {
        return {
          kind: 'missingNumber',
          message: 'Password must contaion a number'
        }
      }
      return null
    });
    required(path.confirmPassword, {
      message: "Confirm your password"
    });
    validate(path.confirmPassword, ({ value, valueOf }) => {
      const confirmPassword = value();
      const password = valueOf(path.password)

      if (!confirmPassword) return null;

      return confirmPassword === password ? null : {
        kind: "passwordMisMatch",
        message: "Passwords do not match"
      }
    });
    applyWhen(path.companyName, ({ valueOf }) =>
      valueOf(path.accountType) === 'buisness', businessSchema
    )
    // disabled(path.companyName, ({ valueOf }) => valueOf(path.accountType) === 'personal');
    hidden(path.companyName, ({ valueOf }) => valueOf(path.accountType) === 'personal');

    // applyWhenValue(path, model => model.accountType === 'buisness', busines => {
    //   apply(busines.companyName, businessSchema)
    // })

    apply(path.address, addressSchema);
    applyEach(path.phones, phoneSchema)

  });


  private nextphoneId = 2


  emailState = this.loginForm.email()
  formState = this.loginForm()

  passwordState = this.loginForm.password()




  addPhone() {
    const newPhone: Phone = {
      id: this.nextphoneId++,
      number: ''
    }
    this.loginModel.update(model => ({
      ...model,
      phones: [
        ...model.phones,
        newPhone
      ]
    }));


  }

  removePhone(id: number) {
    this.loginModel.update(model => ({
      ...model,
      phones: model.phones.filter(phone => phone.id != id)
    }))
  }


  async onSubmit(event: Event) {
    event.preventDefault()

    const success = await submit(this.loginForm, {
      ignoreValidators: 'none',
      onInvalid: filed => {
        console.log(filed().errorSummary());

      },
      action: async filed => {
        try {
          const payload = this.buildPayload(filed().value())

          await firstValueFrom(this.http.post(`http://localhost:3000/api/users/register`, payload))

          return null
        } catch (error) {
          console.log(error);

          if (error instanceof HttpErrorResponse && error.status === 409 && error.error?.code === 'EMAIL_TAKEN') {
            return {
              kind: 'emailTaken',
              message: " This emeila is already register",
              fieldTree: filed.email
            }
          }

          return {
            kind: 'serverError',
            message: "Registeration failed, please try afain later"
          }
        }


      }
    });
    if (success) {
      this.registerationSuccess.set(true);
      this.formState.reset(this.createInitialModel())
      this.nextphoneId = 2
    }
  }

  private buildPayload(model: LoginModel) {
    return {
      email: model.email,
      password: model.password,
      accountType: model.accountType,
      address: model.address,
      phones: model.phones.map(phone => phone.number),
      ...(model.accountType === 'buisness' ? { companyName: model.companyName } : {})
    }
  }


}
