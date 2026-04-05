export interface User {
  id: string;
  name: string;
  points: number;
  college?: string;
  email?: string;
  location?: string;
  role?: string;
}

const USER_NAMES = [
  'Rishi',
  'Aman',
  'Sneha',
  'Rahul',
  'Priya',
  'Kiran',
  'Anjali'
];

export const generateLeaderboardData = (currentUserName?: string): User[] => {
  let namesToUse = [...USER_NAMES];
  
  // If a current user is provided and not in the list, replace the first one or add them
  if (currentUserName && !namesToUse.includes(currentUserName)) {
    namesToUse[0] = currentUserName;
  }

  const users = namesToUse.map((name, index) => ({
    id: `user-${index}`,
    name,
    // Random points between 50 and 200
    points: Math.floor(Math.random() * (200 - 50 + 1)) + 50,
    college: 'Tech University',
    email: `${name.toLowerCase().replace(/\s+/g, '')}@example.com`,
    location: name === currentUserName || name === 'Rishi' ? 'Campus Block A' : 'Campus Block B',
    role: name === currentUserName || name === 'Rishi' ? 'Admin' : 'Student',
  }));

  // Sort in descending order
  return users.sort((a, b) => b.points - a.points);
};
