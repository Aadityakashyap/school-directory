export const fetchSchools = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/schools`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch schools");
  }
  return res.json();
};