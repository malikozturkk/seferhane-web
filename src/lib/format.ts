export const formatTRY = (amount: number) =>
  `₺${amount.toLocaleString("tr-TR")}`;

export const padStep = (index: number) => String(index + 1).padStart(2, "0");

export const capitalizeTr = (value: string) =>
  value.charAt(0) + value.slice(1).toLocaleLowerCase("tr");

export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");
