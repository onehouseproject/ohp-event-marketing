import Image, { type StaticImageData } from "next/image";
import { type ReactNode } from "react";
import dance from "../../(nye)/_assets/imagery/dance-floor.jpg";
import toast from "../../(nye)/_assets/imagery/toast.jpg";
import room from "../../(nye)/_assets/imagery/room.jpg";
import breakfast from "../../(nye)/_assets/imagery/breakfast.jpg";
import carpet from "../../(nye)/_assets/imagery/red-carpet.jpg";
import hall from "../../(nye)/_assets/imagery/event-room.jpg";
import bar from "../../(nye)/_assets/imagery/bar.jpg";
import { GALA_URL } from "../recruit";

// Pieces both recruitment pages use. Ported from Codex's round 5 prototype
// (app/(nye)/nye/prototype/_round5/shared.tsx), which stays as the preview to compare against.

export const photos = { dance, toast, room, breakfast, carpet, hall, bar };
export const gala = GALA_URL;
export const exampleCode = "SARAH25";
export type Audience = "sales" | "partners";

export function Icon({ name }: { name: string }) {
  return <i className={"ph ph-" + name} aria-hidden="true" />;
}
export function Photo({
  src,
  alt = "",
  eager = false,
}: {
  src: StaticImageData;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      alt={alt}
      className="scene"
    />
  );
}
export function Reveal({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details>
      <summary>
        {title}
        <Icon name="caret-down" />
      </summary>
      <div className="answer">{children}</div>
    </details>
  );
}
export function Title({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="section-head">
      <div className="eyebrow">
        <Icon name={icon} />
        {label}
      </div>
      <h2 className="display-s">{children}</h2>
    </div>
  );
}
export function Steps({ steps }: { steps: string[][] }) {
  return (
    <ol className="path">
      {steps.map(([icon, name, description]) => (
        <li key={name}>
          <Icon name={icon} />
          <div>
            <b>{name}</b>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
