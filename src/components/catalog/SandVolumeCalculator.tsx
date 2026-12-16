"use client";

import { useState } from "react";
import { estimateSandVolumeM3 } from "@/lib/calculators";

export function SandVolumeCalculator() {
  const [length, setLength] = useState<number>(4);
  const [width, setWidth] = useState<number>(3);
  const [depth, setDepth] = useState<number>(0.1);

  const volumeM3 = estimateSandVolumeM3(length, width, depth);

  return (
    <section className="card">
      <h3>Sand Volume Estimator</h3>
      <div className="form-grid">
        <label>
          Length (m)
          <input
            type="number"
            min={0.1}
            step={0.1}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </label>
        <label>
          Width (m)
          <input
            type="number"
            min={0.1}
            step={0.1}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
          />
        </label>
        <label>
          Depth / Thickness (m)
          <input
            type="number"
            min={0.01}
            step={0.01}
            value={depth}
            onChange={(e) => setDepth(Number(e.target.value))}
          />
        </label>
      </div>
      <p>
        Estimated sand needed (incl. 10% allowance): <strong>{volumeM3} m&sup3;</strong>
      </p>
    </section>
  );
}
