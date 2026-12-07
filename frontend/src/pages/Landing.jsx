import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div style={{ padding: 40, textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#1d4ed8' }}>Welcome to My Portfolio</h1>
      <p style={{ fontSize: 18, maxWidth: 600, margin: '20px auto' }}>
        I'm Alamdar Syed — banking operations professional and application developer based in Toronto. Welcome to my newly updated site!
      </p>
      <div style={{ marginTop: 30 }}>
        <Link to="/projects">
          <button style={{ padding: '10px 20px', marginRight: 10, background: '#1d4ed8', color: 'white', border: 'none', borderRadius: 5, cursor: 'pointer' }}>View Projects</button>
        </Link>
        <Link to="/signin">
          <button style={{ padding: '10px 20px', background: 'white', color: '#1d4ed8', border: '1px solid #1d4ed8', borderRadius: 5, cursor: 'pointer' }}>Sign In</button>
        </Link>
      </div>
    </div>
  );
}