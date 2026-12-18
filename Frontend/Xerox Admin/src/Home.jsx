import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";

export default function Home() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [documents, setDocuments] = useState([]);
  const [updatingId, setUpdatingId] = useState("");
  const [pricing, setPricing] = useState({ blackAndWhite: 2, color: 5 });
  const [isSavingPricing, setIsSavingPricing] = useState(false);
  const [pricingMessage, setPricingMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setUsername(res.data.userInfo.name);
        console.log(res);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        // setIsLoading(false)
      });

    axios
      .get("http://localhost:4000/api/admin/xerox/getAllDocumentDetails", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res);
        setDocuments(res.data.allDocuments);
      })
      .catch((err) => {
        console.error(err);
      });

    axios
      .get("http://localhost:4000/api/admin/xerox/pricing", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setPricing(res.data.pricing))
      .catch((err) => {
        console.error(err);
        setPricingMessage("Could not load print pricing.");
      });
  }, []);

  const handlePricingChange = (event) => {
    const { name, value } = event.target;
    setPricing((currentPricing) => ({
      ...currentPricing,
      [name]: value,
    }));
    setPricingMessage("");
  };

  const handleSavePricing = async (event) => {
    event.preventDefault();
    setIsSavingPricing(true);
    setPricingMessage("");

    try {
      const { data } = await axios.put(
        "http://localhost:4000/api/admin/xerox/pricing",
        {
          blackAndWhite: Number(pricing.blackAndWhite),
          color: Number(pricing.color),
        },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      setPricing(data.pricing);
      setPricingMessage("Pricing saved. Customers will see these rates.");
    } catch (error) {
      console.error(error);
      setPricingMessage(
        error.response?.data?.message || "Could not save print pricing."
      );
    } finally {
      setIsSavingPricing(false);
    }
  };

  const handleUpdateStatus = async (documentId, status) => {
    setUpdatingId(documentId);
    try {
      await axios.put(
        `http://localhost:4000/api/admin/xerox/markAs${status}`,
        { id: documentId },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      );
      setDocuments((currentDocuments) =>
        currentDocuments.map((document) =>
          document.documentGdriveId === documentId
            ? {
                ...document,
                ...(status === "Complete"
                  ? { isPrintCompleted: true }
                  : { isDelivered: true }),
              }
            : document
        )
      );
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Could not update order status.");
    } finally {
      setUpdatingId("");
    }
  };
  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <div className="mx-10 mt-6">
            <h1 className="text-3xl">
              Hello <span className="font-bold">{username}</span>👋!
            </h1>
            <div className="mt-4 flex justify-evenly">
              <section className="card w-full max-w-2xl bg-base-100 shadow-sm border">
                <form className="card-body" onSubmit={handleSavePricing}>
                  <h2 className="card-title">Print pricing</h2>
                  <p className="text-sm text-base-content/70">
                    Set the price per page in rupees. Updated rates are used for
                    customer estimates and wallet payments.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="form-control">
                      <span className="label-text">Black &amp; white (₹ / page)</span>
                      <input
                        name="blackAndWhite"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={pricing.blackAndWhite}
                        onChange={handlePricingChange}
                        className="input input-bordered mt-2"
                      />
                    </label>
                    <label className="form-control">
                      <span className="label-text">Color (₹ / page)</span>
                      <input
                        name="color"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={pricing.color}
                        onChange={handlePricingChange}
                        className="input input-bordered mt-2"
                      />
                    </label>
                  </div>
                  <div className="card-actions items-center justify-between">
                    <p className="text-sm" role="status">{pricingMessage}</p>
                    <button className="btn btn-primary" type="submit" disabled={isSavingPricing}>
                      {isSavingPricing ? "Saving..." : "Save pricing"}
                    </button>
                  </div>
                </form>
              </section>
            </div>
            <div className="mt-4 flex justify-evenly">
              {/* <div className="card bg-primary text-primary-content w-96">
                <div className="card-body">
                  <h2 className="card-title">Print Your Documents</h2>
                  <p>
                    Upload and print important documents quickly and easily.
                    Fast, reliable, and perfect for work, school, or personal
                    use.
                  </p>
                  <div className="card-actions justify-end">
                    <button
                      className="btn"
                      onClick={() => {
                        navigate("/print");
                      }}
                    >
                      Order now
                    </button>
                  </div>
                </div>
              </div> */}

              {/* <div className="card bg-primary text-primary-content w-96 ml-2">
                <p>Total orders: </p>
              </div> */}

              {documents.length > 0 ? (
                <>
                  {documents.map((document) => (
                    <div className="w-96 bg-info text-neutral-50 p-3 rounded-md mt-4 m-3">
                      <p className="mb-4">Order ID: {document.orderId}</p>
                      <h1>Title: {document.title}</h1>
                      <p>Description: {document.description}</p>
                      <p>Number of copies: {document.copies}</p>
                      <p>Print sides: {document.printSides}</p>
                      <p>Customer: {document.userName || "—"}</p>
                      <p>Email: {document.userEmail || "—"}</p>
                      <p>Phone: {document.userPhone || "Not available"}</p>
                      <p>
                        Status:{" "}
                        {document.isDelivered
                          ? "Delivered"
                          : document.isPrintCompleted
                            ? "Printed"
                            : "Pending"}
                      </p>

                      {document.documentGdriveId ? (
                        <>
                          <a
                            href={`https://drive.google.com/file/d/${document.documentGdriveId}/view?usp=drivesdk`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <button className="btn btn-block btn-sm mt-4">
                              View Document
                            </button>
                          </a>

                          <a
                            href={`https://drive.google.com/uc?id=${document.documentGdriveId}&export=download`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <button className="btn btn-block btn-sm mt-4">
                              Download Document
                            </button>
                          </a>
                          {/* {setId(document.documentGdriveId)} */}
                          {!document.isDelivered && (
                            <button
                              className="btn btn-block btn-warning btn-sm mt-4"
                              disabled={updatingId === document.documentGdriveId}
                              onClick={() =>
                                handleUpdateStatus(
                                  document.documentGdriveId,
                                  document.isPrintCompleted
                                    ? "Delivered"
                                    : "Complete"
                                )
                              }
                            >
                              {updatingId === document.documentGdriveId
                                ? "Updating..."
                                : document.isPrintCompleted
                                  ? "Mark As Delivered"
                                  : "Mark As Printed"}
                            </button>
                          )}
                        </>
                      ) : (
                        ""
                      )}
                    </div>
                  ))}
                </>
              ) : (
                <>
                  <h1 className="">No orders</h1>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
