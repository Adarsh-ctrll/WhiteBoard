
import React, { useEffect, useState } from 'react'
import Tools from "./Tools";
import { ZegoSuperBoardManager } from 'zego-superboard-web';
import {ZegoExpressEngine} from 'zego-express-engine-webrtc'
function App() {
  const appID=887758164
  const server="wss://webliveroom887758164-api-bak.coolzcloud.com/ws"
  const userID="shivam"
  const [currentTool,setCurrentTool]=useState(null)
  const roomID="0000"
  const userName="upadhyay"
  const token="04AAAAAGohRwwADPI8ItaBj0rBXxQrewCwe3INJZv5hjSpLKMiOAC+inA1Fhts/D8UB8ffsUii6MBN8UeIwVhVYuhUqpSsfnvTUzuxlfDBapAXzUY9vRRhixXon6UpFLViLV7PHOOQmCyaeIIALdcNkM4+ttwL+FIUdhwSMYEoVHjNxpjnzEEWy2xjlfgbivb4LoaQTVrHWZslGeKPnYuUnTuS+/RCyfpSiec4DOtHWhvwB/fWcIR23NJiyuPd0THmzwzO4/jM/+QB"
const zg = new ZegoExpressEngine(appID, server);
const zegoSuperBoard = ZegoSuperBoardManager.getInstance();
const initBoard=async()=>{
  await zegoSuperBoard.init(zg, {
    parentDomID: 'parentDomID', // D of the parent container to be mounted to.
    appID, // The AppID you get.
    userID, // User-defined ID
    token // The Token you get that used for validating the user identity.
});
await zg.loginRoom(roomID, token, {userID, userName}, {userUpdate: true});
setCurrentTool(zegoSuperBoard.getToolType())

await zegoSuperBoard.createWhiteboardView({
    name: 'Virtual Board', // Whiteboard name
    perPageWidth: 1600, // Width of each whiteboard page
    perPageHeight: 900, // Height of each whiteboard page
    pageCount:1 // Page count of a whiteboard
});

}


useEffect(()=>{
  if(zegoSuperBoard){
    initBoard()
  }
},[zegoSuperBoard])
  return (
    <div className="h-[100vh] bg-black w-full">
<div id="parentDomID" className="w-full h-full"></div>
<div className="absolute top-5 right-6 z-[9999] bg-white/70 backdrop-blur-sm px-4 py-2 rounded-xl">
  <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
    🕸️ SpyderBoard
  </h1>
</div>
<div className="absolute bottom-4 right-6 z-[9999] bg-white/70 backdrop-blur-sm px-3 py-2 rounded-xl">
  <p className="text-gray-600 text-sm">
    Made with ❤️ by Adarsh
  </p>
</div>

<Tools currentTool={currentTool} onClick={(tool)=>{
  zegoSuperBoard.setToolType(tool.type)
  setCurrentTool(tool.type)
}}/>

    </div>
  )
}

export default App