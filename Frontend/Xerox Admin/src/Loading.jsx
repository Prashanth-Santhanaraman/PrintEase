import React, { useState,useEffect } from "react";
import { CSSProperties } from "react";
import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

function Loading() {
  let [loading, setLoading] = useState(true);
  let [color, setColor] = useState("#ffffff");

  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 10000); // 10 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="flex justify-center items-center h-screen bg-neutral-100">
        <div className="sweet-loading">
          {/* <button onClick={() => setLoading(!loading)}>Toggle Loader</button> */}
          {/* <input
        value={color}
        onChange={(input) => setColor(input.target.value)}
        placeholder="Color of the loader"
      /> */}

          <ClipLoader
            color={"#dsfdsf"}
            loading={loading}
            cssOverride={override}
            size={50}
            aria-label="Loading Spinner"
            data-testid="loader"
          />

          {showMessage && (
            <h1 className="mt-4">
              Takes More time ! Try refreshing the page !
            </h1>
          )}
        </div>
      </div>
    </>
  );
}

export default Loading;
