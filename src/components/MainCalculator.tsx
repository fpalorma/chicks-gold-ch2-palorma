import { BucketInput } from "../shared/components/BucketInput";
import { useForm } from "react-hook-form";
import { twoBucketChallengeSolution } from "../utils/twoBucketChallengeSolution";
import { useState } from "react";
import { ModalSolution } from "../shared/components/ModalSolution";

export const MainCalculator = () => {
  const {
    register,
    handleSubmit,
  } = useForm();
  const [hasSolution, setHasSolution] = useState(false)
  const [hasBeenCalled, setHasBeenCalled] = useState(false)
  const [steps, setSteps] = useState([""])
  const [message, setMessage] = useState("")

  const handleOnSubmit = handleSubmit((data) => {
    const bucketA = data["Bucket A"];
    const bucketB = data["Bucket B"];
    const bucketTarget = data["Bucket Target"];
    const result = twoBucketChallengeSolution(bucketA, bucketB, bucketTarget);

    console.log({ result });
    setHasBeenCalled(true)
    setHasSolution(result.hasSolution)
    if(result.hasSolution) setSteps(result.steps)
    if(!result.hasSolution) setMessage(result.message)
    
  });
  return (
    <form onSubmit={handleOnSubmit} className="flex flex-col items-center m-top-2">
      <BucketInput
        legend={"Bucket A"}
        {...register("Bucket A", { valueAsNumber: true, required: true })}
      />
      <BucketInput
        legend={"Bucket B"}
        {...register("Bucket B", { valueAsNumber: true, required: true })}
      />
      <BucketInput
        legend={"Bucket Target"}
        {...register("Bucket Target", { valueAsNumber: true })}
      />
      <button className="btn btn-primary m-2">Solve</button>
    {hasBeenCalled && hasSolution && (<ModalSolution hasSolution={hasSolution} steps={steps.join("\n")}  title="Solved" handleOnClick={()=>setHasBeenCalled(false)}/>)}
    {hasBeenCalled && !hasSolution && (<ModalSolution hasSolution={hasSolution} message={message} title="Not Solved" handleOnClick={()=>setHasBeenCalled(false)}/>)}

    </form>
  );
};
