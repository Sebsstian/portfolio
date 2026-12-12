// Each slot represents a 24-seat team neighbourhood around a central corridor.
export const slots = [-9.5, 9.5].flatMap(z => [-19, 0, 19].map(x => ({ x, z })));
export const teams = {
  ops: ["Operaciones", "Operations", 24, "#70b6e7"],
  people: ["Personas", "People", 14, "#dfa36b"],
  it: ["TI", "IT", 12, "#ac95de"],
  finance: ["Finanzas", "Finance", 16, "#84c2a8"],
  sales: ["Ventas", "Sales", 22, "#dd9cb3"],
  procurement: ["Compras", "Purchasing", 12, "#d5c477"]
};
export const plans = {
  A: ["ops", "people", "it", "finance", "sales", "procurement"],
  B: ["procurement", "ops", "it", "finance", "sales", "people"]
};
// Assumed daily visits between pairs. Every visitor returns to their own team.
const visits = [
  ["ops","procurement",60], ["ops","sales",48], ["finance","procurement",36],
  ["it","ops",34], ["sales","finance",30], ["people","finance",26],
  ["people","ops",22], ["it","sales",18], ["it","finance",12],
  ["people","sales",10], ["procurement","sales",10], ["it","people",8]
];
export function metrics(plan) {
  let metres = 0, count = 0;
  for (const [a, b, frequency] of visits) {
    const from = slots[plan.indexOf(a)], to = slots[plan.indexOf(b)];
    metres += (Math.abs(from.z) + Math.abs(from.x - to.x) + Math.abs(to.z)) * frequency;
    count += frequency;
  }
  const relocated = plan.filter((team, index) => team !== plans.A[index]);
  return [metres / count, metres * 2 / 1000, relocated.reduce((sum, id) => sum + teams[id][2], 0)];
}
