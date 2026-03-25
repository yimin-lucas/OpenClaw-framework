interface PathComparisonProps {
  primaryName: string;
  compareName: string;
  primaryPath: string[];
  comparePath: string[];
  moduleNameById: Record<string, string>;
}

const PathComparison = ({
  primaryName,
  compareName,
  primaryPath,
  comparePath,
  moduleNameById,
}: PathComparisonProps) => {
  const compareSet = new Set(comparePath);
  const primarySet = new Set(primaryPath);

  const overlap = primaryPath.filter((moduleId) => compareSet.has(moduleId));
  const onlyPrimary = primaryPath.filter((moduleId) => !compareSet.has(moduleId));
  const onlyCompare = comparePath.filter((moduleId) => !primarySet.has(moduleId));

  return (
    <section className="comparison-panel">
      <h2>Execution Path Comparison</h2>
      <div className="comparison-grid">
        <div>
          <h3>{primaryName}</h3>
          <p>{primaryPath.map((id) => moduleNameById[id]).join(" -> ")}</p>
        </div>
        <div>
          <h3>{compareName}</h3>
          <p>{comparePath.map((id) => moduleNameById[id]).join(" -> ")}</p>
        </div>
      </div>

      <div className="comparison-highlights">
        <p>
          Shared path: {overlap.length > 0 ? overlap.map((id) => moduleNameById[id]).join(", ") : "None"}
        </p>
        <p>
          Only in {primaryName}: {onlyPrimary.length > 0 ? onlyPrimary.map((id) => moduleNameById[id]).join(", ") : "None"}
        </p>
        <p>
          Only in {compareName}: {onlyCompare.length > 0 ? onlyCompare.map((id) => moduleNameById[id]).join(", ") : "None"}
        </p>
      </div>
    </section>
  );
};

export default PathComparison;
