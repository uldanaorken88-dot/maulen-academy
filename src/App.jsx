
import "./App.css";

function Header() {
  return (
    <header className="header">
      <h1>Maulen Academy</h1>
      <nav>
        <a href="#home">Басты бет</a>
        <a href="#about">Біз туралы</a>
        <a href="#services">Курстар</a>
        <a href="#contact">Байланыс</a>
      </nav>
    </header>
  );
}

function Main() {
  return (
    <main className="main" id="home">
      <h2>Maulen Academy оқу орталығына қош келдіңіз!</h2>
      <p>
        Біз сізге заманауи IT білімін үйренуге
        көмектесеміз.
      </p>
      <a href="#services" className="btn">
        Курстарды көру
      </a>
    </main>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <h2>Біз туралы</h2>
      <p>
        Maulen Academy — бағдарламалау мен
        заманауи технологияларды үйрететін
        оқу орталығы.
      </p>
    </section>
  );
}

function Services() {
  return (
    <section className="services" id="services">
      <h2>Біздің курстар</h2>

      <div className="course-list">
        <div className="course">
          <h3>Python</h3>
          <p>Python бағдарламалау тілін үйрену.</p>
        </div>

        <div className="course">
          <h3>React JS</h3>
          <p>Заманауи веб-сайт жасауды үйрену.</p>
        </div>

        <div className="course">
          <h3>Web Design</h3>
          <p>Сайт дизайнын жасауды үйрену.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <h2>Байланыс</h2>
      <p>Автор: Maulen</p>
      <p>Email: maulen@gmail.com</p>
      <p>© 2026 Maulen Academy</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <Main />
      <About />
      <Services />
      <Footer />
    </>
  );
}

export default App;
