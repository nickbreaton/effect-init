import { Console, Context, Effect, Layer } from "effect"

export class Greeter extends Context.Service<Greeter, {
  greet(name: string): Effect.Effect<void>
}>()("Greeter") {
  static readonly layer = Layer.succeed(Greeter, {
    greet: (name) => Console.log(`Hello, ${name}!`),
  })
}
