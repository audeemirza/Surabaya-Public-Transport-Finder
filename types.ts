export enum Sender {
  User = 'user',
  AI = 'ai',
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
}

export interface RouteDetail {
  routeName: string;
  routeDescription: string;
  berangkat: string[];
  balik: string[];
}
