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
  cvv: string;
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

export type TransactionType = {
  _id: string;
  fromCardNumber: string;
  toCardNumber: string;
  amount: number;
  currency: string;
  type: string;
  createdAt: Date;
};

export type Message = {
  _id: string;
  content: string;
  sender?: string;
  senderModel?: string;
  createdAt: Date;
};
