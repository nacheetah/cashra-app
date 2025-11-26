export default function Empty({
  message = "There's no result for your search",
}: {
  message: string;
}) {
  return <div>{message}</div>;
}
