import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Task} from './task';

@Injectable({
  providedIn: 'root',
})
export class Tasks {

  private API_URL = "http://localhost:54756/todos"

  constructor(
    private http: HttpClient,
  ) {
  }

  public index(archived = false): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.API_URL}/?archived=${archived}`)
  }

  public post(task: Task): Observable<Task> {
    return this.http.post<Task>(this.API_URL, task)
  }

  public put(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.API_URL}/${task.id}`, task)
  }

  public delete(task: Task): Observable<any> {
    return this.http.delete<Task>(`${this.API_URL}/${task.id}`)
  }
}
