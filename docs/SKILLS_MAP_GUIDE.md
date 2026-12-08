# Interactive skills map maintenance

The interactive map is implemented in `components/portfolio-client.tsx`. Its styles and responsive layout are in `app/globals.css`. The map data is near the top of the component file; the SVG connections and clickable nodes are rendered by `KnowledgeMap`.

## Map files and data flow

Edit these exact locations:

- `components/portfolio-client.tsx` — `skillNodes` array, `skillEdges` array, `KnowledgeMap`, default active skill, map legend, inspector, and mobile skill index.
- `app/globals.css` — `.skill-node`, `.node-violet`, `.node-blue`, `.node-dot`, and mobile rules for the map. `.node-cyan` is assigned in TSX but has no dedicated selector yet.

Each current node has this shape:

```tsx
{
  id: "databricks",
  name: "Databricks",
  x: 14,
  y: 26,
  area: "Data platform",
  detail: "Azure Databricks delivery across ETL/ELT, curated data marts, Databricks Jobs and production data platforms.",
  projects: "Customer Volume Analytics · Databricks Data Platform",
  related: ["Delta Lake", "Spark SQL", "ADLS Gen2"]
}
```

All eight fields are currently required by usage. `id` is the stable key and the target used by edges and selected-node state. `name` is the visible button and inspector heading. `x` and `y` are percentages in the map drawing area. `area` is the inspector's category label. `detail`, `projects`, and `related` supply the inspector text. `related` is an array of strings.

There is no `color` or formal `category` field in the current node objects. Node color is assigned by array position: `KnowledgeMap` uses `index % 3` to choose `node-cyan`, `node-violet`, or `node-blue`. The legend is separate, static JSX. The color cycle is not currently tied to engineering categories. `area` is the editable category-like label shown in the inspector.

## Delete a skill node

Use this sequence so no component keeps a reference to a removed id:

1. In `skillNodes`, delete the complete object for the node.
2. In `skillEdges`, delete every pair containing that id. Edges are two-item arrays such as `["databricks", "pyspark"]`.
3. If the deleted id is the default selection, change `useState("databricks")` in `PortfolioClient` to an id that still exists.
4. Search `components/portfolio-client.tsx` for the old id, node name, and project references. Update `assistantReply()` or other descriptive text if it mentions that skill.
5. Update the static map-toolbar count (`12 NODES · 15 LINKS`) in the skills section. There are currently 11 node objects and 15 edges in the arrays, so treat the displayed node count as manually maintained text and correct it to the actual intended count.
6. Run `npm run typecheck`, then test the map in desktop and mobile widths. Select other nodes to ensure the inspector still changes.

Do not remove the `KnowledgeMap` component, the `point()` helper, the `skillEdges.map()` renderer, the `skillNodes.map()` renderer, the inspector, or the mobile skill index. Those are shared interface logic, not records for one skill.

If another node currently uses the removed skill in its `related` array or `projects` string, edit those values too. An edge with an unknown node id will fail when `point(id)` cannot find that node.

## Modify a skill

Find the object's unique `id` in `skillNodes` and change only the fields that need updating. Keep `id` stable for ordinary copy edits. The visible label and selected inspector heading both come from `name`.

Before:

```tsx
{
  id: "pyspark", name: "PySpark", x: 31, y: 17, area: "Distributed processing",
  detail: "PySpark and Apache Spark for large-scale transformations, pipeline engineering and workload optimization.",
  projects: "Customer Volume Analytics · Spark ETL modernization",
  related: ["Apache Spark", "Scala", "AQE"]
}
```

After a text update:

```tsx
{
  id: "pyspark", name: "PySpark", x: 31, y: 17, area: "Distributed processing",
  detail: "PySpark engineering for large-scale transformations, curated data products and workload tuning.",
  projects: "Customer Volume Analytics · Databricks Data Platform",
  related: ["Apache Spark", "Delta Lake", "Spark SQL"]
}
```

`name` controls the node text, inspector title, and mobile index. `area` appears above the inspector title and serves as the current category label. `detail` is the description. `projects` is a plain text line, not a project lookup. `related` is rendered as technology chips. Edit each directly in the same node object. There is no proficiency value or per-skill experience field in the current node schema or inspector. To show either, add a typed property to each node and add a corresponding element to the inspector JSX in `KnowledgeMap`'s parent section.

If you must rename an `id`, update every matching id in `skillEdges`, the initial active skill value if it points to that id, and any code or prose that refers to the old id. A node id must remain unique.

## Change the node position

Set `x` and `y` to numbers from 0 to 100. The `KnowledgeMap` component converts them to percentages and places the center of the button at that point with `translate(-50%, -50%)`.

```tsx
{
  id: "pyspark", name: "PySpark", x: 34, y: 22, area: "Distributed processing",
  detail: "PySpark and Apache Spark for large-scale transformations, pipeline engineering and workload optimization.",
  projects: "Customer Volume Analytics · Spark ETL modernization",
  related: ["Apache Spark", "Scala", "AQE"]
}
```

Change `x` to move left or right; change `y` to move up or down. Keep long node labels away from the map edge and other labels. The desktop/tablet map uses these coordinates and SVG edges. At the mobile breakpoint in `app/globals.css`, nodes become a two-column static grid and SVG lines, orbit rings, and center badge are hidden. Thus, changing x/y does not change mobile order or placement.

## Change color

The current assignment is in `KnowledgeMap` in `components/portfolio-client.tsx`:

```tsx
className={`skill-node ${active === node.id ? "is-active" : ""} ${index % 3 === 0 ? "node-cyan" : index % 3 === 1 ? "node-violet" : "node-blue"}`}
```

`app/globals.css` colors the dot with `.node-violet .node-dot` and `.node-blue .node-dot`; cyan uses the base `.node-dot` rule. The active/hover border and glow are shared cyan styling. Reordering `skillNodes` changes each node's cycle color, but it also changes mobile order, which is usually not a good way to recolor one skill.

For a durable per-node color, add a color field with an explicit union and replace the index rule. Define a node type, change the `skillNodes` declaration to `const skillNodes: SkillNode[] = [...]`, then add a `color` to every existing record:

```tsx
type SkillColor = "cyan" | "violet" | "blue";
type SkillNode = {
  id: string; name: string; x: number; y: number; area: string;
  detail: string; projects: string; related: string[]; color: SkillColor;
};

const databricksNode: SkillNode = {
  id: "databricks", name: "Databricks", x: 14, y: 26, area: "Data platform",
  detail: "Azure Databricks delivery across ETL/ELT, curated data marts, Databricks Jobs and production data platforms.",
  projects: "Customer Volume Analytics · Databricks Data Platform",
  related: ["Delta Lake", "Spark SQL", "ADLS Gen2"], color: "cyan"
};
```

Add `color` to every node, then set the node class from that field:

```tsx
className={`skill-node ${active === node.id ? "is-active" : ""} node-${node.color}`}
```

Add a cyan selector to `app/globals.css` if using the explicit class approach:

```css
.node-cyan .node-dot { background: var(--cyan); }
```

Keep the three node classes mapped to the theme variables (`--cyan`, `--violet`, `--blue`) so light and dark themes remain consistent. The legend is not generated from node records. Edit the three labels in `.map-legend` JSX separately if you change what its colors mean. Do not imply that node colors represent categories unless you also make the color assignment and legend match.

## Change a skill category

Edit `area` to change the category text displayed in the selected-node inspector. For example, change `area: "Distributed processing"` to `area: "Data engineering"`. The current category text does not alter the map color, edge logic, filtering, or position.

The legend text (`DATA ENGINEERING`, `AI & SEMANTICS`, `DELIVERY`) is hardcoded in the `.map-legend` JSX. Update those labels if the intended grouping changes. To associate a category with a color instead of using the present array-index cycle, add a typed `category` property to all nodes and derive `node-*` classes from that property, following the explicit `color` pattern above. Update the legend labels and colors together. Avoid maintaining conflicting `area`, `category`, and color values unless each has a distinct documented purpose.

## Change skill connections

Connections are stored in `skillEdges` as pairs of node ids. To add a connection, add a pair whose two ids already exist in `skillNodes`:

```tsx
["databricks", "sql"],
```

To remove a connection, delete only that pair from `skillEdges`. To redirect it, replace one endpoint id with the desired existing id. Each pair draws one SVG line in `KnowledgeMap`; the UI has no separate edge-label or edge-detail record. After any edge change, update the static `N LINKS` value in the map toolbar and verify the line visually. Do not remove the node itself unless it should also disappear from the map; node deletion has the additional cleanup steps above.

## Add a skill node

1. Add an object to `skillNodes` with a unique lower-case `id`, visible `name`, `x` and `y` percentages, `area`, `detail`, `projects`, and a `related` string array.
2. Choose coordinates that leave room for the node label and existing neighbors.
3. Add one or more pairs to `skillEdges` to connect it to existing ids. Use ids, not visible names.
4. Keep `activeSkill` pointed at an existing id. It is not necessary to change the default when adding a node.
5. Update `12 NODES · 15 LINKS` in the map toolbar to match the new array totals. The current node count is 11; the current link count is 15.
6. If adopting explicit per-node colors, set the new node's `color` field too. Otherwise its color follows its array index modulo three.
7. Run `npm run typecheck` and test selecting the new node, its connecting lines, inspector content, and mobile index button.

Example node and link:

```tsx
{ id: "airflow", name: "Apache Airflow", x: 69, y: 43, area: "Workflow orchestration", detail: "Workflow scheduling and dependency management for data pipelines.", projects: "Pipeline orchestration patterns", related: ["DAGs", "Python", "Data Pipelines"] }
```

Add a link such as ` ["airflow", "python"] ` to `skillEdges` only if both endpoint ids exist.

## Check the map after editing

From the repository root, run `npm run typecheck` and `npm run build`. In the app, test every changed skill with mouse and keyboard, verify connected edges and inspector fields, check the legend against the actual color mapping, and inspect the narrow mobile layout. Keep claims in `detail`, `projects`, and `related` consistent with the project and experience sections.
