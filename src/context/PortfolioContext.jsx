import { useEffect, useState, useCallback } from "react";
import { DEFAULT_PORTFOLIO_DATA } from "../data/defaultPortfolioData";
import {
  fetchPortfolioData,
  savePortfolioData,
  resetPortfolioToDefaults,
  isRemoteBackendEnabled,
} from "../services/portfolioService";
import { PortfolioContext } from "./usePortfolio";

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO_DATA);
  const [loading, setLoading] = useState(isRemoteBackendEnabled());
  const [dataSource, setDataSource] = useState(
    isRemoteBackendEnabled() ? "remote" : "local"
  );

  const refreshPortfolio = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchPortfolioData();
      setPortfolio(result.data);
      setDataSource(result.source);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchPortfolioData()
      .then((result) => {
        if (!cancelled) {
          setPortfolio(result.data);
          setDataSource(result.source);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const updatePortfolio = useCallback(async (nextData) => {
    const result = await savePortfolioData(nextData);
    setPortfolio(result.data);
    setDataSource(result.source);
    return result;
  }, []);

  const resetPortfolio = useCallback(async () => {
    const result = await resetPortfolioToDefaults();
    setPortfolio(result.data);
    setDataSource(result.source);
    return result;
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        loading,
        dataSource,
        isRemote: isRemoteBackendEnabled(),
        refreshPortfolio,
        updatePortfolio,
        resetPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
