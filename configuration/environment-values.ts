import { DeepReadonly } from 'ts-essentials';
import cfg from './env-config.json';

type Cfg = DeepReadonly<typeof cfg.environment>;
type Environment = keyof typeof cfg.environment;

export class EnvironmentValues {
  private static readonly envValues: Cfg = cfg.environment;

  static getEnvironmentValues(environment: Environment = process.env.ENVIRONMENT as Environment): Readonly<Cfg[Environment]> {
    const env = this.envValues[environment];
    if (!env) {
      throw new Error(`Invalid environment: ${environment}. Available environments: ${Object.values(this.envValues).join(', ')}`);
    }
    return Object.freeze(env);
  }

  static get cfg() {
    return EnvironmentValues.getEnvironmentValues();
  }
}
