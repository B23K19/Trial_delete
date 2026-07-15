import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface TeachingService {
  readonly lead: string;
  readonly subject: string;
}

interface LameCurveConfig {
  readonly width: number;
  readonly height: number;
  readonly exponent: number;
  readonly samples: number;
  readonly padding: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly services = signal<readonly TeachingService[]>([
    { lead: 'We teach', subject: 'Mathematics' },
    { lead: 'We teach', subject: 'Physics' },
  ]);

  protected readonly lameCurve = signal<LameCurveConfig>({
    width: 520,
    height: 320,
    exponent: 3.4,
    samples: 192,
    padding: 18,
  });

  protected readonly lameCurvePath = computed(() => this.createLameCurvePath(this.lameCurve()));

  private createLameCurvePath(config: LameCurveConfig): string {
    const { width, height, exponent, samples, padding } = config;
    const radiusX = width / 2 - padding;
    const radiusY = height / 2 - padding;
    const centerX = width / 2;
    const centerY = height / 2;

    const points = Array.from({ length: samples }, (_, index) => {
      const theta = (index / samples) * Math.PI * 2;
      const x = centerX + radiusX * this.signedPower(Math.cos(theta), 2 / exponent);
      const y = centerY + radiusY * this.signedPower(Math.sin(theta), 2 / exponent);

      return `${x.toFixed(2)} ${y.toFixed(2)}`;
    });

    return `M${points[0]}L${points.slice(1).join('L')}Z`;
  }

  private signedPower(value: number, power: number): number {
    return Math.sign(value) * Math.abs(value) ** power;
  }
}
