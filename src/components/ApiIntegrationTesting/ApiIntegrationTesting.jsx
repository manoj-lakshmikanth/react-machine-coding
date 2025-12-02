import React, { useCallback, useEffect, useState } from "react";

const ApiIntegrationTesting = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchFunction = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
      const data = await response.json()
      console.log(data, "dta")
      setTodos(data)
    } catch (error) {
        setError(true)
        setLoading(false)
    } finally{
        setLoading(false)
    }
  }, []);

  useEffect(() => {
    let flag = true;

    if (flag) {
      fetchFunction();
    }

    return () => (flag = false);
  }, []);

  console.log(todos)

  return <div>
    <p>Todo list</p>
    {loading && <p>Loading...</p>}
    {error && <p>Error</p>}
    {!loading && !error && todos?.length > 0 && todos?.map(items => {
        return <p>{items.title}</p>
    })}
  </div>;
};

export default ApiIntegrationTesting;
