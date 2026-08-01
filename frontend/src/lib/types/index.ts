export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
};

export type Card = {
  _id: string;
  userId: string;
  accountId: string;
  cardNumber: string;
  expirationDate: Date;
  status: string;
  type: string;
  dayLimit: number;
  balance: number;
  currency: string;
};

export type AccountType = {
  _id: string;
  type: string;
  currency: string;
  balance: number;
};
