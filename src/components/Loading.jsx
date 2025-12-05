import { PuffLoader } from "react-spinners"

function Loading() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
        <PuffLoader color="#123456" />
    </div>
  )
}

export default Loading