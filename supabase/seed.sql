-- Seed data for the ARFF Knowledge Base `questions` table.
-- Provides a small sample bank for three topics so the Supabase-backed
-- MCQQuiz fallback path (no inline `questions` prop) has data to fetch.

insert into public.questions
  (topic, section, difficulty, question_text, options, correct_index, explanation, icao_reference, caan_reference, is_active)
values
  (
    'fire-behaviour',
    'arff',
    'easy',
    'What three elements make up the "fire triangle"?',
    '["A. Heat, fuel, oxidiser", "B. Heat, light, smoke", "C. Pressure, temperature, volume", "D. Fuel, water, foam"]'::jsonb,
    0,
    'The fire triangle consists of heat, fuel, and an oxidiser (typically oxygen) - removing any one of these can extinguish a fire.',
    'Annex 14, Chapter 9 (extinguishing agents)',
    null,
    true
  ),
  (
    'fire-behaviour',
    'arff',
    'medium',
    'What is a "flashover"?',
    '["A. A planned controlled burn", "B. A near-simultaneous ignition of combustible materials and gases in an enclosed space due to radiant heat buildup", "C. A type of foam application technique", "D. A method for cooling aircraft brakes"]'::jsonb,
    1,
    'Flashover is the near-simultaneous ignition of combustible contents in a compartment once radiant heat raises them to ignition temperature, representing a severe escalation in fire severity.',
    'Annex 14, Chapter 9 (pre-incident planning)',
    null,
    true
  ),
  (
    'fire-behaviour',
    'arff',
    'hard',
    'What is a BLEVE?',
    '["A. A Boiling Liquid Expanding Vapour Explosion - a violent failure of a pressurised vessel containing liquid heated above its boiling point", "B. A type of breathing apparatus", "C. A foam concentrate additive", "D. A category of RFF vehicle"]'::jsonb,
    0,
    'A BLEVE is a violent failure of a pressurised vessel (such as a fuel tank exposed to fire) containing liquid heated above its boiling point, releasing flammable vapour explosively.',
    'Annex 14, Chapter 9 (pre-incident planning)',
    null,
    true
  ),
  (
    'icao-annex-14',
    'regulations',
    'easy',
    'Which chapter of ICAO Annex 14, Volume I addresses Rescue and Firefighting Services?',
    '["A. Chapter 3", "B. Chapter 5", "C. Chapter 9", "D. Chapter 12"]'::jsonb,
    2,
    'Chapter 9, "Emergency and Other Services," establishes RFF category determination, response times, agent quantities, and vehicle requirements.',
    'Annex 14, Volume I, Chapter 9',
    null,
    true
  ),
  (
    'icao-annex-14',
    'regulations',
    'medium',
    'What is the key difference between an ICAO "Standard" and a "Recommended Practice"?',
    '["A. There is no difference; both are mandatory", "B. Standards require compliance or filing a difference; Recommended Practices are encouraged but not mandatory", "C. Recommended Practices apply only to military aerodromes", "D. Standards apply only to Volume II"]'::jsonb,
    1,
    'Standards require uniform compliance, with States filing a "difference" if national regulation diverges; Recommended Practices are desirable but not strictly required.',
    'Annex 14, Foreword',
    null,
    true
  ),
  (
    'icao-annex-14',
    'regulations',
    'medium',
    'Which ICAO Annex 14 table is used to determine an aerodrome''s RFF category based on the critical aircraft?',
    '["A. Table 1-1", "B. Table 9-1", "C. Table 9-2", "D. Table 4-1"]'::jsonb,
    1,
    'Table 9-1 cross-references the critical aircraft''s overall length and fuselage width to determine the RFF category (1-10), which then drives Table 9-2 agent requirements.',
    'Annex 14, Chapter 9, Table 9-1',
    null,
    true
  ),
  (
    'emergency-procedures',
    'operations',
    'easy',
    'What does a "Full Emergency" alert indicate?',
    '["A. An aircraft has a minor technical issue with no apparent danger", "B. An aircraft approaching the aerodrome is, or is suspected to be, in such trouble that there is danger of an accident", "C. An aircraft accident has already occurred", "D. A scheduled training exercise is beginning"]'::jsonb,
    1,
    'Full Emergency indicates an approaching aircraft is suspected to be in danger of an accident, prompting RFFS to proceed to pre-positioned standby locations before landing.',
    'ICAO Airport Services Manual, Part 1',
    null,
    true
  ),
  (
    'emergency-procedures',
    'operations',
    'medium',
    'Why should RFFS be positioned and ready before an aircraft lands during a Full Emergency, where possible?',
    '["A. To save fuel", "B. Waiting until after touchdown significantly increases response time and may exceed the response time objective", "C. It is purely a tradition with no operational benefit", "D. Pre-positioning is only relevant for cargo aircraft"]'::jsonb,
    1,
    'Pre-positioning before landing minimizes the time needed to reach the aircraft if an accident occurs on landing, helping meet the response time objective.',
    'Annex 14, Chapter 9 (response time)',
    null,
    true
  ),
  (
    'emergency-procedures',
    'operations',
    'medium',
    'What must be confirmed before an Incident Commander authorises stand-down?',
    '["A. Only that visible flames are no longer present", "B. No reignition risk, casualties accounted for, hazards addressed, and scene handover arranged", "C. That the airline has issued a press statement", "D. That all passengers have boarded a replacement aircraft"]'::jsonb,
    1,
    'Stand-down requires confirmation of no remaining fire/reignition risk, casualty accountability, hazard mitigation, and scene handover arrangements - not merely the absence of visible flames.',
    'Annex 14, Chapter 9 (pre-incident planning)',
    null,
    true
  );
