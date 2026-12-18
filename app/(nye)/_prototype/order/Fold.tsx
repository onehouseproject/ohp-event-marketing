import type { ReactNode } from "react";
import s from "./order.module.css";

// PROTOTYPE, order option 4. The story sections folded behind one row each, so a short page
// still holds the whole night for anyone who wants it.

export function MoreAboutTheNight({ folds }: { folds: { icon: string; title: string; hint: string; body: ReactNode }[] }) {
  return (
    <section className={s.more} aria-labelledby="more-title">
      <div className={s.moreInner}>
        <h2 id="more-title" className="h3">
          More about the night
        </h2>
        {folds.map((fold) => (
          <details key={fold.title} className={s.fold}>
            <summary className={s.foldHead}>
              <i className={`ph ph-${fold.icon} ${s.foldIcon}`} aria-hidden="true" />
              <span className={s.foldTitle}>
                <strong>{fold.title}</strong>
                <small>{fold.hint}</small>
              </span>
              <i className={`ph ph-caret-down ${s.caret}`} aria-hidden="true" />
            </summary>
            <div className={s.foldBody}>{fold.body}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
