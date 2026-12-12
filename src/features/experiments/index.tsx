import { OperationsChart } from "./operations-chart";
import { OfflineQueue } from "./offline-queue";

export function ExperimentsSection() {
  return (
    <section
      className="shell experiments"
      id="experiments"
      aria-labelledby="experiments-title"
    >
      <header className="experiments-heading">
        <h2 id="experiments-title">Frontend experiments</h2>
        <p>Small, browser-based demos of patterns I use in product work.</p>
      </header>

      <article className="experiment" aria-labelledby="operations-title">
        <header className="experiment-description" data-reveal>
          <h3 id="operations-title">Production chart</h3>
          <p>
            Switch between a shift and a week of sample readings. Select a bar
            to inspect the exact count.
          </p>
        </header>
        <OperationsChart />
      </article>

      <article className="experiment" aria-labelledby="queue-title">
        <header className="experiment-description" data-reveal>
          <h3 id="queue-title">Offline message queue</h3>
          <p>
            Go offline, add a message, then reconnect to see the local queue
            sync. The connection is simulated and messages stay on this page.
          </p>
        </header>
        <OfflineQueue />
      </article>
    </section>
  );
}
