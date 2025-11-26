import type { Availability } from "../types";
import "../styles/availability-toggle.css";

export default function AvailabilityToggle({
  status,
  handleClick,
}: {
  status: Availability;
  handleClick: (status: Availability) => void;
}) {
  const clx = (classList: string[]) => classList.join(" ");

  return (
    <div className='toggle-container'>
      <button
        className={clx([status === "available" ? `selected ${status}` : ""])}
        onClick={() => handleClick("available")}
      >
        Available
      </button>
      <button
        className={clx([status === "offline" ? `selected ${status}` : ""])}
        onClick={() => handleClick("offline")}
      >
        Offline
      </button>
      <button
        className={clx([status === "busy" ? `selected ${status}` : ""])}
        onClick={() => handleClick("busy")}
      >
        Busy
      </button>
    </div>
  );
}
