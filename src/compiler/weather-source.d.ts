import type {FireModule} from './fire-source.js';
export interface WeatherSpec {mod:FireModule;options:Record<string,unknown>;width:number;height:number;box:{x0:number;y0:number;x1:number;y1:number};fps:number;duration:number;loop:boolean;frameCount:number;origin:number[];}
export const WEATHER_SOURCES:Record<string,FireModule>;
export function weatherSpec(id:string,parameters?:Record<string,unknown>):WeatherSpec;
export function renderWeather(id:string,parameters?:Record<string,unknown>):WeatherSpec&{frames:Uint8ClampedArray[]};
