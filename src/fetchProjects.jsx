import { createClient } from "contentful";
import { useEffect, useState } from "react";

const client = createClient({
  space: "8iz0zk8ny589",
  environment: "master",
  accessToken: import.meta.env.VITE_API_KEY,
});

export const useFetchProjects = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const getData = async () => {
    try {
      const response = await client.getEntries({ content_type: "projects" });
      const newItems = response.items.map((item) => ({
        title: item.fields.title,
        url: item.fields.url,
        id: item.sys.id,
        img: item?.fields?.image?.fields?.file?.url,
      }));
      setProjects(newItems);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };
  useEffect(() => {
    getData();
  }, []);
  return { loading, projects };
};
