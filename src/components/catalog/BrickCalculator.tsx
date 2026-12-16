"use client";

import { useState } from "react";
import { estimateBrickCount } from "@/lib/calculators";

export function BrickCalculator() {
  const [wallArea, setWallArea] = useState<number>(10);
  const [brickSize, setBrickSize] = useState<string>("6");
  const [bricksPerSqm, setBricksPerSqm] = useState<number>(33);

  const estimated = estimateBrickCount(wallArea, bricksPerSqm);

  return (
    <section className="card">
      <h3>Maxi Brick Quantity Estimator</h3>
      <div className="form-grid">
        <label>
          Maxi Brick Size
          <select
            value={brickSize}
            onChange={(e) => setBrickSize(e.target.value)}
          >
            <option value="4.5">4.5&quot; Maxi Brick</option>
            <option value="6">6&quot; Maxi Brick</option>
            <option value="9">9&quot; Maxi Brick</option>
          </select>
        </label>
        <label>
          Wall Area (m&sup2;)
          <input
            type="number"
            min={1}
            value={wallArea}
            onChange={(e) => setWallArea(Number(e.target.value))}
          />
        </label>
        <label>
          Bricks per m&sup2;
          <input
            type="number"
            min={1}
            value={bricksPerSqm}
            onChange={(e) => setBricksPerSqm(Number(e.target.value))}
          />
        </label>
      </div>
      <p>
        Estimated {brickSize}&quot; maxi bricks needed (incl. 5% wastage):{" "}
        <strong>{estimated}</strong>
      </p>
    </section>
  );
}
