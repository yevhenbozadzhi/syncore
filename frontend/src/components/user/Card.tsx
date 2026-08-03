import { createAccount, createCard, getUserCards } from "@/lib/api";
import { AccountType, Card as CardType, TransactionType } from "@/lib/types";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "../ui/Button";
import {
  createTransfer,
  getCardTransactions,
} from "@/lib/api/transactions/transactions";
import { Input } from "../ui/Input";
import { deleteUserCard, getUserBalance } from "@/lib/api/user/user";
import Pagination from "../ui/Pagination";
import { formatCardNumber, formatExpiry } from "@/lib/helpers/сard";
import { toast } from "sonner";
import { Trash2, Plus } from "lucide-react";

const selectClass =
  "w-full rounded-xl border border-line bg-white/85 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-sea/45 focus:ring-2 focus:ring-sea/15";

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
  const [isFlipped, setIsFlipped] = useState(false);
  const [transferForm, setTransferForm] = useState<{
    fromCardNumber: string;
    toCardNumber: string;
    amount: number;
  }>({
    fromCardNumber: "",
    toCardNumber: "",
    amount: 0,
  });
  const [index, setIndex] = useState(0);
  const [transactions, setTransactions] = useState<TransactionType[] | null>(
    null,
  );

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const list = cards ?? [];
  const totalSlides = list.length + 1;
  const isCreateSlide = index === list.length;
  const current = !isCreateSlide ? list[index] : undefined;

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

        if (accountsData?.accounts?.[0]?._id) {
          localStorage.setItem("accountId", accountsData.accounts[0]._id);
          setHasAccount(true);
        } else {
          localStorage.removeItem("accountId");
          setHasAccount(false);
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

  useEffect(() => {
    if (index > list.length) {
      setIndex(list.length);
    }
  }, [index, list.length]);

  useEffect(() => {
    setIsFlipped(false);
  }, [current?._id, isCreateSlide]);

  useEffect(() => {
    const loadTransactions = async () => {
      if (!current?._id) {
        setTransactions(null);
        return;
      }
      const tx = await getCardTransactions(current._id);
      if (tx.success) {
        setTransactions(tx.transactions);
      }
    };
    loadTransactions();
  }, [current?._id]);

  useEffect(() => {
    if (current?.cardNumber) {
      setTransferForm((prev) => ({
        ...prev,
        fromCardNumber: current.cardNumber,
      }));
    }
  }, [current?.cardNumber]);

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

  const handleCreateCard = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const accountId =
        localStorage.getItem("accountId") || accounts?.[0]?._id || "";

      if (!accountId) {
        throw new Error("Create an account first");
      }

      const data = await createCard(accountId, cardCurrency);
      if (!data.success) {
        throw new Error(data.message);
      }
      const nextCards = [...(cards || []), data.card];
      setCards(nextCards);
      setIndex(nextCards.length - 1);
      if (!transferForm.fromCardNumber) {
        setTransferForm((prev) => ({
          ...prev,
          fromCardNumber: data.card.cardNumber,
        }));
      }
      toast.success("Card created");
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
      const cardId = current?._id || fromCard?._id;
      if (!cardId) {
        return;
      }
      const tx = await getCardTransactions(cardId);
      if (tx.success) {
        setTransactions(tx.transactions);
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

  const handleDeleteCard = async () => {
    if (!current?._id) return;
    setIsDeleting(true);
    try {
      const data = await deleteUserCard(current._id);
      if (!data.success) {
        throw new Error(data.message);
      }
      const deletedId = current._id;
      setCards((prev) => {
        const next = prev
          ? prev.filter((card) => card._id !== deletedId)
          : null;
        const nextList = next ?? [];
        // Keep room for the trailing create slide (index === nextList.length).
        const nextIndex = Math.min(index, nextList.length);
        setIndex(nextIndex);
        const nextFrom = nextList[nextIndex]?.cardNumber ?? "";
        setTransferForm((form) => ({
          ...form,
          fromCardNumber: nextFrom,
        }));
        return next;
      });
      setIsFlipped(false);
      setIsDeleteOpen(false);
      toast.success("Card deleted successfully");
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="grid flex-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10">
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-ink/40 uppercase">
              Your cards
            </p>
            <h2 className="font-display mt-1 text-3xl text-ink">Wallet</h2>
          </div>
          {current && (
            <button
              type="button"
              onClick={() => setIsDeleteOpen(true)}
              className="mb-1 inline-flex w-auto cursor-pointer items-center gap-1.5 rounded-xl border border-transparent bg-transparent px-2.5 py-2 text-xs font-medium text-ink/40 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              aria-label="Delete current card"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Remove</span>
            </button>
          )}
        </div>

        <Pagination
          page={index + 1}
          totalPages={totalSlides}
          onChange={(page) => setIndex(page - 1)}
        >
          {current ? (
            <div
              key={current._id}
              className="bank-card-scene animate-card-in h-48 w-[min(100%,22rem)] cursor-pointer sm:h-52 sm:w-[24rem]"
              onClick={() => setIsFlipped((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFlipped((v) => !v);
                }
              }}
              aria-label={isFlipped ? "Hide CVV" : "Show CVV"}
            >
              <div
                className={`bank-card-flip relative h-full w-full ${
                  isFlipped ? "is-flipped" : ""
                }`}
              >
                <article className="bank-card-face bank-card-side absolute inset-0 overflow-hidden rounded-2xl p-5 text-paper">
                  <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-amber/25 blur-2xl" />
                  <div className="absolute -bottom-12 -left-6 h-40 w-40 rounded-full bg-sea/30 blur-2xl" />

                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <span className="font-display text-lg tracking-wide">
                        Syncore
                      </span>
                      <span className="rounded-md bg-white/10 px-2 py-1 text-[11px] tracking-wider uppercase">
                        {current.type}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-lg tracking-[0.18em] sm:text-xl">
                        {formatCardNumber(current.cardNumber)}
                      </p>
                      <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-[11px] tracking-wider text-paper/55 uppercase">
                            Balance
                          </p>
                          <p className="font-display text-2xl">
                            {current.balance ?? 0}{" "}
                            <span className="text-base text-paper/70">
                              {current.currency}
                            </span>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] tracking-wider text-paper/55 uppercase">
                            Expires
                          </p>
                          <p className="font-mono text-sm text-paper/80">
                            {formatExpiry(current.expirationDate)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="bank-card-back bank-card-side absolute inset-0 flex flex-col overflow-hidden rounded-2xl text-paper">
                  <div className="mt-5 h-9 w-full bg-black/55" />

                  <div className="flex flex-1 flex-col justify-between px-5 pb-4 pt-5">
                    <div>
                      <p className="mb-1.5 text-[10px] tracking-[0.18em] text-paper/45 uppercase">
                        Security code
                      </p>
                      <div className="flex items-stretch overflow-hidden rounded-md bg-paper">
                        <div className="flex flex-1 items-center px-3">
                          <div className="h-1.5 w-full rounded-full bg-line" />
                        </div>
                        <div className="flex min-w-[4.5rem] items-center justify-center border-l border-line bg-mist px-3 py-2.5">
                          <p className="font-mono text-base tracking-[0.25em] text-ink">
                            {current.cvv ?? "•••"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[10px] tracking-[0.18em] text-paper/45 uppercase">
                          Syncore
                        </p>
                        <p className="mt-1 font-display text-sm text-paper/85">
                          Debit card
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          ) : isLoading && cards === null ? (
            <div className="flex h-48 w-[min(100%,22rem)] items-center justify-center rounded-2xl border border-dashed border-line bg-white/50 text-sm text-ink/45 sm:h-52 sm:w-[24rem]">
              Loading cards...
            </div>
          ) : (
            <div
              className={`animate-card-in relative flex w-[min(100%,22rem)] flex-col overflow-hidden rounded-2xl border border-dashed border-ink/25 bg-linear-to-br from-white/95 via-mist/70 to-white/80 p-5 sm:w-[24rem] ${
                isOpen && !hasAccount ? "min-h-52" : "h-48 sm:h-52"
              }`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,83,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(56,120,140,0.1),transparent_50%)]" />
              <div className="pointer-events-none absolute inset-x-5 top-[4.25rem] font-mono text-lg tracking-[0.18em] text-ink/[0.07] select-none sm:text-xl">
                •••• •••• •••• ••••
              </div>

              <div className="relative flex h-full min-h-[11rem] flex-col">
                <div className="flex items-start justify-between">
                  <span className="font-display text-lg tracking-wide text-ink/35">
                    Syncore
                  </span>
                  <span className="rounded-md bg-ink/[0.06] px-2 py-1 text-[11px] tracking-wider text-ink/40 uppercase">
                    {hasAccount ? cardCurrency : "New"}
                  </span>
                </div>

                {!hasAccount ? (
                  <div className="relative mt-auto space-y-3 pt-4">
                    <p className="text-sm text-ink/50">
                      Open an account first, then issue a card.
                    </p>
                    <Button
                      type="button"
                      onClick={() => setIsOpen(!isOpen)}
                      className="w-auto bg-amber text-ink hover:bg-amber-soft"
                    >
                      {isOpen ? "Close" : "New account"}
                    </Button>
                    {isOpen && (
                      <form
                        onSubmit={handleCreateAccount}
                        className="grid gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={type}
                          onChange={(e) => setType(e.target.value)}
                          className={selectClass}
                        >
                          <option value="savings">Savings</option>
                          <option value="checking">Checking</option>
                        </select>
                        <select
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                          className={selectClass}
                        >
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                        </select>
                        <Button type="submit" disabled={isLoading}>
                          Create account
                        </Button>
                      </form>
                    )}
                  </div>
                ) : (
                  <div className="relative mt-auto flex items-end justify-between gap-3 pt-6">
                    <div className="space-y-2">
                      <p className="text-[11px] tracking-wider text-ink/40 uppercase">
                        Currency
                      </p>
                      <div className="flex gap-1.5">
                        {(["USD", "EUR"] as const).map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => setCardCurrency(code)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide transition ${
                              cardCurrency === code
                                ? "bg-ink text-paper"
                                : "bg-white/80 text-ink/55 ring-1 ring-line hover:text-ink"
                            }`}
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCreateCard}
                      disabled={isLoading}
                      className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper shadow-[0_16px_40px_-24px_rgba(12,18,34,0.7)] transition hover:scale-[1.03] hover:bg-ink-soft disabled:opacity-50"
                      aria-label={`Create ${cardCurrency} card`}
                    >
                      <Plus className="h-6 w-6 transition group-hover:rotate-90" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </Pagination>

        {isCreateSlide && hasAccount && (
          <p className="text-center text-xs text-ink/40 sm:text-left">
            Choose currency, then tap + to issue a Syncore card.
          </p>
        )}

        {current && (
          <div className="rounded-2xl border border-line bg-white/60 p-4 backdrop-blur-sm">
            <p className="text-xs font-semibold tracking-[0.18em] text-ink/40 uppercase">
              Transactions
            </p>
            {transactions && transactions.length > 0 ? (
              <ul className="mt-3 divide-y divide-line/70">
                {transactions
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt).getTime() -
                      new Date(a.createdAt).getTime(),
                  )
                  .map((transaction) => {
                    const isOutgoing =
                      transaction.fromCardNumber === current.cardNumber;
                    const isIncoming =
                      transaction.toCardNumber === current.cardNumber;
                    const otherCard = isOutgoing
                      ? transaction.toCardNumber
                      : transaction.fromCardNumber;
                    const sign = isOutgoing ? "−" : "+";
                    const amountColor = isOutgoing
                      ? "text-red-600"
                      : isIncoming
                        ? "text-emerald-600"
                        : "text-ink";

                    return (
                      <li
                        key={transaction._id}
                        className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium capitalize text-ink">
                            {transaction.type}
                            {isOutgoing
                              ? " sent"
                              : isIncoming
                                ? " received"
                                : ""}
                          </p>
                          {otherCard && (
                            <p className="mt-0.5 truncate font-mono text-xs text-ink/40">
                              {isOutgoing ? "to" : "from"}{" "}
                              {formatCardNumber(otherCard)}
                            </p>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          <p
                            className={`font-display text-base ${amountColor}`}
                          >
                            {sign}
                            {transaction.amount} {transaction.currency}
                          </p>
                          <p className="mt-0.5 text-[11px] text-ink/40">
                            {new Date(
                              transaction.createdAt,
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </li>
                    );
                  })}
              </ul>
            ) : (
              <div className="mt-4 py-2 text-center sm:text-left">
                <p className="text-sm text-ink/55">No transactions yet</p>
                <p className="mt-1 text-xs text-ink/40">
                  After your first transfer, activity for this card will show up
                  here.
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-line bg-white/75 p-5 shadow-[0_24px_60px_-42px_rgba(12,18,34,0.5)] backdrop-blur-sm sm:p-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-ink/40 uppercase">
          Move money
        </p>
        <h2 className="font-display mt-1 text-2xl text-ink">Transfer</h2>
        <p className="mt-1 text-sm text-ink/50">
          Send by card number between Syncore wallets.
        </p>

        <form onSubmit={handleTransfer} className="mt-6 space-y-4">
          <label className="block space-y-1.5 text-sm">
            <span className="text-ink/50">From</span>
            <select
              value={current?.cardNumber || transferForm.fromCardNumber}
              onChange={(e) =>
                setTransferForm({
                  ...transferForm,
                  fromCardNumber: e.target.value,
                })
              }
              className={selectClass}
            >
              {cards?.map((card) => (
                <option key={card._id} value={card.cardNumber}>
                  {formatCardNumber(card.cardNumber)} ({card.currency})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5 text-sm">
            <span className="text-ink/50">To card number</span>
            <Input
              type="text"
              placeholder="16-digit card number"
              value={transferForm.toCardNumber}
              onChange={(e) =>
                setTransferForm({
                  ...transferForm,
                  toCardNumber: e.target.value,
                })
              }
            />
          </label>

          <label className="block space-y-1.5 text-sm">
            <span className="text-ink/50">Amount</span>
            <Input
              type="number"
              value={transferForm.amount.toString()}
              onChange={(e) =>
                setTransferForm({
                  ...transferForm,
                  amount: Number(e.target.value),
                })
              }
            />
          </label>

          <Button
            type="submit"
            className="bg-sea hover:bg-sea-deep"
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Transfer"}
          </Button>
        </form>
      </section>

      {isDeleteOpen &&
        current &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px]"
            onClick={() => !isDeleting && setIsDeleteOpen(false)}
            role="presentation"
          >
            <div
              className="w-full max-w-md rounded-2xl border border-line bg-paper p-6 shadow-[0_30px_80px_-40px_rgba(12,18,34,0.65)]"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-card-title"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-ink/40 uppercase">
                Confirm
              </p>
              <h3
                id="delete-card-title"
                className="font-display mt-2 text-2xl text-ink"
              >
                Delete this card?
              </h3>
              <p className="mt-2 text-sm text-ink/55">
                This action cannot be undone. The card below will be permanently
                removed from your wallet.
              </p>

              <div className="mt-5 rounded-xl border border-line bg-white/80 px-4 py-3">
                <p className="text-[11px] tracking-wider text-ink/40 uppercase">
                  Card number
                </p>
                <p className="mt-1 font-mono text-base tracking-[0.12em] text-ink">
                  {formatCardNumber(current.cardNumber)}
                </p>
                <p className="mt-1 text-sm text-ink/45">
                  {current.balance ?? 0} {current.currency} · {current.type}
                </p>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  onClick={() => setIsDeleteOpen(false)}
                  disabled={isDeleting}
                  className="w-auto border-line bg-white text-ink hover:bg-mist"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={handleDeleteCard}
                  disabled={isDeleting}
                  className="w-auto border-red-200 bg-red-600 text-white hover:bg-red-700"
                >
                  {isDeleting ? "Deleting..." : "Delete card"}
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
