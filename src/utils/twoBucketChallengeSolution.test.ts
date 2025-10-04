import {describe,expect, test} from 'vitest'
import { twoBucketChallengeSolution, type SolutionFailure, type SolutionSuccess } from './twoBucketChallengeSolution'

describe('twoBucketChallengeSolution',()=>{
test('Should return a true state and an array of steps when succeed',()=>{
  const a = 2
  const b = 10
  const c = 4
  const result = twoBucketChallengeSolution(a,b,c);
  expect((result as SolutionSuccess).steps).toBeDefined();
  expect(result.hasSolution).toBe(true)
})

test('Should return a false state and a message when cant be solved',()=>{
    const a = 2
  const b = 6
  const c = 5
  const result = twoBucketChallengeSolution(a,b,c);
 expect((result as SolutionFailure).message).toBeDefined();
  expect(result.hasSolution).toBe(false)
})
})