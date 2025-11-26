import Empty from "../components/Empty";
import { curry } from "../utils/curry";

// This can now be reused in abunch of other places if the empty state is the same changing just the message or any
// other thing. I hope my intent is clear.

// Using it would require me moving the table parts into a separate
// component, and an empty state is NOT part of the requirements, so...
export default curry(Empty);
