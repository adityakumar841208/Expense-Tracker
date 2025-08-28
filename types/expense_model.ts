type Expense = {
  id: string;
  amount: number;
  category: string;
  note?: string;
  date: string; // ISO string
};

export default Expense;