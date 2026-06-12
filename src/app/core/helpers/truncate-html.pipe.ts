import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncateHtml'
})
export class TruncateHtmlPipe implements PipeTransform {
  transform(value: string, limit: number = 100, trail: string = '...'): string {
    if (!value) return '';
    
    // Remove HTML tags for character count
    const strippedText = value.replace(/<[^>]+>/g, '');
    
    return strippedText.length > limit ? strippedText.substring(0, limit) + trail : strippedText;
  }
}
