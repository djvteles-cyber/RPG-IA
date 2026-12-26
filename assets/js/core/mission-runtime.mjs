/**
 * ALTERION — Mission Runtime
 * Controla estado, avanço e recuperação de missões sem duplicar decisões.
 */
export const MISSION_RUNTIME_VERSION = 1;

const uniqueIds = values => [...new Set((Array.isArray(values) ? values : [])
  .filter(value => typeof value === "string" && value.trim())
  .map(value => value.trim()))];

export function createMissionRuntime(missionOrder = [], completed = []) {
  const order = uniqueIds(missionOrder);
  const done = uniqueIds(completed).filter(id => order.includes(id));
  const current = order.find(id => !done.includes(id)) || null;
  return {
    version: MISSION_RUNTIME_VERSION,
    order,
    completed: done,
    current,
    status: current ? "ready" : "complete",
    appliedEvents: []
  };
}

export function reconcileMissionRuntime(runtime, missionOrder = [], completed = []) {
  const order = uniqueIds(missionOrder);
  const previous = runtime && typeof runtime === "object" ? runtime : {};
  const done = uniqueIds([
    ...(Array.isArray(previous.completed) ? previous.completed : []),
    ...(Array.isArray(completed) ? completed : [])
  ]).filter(id => order.includes(id));
  // A próxima missão é sempre a primeira pendente. Um ponteiro salvo incorreto
  // nunca pode pular etapas nem deixar a campanha presa em uma missão inválida.
  const requested = typeof previous.current === "string" ? previous.current : null;
  const current = order.find(id => !done.includes(id)) || null;
  const recovered = requested !== current;
  const appliedEvents = uniqueIds(previous.appliedEvents).slice(-300);
  return {
    version: MISSION_RUNTIME_VERSION,
    order,
    completed: done,
    current,
    status: current ? (!recovered && previous.status === "active" ? "active" : "ready") : "complete",
    appliedEvents
  };
}

export function beginMission(runtime, missionId) {
  const state = reconcileMissionRuntime(runtime, runtime?.order, runtime?.completed);
  if (!missionId || state.current !== missionId || state.completed.includes(missionId)) {
    return { ok: false, runtime: state, reason: "not-current" };
  }
  state.status = "active";
  return { ok: true, runtime: state };
}

export function completeMission(runtime, missionId, eventId = missionId) {
  const state = reconcileMissionRuntime(runtime, runtime?.order, runtime?.completed);
  const eventKey = typeof eventId === "string" && eventId.trim() ? eventId.trim() : missionId;
  if (state.appliedEvents.includes(eventKey) || state.completed.includes(missionId)) {
    return { ok: false, duplicate: true, runtime: state, nextMissionId: state.current };
  }
  if (!missionId || state.current !== missionId) {
    return { ok: false, duplicate: false, runtime: state, reason: "not-current" };
  }
  state.completed.push(missionId);
  state.appliedEvents.push(eventKey);
  if (state.appliedEvents.length > 300) state.appliedEvents.splice(0, state.appliedEvents.length - 300);
  state.current = state.order.find(id => !state.completed.includes(id)) || null;
  state.status = state.current ? "ready" : "complete";
  return { ok: true, runtime: state, nextMissionId: state.current };
}
