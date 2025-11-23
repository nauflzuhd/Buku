import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faTrash, faX, faPlus } from '@fortawesome/free-solid-svg-icons';
import './App.css';

// --- Data Dummy Awal ---
const initialData = [
  { id: 1, title: "Atomic Habits", author: "James Clear", publisher: "Penguin", year: "2018-10-16" },
  { id: 2, title: "The Psychology of Money", author: "Morgan Housel", publisher: "Harriman House", year: "2020-09-08" },
  { id: 3, title: "Deep Work", author: "Cal Newport", publisher: "Grand Central", year: "2016-01-05" },
];

// --- Ikon ---
const IconEdit = () => <FontAwesomeIcon icon={faPenToSquare} />;
const IconTrash = () => <FontAwesomeIcon icon={faTrash} />;
const IconX = () => <FontAwesomeIcon icon={faX} />;
const IconPlus = () => <FontAwesomeIcon icon={faPlus} />;

// --- Halaman Detail (Bonus) ---
const BookDetail = ({ books }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) return <div className="app-container"><h2>Buku tidak ditemukan!</h2></div>;

  return (
      <div className="app-container detail-page">
        <button onClick={() => navigate('/')} className="btn btn-secondary" style={{marginBottom:'20px'}}>Let's go back</button>
        <div className="card detail-content">
        <h1>{book.title}</h1>
        <div className="detail-row"><span className="detail-label">Penulis:</span> <span>{book.author}</span></div>
        <div className="detail-row"><span className="detail-label">Penerbit:</span> <span>{book.publisher}</span></div>
        <div className="detail-row"><span className="detail-label">Tahun:</span> <span>{book.year}</span></div>
      </div>
    </div>
  );
};

// --- Halaman Utama (Dashboard Manager) ---
const Dashboard = ({ books, onAddBook, onUpdateBook, onDeleteBook }) => {
  const [formData, setFormData] = useState({ id: '', title: '', author: '', publisher: '', year: '' });
  const [isEditing, setIsEditing] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author) return alert("Judul dan Penulis wajib diisi!");

    if (isEditing) {
      onUpdateBook(formData);
    } else {
      const nextId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
      onAddBook({ ...formData, id: nextId });
    }
    handleCancel();
  };

  // Handle Klik Edit
  const handleEditClick = (book) => {
    setFormData(book);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Batal
  const handleCancel = () => {
    setIsEditing(false);
    setFormData({ id: '', title: '', author: '', publisher: '', year: '' });
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Book Manager Pro</h1>
        <p>Kelola koleksi perpustakaan Anda dengan mudah</p>
      </header>

      {/* Layout 2 Kolom Utama */}
      <div className="main-layout">
        
        {/* Form */}
        <div className="card">
          <div className="card-header">
            <h2>{isEditing ? 'Edit Buku' : 'Tambah Buku Baru'}</h2>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Judul Buku</label>
              <input className="form-input" name="title" value={formData.title} onChange={handleChange} placeholder="Contoh: Atomic Habits" />
            </div>
            <div className="form-group">
              <label>Penulis</label>
              <input className="form-input" name="author" value={formData.author} onChange={handleChange} placeholder="Nama penulis" />
            </div>
            <div className="form-group">
              <label>Tanggal Publikasi (DD-MM-YYYY)</label>
              <input className="form-input" type="date" name="year" value={formData.year} onChange={handleChange} />
            </div>
             <div className="form-group">
              <label>Penerbit</label>
              <input className="form-input" name="publisher" value={formData.publisher} onChange={handleChange} placeholder="Nama penerbit" />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                 {isEditing ? <IconEdit /> : <IconPlus />}
                 {isEditing ? 'Update Book' : 'Add Book'}
              </button>
              {isEditing && (
                <button type="button" onClick={handleCancel} className="btn btn-secondary">
                  <IconX /> Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Daftar Buku */}
        <div className="card">
           <div className="card-header">
            <h2>Koleksi Anda ({books.length})</h2>
          </div>
          
          <div className="book-list-container">
             <div className="list-headers">
                <span>Title</span>
                <span>Author</span>
                <span>Date</span>
                <span>Publisher</span>
                <span style={{textAlign: 'right'}}>Actions</span>
             </div>

            {books.length === 0 ? (
              <div className="empty-state">Belum ada buku. Tambahkan buku terlebih dahulu.</div>
            ) : (
              books.map((book) => (
                <div key={book.id} className="book-item">
                  <div className="book-info">
                    <h3><Link to={`/book/${book.id}`} style={{textDecoration: 'none', color: 'inherit'}}>{book.title}</Link></h3>
                  </div>
                  <div className="book-meta">{book.author}</div>
                  <div className="book-meta">{book.year}</div>
                  <div className="book-meta">{book.publisher}</div>
                  <div className="action-buttons">
                    <button onClick={() => handleEditClick(book)} className="btn-icon edit" title="Edit">
                      <IconEdit />
                    </button>
                    <button onClick={() => { if(window.confirm('Hapus buku ini?')) onDeleteBook(book.id) }} className="btn-icon delete" title="Hapus">
                      <IconTrash />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [books, setBooks] = useState(initialData);

  const addBook = (newBook) => setBooks([...books, newBook]);
  const updateBook = (updatedBook) => setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
  const deleteBook = (id) => setBooks(books.filter((b) => b.id !== id));

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard books={books} onAddBook={addBook} onUpdateBook={updateBook} onDeleteBook={deleteBook} />} />
        <Route path="/book/:id" element={<BookDetail books={books} />} />
      </Routes>
    </Router>
  );
}

export default App;