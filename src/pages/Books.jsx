import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, QrCode, ScanLine, X, Book } from 'lucide-react';

const initialBooks = [
  { id: 1, title: 'Harry Potter', author: 'J.K. Rowling', category: 'Fantasy', available: 5, location: 'Stack A3, Row 4', barcode: '1001', coverUrl: 'https://images.unsplash.com/photo-1618666012174-83b441c0bc76?w=400&q=80', description: 'The famous story of the boy who lived.' },
  { id: 2, title: 'Design Patterns', author: 'Erich Gamma', category: 'Technology', available: 2, location: 'Stack C1, Row 2', barcode: '1002', coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80', description: 'Elements of Reusable Object-Oriented Software.' },
  { id: 3, title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', available: 0, location: 'Stack C1, Row 3', barcode: '1003', coverUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80', description: 'A Handbook of Agile Software Craftsmanship.' },
  { id: 4, title: '1984', author: 'George Orwell', category: 'Fiction', available: 8, location: 'Stack F3, Row 5', barcode: '1004', coverUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80', description: 'A dystopian social science fiction novel and cautionary tale.' },
];

const Books = () => {
  const [books, setBooks] = useState(initialBooks);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [scanModalOpen, setScanModalOpen] = useState(false);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [scannedBook, setScannedBook] = useState(null);
  const [scanError, setScanError] = useState('');

  const handleScanSubmit = (e) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;
    
    const found = books.find(b => b.barcode === barcodeInput.trim());
    if (found) {
      setScannedBook(found);
      setScanError('');
    } else {
      setScannedBook(null);
      setScanError('Book not found with that barcode.');
    }
  };

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInstantCheckout = (id) => {
    setBooks(books.map(book => {
      if (book.id === id && book.available > 0) {
        alert(`QR Scan Success! "${book.title}" instantly fully checked out.`);
        return { ...book, available: book.available - 1 };
      }
      return book;
    }));
  };

  return (
    <div className="books-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Book Catalog</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }} onClick={() => { setScanModalOpen(true); setScannedBook(null); setBarcodeInput(''); setScanError(''); }}>
            <ScanLine size={18} /> Scan Barcode
          </button>
          <button className="btn btn-primary">
            <Plus size={18} /> Add Book
          </button>
        </div>
      </div>

      <div style={{ padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem', marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search books by title or author..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '0.75rem 1rem 0.75rem 2.5rem', 
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              backgroundColor: 'rgba(0,0,0,0.2)',
              color: 'white',
              outline: 'none'
            }}
          />
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Availability</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map(book => (
              <tr key={book.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img 
                      src={book.coverUrl} 
                      alt={book.title} 
                      style={{ width: '40px', height: '60px', objectFit: 'cover', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} 
                    />
                    <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{book.title}</span>
                  </div>
                </td>
                <td>{book.author}</td>
                <td><span className="badge badge-primary">{book.category}</span></td>
                <td>
                  {book.available > 0 
                    ? <span className="badge badge-success">{book.available} Available</span>
                    : <span className="badge badge-danger">Out of Stock</span>
                  }
                </td>
                <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{book.location}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className="btn-icon" 
                      title="QR Instant Checkout" 
                      style={{ color: 'var(--success)' }}
                      onClick={() => handleInstantCheckout(book.id)}
                      disabled={book.available === 0}
                    >
                      <QrCode size={16} />
                    </button>
                    <button 
                      className="btn-icon" 
                      title="Read eBook" 
                      style={{ color: 'var(--accent-primary)' }}
                      onClick={() => alert(`Opening the eBook version of "${book.title}" in the digital reader...`)}
                    >
                      <Book size={16} />
                    </button>
                    <button className="btn-icon" title="Edit"><Edit2 size={16} /></button>
                    <button className="btn-icon" title="Delete" style={{ color: 'var(--danger)' }}><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredBooks.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                  No books found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {scanModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem', width: '90%', maxWidth: '600px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow), var(--glow)' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Barcode Scanner</h2>
              <button className="btn-icon" onClick={() => setScanModalOpen(false)}><X size={20} /></button>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <form onSubmit={handleScanSubmit} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Enter barcode (e.g., 1001, 1002)..." 
                  value={barcodeInput}
                  onChange={(e) => setBarcodeInput(e.target.value)}
                  style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'white', outline: 'none' }}
                />
                <button type="submit" className="btn btn-primary">Search</button>
              </form>
              
              {scanError && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{scanError}</div>}
              
              {scannedBook && (
                <div style={{ display: 'flex', gap: '1.5rem', backgroundColor: 'var(--bg-primary)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                  <img src={scannedBook.coverUrl} alt={scannedBook.title} style={{ width: '120px', height: '180px', objectFit: 'cover', borderRadius: '0.25rem', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>{scannedBook.title}</h3>
                    <p style={{ margin: '0 0 1rem 0', color: 'var(--text-secondary)' }}>By {scannedBook.author}</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Category</div>
                        <div style={{ fontWeight: 500 }}>{scannedBook.category}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Status</div>
                        <div>
                          {scannedBook.available > 0 
                            ? <span className="badge badge-success">{scannedBook.available} Available</span>
                            : <span className="badge badge-danger">Out of Stock</span>}
                        </div>
                      </div>
                      <div style={{ gridColumn: 'span 2' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Location</div>
                        <div style={{ fontWeight: 500 }}>{scannedBook.location}</div>
                      </div>
                    </div>
                    
                    <div style={{ fontSize: '0.875rem', lineHeight: 1.5, color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                      "{scannedBook.description}"
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Books;
