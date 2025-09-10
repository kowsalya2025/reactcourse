// simple mock API
const COURSES = [
  {
    id: "c1",
    title: "React for Beginners",
    price: 29,
    instructor: "Alice",
    lessons: [
      { id: "l1", title: "Intro" },
      { id: "l2", title: "JSX & Components" },
    ],
    progress: 0
  },
  {
    id: "c2",
    title: "Advanced Node.js",
    price: 49,
    instructor: null, // demonstrates default prop
    lessons: [
      { id: "l1", title: "Streams" },
      { id: "l2", title: "Clustering" },
    ],
    progress: 10
  }
];

export function fetchCourses() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(COURSES.map(c => ({...c}))), 700);
  });
}

export function fetchCourseById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const course = COURSES.find(c => c.id === id);
      if (course) resolve({...course});
      else reject(new Error("Not found"));
    }, 400);
  });
}
