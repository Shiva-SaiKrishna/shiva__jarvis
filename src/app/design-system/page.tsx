import React from 'react';

export const metadata = {
  title: 'Design System | Srinivasa Computers',
};

export default function DesignSystemPage() {
  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-12)', paddingBottom: 'var(--spacing-12)' }}>
      <h1 className="mb-8">Enterprise Design System</h1>
      <p className="mb-8" style={{ color: 'var(--color-gray-800)' }}>
        This page demonstrates the Vanilla CSS design system components, tokens, and micro-interactions.
      </p>

      {/* 1. Typography */}
      <section className="mb-12">
        <h2 className="mb-6" style={{ borderBottom: '1px solid var(--color-gray-100)', paddingBottom: 'var(--spacing-4)' }}>
          1. Typography
        </h2>
        <div className="card">
          <h1>H1. Hero Header (56px)</h1>
          <h2>H2. Page Header (40px)</h2>
          <h3>H3. Section Header (32px)</h3>
          <h4>H4. Subheading (24px)</h4>
          <h5>H5. Small Heading (20px)</h5>
          <h6>H6. Tiny Heading (18px)</h6>
          <p className="mt-4">
            Body Text (16px): The quick brown fox jumps over the lazy dog. This demonstrates the Inter font
            with our base text size and line height.
          </p>
          <small>Small text (14px) - Useful for disclaimers and footer notes.</small>
        </div>
      </section>

      {/* 2. Colors */}
      <section className="mb-12">
        <h2 className="mb-6" style={{ borderBottom: '1px solid var(--color-gray-100)', paddingBottom: 'var(--spacing-4)' }}>
          2. Brand Colors
        </h2>
        <div className="grid-12 md:grid-cols-4 lg:grid-cols-6 mb-6">
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-blue-500)', color: 'var(--color-white)' }}>
            <strong>blue-500</strong>
            <small>#007DBA</small>
          </div>
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-blue-600)', color: 'var(--color-white)' }}>
            <strong>blue-600</strong>
            <small>#00608F</small>
          </div>
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-blue-50)', color: 'var(--color-blue-600)' }}>
            <strong>blue-50</strong>
            <small>#E5F5FC</small>
          </div>
        </div>

        <h3 className="mb-4">Neutrals & Semantics</h3>
        <div className="grid-12 md:grid-cols-4 lg:grid-cols-6">
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-gray-900)', color: 'var(--color-white)' }}>
            <strong>gray-900</strong>
          </div>
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-gray-800)', color: 'var(--color-white)' }}>
            <strong>gray-800</strong>
          </div>
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-gray-100)', color: 'var(--color-gray-900)' }}>
            <strong>gray-100</strong>
          </div>
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-success)', color: 'var(--color-white)' }}>
            <strong>Success</strong>
          </div>
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-warning)', color: 'var(--color-gray-900)' }}>
            <strong>Warning</strong>
          </div>
          <div className="card p-6 flex flex-col items-center justify-center gap-2" style={{ backgroundColor: 'var(--color-error)', color: 'var(--color-white)' }}>
            <strong>Error</strong>
          </div>
        </div>
      </section>

      {/* 3. Buttons */}
      <section className="mb-12">
        <h2 className="mb-6" style={{ borderBottom: '1px solid var(--color-gray-100)', paddingBottom: 'var(--spacing-4)' }}>
          3. Buttons
        </h2>
        <div className="card flex flex-col md:flex-row gap-6 items-center">
          <button className="btn btn-primary">Primary Button</button>
          <button className="btn btn-secondary">Secondary Button</button>
          <button className="btn btn-ghost">Ghost Button</button>
          <button className="btn btn-primary" disabled>Disabled</button>
        </div>
      </section>

      {/* 4. Badges & Forms */}
      <section className="mb-12">
        <h2 className="mb-6" style={{ borderBottom: '1px solid var(--color-gray-100)', paddingBottom: 'var(--spacing-4)' }}>
          4. Badges & Forms
        </h2>
        <div className="grid-12 md:grid-cols-2">
          {/* Badges */}
          <div className="card">
            <h3 className="mb-4">Badges</h3>
            <div className="flex gap-4 mb-4">
              <span className="badge badge-new">New</span>
              <span className="badge badge-sale">Sale</span>
              <span className="badge badge-info">In Stock</span>
            </div>
            
            <h3 className="mb-4 mt-8">Search Bar</h3>
            <div className="search-bar">
              <input type="text" className="search-input" placeholder="Search for products, brands..." />
              <button className="search-btn">Search</button>
            </div>
          </div>

          {/* Forms */}
          <div className="card">
            <h3 className="mb-4">Form Elements</h3>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="john@company.com" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Cards */}
      <section className="mb-12">
        <h2 className="mb-6" style={{ borderBottom: '1px solid var(--color-gray-100)', paddingBottom: 'var(--spacing-4)' }}>
          5. Product Cards
        </h2>
        <div className="grid-12 md:grid-cols-3">
          {/* Product 1 */}
          <div className="product-card">
            <div style={{ padding: 'var(--spacing-4)', position: 'absolute', top: 0, right: 0, zIndex: 10 }}>
              <span className="badge badge-new">New</span>
            </div>
            <div style={{ height: '200px', backgroundColor: 'var(--color-gray-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'var(--color-gray-800)' }}>Image Placeholder</span>
            </div>
            <div className="product-card-content">
              <h3 className="product-title">HP EliteBook 840 G8</h3>
              <p style={{ color: 'var(--color-gray-800)', fontSize: 'var(--text-sm)', flexGrow: 1 }}>
                Intel Core i7, 16GB RAM, 512GB SSD. Enterprise security built-in.
              </p>
              <div className="product-price">$1,299.00</div>
              <button className="btn btn-primary w-full" style={{ width: '100%' }}>Add to Cart</button>
            </div>
          </div>

          {/* Product 2 */}
          <div className="product-card">
            <div style={{ height: '200px', backgroundColor: 'var(--color-gray-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'var(--color-gray-800)' }}>Image Placeholder</span>
            </div>
            <div className="product-card-content">
              <h3 className="product-title">Dell Latitude 7420</h3>
              <p style={{ color: 'var(--color-gray-800)', fontSize: 'var(--text-sm)', flexGrow: 1 }}>
                14&quot; FHD, Intel Core i5, 8GB RAM, 256GB SSD.
              </p>
              <div className="product-price">$949.00</div>
              <button className="btn btn-secondary w-full" style={{ width: '100%' }}>View Details</button>
            </div>
          </div>
          
          {/* Skeleton Loaders */}
          <div className="product-card p-6" style={{ padding: 'var(--spacing-6)' }}>
            <div className="skeleton mb-4" style={{ height: '160px', width: '100%' }}></div>
            <div className="skeleton mb-2" style={{ height: '24px', width: '80%' }}></div>
            <div className="skeleton mb-4" style={{ height: '16px', width: '60%' }}></div>
            <div className="skeleton" style={{ height: '40px', width: '100%', marginTop: 'auto' }}></div>
          </div>
        </div>
      </section>
      
      {/* 6. Header / Footer Preview */}
      <section className="mb-12">
        <h2 className="mb-6" style={{ borderBottom: '1px solid var(--color-gray-100)', paddingBottom: 'var(--spacing-4)' }}>
          6. Navigation Structure
        </h2>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <header className="header" style={{ position: 'relative' }}>
            <div className="header-content" style={{ padding: '0 var(--spacing-6)' }}>
              <div style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-xl)' }}>Srinivasa Computers</div>
              <nav className="nav-links">
                <a href="#" className="nav-link">Laptops</a>
                <a href="#" className="nav-link">Desktops</a>
                <a href="#" className="nav-link">Printers</a>
                <a href="#" className="nav-link">Networking</a>
              </nav>
              <div>
                <button className="btn btn-primary" style={{ padding: 'var(--spacing-1) var(--spacing-4)' }}>Contact</button>
              </div>
            </div>
          </header>
          <div style={{ height: '200px', backgroundColor: 'var(--color-gray-50)' }}></div>
          <footer className="footer" style={{ padding: 'var(--spacing-8) var(--spacing-6)' }}>
            <div className="footer-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div>
                <h4 className="footer-title">Products</h4>
                <a href="#" className="footer-link">Laptops & PCs</a>
                <a href="#" className="footer-link">Printers</a>
              </div>
              <div>
                <h4 className="footer-title">Services</h4>
                <a href="#" className="footer-link">IT Services</a>
                <a href="#" className="footer-link">CCTV Setup</a>
              </div>
              <div>
                <h4 className="footer-title">Company</h4>
                <a href="#" className="footer-link">About Us</a>
                <a href="#" className="footer-link">Contact</a>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
