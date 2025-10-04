import type { InputHTMLAttributes } from "react";
interface Props extends InputHTMLAttributes<HTMLInputElement>{
    legend:string
}

export const BucketInput = ({legend, ...rest}:Props) => {
  return (
    <>
    
    <legend className="fieldset-legend">{legend}</legend>
      <input
        type="number"
        className="input validator"
        required
        placeholder="Must be an integer greater than 0"
        min="1"
        title="Must be an integer greater than 0"
        {...rest}
      />
      <p className="validator-hint">Must be an integer greater than 0</p>
  </>)
}
