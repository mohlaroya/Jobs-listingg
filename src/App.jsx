import { useEffect, useState } from "react";
import JobsList from "./components/JobsList";
import Navbar from "./components/Navbar";
import useFetch from "./hooks/useFetch";
import Loading from "./components/Loading";
import FilterSection from "./components/FilterSection";



const App = () => {

  const {data, loading} = useFetch();

  if(loading) {
    return <Loading />
  }

  return (
    <>
      <Navbar />
      <main className="relative pt-[77px] pb-[120px]">
        <FilterSection />
          <div className="container">
            <JobsList data={data} />
          </div>
      </main>

    </>
  );
};

export default App;
