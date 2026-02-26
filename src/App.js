import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/expenses";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  // FETCH EXPENSES (READ)
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setExpenses(data);
  };

  // ADD EXPENSE (CREATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newExpense = {
      title,
      amount: Number(amount),
    };

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newExpense),
    });

    setTitle("");
    setAmount("");
    fetchExpenses();
  };

  // DELETE EXPENSE
  const deleteExpense = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  // TOTAL CALCULATION
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Dashboard</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <button type="submit">Add Expense</button>
      </form>

      {expenses.length === 0 ? (
        <p>No expenses found</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              {expense.title} - ₹{expense.amount}
              <button onClick={() => deleteExpense(expense.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default App;
