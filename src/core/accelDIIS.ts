/** DIIS accelerator — wraps ChannelDIIS */

import { ChannelDIIS } from './diis';
import type { SCFAccelerator, SCFAccelInput, SCFAccelOutput } from './scfAccelerator';
import { copyToFloatArray } from '../linalg/matrix';

export class AccelDIIS implements SCFAccelerator {
  readonly name = 'DIIS';
  private readonly diis: ChannelDIIS;

  constructor(maxHist?: number) {
    this.diis = new ChannelDIIS(maxHist ?? 8);
  }

  accelerate(input: SCFAccelInput): SCFAccelOutput {
    this.diis.push(input.fock, input.error);
    return {
      fock: this.diis.canExtrapolate()
        ? this.diis.extrapolate(input.fock[0].length)
        : input.fock.map(f => copyToFloatArray(f)),
    };
  }

  reset(coupleChannels?: boolean) {
    this.diis.reset(coupleChannels);
  }
}
