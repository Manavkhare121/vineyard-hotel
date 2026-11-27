import React from 'react';
export default function RollLabel({children}) {
  return <span className="roll-window"><span className="roll-track"><span>{children}</span><span aria-hidden="true">{children}</span></span></span>;
}
