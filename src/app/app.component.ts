import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Alumni Mentorship Portal';
  mentorshipForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.mentorshipForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      gradYear: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear() + 10)]],
      degree: ['', Validators.required],
      jobTitle: ['', Validators.required],
      industry: ['', Validators.required],
      expertise: ['', [Validators.required, Validators.minLength(20)]],
      agreement: [false, Validators.requiredTrue]
    });
  }

  get f() { return this.mentorshipForm.controls; }

  onSubmit(): void {
    if (this.mentorshipForm.valid) {
      console.log('Form Data:', this.mentorshipForm.value);
      this.submitted = true;
      // TODO: POST to backend service
    }
  }
}