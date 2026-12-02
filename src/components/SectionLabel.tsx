import type { ReactNode } from "react";

type Props = {
  index: string;
  children: ReactNode;
};

/** Technical section label: "[ 02 ]  WHAT WE DO ———" */
export default function SectionLabel({ index, children }: Props) {
  return (
    <p className="label">
      <span className="label-index">[ {index} ]</span>
      <span>{children}</span>
    </p>
  );
}
