export interface Member {
  name: string;
  does: string;
  stack: string[];
  portfolio: string;
  lookingFor: string;
}

// Only add people who said yes to being listed. Never put emails or phone numbers here.
export const members: Member[] = [];
