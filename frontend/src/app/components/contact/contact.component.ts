import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly slots = ['Tomorrow 10:00 AM PT', 'Tomorrow 02:30 PM PT', 'Friday 11:00 AM PT'];
  readonly pgpKey = '-----BEGIN PGP PUBLIC KEY BLOCK-----\nmQENBF70123...8F3AB90142DEC091...END PGP PUBLIC KEY BLOCK-----';

  priority: 'P3' | 'P2' | 'P1' = 'P3';
  selectedSlot: number | null = null;
  dispatchOpened = false;
  emailCopied = false;
  pgpCopyLabel = 'Copy PGP Key';
  emailCopyLabel = 'Copy Email';
  submitLabel = 'TRANSMIT PACKET // SEND';

  get priorityLabel(): string {
    return {
      P3: 'NORMAL_SLA (P3)',
      P2: 'ELEVATED (P2)',
      P1: 'CRITICAL_PATH (P1)'
    }[this.priority];
  }

  setPriority(level: 'P3' | 'P2' | 'P1'): void {
    this.priority = level;
  }

  selectSlot(index: number): void {
    this.selectedSlot = index;
  }

  async copyPGPKey(): Promise<void> {
    const copied = await this.copyText(this.pgpKey);
    this.pgpCopyLabel = copied ? 'Copied!' : 'Copy unavailable';
    window.setTimeout(() => this.pgpCopyLabel = 'Copy PGP Key', 2200);
  }

  async copyEmail(): Promise<void> {
    this.emailCopied = await this.copyText('alex@thorne.dev');
    this.emailCopyLabel = this.emailCopied ? 'Email copied' : 'Copy unavailable';
    window.setTimeout(() => {
      this.emailCopied = false;
      this.emailCopyLabel = 'Copy Email';
    }, 2200);
  }

  submitTransmission(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const subject = `Portfolio contact: ${String(formData.get('name'))} [${this.priority}]`;
    const body = [
      `Name: ${String(formData.get('name'))}`,
      `Email: ${String(formData.get('email'))}`,
      `Inquiry: ${String(formData.get('vector'))}`,
      `Priority: ${this.priorityLabel}`,
      `Requested slot: ${this.selectedSlot === null ? 'No preference' : this.slots[this.selectedSlot]}`,
      '',
      String(formData.get('message'))
    ].join('\n');

    const params = new URLSearchParams({ subject, body });
    window.location.href = `mailto:alex@thorne.dev?${params.toString()}`;
    this.dispatchOpened = true;
    this.submitLabel = 'EMAIL DRAFT PREPARED // REVIEW & SEND';
  }

  reserveWhiteboard(event: Event): void {
    event.preventDefault();
    const slot = this.selectedSlot === null ? 'No slot selected yet' : this.slots[this.selectedSlot];
    const params = new URLSearchParams({
      subject: 'Whiteboard session request',
      body: `I would like to reserve a 30-minute architecture session. Preferred window: ${slot}.`
    });
    window.location.href = `mailto:alex@thorne.dev?${params.toString()}`;
  }

  private async copyText(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
}