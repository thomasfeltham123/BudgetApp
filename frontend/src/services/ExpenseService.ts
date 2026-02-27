export const getExpensesForMonth = async (month: number, year: number) => {
  try {
    const response = await fetch(`/api/expenses?month=${month}&year=${year}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch expenses for month ${month}, year ${year}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching expenses:", error);
    throw error;
    };
};