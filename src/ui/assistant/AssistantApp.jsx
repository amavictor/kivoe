import { StartAnimation, Assistant } from "../components";


function AssistantApp() {

  console.log("mounted")
  return (
    <>
      <Assistant/>
      <StartAnimation/>
    </>
  );
}

export default AssistantApp;
