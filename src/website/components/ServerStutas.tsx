import { useEffect, useState } from "react";

export const ServerStatus = () => {
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        setStatus(data);
      });
  }, []);

  return (
    <div className="container mx-auto p-4 text-center">
      Server Status: {status}
    </div>
  );
};
