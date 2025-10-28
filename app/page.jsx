"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const HomePage = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace("/showSchools");
  }, [router]);

  return null;
};

export default HomePage;
