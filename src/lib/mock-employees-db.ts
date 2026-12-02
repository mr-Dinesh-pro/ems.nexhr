import { INITIAL_EMPLOYEES } from "@/data/employees";
import { Employee } from "@/types";

/**
 * In-memory mock employee store seeded from the shared INITIAL_EMPLOYEES dataset.
 *
 * Persistence limitation:
 * This store lives in server process memory (`globalThis`) for demo/mock API purposes.
 * Updates persist across API requests while the Node.js server stays warm, but reset
 * on server restarts or cold serverless function starts (e.g., on Vercel), and do not
 * automatically contain browser-only employees saved solely in `localStorage`.
 */
const globalForMockDb = globalThis as typeof globalThis & {
  __nexhrMockEmployees?: Map<string, Employee>;
};

function getMockEmployeesMap(): Map<string, Employee> {
  if (!globalForMockDb.__nexhrMockEmployees) {
    globalForMockDb.__nexhrMockEmployees = new Map(
      INITIAL_EMPLOYEES.map((emp) => [emp.id, { ...emp }])
    );
  }
  return globalForMockDb.__nexhrMockEmployees;
}

export function getMockEmployeeById(id: string): Employee | undefined {
  return getMockEmployeesMap().get(id);
}

export function updateMockEmployeeStatus(
  id: string,
  status: "Active" | "Inactive"
): Employee | undefined {
  const store = getMockEmployeesMap();
  const existing = store.get(id);
  if (!existing) return undefined;

  const updated: Employee = {
    ...existing,
    status,
  };
  store.set(id, updated);
  return updated;
}
