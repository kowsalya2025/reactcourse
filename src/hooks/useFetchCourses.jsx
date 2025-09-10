import { useEffect, useState } from "react";
import { fetchCourses } from "../api/mockApi";

export default function useFetchCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchCourses()
      .then(data => { if (mounted) setCourses(data); })
      .catch(err => { if (mounted) setError(err); })
      .finally(() => { if (mounted) setLoading(false); });

    return () => { mounted = false; };
  }, []);

  return { courses, loading, error, setCourses };
}
