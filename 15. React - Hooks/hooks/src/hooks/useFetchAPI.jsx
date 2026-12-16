import { useEffect, useState } from "react";

function useFetchAPI(url) {
  let[datas, setDatas] = useState([])

  useEffect(function(){
    async function fetchApiData(){
      let response = await fetch(url);
      let apiData = await response.json();
      setDatas([...apiData])
    }

    fetchApiData()
  }, [])

  return { datas }
}

export default useFetchAPI;
