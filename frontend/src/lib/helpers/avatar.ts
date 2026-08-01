export const getAvatarUrl = (avatar: string) => {
  if (!avatar) {
    return null;
  }
  return `${process.env.NEXT_PUBLIC_API_URL}/${avatar.replace(/\\/g, "/")}`;
};
