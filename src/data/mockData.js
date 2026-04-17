export const cameras = [
  {
    id: 1,
    name: "Front Door",
    status: "live",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Garage",
    status: "live",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Living Room",
    status: "live",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Backyard",
    status: "live",
    image:
      "https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=900&q=80",
  },
];

export const doors = [
  { id: 1, name: "Front Door", locked: true },
  { id: 2, name: "Back Door", locked: true },
  { id: 3, name: "Garage Entry", locked: false },
  { id: 4, name: "Kitchen Window", locked: true },
];

export const visitor = {
  name: "Taylor Reed",
  time: "16:10",
  image:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
};

export const initialAlerts = [
  {
    id: 1,
    time: "16:08",
    location: "Front Door",
    type: "Motion Detected",
    level: "medium",
  },
  {
    id: 2,
    time: "16:05",
    location: "Garage",
    type: "Glass Break Detected",
    level: "critical",
  },
  {
    id: 3,
    time: "15:58",
    location: "Hallway",
    type: "Failed Passcode",
    level: "high",
  },
  {
    id: 4,
    time: "15:45",
    location: "Backyard",
    type: "Fence Sensor Normal",
    level: "low",
  },
];