import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { User } from '../../models/user.interface';
import { TranslatePipe } from '../../i18n/translate.pipe';

@Component({
    selector: 'app-hero',
    imports: [CommonModule, TranslatePipe],
    templateUrl: './hero.component.html',
    styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit {
  user: User | null = null;
  cvUrl = '';
  copied = signal(false);

  // Etapas del flujo de datos que construye (claves de traducción). La última está en desarrollo.
  readonly flow = [0, 1, 2, 3, 4].map(i => ({
    title: `hero.flow.${i}.t`,
    detail: `hero.flow.${i}.d`,
    wip: i === 4
  }));

  constructor(private dataService: DataService) {
    this.cvUrl = this.dataService.getCVUrl();
  }

  ngOnInit(): void {
    this.user = this.dataService.getUserData();
  }

  async copyEmail(): Promise<void> {
    if (!this.user?.email) return;
    try {
      await navigator.clipboard.writeText(this.user.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.location.href = `mailto:${this.user.email}`;
    }
  }
}
