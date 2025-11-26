import React, { useMemo } from "react";
import { AvailabilityList } from "../constants";

export default React.memo(function FilterSelector({
  onChangeCallback,
}: {
  onChangeCallback: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  const memoisedAvailabilityList = useMemo(
    () => ["all", ...AvailabilityList],
    []
  );

  return (
    <div>
      <select onChange={onChangeCallback}>
        {memoisedAvailabilityList.map((item, key) => (
          <option key={key} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
});
