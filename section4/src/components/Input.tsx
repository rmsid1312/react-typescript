import type { ComponentPropsWithoutRef, ComponentPropsWithRef } from "react";

type InputProps = {
  label: string;
  id: string;
} & ComponentPropsWithRef<"input">;

export default function Input({ label, ref, id, ...props }: InputProps) {
  return (
    <p>
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} className="border-2" ref={ref} />
    </p>
  );
}
