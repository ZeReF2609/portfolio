import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Experience } from '../../models/experience.interface';
import { I18nService } from '../../services/i18n.service';
import { TranslatePipe } from '../../i18n/translate.pipe';

interface CompanyGroup {
  company: string;
  start: string;
  end?: string;
  current: boolean;
  roles: Experience[];
}

@Component({
    selector: 'app-experience',
    imports: [CommonModule, TranslatePipe],
    templateUrl: './experience.component.html'
})
export class ExperienceComponent implements OnInit {
  // Los puestos se agrupan por empresa para que se vea el crecimiento dentro de la misma empresa
  groups: CompanyGroup[] = [];

  constructor(private dataService: DataService, private i18n: I18nService) {}

  ngOnInit(): void {
    const byCompany = new Map<string, Experience[]>();
    for (const exp of this.dataService.getExperience()) {
      byCompany.set(exp.company, [...(byCompany.get(exp.company) ?? []), exp]);
    }
    this.groups = [...byCompany.entries()].map(([company, roles]) => {
      const sorted = [...roles].sort((a, b) => b.startDate.localeCompare(a.startDate));
      const current = sorted.some(r => r.current);
      return {
        company,
        roles: sorted,
        current,
        start: sorted[sorted.length - 1].startDate,
        end: current ? undefined : sorted[0].endDate
      };
    });
  }

  formatDate(date: string | undefined): string {
    if (!date) return '';
    const [year, month] = date.split('-');
    const months = this.i18n.t('common.monthsShort').split(',');
    return `${months[parseInt(month, 10) - 1]} ${year}`;
  }

  period(start: string, end: string | undefined, current: boolean): string {
    return `${this.formatDate(start)} – ${current ? this.i18n.t('experience.present') : this.formatDate(end)}`;
  }
}
