import { useEffect, useReducer, useState } from "react";
import reducer, { getLocalStorageOrNew } from "../reducer";
import { defaultSeedState } from "../constants";

export default function useFilterController() {
  const [state, dispatch] = useReducer(reducer, defaultSeedState, param =>
    getLocalStorageOrNew(param)
  );
  const [status, setStatus] = useState("all");
  const [filteredTeamMembers, setFilteredTeamMembers] = useState([
    ...state.teamMembers,
  ]);

  useEffect(() => {
    setFilteredTeamMembers(
      state.teamMembers.filter(
        member => status === "all" || status === member.availabilityStatus
      )
    );
  }, [status, state]);

  return {
    state: filteredTeamMembers,
    setStatus,
    dispatch,
  };
}
