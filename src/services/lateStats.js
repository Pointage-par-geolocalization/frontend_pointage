import { get } from "./api"

export interface LateStatsWeek {
  weekStart: string
  lateMinutes: number
  attendanceDays: number
  lateDays: number
  lateRate: number
  withinTolerance: boolean
}

export interface LateStats {
  employeeCode: string
  employeeName: string
  thresholdPercent: number
  weeks: LateStatsWeek[]
}

export const getLateStats = (employeeCode: string, from: string, to: string) =>
  get<LateStats>("/attendance/late-stats", { employeeCode, from, to })
