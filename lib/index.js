import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "鞋柜规划";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "shoe_rack",
    description: "鞋柜规划：按参数返回家庭收纳方案。",
    parameters: {"pairs":{"type":"number","description":"鞋的总双数，默认20"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const pairs = Number(a.pairs) || 20;
  const perLayer = 3;
  const layers = Math.ceil(pairs / perLayer);
  const width = Math.round(Math.max(80, pairs * 0.28 * perLayer) / 10) * 10;
  const height = layers * 18;
  return { output: { pairs, layers, recommendedWidth: width + "cm", estimatedHeight: height + "cm", perLayer: perLayer + "双/层", note: "鞋柜规划：每层放3双、层高18-22cm（靴子单独高格）；预留2成空位给新增鞋。" } };
})(args),
  }));
}

export { apply, inject, name };
