import { message } from '@/greeting';

const greet = (name: string): string => {
  return message + name;
}

console.log(greet('World'));
