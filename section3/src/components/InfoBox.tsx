import type { ReactNode } from "react";

type HintBoxProps = {
  mode: "hint";
  children: ReactNode;
};
type WarningBoxProps = {
  mode: "warning";
  severity?: "low" | "medium" | "high";
  children: ReactNode;
};

type InfoBoxProps = HintBoxProps | WarningBoxProps;

export default function InfoBox(props: InfoBoxProps) {
  const { children, mode } = props;
  if (mode === "hint") {
    return (
      <aside className="">
        <p>{children}</p>
      </aside>
    );
  }

  const { severity } = props;
  return (
    <aside
      className={
        severity === "high"
          ? "text-red-700"
          : severity === "medium"
            ? "text-amber-500"
            : "text-green-500"
      }
    >
      <h2>Warning</h2>
      <p>{children}</p>
    </aside>
  );
}
