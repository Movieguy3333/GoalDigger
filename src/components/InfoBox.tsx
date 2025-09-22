import { type ReactNode } from "react";

type HintBoxProps = {
  // Mode is a identifier property
  mode: "hint";
  children: ReactNode;
};

type WarningBoxProps = {
  // Mode is a identifier property
  mode: "warning";
  // ? makes the type optional
  // severity?: "low" | "medium" | "high";
  severity: "low" | "medium" | "high";
  children: ReactNode;
};

type InfoBoxProps = HintBoxProps | WarningBoxProps;

export default function InfoBox(props: InfoBoxProps) {
  // info, warning

  // Destructuring at beginning because "children"
  // and "mode" will always be valid
  const { children, mode } = props;
  if (mode === "hint")
    return (
      <aside className="infobox">
        <p>{children}</p>
      </aside>
    );

  // Typescript is smart enough to understand that
  // we will only reach this line of code if mode is
  // set to warning
  const { severity } = props;
  return (
    <aside className={`infobox infobox-warning warning--${severity}`}>
      <h2>Warning</h2>
      <p>{children}</p>
    </aside>
  );
}
