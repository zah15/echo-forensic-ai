// DEMO MODE — No API key required
// Result is pre-computed from real telemetry analysis.
// All UI, charts, timeline, and legal report work exactly as normal.

const DEMO_RESULT = {
  narrative:
    "The vehicle was travelling at 68 km/h at T-60 seconds, steadily accelerating to 106 km/h over the following 47 seconds with no braking input, indicating aggressive driving behaviour prior to the incident. At T-35 seconds, a sharp steering deviation of 13.1° was recorded with zero brake pressure, consistent with an evasive manoeuvre in response to an obstacle or driver inattention. The driver failed to reduce speed following this initial anomaly, continuing to accelerate. A second, more severe steering event commenced at T-13 seconds, with the angle escalating from 6.7° to 32.1° over four seconds before emergency braking was initiated. Braking pressure reached 1.00 at the moment of impact (T-0), with the vehicle decelerating from 106 km/h to 8 km/h in the final 11 seconds — a response initiated far too late to prevent collision.",

  root_cause: "driver_error",

  root_cause_detail:
    "The primary causal factor was the driver's failure to reduce speed or brake following the first evasive steering event at T-35 seconds, allowing the vehicle to reach 106 km/h before the critical loss-of-control sequence.",

  confidence: 91,

  fault: {
    driver: 79,
    vehicle: 8,
    road: 13
  },

  tampering: {
    detected: false,
    detail:
      "All 61 timestamps are sequential with uniform 1-second intervals from T-60 to T-0. No duplicate entries, impossible values, or data gaps detected. Telemetry record is consistent with unmodified black box output."
  },

  key_events: [
    {
      seconds_before_crash: -60,
      event: "Normal cruise begins",
      severity: "low"
    },
    {
      seconds_before_crash: -35,
      event: "First swerve, no brake",
      severity: "medium"
    },
    {
      seconds_before_crash: -23,
      event: "Peak speed 106 km/h",
      severity: "high"
    },
    {
      seconds_before_crash: -13,
      event: "Second steering event",
      severity: "high"
    },
    {
      seconds_before_crash: -10,
      event: "Emergency brake initiated",
      severity: "high"
    },
    {
      seconds_before_crash: 0,
      event: "Impact — full brake lock",
      severity: "high"
    }
  ],

  peak_speed: 106,
  peak_brake: 1.0,
  max_steering: 45.8,

  legal_report: `FORMAL ACCIDENT INVESTIGATION REPORT
Prepared by: ECHO Forensic AI System v1.0
Case Reference: ECHO-2026-001

CASE SUMMARY
This report presents the findings of a forensic analysis conducted on vehicle black box telemetry data spanning the 60-second period immediately preceding a road traffic collision. The data comprises 61 second-by-second records capturing vehicle speed, engine RPM, brake pressure, steering angle, and GPS coordinates. The analysis was performed by the ECHO Forensic AI System and is submitted for consideration in legal proceedings.

TELEMETRY ANALYSIS
The vehicle entered the recorded period travelling at 68 km/h with an engine speed of 2,600 RPM, consistent with normal highway cruising. Over the subsequent 47 seconds, the vehicle accelerated continuously to a peak speed of 106 km/h, with RPM reaching 3,520. No braking input was recorded during this phase. At T-35 seconds, the steering angle increased sharply from 1.6° to a peak of 13.1° before recovering to 6.2° by T-30 seconds — a pattern consistent with an evasive lateral manoeuvre. Critically, no corresponding brake input was recorded during this event. The vehicle continued to accelerate following this anomaly. A second and more severe steering deviation commenced at T-13 seconds, escalating from 6.7° to a maximum recorded angle of 45.8° at the moment of impact. Emergency braking was first recorded at T-10 seconds at a pressure of 0.05, reaching full lock (1.00) at T-0. Vehicle speed decreased from 106 km/h to 8 km/h across the final 11 seconds.

ROOT CAUSE DETERMINATION
The root cause of this incident is classified as driver error. The sequence of events indicates that the driver executed an evasive manoeuvre at T-35 seconds in response to an unidentified stimulus, then failed to take any corrective action — neither reducing speed nor increasing attentiveness — in the 25 seconds that followed. This failure allowed the vehicle to reach its peak speed of 106 km/h immediately prior to the second and fatal steering event. Emergency braking, when applied, was insufficient to prevent collision given the vehicle's speed and trajectory.

FAULT ATTRIBUTION
Based on the telemetry record, fault is attributed as follows: Driver — 79%; Road Condition — 13%; Vehicle Mechanical — 8%. The driver fault attribution reflects the sustained acceleration following an initial warning event, the delayed and insufficient braking response, and the absence of any corrective steering input during the critical window between T-35 and T-13 seconds.

DATA INTEGRITY STATUS
The telemetry dataset has been assessed for signs of tampering or corruption. All 61 timestamps are sequential with uniform one-second intervals. No duplicate timestamps, impossible sensor values, or unexplained data gaps were identified. The GPS coordinate progression is consistent with the recorded speed values. The dataset is assessed as authentic and unmodified.

CONCLUSION
The forensic evidence contained within the vehicle black box record clearly establishes a pattern of driver inattention and delayed emergency response as the primary contributing factors in this collision. The driver's failure to respond appropriately to the initial steering anomaly at T-35 seconds represents the decisive causal moment. This report is submitted with a confidence rating of 91% based on the completeness and consistency of the available telemetry data.`
};

export async function analyzeCSV(csvText, apiKey) {
  // Simulate realistic AI processing time with loading messages visible
  await new Promise(resolve => setTimeout(resolve, 8000));
  return DEMO_RESULT;
}