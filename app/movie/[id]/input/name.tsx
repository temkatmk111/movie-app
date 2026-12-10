"use client";

import { registerValueProps } from "../schema/register.schema";
import { useController } from "react-hook-form";

export const Name = ({ control, name }: registerValueProps) => {
  const { field, fieldState } = useController({ control, name });

  return (
  
      <div
        className={
          fieldState.invalid
            ? "text-red-500 gap-2 flex flex-col mb-3"
            : "gap-2 flex flex-col mb-3"
        }
      >
        <label htmlFor="name">Full name *</label>
        <input
          {...field}
          onChange={(event) => {
            
            field.onChange(event);
          }}
          id="name"
          placeholder="Your full name"
          type="text"
          autoComplete="name"
          className="border border-[#737373] h-12 rounded-[10px] px-3"
          aria-invalid={fieldState.invalid}
          aria-describedby={fieldState.error ? "name-error" : undefined}
        />
        {fieldState.error && (
          <span id="name-error" role="alert" className="text-red-500">
            {fieldState.error.message}
          </span>
        )}
      </div>

  );
};
