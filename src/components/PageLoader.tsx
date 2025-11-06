import React from "react";

type Props = {};

const PageLoader = (props: Props) => {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center">
      <img src="/images/Logo.svg" />
      <div className="spinner mt-4"> </div>
    </div>
  );
};

export default PageLoader;
