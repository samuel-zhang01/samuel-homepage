"use client";

import { useState } from "react";
import { evaluateChecks, regionChecks, type RegionCheck } from "@/data/regionSpoof";
import { DemoWindow, MacButton } from "./DemoChrome";
import { ProjectCopy } from "./ProjectTranslationBoundary";
import { regionSpoofCopy } from "./copy/regionSpoofCopy";
import styles from "./RegionSpoofStudio.module.css";

const firstCheck = [regionChecks[0]];

export function RegionSpoofStudio() {
  const [selected, setSelected] = useState<readonly RegionCheck[]>(firstCheck);
  const original = evaluateChecks(selected, "original");
  const uk = evaluateChecks(selected, "uk");

  function toggle(row: RegionCheck) {
    setSelected(previous => previous.includes(row)
      ? previous.filter(check => check !== row)
      : [...previous, row]);
  }

  const prediction = (pass: boolean | null) => pass === null ? "—" : pass ? "Pass" : "Fail";
  return <ProjectCopy copy={regionSpoofCopy}>
    <DemoWindow
      appName="RegionSpoof UK"
      title="Is Apple Intelligence ready?"
      status="Recorded results"
      purpose="I spoofed the sales region on one M4 Pro. Compare the original code (CH/A) with the UK code (B/A)."
      tryThis="Select Foundation Models alongside GREYMATTER. A run passes your rule if every selected check reads 4."
      watchFor="The numbers come from my tests. The rule is yours to try here. Apple’s actual decision process may use other information."
      footer={<span>This comparison runs in your browser. It cannot read or change your Mac’s region.</span>}
    >
      <div className={styles.comparison}>
        <section className={styles.sheet}>
          <table className={`s7-table ${styles.readings}`}>
            <caption>Choose the checks to include</caption>
            <thead><tr>
              <th scope="col">Eligibility check</th>
              <th scope="col"><code>CH/A</code><span>Original</span></th>
              <th scope="col"><code>B/A</code><span>UK</span></th>
            </tr></thead>
            <tbody>
              {regionChecks.map(row => <tr key={row.label} data-counted={selected.includes(row)}>
                <th scope="row"><label>
                  <input type="checkbox" checked={selected.includes(row)} onChange={() => toggle(row)} />
                  {row.label}
                </label></th>
                <td><strong data-answer={row.original}>{row.original}</strong></td>
                <td><strong data-answer={row.uk}>{row.uk}</strong></td>
              </tr>)}
            </tbody>
            <tfoot>
              <tr className={styles.rule}><th scope="row">Your rule</th>
                <td>{prediction(original)}</td><td>{prediction(uk)}</td>
              </tr>
              <tr><th scope="row">Local model</th><td>Blocked</td><td>Replied</td></tr>
            </tfoot>
          </table>
          <p className={styles.key}>4 = eligible · 2 = ineligible</p>
          <div className={`s7-action-row ${styles.actions}`}>
            <MacButton primary onClick={() => setSelected(regionChecks)}>Use all three</MacButton>
            <MacButton onClick={() => setSelected(firstCheck)}>Reset</MacButton>
          </div>
          <div role="status" aria-atomic="true" className={styles.finding} data-match={original === false}>
            {original === null ? "Choose a check to make a prediction. The recorded results stay visible."
              : original ? "Both runs pass your rule, yet the model was blocked on CH/A. GREYMATTER alone missed that difference."
              : "Only B/A passes your rule. That matches the two recorded outcomes, but eligibility alone cannot tell you whether the model has finished downloading."}
          </div>
        </section>
        <section className={styles.record}>
          <h3>What happened on the Mac</h3>
          <p className={styles.config}>M4 Pro · macOS 26C91 · UK English</p>
          <dl>
            <dt><code>CH/A</code> <span>Original sales region</span></dt>
            <dd>The model reported <code>deviceNotEligible</code>. The Siri and Foundation Models checks both returned 2.</dd>
            <dt><code>B/A</code> <span>UK override · 1.0.1</span></dt>
            <dd>After the download, the local model generated text. Siri separately answered a typed calculation correctly.</dd>
          </dl>
          <p>The test Mac ran with reduced kernel protections. I didn’t test voice activation, every cloud feature or other Macs.</p>
          <details>
            <summary>Why only two runs?</summary>
            <p>An earlier US build also changed the manufacturing country and ran on a different macOS version. I left it out of this comparison. The UK release has no region menu.</p>
          </details>
        </section>
      </div>
    </DemoWindow>
  </ProjectCopy>;
}
