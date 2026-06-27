import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    // JSONPlaceholder returns only 10 users. To make pagination/page-size controls meaningful,
    // duplicate the returned dataset deterministically.
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(users => {
        const mapped = users.map(user => {
          const nameParts = String(user.name ?? '').split(' ');
          return {
            id: Number(user.id),
            firstName: nameParts[0] || '',
            lastName: nameParts.slice(1).join(' ') || 'N/A',
            email: String(user.email ?? ''),
            department: user.company?.name || 'Engineering'
          } satisfies User;
        });

        // Duplicate so UI can show 25/50/100. Keep ordering stable.
        const targetCount = 100;
        if (mapped.length === 0) return mapped;

        const duplicated: User[] = [];
        let i = 0;
        while (duplicated.length < targetCount) {
          const base = mapped[i % mapped.length];
          duplicated.push({
            ...base,
            id: base.id + Math.floor(i / mapped.length) * 1000
          });
          i++;
        }

        return duplicated;
      })
    );
  }

  addUser(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}