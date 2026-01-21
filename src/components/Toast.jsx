export default function Toast({ id, message, type, handleClick }) {
  return (
    <button className={`toast_Popup toast_${type}`}>
      {message} Toast <span onClick={() => handleClick(id)}>X</span>
    </button>
  );
}
