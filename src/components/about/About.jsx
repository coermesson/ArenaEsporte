import './About.css';

export default function About({ introducao }) {
  return (
    <div className="arena-description">
      <p>
        {introducao}
      </p>
    </div>
  );
}