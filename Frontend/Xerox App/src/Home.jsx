import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";

export default function Home() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(true);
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
        console.error(err)
        // setIsLoading(false)
      });
  }, []);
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
            <div className="mt-4 flex">
              <div className="card bg-primary text-primary-content w-96">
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
              </div>

              {/* <div className="card bg-primary text-primary-content w-96 ml-2">
                <p>Total orders: </p>
              </div> */}
            </div>
          </div>
        </>
      )}
    </>
  );
}
