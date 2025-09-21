import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Message, MessageService } from '../../services/message.service';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.scss'
})
export class MessageListComponent implements OnInit {
  messages: Message[] = [];
  newMessage = '';

  constructor(private messageService: MessageService) { }

  ngOnInit(): void {
    this.messageService.getMessages().subscribe(messages => {
      this.messages = messages;
    });
  }
   addMessage() : void{
    if(this.newMessage.trim()){
      this.messageService.createMessage({content: this.newMessage.trim()}).subscribe(message => {
         this.handleNewMessage(message);
      });
      }
   }
  handleNewMessage(message: any) {
    this.messages.push(message);
    this.newMessage = '';
  }
  

}
