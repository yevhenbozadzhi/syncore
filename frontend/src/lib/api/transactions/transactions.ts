export const createTransfer = async (
  fromCardNumber: string,
  toCardNumber: string,
  amount: number,
  currency: string = "USD",
) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/transactions/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({
          type: "transfer",
          currency,
          fromCardNumber,
          toCardNumber,
          amount,
        }),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to create transfer",
      };
    }
    return {
      success: true,
      message: "Transfer created successfully",
      transaction: data.transaction,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to create transfer",
    };
  }
};
