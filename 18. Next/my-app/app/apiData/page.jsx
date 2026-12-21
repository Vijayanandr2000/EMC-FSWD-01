import { Suspense } from "react";

async function ApiData() {
  "use cache"
  let apiRes = await fetch('https://fakestoreapi.com/users');
  let datas = await apiRes.json();

  return (
    <>
      <h1>ApiData</h1>
      <h2>{new Date().toLocaleString()}</h2>
      {datas.map(function (data) {
        return <h1 key={data.id}>{data.username}</h1>;
      })}
    </>
  );
}

export default function Page(){
  return(
    <Suspense fallback={<h1>Loading...!</h1>}>
      <ApiData/>
    </Suspense>
  )
}

