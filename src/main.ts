import { NodeRuntime } from "@effect/platform-node"
import { Effect } from "effect"
import { Greeter } from "./services/Greeter.ts"

const main = Effect.gen(function* () {
  const greeter = yield* Greeter
  yield* greeter.greet("Effect")
})

NodeRuntime.runMain(main.pipe(Effect.provide(Greeter.layer)))
