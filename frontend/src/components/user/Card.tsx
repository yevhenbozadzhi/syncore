import { createAccount, createCard, getUserCards } from "@/lib/api";
import { AccountType, Card as CardType } from "@/lib/types";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

export default function Card() {
  const [cards, setCards] = useState<CardType[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<AccountType[] | null>(null);
  const [type, setType] = useState<string>("savings");
  const [currency, setCurrency] = useState<string>("USD");
  const [balance, setBalance] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleCreateAccount = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const data = await createAccount(type, currency, balance);
      localStorage.setItem("accountId", data.account._id);
      setAccounts([...(accounts || []), data]);
    } catch (error) {
      console.error(error);
      setError(error as string);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCard = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const accountId = localStorage.getItem("accountId");
      if (!accountId) {
        throw new Error("Account not found");
      }
      const data = await createCard(accountId);
      if (!data.success) {
        throw new Error(data.message);
      }
      setCards([...(cards || []), data.card]);
    } catch (error) {
      console.error(error);
      setError(error as string);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchCard = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getUserCards();
        setCards(data.card);
      } catch (error) {
        console.error(error);
        setError(error as string);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCard();
  }, []);

  return (
    <div>
      {cards?.map((card) => (
        <div key={card.userId}>
          <h1>Card Number: {card.cardNumber}</h1>
          <p>Status: {card.status}</p>
          <p>Type: {card.type}</p>
          <p>Day Limit: {card.dayLimit}</p>
        </div>
      ))}
      <div className="flex flex-col items-center justify-center gap-4">
        <Button onClick={() => setIsOpen(!isOpen)}>New Account</Button>
        {isOpen && (
          <>
            <form onSubmit={handleCreateAccount}>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="savings">Savings</option>
                <option value="checking">Checking</option>
              </select>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
              <Button type="submit">Create Account</Button>
            </form>
          </>
        )}
      </div>
      <form onSubmit={handleCreateCard}>
        <Button type="submit">Create Card</Button>
      </form>
    </div>
  );
}
