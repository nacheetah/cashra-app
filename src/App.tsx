import React, { useCallback } from "react";
import "./App.css";
import FilterSelector from "./components/FilterSelector";
import useFilterController from "./hooks/use-filter-controller";
import AvailabilityToggle from "./components/AvailabilityToggle";
import type { Availability } from "./types";

function App() {
  const { state, setStatus, dispatch } = useFilterController();
  const onChangeCallback = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setStatus(e.target.value);
    },
    []
  );
  const handleClick = (id: number) => (status: Availability) =>
    dispatch({
      type: "TOGGLE",
      payload: {
        id,
        status,
      },
    });
  const getLocaleDate = (isoDate: string) =>
    new Date(new Date(isoDate)).toLocaleString();

  return (
    <div className='main-section'>
      <header>
        <div>Test task (Cheta)</div>
      </header>

      <div className='selector-container'>
        <FilterSelector onChangeCallback={onChangeCallback} />
      </div>

      <div className='table-container'>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Completed Tasks</th>
              <th>Availability Status</th>
            </tr>
          </thead>

          <tbody>
            {state.map((member, key) => (
              <tr key={key}>
                <td>
                  <div>{member.name}</div>
                  {member.returnTime && (
                    <div className='return-time'>
                      Time last offline: {getLocaleDate(member.returnTime)}
                    </div>
                  )}
                </td>
                <td>{member.role}</td>
                <td>{member.tasksCompleted}</td>
                <td>
                  <AvailabilityToggle
                    status={member.availabilityStatus}
                    handleClick={handleClick(member.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
