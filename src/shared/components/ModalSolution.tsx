interface Props {
    title: string,
    handleOnClick: ()=>void,
    hasSolution: boolean,
    message?: string,
    steps?: string
}
export const ModalSolution = ({title, handleOnClick, hasSolution, message, steps}:Props) => {
  return (
   
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-50">
    <h2 className={`font-bold text-2xl ${hasSolution? 'text-success':'text-error'}`}>{title}</h2>
    {hasSolution? (<pre>{steps}</pre>):(<p>{message}</p>)}
    <div className="modal-action">
        <button className="btn" onClick={handleOnClick}>Close</button>
    </div>
  </div>

  )
}

