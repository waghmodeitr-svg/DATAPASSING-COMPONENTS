import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Contact {
  id: number;
  name: string;
  phoneNumber: string;
  email: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  contacts = signal<Contact[]>([
    { id: 1, name: 'Swaroop master', phoneNumber: '555-0192', email: 'swaroop@example.com' },
    { id: 2, name: 'Jane Smith', phoneNumber: '555-5678', email: 'jane@example.com' }
  ]);

  newName = '';
  newPhone = '';
  newEmail = '';
  
  // Tracks if we are currently editing a contact
  editingContactId: number | null = null;

  onSubmit() {
    if (this.newName && this.newPhone) {
      if (this.editingContactId !== null) {
        // UPDATE EXISTING CONTACT
        this.contacts.update(contacts => 
          contacts.map(c => 
            c.id === this.editingContactId 
              ? { ...c, name: this.newName, phoneNumber: this.newPhone, email: this.newEmail }
              : c
          )
        );
      } else {
        // ADD NEW CONTACT
        const newContact = {
          id: Date.now(),
          name: this.newName,
          phoneNumber: this.newPhone,
          email: this.newEmail
        };
        this.contacts.update(contacts => [...contacts, newContact]);
      }
      this.resetForm();
    }
  }

  // Populates the form with the selected contact's details
  editContact(contact: Contact) {
    this.editingContactId = contact.id;
    this.newName = contact.name;
    this.newPhone = contact.phoneNumber;
    this.newEmail = contact.email;
  }

  deleteContact(id: number) {
    this.contacts.update(contacts => contacts.filter(c => c.id !== id));
    
    // If you delete the contact you are currently editing, reset the form
    if (this.editingContactId === id) {
      this.resetForm();
    }
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.newName = '';
    this.newPhone = '';
    this.newEmail = '';
    this.editingContactId = null; // Clear the edit state
  }
}