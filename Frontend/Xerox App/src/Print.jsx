import { useState, useEffect } from "react";
import axios from "axios";

export default function Print() {
  const [amount, setAmount] = useState("");
  const [pdfPages, setPdfPages] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [copiesCount, setCopiesCount] = useState("1");
  const [paperColor, setPaperColor] = useState("Black and White");
  const [paperSize, setPaperSize] = useState("A3");
  const [printSide, setPrintSide] = useState("Single Side Print");
  const [walletAmount, setWalletAmount] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setWalletAmount(res.data.userInfo.wallet);
        console.log(res);
      })
      .catch((err) => console.error(err));
    if (!pdfPages) return;
    const blankAndWhite = 2;
    const color = 5;
    let amount = 0;
    if (paperColor === "Black and White") {
      amount = blankAndWhite * Number(pdfPages) * Number(copiesCount);
    } else {
      amount = color * Number(pdfPages) * Number(copiesCount);
    }
    setAmount(amount);
  }, [pdfPages, copiesCount, paperColor]);

  // const calculateAmount = (e) => {
  //   e.preventDefault();
  //   const blankAndWhite = 2;
  //   const color = 5;
  //   let amount = 0;
  //   if (paperColor === "Black and White") {
  //     amount = blankAndWhite * pdfPages;
  //     amount = amount * Number(copiesCount);
  //   } else {
  //     amount = color * pdfPages;
  //     amount = amount * Number(copiesCount);
  //   }
  //   console.log(amount);
  //   setAmount(amount);
  //   // handleWalletAmountCheck();
  // };

  const handleWalletAmountCheck = (e) => {
    e.preventDefault();
    axios
      .get(
        "http://localhost:4000/api/xerox/getWalletStatus",
        { amount: amount },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      )
      .then((res) => {
        if (!res.isAmountAvaliable) {
          return alert("No sufficient amount in wallet");
        }
        handleSubmit();
      })
      .catch((err) => console.error(err));
  };

  const payThroughWallet = (e) => {
    e.preventDefault();
    
    if (walletAmount < amount) {
      alert("No sufficient balance in wallet");
      return;
    }
    setLoading(true);
    axios
      .post(
        "http://localhost:4000/api/xerox/deductAmountFromWallet",
        { amount: amount },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      )
      .then((res) => {
        console.log(res);
        handleSubmit();
      })
      .catch((err) => console.error(err));
  };

  const handleSubmit = (e) => {
    // e.preventDefault();
    const formData = new FormData();
    formData.append("file", selectedFile); // selectedFile is your file state
    formData.append("title", title);
    formData.append("description", description);
    formData.append("copies", copiesCount);
    formData.append("paperColor", paperColor);
    formData.append("paperSize", paperSize);
    formData.append("printSides", printSide);

    axios
      .post("http://localhost:4000/api/xerox/addNewDocumentDetails", formData, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  };

  const handlePDFPageCountAndAmount = (e) => {
    e.preventDefault();
    const fileInput = document.querySelector('input[type="file"]');
    if (!fileInput.files[0]) {
      alert("Please select a PDF file first.");
      return;
    }
    const formData = new FormData();
    formData.append("file", fileInput.files[0]);
    setSelectedFile(fileInput.files[0]);
    axios
      .post("http://localhost:4000/api/xerox/getPDFPages", formData, {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setPdfPages(res.data.numPages);
      })
      .catch((err) => console.error(err));

    // calculateAmount();
  };

  return (
    <>
      {loading ? (
        <>
          <div className="flex justify-center items-center min-h-screen">
            <button className="btn btn-wide">
              <span className="loading loading-spinner"></span>
              Processing your order
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-center items-center my-12">
            <div className="p-6 bg-blue-100 rounded-md">
              <h1 className="font-bold text-2xl mb-4">Print Details</h1>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Title</legend>
                <input
                  type="text"
                  className="input w-xl"
                  placeholder="Type here"
                  onChange={(e) => setTitle(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Description</legend>
                <textarea
                  className="textarea h-24 w-xl"
                  placeholder="Any note ? mention here"
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Choose a document</legend>
                <input
                  type="file"
                  className="file-input file-input-neutral w-full"
                  onChange={handlePDFPageCountAndAmount}
                />
                <label className="label">Max size 10MB</label>
              </fieldset>

              <div className="flex justify-between">
                <fieldset className="fieldset w-full mr-2">
                  <legend className="fieldset-legend">How many copies ?</legend>
                  <select
                    defaultValue="Pick a browser"
                    className="select"
                    onChange={(e) => setCopiesCount(e.target.value)}
                  >
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                  </select>
                </fieldset>

                <fieldset className="fieldset w-full">
                  <legend className="fieldset-legend">Paper color</legend>
                  <select
                    defaultValue="Pick a browser"
                    className="select"
                    onChange={(e) => setPaperColor(e.target.value)}
                  >
                    <option value={"Black and White"}>Black and White</option>
                    <option value={"Color"}>Color</option>
                  </select>
                </fieldset>
              </div>

              <div className="flex justify-between">
                <fieldset className="fieldset w-full mr-2">
                  <legend className="fieldset-legend">Paper size</legend>
                  <select
                    defaultValue="Pick a browser"
                    className="select"
                    onChange={(e) => setPaperSize(e.target.value)}
                  >
                    <option value={"A3"}>A3</option>
                    <option value={"A4"}>A4</option>
                  </select>
                </fieldset>

                <fieldset className="fieldset w-full">
                  <legend className="fieldset-legend">
                    Single or Double side
                  </legend>
                  <select
                    defaultValue="Pick a browser"
                    className="select"
                    onChange={(e) => setPrintSide(e.target.value)}
                  >
                    <option value={"Single Side Print"}>
                      Single Side Print
                    </option>
                    <option value={"Double Side Print"}>
                      Double Side Print
                    </option>
                  </select>
                </fieldset>
              </div>
              <div className="">
                {amount && (
                  <h1 className="text-2xl my-4 bg-accent p-2 rounded-md">
                    Amount: ₹{amount}
                  </h1>
                )}
              </div>

              {/* <button
            className="btn btn-primary"
            onClick={handlePDFPageCountAndAmount}
          >
            Calculate Amount
          </button> */}

              <div className="flex items-center justify-around mt-5">
                <button className="btn btn-neutral" onClick={payThroughWallet}>
                  Pay through wallet
                </button>
                <button className="btn btn-neutral">Pay through UPI</button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
