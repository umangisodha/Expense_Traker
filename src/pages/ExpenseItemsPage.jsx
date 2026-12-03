
import { useEffect, useState } from "react";
import { FaPlus, FaXmark } from "react-icons/fa6";
import { v4 as uuidv4 } from "uuid";
import { useTheme } from "../context/ThemeContext";
import "../styles/ExpenseItemsPage.css";

const API_URL = "https://dummyjson.com/products";
const ITEMS_PER_PAGE = 6;
const INITIAL_FORM = {
  amount: "",
  type: "",
  title: "",
  description: "",
};

export default function ExpenseItemsPage() {
  const { theme } = useTheme();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [itemForm, setItemForm] = useState(INITIAL_FORM);

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Could not load expense items.");
        }

        const data = await response.json();
        if (!Array.isArray(data.products)) {
          throw new Error("Expense items response was invalid.");
        }

        if (isMounted) setProducts(data.products);
      } catch (fetchError) {
        if (isMounted) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "Could not load expense items."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleProducts = products.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setItemForm((previous) => ({ ...previous, [name]: value }));
  };

  const closeAddForm = () => {
    setIsAddFormOpen(false);
    setItemForm(INITIAL_FORM);
  };

  const handleAddItem = (event) => {
    event.preventDefault();
    const newItem = {
      id: uuidv4(),
      price: Number(itemForm.amount),
      category: itemForm.type,
      title: itemForm.title.trim(),
      description: itemForm.description.trim(),
    };
    setProducts((previous) => [newItem, ...previous]);
    setError("");
    setCurrentPage(1);
    closeAddForm();
  };

  return (
    <div className={`expense-items-page ${theme}`}>
      <main className="expense-item">
        <header className="items-header">
          <div className="items-heading">
            <h1>Expense Items</h1>
            <p>Browse items and their prices from the API.</p>
          </div>
          <button
            type="button"
            className="add-item-button"
            aria-label="Add expense item"
            onClick={() => setIsAddFormOpen(true)}
          >
            <FaPlus aria-hidden="true" />
            <span>Add Item</span>
          </button>
        </header>

        {isAddFormOpen && (
          <div
            className="items-form-overlay"
            onClick={closeAddForm}
          >
            <section
              className="item-form-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="item-form-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="item-form-heading">
                <div>
                  <span className="item-form-eyebrow">NEW ENTRY</span>
                  <h2 id="item-form-title">Add Expense Item</h2>
                  <p>Enter the details for the item you want to track.</p>
                </div>
                <button
                  type="button"
                  className="close-item-form"
                  aria-label="Close form"
                  onClick={closeAddForm}
                >
                  <FaXmark aria-hidden="true" />
                </button>
              </div>

              <form className="item-form" onSubmit={handleAddItem}>
                <div className="item-form-field">
                  <label htmlFor="item-amount">Amount</label>
                  <div className="amount-input">
                    <span aria-hidden="true">$</span>
                    <input
                      id="item-amount"
                      name="amount"
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="0.00"
                      value={itemForm.amount}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="item-form-field">
                  <label htmlFor="item-type">Type</label>
                  <select
                    id="item-type"
                    name="type"
                    value={itemForm.type}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="" disabled>
                      Select a type
                    </option>
                    <option value="food">Food</option>
                    <option value="shopping">Shopping</option>
                    <option value="transportation">Transportation</option>
                    <option value="utilities">Utilities</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="item-form-field">
                  <label htmlFor="item-title">Title</label>
                  <input
                    id="item-title"
                    name="title"
                    type="text"
                    placeholder="e.g. Weekly groceries"
                    value={itemForm.title}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="item-form-field item-description-field">
                  <label htmlFor="item-description">Description</label>
                  <textarea
                    id="item-description"
                    name="description"
                    rows="4"
                    placeholder="Add a few details about this expense..."
                    value={itemForm.description}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="item-form-actions">
                  <button
                    type="button"
                    className="cancel-item-button"
                    onClick={closeAddForm}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="save-item-button">
                    Save item
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        {loading && <p className="items-message">Loading items...</p>}
        {!loading && error && (
          <p className="items-message items-error" role="alert">
            {error}
          </p>
        )}
        {!loading && !error && (
          <section className="items-grid" aria-label="Expense items">
            {visibleProducts.map((product) => (
              <article className="item-card" key={product.id}>
                <div className="item-card-top">
                  <span>{product.category}</span>
                  <strong>${product.price}</strong>
                </div>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
              </article>
            ))}
          </section>
        )}

        {!loading && !error && totalPages > 1 && (
          <div className="pagination">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
