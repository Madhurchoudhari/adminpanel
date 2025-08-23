import { useEffect, useState } from "react";

const useKycData = () => {
  const [kycList, setKycList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchKyc = async () => {
      try {
        const res = await fetch(
          "https://admin-api.sjamicrofoundation.com/api/kyc/list",
          {
            method: "GET",
            credentials: "include", // cookies attach ke liye
            headers: { "Content-Type": "application/json" },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch KYC data");

        const data = await res.json();

        // fix: extract 'kycs' array from response
        setKycList(data.kycs || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchKyc();
  }, []);

  return { kycList, loading, error };
};

export default useKycData;
