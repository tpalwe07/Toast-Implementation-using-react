import { useEffect, useRef, useState } from "react";
import Toast from "./Toast";

export default function Container() {
  const toastButtons = ["Success", "Warning", "Error"];
  const [toastList, setToastList] = useState([]);
  const timerRef = useRef({});

  const onClose = (id) => {
    clearTimeout(timerRef.current[id]);
    delete timerRef.current[id];
    setToastList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleButtonClick = (type, message) => {
    const id = Date.now();
    setToastList((prev) => {
      const result = [...prev, { id, type, message }];
      return result;
    });
    timerRef.current[id] = setTimeout(() => onClose(id), 5000);
  };

  useEffect(() => {
    return () => {
      Object.values(timerRef.current).forEach((id) => {
        clearTimeout(id);
      });
      timerRef.current = {};
    };
  }, []);

  return (
    <div className="container">
      {toastButtons.map((item) => (
        <button
          key={item}
          onClick={() => handleButtonClick(item.toLowerCase(), item)}
          className="toastButton"
        >
          {item}
        </button>
      ))}

      <div className="toastContainer">
        {toastList.map(({ id, type, message }) => (
          <div key={id}>
            <Toast
              handleClick={onClose}
              id={id}
              message={message}
              type={type}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
