import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export class Message {
  id?: number;
  content?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private apiUrl = 'http://localhost:8080/api/messages';

  constructor(private http: HttpClient) { }

  getMessages() : Observable<Message[]> {
    return this.http.get<Message[]>(this.apiUrl);
  }
  
  createMessage(arg0: { content: string; }): Observable<Message> {
    return this.http.post<Message>(this.apiUrl, arg0);
  }

}
