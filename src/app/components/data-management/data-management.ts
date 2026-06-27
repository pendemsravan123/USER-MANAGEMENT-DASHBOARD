import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CriteriaSelector } from '../criteria-selector/criteria-selector';
import { User } from '../../models/user';
import { UserService } from '../../services/user';
import { EntityForm } from '../entity-form/entity-form';

@Component({
  selector: 'app-data-management',
  standalone: true,
  imports: [CommonModule, FormsModule, EntityForm, CriteriaSelector],
  templateUrl: './data-management.html',
  styleUrls: ['./data-management.css']
})
export class DataManagement implements OnInit {
  // Core Data State
  users = signal<User[]>([]);
  errorMessage = signal<string>('');

  // UI State Controls
  searchTerm = signal<string>('');
  sortColumn = signal<keyof User>('id');
  sortAscending = signal<boolean>(true);
  showForm = signal<boolean>(false);
  showFilter = signal<boolean>(false);
  selectedUser = signal<User | null>(null);

  // Pagination & Filtering State
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);
  pageSizeOptions: number[] = [10, 25, 50, 100];
  activeFilters = signal({ firstName: '', lastName: '', email: '', department: '' });

  // ⚡ Reactive Pipeline: Derived State
  filteredAndSortedUsers = computed(() => {
    let result = [...this.users()];
    const search = this.searchTerm().trim().toLowerCase();
    const filters = this.activeFilters();
    const col = this.sortColumn();
    const asc = this.sortAscending();

    // 1. Global Search Engine
    if (search) {
      const searchFields: (keyof User)[] = ['firstName', 'lastName', 'email', 'department'];
      result = result.filter(user => 
        searchFields.some(field => String(user[field]).toLowerCase().includes(search))
      );
    }

    // 2. Multi-Field Modal Filters
    result = result.filter(user => 
      Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        const userValue = user[key as keyof User];
        return String(userValue).toLowerCase().includes(value.toLowerCase());
      })
    );

    // 3. Deterministic Sorting Engine
    return result.sort((a, b) => {
      const valA = a[col];
      const valB = b[col];

      if (typeof valA === 'string' && typeof valB === 'string') {
        return asc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return asc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
    });
  });

  // Derived view models for clean template parsing
  paginatedUsers = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.pageSize();
    return this.filteredAndSortedUsers().slice(startIndex, startIndex + this.pageSize());
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredAndSortedUsers().length / this.pageSize()) || 1;
  });

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => this.users.set(data),
      error: (err) => {
        this.errorMessage.set('Failed to load dashboard data. Please try again later.');
        console.error(err);
      }
    });
  }

  setSort(column: keyof User): void {
    if (this.sortColumn() === column) {
      this.sortAscending.update(asc => !asc);
    } else {
      this.sortColumn.set(column);
      this.sortAscending.set(true);
    }
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1); 
  }

  applyModalFilters(filters: any): void {
    this.activeFilters.set(filters);
    this.showFilter.set(false);
    this.currentPage.set(1); 
  }

  changePage(step: number): void {
    this.currentPage.update(p => Math.min(Math.max(1, p + step), this.totalPages()));
  }

  onPageSizeChange(): void {
    this.currentPage.set(1);
  }

  openAddForm(): void {
    this.selectedUser.set(null);
    this.showForm.set(true);
  }

  openEditForm(user: User): void {
    this.selectedUser.set({ ...user });
    this.showForm.set(true);
  }

  onFormSubmit(userFormOutput: any): void {
    const currentUser = this.selectedUser();

    if (currentUser) {
      this.userService.updateUser(currentUser.id, userFormOutput).subscribe({
        next: (updatedUser) => {
          this.users.update(list => 
            list.map(u => u.id === currentUser.id ? { ...updatedUser, id: currentUser.id } : u)
          );
          this.showForm.set(false);
        },
        error: () => this.errorMessage.set('Failed to update user records.')
      });
    } else {
      this.userService.addUser(userFormOutput).subscribe({
        next: (newUser) => {
          this.users.update(list => {
            const mockId = list.length > 0 ? Math.max(...list.map(u => u.id)) + 1 : 1;
            return [...list, { ...newUser, id: mockId }];
          });
          this.showForm.set(false);
        },
        error: () => this.errorMessage.set('Failed to save new user.')
      });
    }
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to remove this employee record?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.users.update(list => list.filter(u => u.id !== id)),
        error: () => this.errorMessage.set('Failed to delete user structure.')
      });
    }
  }
}
