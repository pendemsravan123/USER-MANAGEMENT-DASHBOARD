import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserForm  implements OnInit {
  @Input() user: User | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Omit<User, 'id'>>();

  formData = { firstName: '', lastName: '', email: '', department: '' };

  ngOnInit(): void {
    if (this.user) {
      this.formData = { ...this.user };
    }
  }

  onSubmit(): void {
    this.save.emit(this.formData);
  }
}