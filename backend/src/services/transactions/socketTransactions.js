import { getIo } from "../../socket/socket.js";

export const sendTransactionToSocket = ({
  toUserId,
  fromUserId,
  transaction,
}) => {
  getIo().to(`user_${toUserId}`).emit("transaction", transaction);
  getIo().to(`user_${fromUserId}`).emit("transaction", transaction);
  console.log("Transaction sent to socket");
  return {
    success: true,
    message: "Transaction sent to socket",
  };
};
