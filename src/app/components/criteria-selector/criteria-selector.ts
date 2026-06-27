import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-criteria-selector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './criteria-selector.html',
  styleUrls: ['./criteria-selector.css']
})
export class CriteriaSelector implements OnInit {
  @Input() currentFilters = { firstName: '', lastName: '', email: '', department: '' };
  @Output() close = new EventEmitter<void>();
  @Output() apply = new EventEmitter<any>();

  localFilters = { firstName: '', lastName: '', email: '', department: '' };

  ngOnInit(): void {
    this.localFilters = { ...this.currentFilters };
  }

  clearFilters(): void {
    this.localFilters = { firstName: '', lastName: '', email: '', department: '' };
  }

  submitFilters(): void {
    this.apply.emit(this.localFilters);
  }
}
