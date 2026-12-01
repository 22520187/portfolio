import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactData, SocialLink } from '../../models/portfolio.model';

interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.scss',
})
export class ContactSectionComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly web3FormsUrl = 'https://api.web3forms.com/submit';

  readonly contact = input.required<ContactData>();
  readonly socialLinks = input.required<SocialLink[]>();

  readonly copiedEmail = signal(false);
  readonly submitStatus = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  readonly statusMessage = signal('');

  readonly isWeb3FormsConfigured = computed(
    () => Boolean(this.contact().web3formsAccessKey?.trim())
  );

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    botcheck: [''],
  });

  copyEmail(): void {
    const email = this.contact().email;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        this.copiedEmail.set(true);
        setTimeout(() => this.copiedEmail.set(false), 2200);
      });
    }
  }

  buildMailtoHref(): string {
    const { name, email, subject, message } = this.contactForm.getRawValue();
    const finalSubject = encodeURIComponent(subject || 'IT Opportunity - Portfolio Inquiry');
    const bodyText = `From: ${name || 'Visitor'} (${email || 'N/A'})\n\n${message || ''}`;
    return `mailto:${this.contact().email}?subject=${finalSubject}&body=${encodeURIComponent(bodyText)}`;
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, email, subject, message, botcheck } = this.contactForm.getRawValue();
    if (botcheck) {
      return;
    }

    const accessKey = this.contact().web3formsAccessKey?.trim();
    if (!accessKey) {
      this.submitStatus.set('error');
      this.statusMessage.set(
        'Web3Forms Access Key is not set yet. Add it in portfolio.mock.ts or send directly via your email app below.'
      );
      return;
    }

    this.submitStatus.set('submitting');
    this.statusMessage.set('');

    this.http
      .post<Web3FormsResponse>(this.web3FormsUrl, {
        access_key: accessKey,
        name,
        email,
        subject: `[Portfolio] ${subject}`,
        message,
        from_name: name,
        replyto: email,
      })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.submitStatus.set('success');
            this.statusMessage.set('Message sent successfully! Thank you for reaching out.');
            this.contactForm.reset();
            setTimeout(() => {
              if (this.submitStatus() === 'success') {
                this.submitStatus.set('idle');
                this.statusMessage.set('');
              }
            }, 6000);
          } else {
            this.submitStatus.set('error');
            this.statusMessage.set(
              res.message || 'Unable to send right now. Please try Email Me directly.'
            );
          }
        },
        error: () => {
          this.submitStatus.set('error');
          this.statusMessage.set(
            'Network error while sending message. Please use Email Me directly below.'
          );
        },
      });
  }
}
