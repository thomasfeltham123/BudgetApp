export const getDashboardCurrent = async () => {
  try {
    const response = await fetch('http://localhost:4000/api/dashboard/current');
    if (!response.ok) {
      throw new Error('Failed to fetch current month dashboard data');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
};
