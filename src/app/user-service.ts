import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { finalize, map } from 'rxjs';
import { User } from './user';
interface APIResponse<T> {
  data: T
}
@Injectable({
  providedIn: 'root',
})
export class UserService {

  private http = inject(HttpClient)

  getUser(id: number) {


    return this.http.get<APIResponse<User>>(`http://localhost:3000/api/users/${id}`)
      .pipe(map(resposne => resposne.data)
      )

  }

  creatProduct(product: any) {

  }

  getUserProfile(id: number) {
    // return new Promise()
  }

}
