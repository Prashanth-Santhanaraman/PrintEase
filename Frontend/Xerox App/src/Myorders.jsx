import axios from "axios";
import { useEffect, useState } from "react";
import Loading from "./Loading";

export default function Myorders() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserDocuments", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res.data.documents);
        setDocuments(res.data.documents);
        setIsLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      {isLoading ? (
        <>
          <Loading />
        </>
      ) : (
        <>
          <div className="flex justify-center items-center flex-col">
            <h1 className="my-5 w-96 text-2xl font-bold">My Orders</h1>
            <div className="mt-5">
              <button className="btn mr-4">Not Completed</button>
              <button className="btn">Completed</button>
            </div>
            <div>
              {/* <div className="w-96 bg-primary text-neutral-50 p-3 rounded-md mt-4">
            <p className="mb-4">Order ID</p>
            <h1>Title</h1>
            <p>Description</p>
            <p>No.of copies</p>
            <p>print sides</p>

            <p className="mt-4">Status</p>
          </div> */}
              {documents.length > 0 ? (
                <>
                  {documents.map((document) => (
                    <div className="w-96 bg-info text-neutral-50 p-3 rounded-md mt-4">
                      <p className="mb-4">Order ID: {document.orderId}</p>
                      <h1>Title: {document.title}</h1>
                      <p>Description: {document.description}</p>
                      <p>Number of copies: {document.copies}</p>
                      <p>Print sides: {document.printSides}</p>

                      <p className="mt-4">
                        Status:{" "}
                        {document.isPrintCompleted ? "Completed" : "Not Completed"}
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
              {/* <div className="w-96 bg-primary text-neutral-50 p-3 rounded-md mt-2">
            <p className="mb-4">Order ID</p>
            <h1>Title</h1>
            <p>Description</p>
            <p>No.of copies</p>
            <p>print sides</p>
          </div> */}
              {/* <h1>{documents[0].title}</h1> */}
            </div>
          </div>
        </>
      )}
    </>
  );
}
