import {
  AvailabilityList,
  defaultSeedState,
  LocalStorageKey,
} from "./constants";
import type { Action, Availability, State } from "./types";

function processSeedState(
  seedState: typeof defaultSeedState
): State["teamMembers"] {
  return seedState.map((item, i) => {
    return {
      ...item,
      id: i + 1,
      availabilityStatus: AvailabilityList[Math.floor(Math.random() * 3)], // Get a rendom index between 0 and 2
      tasksCompleted: 0,
      returnTime: new Date(Date.now()).toISOString(),
    };
  });
}

export function getLocalStorageOrNew(
  seedState: typeof defaultSeedState,
  reset: boolean = false
): State {
  const localStorageValue = localStorage.getItem(LocalStorageKey);
  if (localStorageValue == null || reset === true) {
    const newTeamMembers = processSeedState(seedState);
    localStorage.setItem(
      LocalStorageKey,
      JSON.stringify({ teamMembers: newTeamMembers })
    );
    return {
      teamMembers: newTeamMembers,
    };
  }

  return JSON.parse(localStorageValue);
}

export default function reducer(
  state: State,
  { type, payload }: Action
): State {
  switch (type) {
    case "TOGGLE":
      const { id: pid, status } = payload;
      const newTeamMembers = state.teamMembers.map(member => {
        const { id, returnTime, availabilityStatus, tasksCompleted } = member;

        // Bookkeeping logic guyzzz...
        const getNewReturnTime = (current: Availability, next: Availability) =>
          current === "offline" && next === "available"
            ? new Date(Date.now()).toISOString()
            : returnTime;
        const getNewTasksCompleted = (
          current: Availability,
          next: Availability
        ) =>
          current === "busy" && next === "available"
            ? tasksCompleted + 1
            : tasksCompleted;

        if (id === pid) {
          return {
            ...member,
            returnTime: getNewReturnTime(availabilityStatus, status),
            tasksCompleted: getNewTasksCompleted(availabilityStatus, status),
            availabilityStatus: status,
          };
        }

        return { ...member };
      });

      // Backup to localstorage as per requirements...
      localStorage.setItem(
        LocalStorageKey,
        JSON.stringify({
          teamMembers: newTeamMembers,
        })
      );

      return {
        teamMembers: newTeamMembers,
      };

    case "RESET":
      localStorage.removeItem(LocalStorageKey);
      return getLocalStorageOrNew(defaultSeedState, true);

    default:
      return { ...state };
  }
}
