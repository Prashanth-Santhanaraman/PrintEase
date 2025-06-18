import { useEffect, useState } from "react";
import axios from "axios";
import Loading from "./Loading";

export default function Wallet() {
  const [walletAmount, setWalletAmount] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/xerox/getUserInfo", {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setWalletAmount(res.data.userInfo.wallet);
        setIsLoading(false)
        console.log(res);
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
            <div className="bg-neutral p-5 rounded-md w-80 mt-7">
              <h1 className="text-amber-50 mb-2 text-sm">Wallet Amount</h1>
              <h1 className="text-amber-50 text-3xl">₹{walletAmount}</h1>
            </div>

            <button className="btn btn-primary mt-5">
              Recharge the wallet
            </button>
          </div>
        </>
      )}
    </>
  );
}
