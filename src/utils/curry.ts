type Curried<Fn extends (...args: any[]) => any> = Fn extends (
  ...args: infer P
) => infer R
  ? CurriedArgs<P, R>
  : never;

type CurriedArgs<Params extends any[], R> = Params extends [
  infer A,
  ...infer Rest
]
  ? (arg: A) => CurriedArgs<Rest, R>
  : R;

// The types here is buggy in that I should be able to pass in multiple arguments, all at once, or one at a time and still get the right inference
export function curry<Fn extends (...args: any[]) => any>(fn: Fn): Curried<Fn> {
  return function recurse(...newArgs: any[]) {
    if (fn.length > newArgs.length) {
      return (...next: any[]) => recurse(...newArgs, ...next);
    }

    return fn(...newArgs);
  } as Curried<Fn>;
}
