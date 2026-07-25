import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button">;

type AnchorProps = ComponentPropsWithoutRef<"a">;

export default function Button(props: ButtonProps | AnchorProps) {
  //   const { el, ...otherProps } = props;

  if ("href" in props) {
    return <a {...props}></a>;
  }

  return <button {...props} className="bg-black"></button>;
}
