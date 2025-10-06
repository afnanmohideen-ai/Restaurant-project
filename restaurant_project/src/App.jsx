import './App.css'

function Header() {
  return (
    <header>
      <h1>Delicious Eats</h1>
      <nav>
        <ul style={{ display: 'flex', gap: '1rem', listStyle: 'none', padding: 0 }}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About Us</h2>
      <p>
        Welcome to Delicious Eats! We serve a fusion of Mediterranean and Asian cuisine in a cozy, family-friendly atmosphere.
      </p>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu">
      <h2>Our Menu</h2>
      <ul>
        <li>
          <strong>Spicy Chicken Curry</strong> – Tender chicken cooked in a rich, spicy sauce.
        </li>
        <li>
          <strong>Vegetable Stir-Fry</strong> – Fresh veggies tossed in a savory soy-ginger glaze.
        </li>
        <li>
          <strong>Mediterranean Salad</strong> – Crisp greens, olives, feta, and a zesty lemon dressing.
        </li>
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact">
      <p>
        Contact us: <a href="mailto:info@deliciouseats.com">info@deliciouseats.com</a> | <a href="tel:+1234567890">+1 (234) 567-890</a>
      </p>
    </footer>
  );
}

function App() {
  return (
    <div>
      <Header />
      <About />
      <Menu />
      <Footer />
    </div>
  );
}

export default App