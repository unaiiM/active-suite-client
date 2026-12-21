import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { ChartConfiguration, Plugin } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { TargetService } from '../../core/services/target.service';

interface Metric {
  readonly label: string;
  readonly value: number;
  readonly icon: string;
}

interface DashboardValue {
  readonly label: string;
  readonly value: number;
  readonly color: string;
}

interface ChartItem extends DashboardValue {
  readonly percentage: number;
}

interface DashboardData {
  readonly credentials: number;
  readonly files: number;
  readonly operatingSystems: readonly DashboardValue[];
  readonly topPorts: readonly DashboardValue[];
  readonly vulnerabilities: readonly DashboardValue[];
  readonly findingsByDay: readonly {
    readonly label: string;
    readonly value: number;
  }[];
}

function chartItems(
  values: readonly DashboardValue[],
  basis: 'total' | 'maximum' = 'total',
): readonly ChartItem[] {
  const denominator =
    basis === 'maximum'
      ? Math.max(...values.map(({ value }) => value), 1)
      : values.reduce((total, { value }) => total + value, 0) || 1;
  const exactPercentages = values.map(({ value }) => (value / denominator) * 100);

  if (basis === 'maximum') {
    return values.map((item, index) => ({ ...item, percentage: exactPercentages[index] }));
  }

  const percentages = exactPercentages.map(Math.floor);
  const remainder = 100 - percentages.reduce((total, percentage) => total + percentage, 0);
  const remainderIndexes = exactPercentages
    .map((percentage, index) => ({ index, fraction: percentage % 1 }))
    .sort((left, right) => right.fraction - left.fraction || left.index - right.index)
    .slice(0, remainder)
    .map(({ index }) => index);

  for (const index of remainderIndexes) {
    percentages[index] += 1;
  }

  return values.map((item, index) => ({ ...item, percentage: percentages[index] }));
}

function totalOf(values: readonly DashboardValue[]): number {
  return values.reduce((total, { value }) => total + value, 0);
}

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private readonly targetService = inject(TargetService);
  private readonly document = inject(DOCUMENT);
  private readonly charts = viewChildren(BaseChartDirective);
  private readonly monoFontFamily = getComputedStyle(this.document.documentElement)
    .getPropertyValue('--font-mono')
    .trim();

  constructor() {
    afterNextRender(() => {
      void this.document.fonts.ready.then(() => {
        for (const chart of this.charts()) {
          chart.update('none');
        }
      });
    });
  }

  protected readonly activeTarget = this.targetService.activeTarget;
  protected readonly data = signal<DashboardData>({
    credentials: 11,
    files: 20,
    operatingSystems: [
      { label: 'Windows', value: 5, color: 'var(--color-accent)' },
      { label: 'Linux', value: 3, color: '#0f766e' },
      { label: 'macOS', value: 2, color: '#d97706' },
      { label: 'Unknown', value: 2, color: 'var(--color-muted)' },
    ],
    topPorts: [
      { label: '443 HTTPS', value: 10, color: 'var(--color-accent)' },
      { label: '80 HTTP', value: 8, color: '#2563eb' },
      { label: '22 SSH', value: 6, color: '#0f766e' },
      { label: '445 SMB', value: 4, color: '#d97706' },
      { label: '3389 RDP', value: 2, color: '#dc2626' },
    ],
    vulnerabilities: [
      { label: 'Critical', value: 1, color: '#991b1b' },
      { label: 'High', value: 4, color: '#dc2626' },
      { label: 'Medium', value: 6, color: '#d97706' },
      { label: 'Low', value: 3, color: '#0f766e' },
    ],
    findingsByDay: [
      { label: 'Mon', value: 1 },
      { label: 'Tue', value: 3 },
      { label: 'Wed', value: 2 },
      { label: 'Thu', value: 4 },
      { label: 'Fri', value: 1 },
      { label: 'Sat', value: 2 },
      { label: 'Sun', value: 1 },
    ],
  });

  protected readonly operatingSystems = computed(() =>
    chartItems(this.data().operatingSystems),
  );
  protected readonly topPorts = computed(() => chartItems(this.data().topPorts, 'maximum'));
  protected readonly vulnerabilities = computed(() =>
    chartItems(this.data().vulnerabilities),
  );
  protected readonly operatingSystemTotal = computed(() =>
    totalOf(this.data().operatingSystems),
  );
  protected readonly topPortTotal = computed(() => totalOf(this.data().topPorts));
  protected readonly vulnerabilityTotal = computed(() =>
    totalOf(this.data().vulnerabilities),
  );
  private readonly horizontalBarOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    animation: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.parsed.x} observations`,
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          precision: 0,
          color: '#99a1af',
          font: { family: this.monoFontFamily, size: 11 },
        },
        grid: { color: '#e5e7eb', drawTicks: false },
        border: { display: false },
      },
      y: {
        ticks: {
          color: '#4a5565',
          font: { family: this.monoFontFamily, size: 12, weight: 400 },
        },
        grid: { display: false },
        border: { display: false },
      },
    },
  };

  private readonly verticalBarOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'x',
    animation: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.parsed.y} observations`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#4a5565',
          maxRotation: 0,
          minRotation: 0,
          autoSkip: false,
          font: { family: this.monoFontFamily, size: 10 },
        },
        grid: { display: false },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
          color: '#99a1af',
          font: { family: this.monoFontFamily, size: 11 },
        },
        grid: { color: '#e5e7eb', drawTicks: false },
        border: { display: false },
      },
    },
  };

  protected readonly operatingSystemChart = computed<ChartConfiguration<'bar'>>(() => ({
    type: 'bar',
    data: {
      labels: this.operatingSystems().map(({ label }) => label),
      datasets: [
        {
          data: this.operatingSystems().map(({ value }) => value),
          backgroundColor: this.operatingSystems().map(({ color }) => color),
          borderRadius: 2,
          barThickness: 10,
        },
      ],
    },
    options: this.horizontalBarOptions,
  }));
  protected readonly topPortChart = computed<ChartConfiguration<'bar'>>(() => ({
    type: 'bar',
    data: {
      labels: this.topPorts().map(({ label }) => label),
      datasets: [
        {
          data: this.topPorts().map(({ value }) => value),
          backgroundColor: this.topPorts().map(({ color }) => color),
          borderRadius: 2,
          maxBarThickness: 32,
          categoryPercentage: 0.72,
        },
      ],
    },
    options: this.verticalBarOptions,
  }));
  private readonly doughnutCenterPlugin: Plugin<'doughnut'> = {
    id: 'doughnutCenter',
    afterDraw: (chart) => {
      const { ctx, chartArea } = chart;
      const value = chart.data.datasets[0]?.data.reduce((total, item) => total + Number(item), 0) ?? 0;
      const centerX = (chartArea.left + chartArea.right) / 2;
      const centerY = (chartArea.top + chartArea.bottom) / 2;

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#171717';
      ctx.font = `500 24px ${this.monoFontFamily}`;
      ctx.fillText(String(value), centerX, centerY - 10);
      ctx.fillStyle = '#4a5565';
      ctx.font = `12px ${this.monoFontFamily}`;
      ctx.fillText('findings', centerX, centerY + 12);
      ctx.restore();
    },
  };

  protected readonly findingsTrendChart = computed<ChartConfiguration<'line'>>(() => ({
    type: 'line',
    data: {
      labels: this.data().findingsByDay.map(({ label }) => label),
      datasets: [
        {
          label: 'Vulnerabilities',
          data: this.data().findingsByDay.map(({ value }) => value),
          borderColor: '#0f766e',
          backgroundColor: '#0f766e22',
          pointBackgroundColor: 'var(--color-white)',
          pointBorderColor: '#0f766e',
          pointBorderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
          borderWidth: 2,
          tension: 0.35,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: { display: false },
        tooltip: { displayColors: false },
      },
      scales: {
        x: {
          ticks: {
            color: '#4a5565',
            font: { family: this.monoFontFamily, size: 10 },
          },
          grid: { display: false },
          border: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0,
            color: '#99a1af',
            font: { family: this.monoFontFamily, size: 10 },
          },
          grid: { color: '#e5e7eb', drawTicks: false },
          border: { display: false },
        },
      },
    },
  }));

  protected readonly vulnerabilityChart = computed<ChartConfiguration<'doughnut'>>(() => ({
    type: 'doughnut',
    data: {
      labels: this.vulnerabilities().map(({ label }) => label),
      datasets: [
        {
          data: this.vulnerabilities().map(({ value }) => value),
          backgroundColor: this.vulnerabilities().map(({ color }) => color),
          borderWidth: 0,
          hoverOffset: 4,
        },
      ],
    },
    plugins: [this.doughnutCenterPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => ` ${context.label}: ${context.parsed}`,
          },
        },
      },
    },
  }));
  protected readonly metrics = computed<readonly Metric[]>(() => [
    { label: 'Registered hosts', value: this.operatingSystemTotal(), icon: 'icons/servers.svg' },
    {
      label: 'Vulnerabilities found',
      value: this.vulnerabilityTotal(),
      icon: 'icons/hidden.svg',
    },
    {
      label: 'Credentials obtained',
      value: this.data().credentials,
      icon: 'icons/key.svg',
    },
    { label: 'Files uploaded', value: this.data().files, icon: 'icons/file.svg' },
  ]);
}
