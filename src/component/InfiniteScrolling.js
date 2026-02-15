import React, { useEffect, useRef, useState } from "react";
import useVideoData from "../utils/useVideoData";
import { useDispatch, useSelector } from "react-redux";
import { addData } from "../utils/infiniteSlice";

const LIMIT = 10;

const InfiniteScrolling = () => {
  const divRef = useRef(null);
  const [pageCount, setPageCount] = useState(1);
  const dispatch = useDispatch();

  const data = useVideoData(
    `https://jsonplaceholder.typicode.com/posts?_page=${pageCount}&_limit=${LIMIT}`
  );

  const getData = useSelector(
    (store) => store.infiniteScrolling.data
  );


  useEffect(() => {
    if (data?.length) {
      dispatch(addData(data));
    }
  }, [data]);


  useEffect(() => {
    const div = divRef.current;
    if (!div) return;

    const onScroll = () => {
      if (div.scrollTop + div.clientHeight >= div.scrollHeight - 5) {
        setPageCount(prev => prev + 1);
      }
    };

    div.addEventListener("scroll", onScroll);
    return () => div.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="p-5 m-5 h-[500px] overflow-auto" ref={divRef}>
      {getData.map((d) => (
        <ul
          key={d.id}
          className="p-4 m-4 shadow-md rounded-sm bg-slate-300"
        >
          <li>Title: {d.title}</li>
          <li>Body: {d.body}</li>
        </ul>

        
      ))}
    </div>
  );
};

export default InfiniteScrolling;
