import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";

export default function Home() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [documents, setDocuments] = useState([]);
  const [id, setId] = useState("");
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
  }, []);

  const handleMarkComplete = (e) => {
    // e.preventDefault();
    axios
      .put(
        "http://localhost:4000/api/admin/xerox/markAsComplete",
        {
          id: id,
        },
        {
          headers: {
            Authorization: `${localStorage.getItem("token")}`,
          },
        }
      )
      .then((res) => alert("Successfully Changed"))
      .catch((err) => console.error(err));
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

                      {/* <p className="mt-4">
                        Status:{" "}
                        {!document.printSides ? "Completed" : "Not Completed"}
                      </p> */}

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
                          {!document.isPrintCompleted ? (
                            <>
                              <button
                                className="btn btn-block btn-warning btn-sm mt-4"
                                onClick={() => {
                                  setId(document.documentGdriveId);
                                  handleMarkComplete();
                                }}
                              >
                                Mark As Complete
                              </button>
                            </>
                          ) : (
                            <><button className="btn btn-block btn-warning btn-disabled btn-sm mt-4">Completed</button></>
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
