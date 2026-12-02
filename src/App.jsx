import React from "react";

const App = () => {
  return (
    <>  
    {/* Fragments - avoids using an unnecessary parent div */}
      <div id="dad">
        <h1>App</h1>
        <h3>Hello</h3>
      </div>
      <div id="chacha"></div>
    </>
  );
};

export default App;
