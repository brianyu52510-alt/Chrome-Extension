import React from 'react';
import ReactDOM from 'react-dom';

class App extends React.Component {
  render() {
    return (
      <div> Your App injected to DOM correctly! </div>
    )
  }
}
/* uncomment if you want manual applcation
chrome.runtime.onMessage.addListener((request, sender, response) => {
  if(request.injectApp) {
    injectApp();
    response({
      startedExtension: true,
    });
  }
});
*/

function injectApp() {
    //remove if this and injectApp() if you want manual application
  if (document.getElementById("chromeExtensionReactApp")) {
    return;
  }

  const newDiv = document.createElement("div");
  newDiv.setAttribute("id", "chromeExtensionReactApp");
  document.body.appendChild(newDiv);
  ReactDOM.render(<App />, newDiv);
}

injectApp();