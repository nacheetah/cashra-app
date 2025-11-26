import React from "react";
import { curry } from "../utils/curry";

function withTwoStates<A extends Record<string, any>>({
  FalseyComponent,
  predicateOrBoolean,
  TruthyComponent,
}: {
  FalseyComponent: React.FC<A>;
  predicateOrBoolean: () => boolean | boolean;
  TruthyComponent: React.FC<A>;
}) {
  return function (props: A) {
    return (typeof predicateOrBoolean === "boolean" && predicateOrBoolean) ||
      predicateOrBoolean() ? (
      <TruthyComponent {...props} />
    ) : (
      <FalseyComponent {...props} />
    );
  };
}

// ehmmm...this was supposed to be for an empty state.
// I made it resuable because it can also be used for auth or any branching logic, really.
// However, there's no much time left, just for context. Thanks!
export default curry(withTwoStates);
