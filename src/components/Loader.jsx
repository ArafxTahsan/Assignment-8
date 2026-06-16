export default function Loader({ fixed = false, label = "Loading" }) {
  return (
    <div className={`loader-wrap ${fixed ? "fixed" : ""}`}>
      <span className="loader" aria-label={label}></span>
    </div>
  );
}
