import { useEffect, useState } from "react";
import { getAllCreditScores } from "@/helpers/creditScoreApi";

const useCreditScoreData = () => {
  const [creditScores, setCreditScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getAllCreditScores();
      setCreditScores(data);
    } catch (err) {
      setError(err.message || "Failed to fetch credit scores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { creditScores, loading, error, fetchData };
};

export default useCreditScoreData;
