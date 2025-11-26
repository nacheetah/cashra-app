import { AvailabilityList } from "./constants";

export type Availability = "available" | "busy" | "offline";
export type AvailabilityFilters = "all" | Availability;

export type AvailabilityTuple = typeof AvailabilityList;

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  availabilityStatus: Availability;
  // Changes when user switches frim offline -> available
  returnTime: string | null;
  // Changes when user switches frim busy -> available
  tasksCompleted: number;
};

export type Action =
  | {
      type: "TOGGLE";
      payload: { id: number; status: Availability };
    }
  | { type: "RESET"; payload: TeamMember[] };

export type State = {
  teamMembers: TeamMember[];
};
