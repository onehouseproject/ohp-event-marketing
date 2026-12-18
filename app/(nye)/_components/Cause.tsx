import { WhyItMatters } from "./impact/WhyItMatters";
import s from "./Cause.module.css";

/**
 * "Why it matters": where the money goes. `id="impact"` is the target of the links to it in the
 * hero, the ticket section and the closing.
 */
export function Cause() {
  return (
    <section className={`${s.cause} tone-green`} id="impact">
      <div className={s.causeInner}>
        <WhyItMatters />
      </div>
    </section>
  );
}
