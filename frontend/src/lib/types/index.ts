export type User = {
  id: string;
  name: string;
  email: string;
};

export type Card = {
  userId: string;
  accountId: string;
  cardNumber: string;
  expirationDate: Date;
  status: string;
  type: string;
  dayLimit: number;
};

export type AccountType = {
  type: string;
  currency: string;
  balance: number;
};
