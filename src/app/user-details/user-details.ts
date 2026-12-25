import { Component, computed, inject, linkedSignal, resource, signal } from '@angular/core';
import { APIResponse, User } from '../user';
import { HttpError } from './http-error';
import { httpResource, HttpErrorResponse } from '@angular/common/http';
import { UserService } from '../user-service';
import { firstValueFrom, interval, map } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { url } from 'node:inspector';



@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss',
})
export class UserDetails {

  search = signal('')
  page = signal(1)
  requestDelay = signal(3000)

  private userService = inject(UserService)

  product = signal({
    name: 'laptop',
    price: 1000
  })


  createProduct = httpResource(() => ({
    url: '',
    method: 'POST',
    body: this.product()
  }))
  products = httpResource(() => ({
    url: '',
    params: {
      search: this.search(),
      page: this.page()
    }
  }))

  liveCounter = rxResource({
    stream: () => interval(1000).pipe(map(value => value + 1))

  })
  errorMessage = computed(() => {
    const error = this.userResource.error();
    if (error == null) return null;

    if (error instanceof HttpErrorResponse) {
      switch (error.status) {
        case 0:
          return `unable to connetct`
        case 404:
          return "we couldnt find this user";
        case 500:
        case 503:
          return `our server is unavaible for now`;
        default:
          return 'unable to load the user'
      }
    }
    return `please check ur network connection`

  })


  // userResource = httpResource<User>(
  //   () => {
  //     const id = this.selectedUserId();

  //     if (id === null) return undefined

  //     return {
  //       url: `http://localhost:3000/api/users/${id}`,
  //       method: 'GET',
  //       params: {
  //         delay: this.requestDelay().toString()
  //       }
  //     }
  //   },
  //   {
  //     parse: (response) => {
  //       const result = response as APIResponse<User>
  //       return result.data
  //     }
  //   }
  // )


  // userResource = rxResource({
  //   params: () => {
  //     const id = this.selectedUserId()
  //     return id === null ? undefined : { id }
  //   },
  //   stream: ({ params }) => {
  //     return this.userService.getUser(params.id)
  //   }
  // })

  userId = signal(1)







  usersResource = httpResource<User[]>(
    () => `http://localhost:3000/api/users`,
    {
      defaultValue: [],
      parse: response => (response as APIResponse<User[]>).data
    }
  )


  users = computed(() => {
    if (this.usersResource.hasValue()) {
      return this.usersResource.value()
    }

    return []
  })


  selectedUserId = linkedSignal<User[], number | null>({
    source: this.users,
    computation: (users, previous) => {
      const previousId = previous?.value
      if (previousId === null) return null;



      if (previousId !== undefined && users.some(user => user.id === previousId)) {
        return previousId
      }

      return users[0]?.id


    }
  })

  userResource = rxResource({
    params: () => {
      const id = this.selectedUserId()
      return id == null ? undefined : { id }
    },
    stream: ({ params }) => {
      return this.userService.getUser(params.id)
    }
  })
  selectUser(id: number) {
    this.selectedUserId.set(id)
  }
  updateSearch(value: string) {
    this.search.set(value)
    this.page.set(1)
  }

  clearSelection() {
    this.selectedUserId.set(null)
  }

  printUser() {
    if (this.userResource.hasValue()) {
      const user = this.userResource.value()

      console.log(user.name);

    }
  }

  refreshUser() {
    const statrted = this.userResource.reload()

    console.log("reload start", statrted);

  }




}
