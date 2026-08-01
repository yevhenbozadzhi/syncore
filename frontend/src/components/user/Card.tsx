import { createAccount, createCard, getUserCards } from "@/lib/api";
import { AccountType, Card as CardType } from "@/lib/types";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import { createTransfer } from "@/lib/api/transactions/transactions";
import { Input } from "../ui/Input";
import { getUserBalance } from "@/lib/api/user/user";

export default function Card() {
  const [cards, setCards] = useState<CardType[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<AccountType[] | null>(null);
  const [type, setType] = useState<string>("savings");
  const [currency, setCurrency] = useState<string>("USD");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [cardCurrency, setCardCurrency] = useState<string>("USD");
  const [hasAccount, setHasAccount] = useState(false);
  const [transferForm, setTransferForm] = useState<{
    fromCardNumber: string;
    toCardNumber: string;
    amount: number;
  }>({
    fromCardNumber: "",
    toCardNumber: "",
    amount: 0,
  });

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const [cardsData, accountsData] = await Promise.all([
          getUserCards(),
          getUserBalance(),
        ]);
        setCards(cardsData.card);
        setAccounts(accountsData.accounts);

        if (localStorage.getItem("accountId") || cardsData?.card?.length > 0) {
          setHasAccount(true);
        }

        if (
          accountsData?.accounts?.[0]?._id &&
          !localStorage.getItem("accountId")
        ) {
          localStorage.setItem("accountId", accountsData.accounts[0]._id);
        }

        if (cardsData?.card?.[0]?.cardNumber) {
          setTransferForm((prev) => ({
            ...prev,
            fromCardNumber: cardsData.card[0].cardNumber,
          }));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const handleCreateAccount = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const data = await createAccount(type, currency, 0);
      localStorage.setItem("accountId", data.account._id);
      setAccounts([...(accounts || []), data.account]);
      setHasAccount(true);
      setIsOpen(false);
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
      const accountId =
        localStorage.getItem("accountId") || accounts?.[0]?._id || "";

      if (!accountId) {
        throw new Error(" (New Account)");
      }

      const data = await createCard(accountId, cardCurrency);
      if (!data.success) {
        throw new Error(data.message);
      }
      setCards([...(cards || []), data.card]);
      if (!transferForm.fromCardNumber) {
        setTransferForm((prev) => ({
          ...prev,
          fromCardNumber: data.card.cardNumber,
        }));
      }
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleTransfer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const fromCard = cards?.find(
        (card) => card.cardNumber === transferForm.fromCardNumber,
      );
      const data = await createTransfer(
        transferForm.fromCardNumber,
        transferForm.toCardNumber,
        transferForm.amount,
        fromCard?.currency || "USD",
      );
      if (!data.success) {
        throw new Error(data.message);
      }
      const cardsData = await getUserCards();
      setCards(cardsData.card);
      setTransferForm((prev) => ({
        ...prev,
        toCardNumber: "",
        amount: 0,
      }));
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {error && <p className="text-red-500">{error}</p>}
      {cards?.map((card) => (
        <div key={card._id}>
          <h1>Card Number: {card.cardNumber}</h1>
          <p>Status: {card.status}</p>
          <p>Type: {card.type}</p>
          <p>Day Limit: {card.dayLimit}</p>
          <p>Currency: {card.currency}</p>
          <p>Balance: {card.balance ?? 0}</p>
        </div>
      ))}
      {!hasAccount && (
        <div className="flex flex-col items-center justify-center gap-4">
          <Button onClick={() => setIsOpen(!isOpen)}>New Account</Button>
          {isOpen && (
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
          )}
        </div>
      )}
      <form onSubmit={handleCreateCard}>
        <select
          value={cardCurrency}
          onChange={(e) => setCardCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
        <Button type="submit">Create Card</Button>
      </form>
      <form onSubmit={handleTransfer}>
        <div className="flex flex-col items-center justify-center gap-4">
          <select
            value={transferForm.fromCardNumber}
            onChange={(e) =>
              setTransferForm({
                ...transferForm,
                fromCardNumber: e.target.value,
              })
            }
          >
            {cards?.map((card) => (
              <option key={card._id} value={card.cardNumber}>
                {card.cardNumber} ({card.currency})
              </option>
            ))}
          </select>
        </div>
        <Input
          type="text"
          placeholder="To Account Card Number"
          value={transferForm.toCardNumber}
          onChange={(e) =>
            setTransferForm({ ...transferForm, toCardNumber: e.target.value })
          }
        ></Input>

        <Input
          type="number"
          value={transferForm.amount.toString()}
          onChange={(e) =>
            setTransferForm({ ...transferForm, amount: Number(e.target.value) })
          }
        ></Input>

        <Button type="submit">Transfer</Button>
      </form>
    </div>
  );
}
