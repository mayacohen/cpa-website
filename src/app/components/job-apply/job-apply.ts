import { Component, ViewChild, ElementRef, EventEmitter, Output, 
  ChangeDetectorRef, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, 
  Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Client } from '../../services/client';
@Component({
  selector: 'app-job-apply',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './job-apply.html',
  styleUrl: './job-apply.scss',
})
export class JobApply implements OnInit{
  @ViewChild("modal") modalElement!: ElementRef;
  @ViewChild("closeButton") closeButton!: ElementRef;
  fileToUpload: File | null = null;
  applyForm!: FormGroup;
  isGeneralError = false;
  @Output() closeModalEmitter = new EventEmitter<void>(); 
  constructor(private client:Client, private fb:FormBuilder,
     private cdr: ChangeDetectorRef){}
  ngOnInit(): void {
    this.applyForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]],
      lastName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(30)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(30)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^(0(?:[23489][- ]?\d{7}|5\d[- ]?\d{7}))$/)]],
      file:['', [this.fileValidator]]
    });
  }
  handleFileInput(event: Event) {
    const element = event.target as HTMLInputElement;
    if (element.files && element.files.length > 0) {
      this.fileToUpload = element.files.item(0);
    }
  }
  fileValidator(control: FormControl) {
    const file = control.value;
    if (file instanceof FileList) {
      return file.length > 0 ? null : { required: true };
    } else if (file) {
      return null;
    }
    return { required: true };
  }
  closeModal(event : Event)
  {
    if (event.target === this.modalElement.nativeElement || 
      event.target === this.closeButton.nativeElement)
      this.closeModalEmitter.emit();
  }
  submit() 
  {
    if (this.applyForm.valid) {
      const formData: FormData = new FormData();
      const value = this.applyForm.value.firstName
         + " " + this.applyForm.value.lastName + " cv";
      // 'fileKey' should match the field name your backend API expects
      formData.append("filekey", this.applyForm.value.file);
     this.client.postFile(formData).subscribe({ //add email
        next: () => {
          console.log('Upload successful');
        },
        error: (error) => {
          console.error('Upload failed', error);
        }
      });
    }
  }
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
      this.applyForm.patchValue({ file: input.files });
    } else {
      this.applyForm.patchValue({ file: null });
    }
  }
}
  /*
  onSubmit()
  {
    if (this.signupForm.valid)
    {
      const signupSubmission : SignUpModel =
      {
        userName: this.signupForm.value.userName,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password,
        confirmPassword: this.signupForm.value.confirmPassword
      }
      this.client.register(signupSubmission).subscribe({
        next: () => {this.closeModalEmitter.emit();},
        error: err => {
          if (err)
          {
            this.isEmailTaken = false;
            this.isUserNameTaken = false;
            this.isGeneralError = false;
            const messages = this.getIdentityErrors(err.error);
            messages.forEach(error => {
              if (error.includes("Name") && error.includes("already taken"))
                this.isUserNameTaken = true;
              if (error.includes("Email") && error.includes("already taken")) 
                this.isEmailTaken = true;
            });
            if (!this.isEmailTaken && !this.isUserNameTaken)
              this.isGeneralError = true;
            this.cdr.detectChanges();
          }
        }
      });
    }
  }
  
  isIdentityResult(error: any): error is IdentityResult {
    return error && typeof error.succeeded === "boolean" && Array.isArray(error.errors);
  }
 getIdentityErrors(error: any): string[] {
  if (this.isIdentityResult(error)) {
    return error.errors.map(e => e.description);
  }
  return [];
  }
}*/
