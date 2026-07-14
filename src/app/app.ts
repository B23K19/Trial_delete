import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly profile = signal({
    name: 'Aravind Srinivas',
    role: 'Cofounder & CEO @ Perplexity',
  });
  protected readonly superellipse = signal({
    width: 320,
    height: 92,
    exponent: 4.8,
    samples: 96,
  });

  protected readonly profileName = computed(() => this.profile().name);
  protected readonly glassMask = computed(() => this.createSuperellipseMask(this.superellipse()));

  private createSuperellipseMask(config: {
    width: number;
    height: number;
    exponent: number;
    samples: number;
  }): string {
    const { width, height, exponent, samples } = config;
    const a = width / 2;
    const b = height / 2;
    const centerX = a;
    const centerY = b;

    const points = Array.from({ length: samples }, (_, index) => {
      const theta = (index / samples) * Math.PI * 2;
      const x = centerX + a * this.signedPower(Math.cos(theta), 2 / exponent);
      const y = centerY + b * this.signedPower(Math.sin(theta), 2 / exponent);

      return `${x.toFixed(2)} ${y.toFixed(2)}`;
    });
    const [start, ...rest] = points;
    const path = `M${start}L${rest.join('L')}Z`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><path fill="white" d="${path}"/></svg>`;

    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  private signedPower(value: number, power: number): number {
    return Math.sign(value) * Math.abs(value) ** power;
  }
}
