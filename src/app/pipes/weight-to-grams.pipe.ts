import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'weightToGrams',
  standalone: true  // Mark the pipe as standalone
})
export class WeightToGramsPipe implements PipeTransform {

  transform(value: number): string {
    const grams = value * 1000;  // Convert kg to grams
    return `${grams}g`;  // Append 'g'
  }

}
