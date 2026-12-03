# AI Test Generator — Pseudocode

**Input:** specification, requirements, business/state rules, environment/fixture capability, generation target and optional existing inventory.  
**Output:** immutable AI design inventory, traceability, ambiguity register, audit queue, automation readiness and evidence ledger.

```text
PROCEDURE GenerateApiTestPackage(input)
    REQUIRE input.specification OR input.endpoint_descriptions
    facts ← AnalyzeSpecification(input)
    coverage ← BuildCoverageModel(facts, input.requirements, input.rules)
    candidates ← ∅
    FOR EACH endpoint IN coverage.selected_endpoints DO
        candidates ← candidates ∪ GenerateEPBVACases(endpoint, coverage)
        IF endpoint.state_model EXISTS THEN candidates ← candidates ∪ GenerateStateTransitionCases(endpoint, coverage)
        candidates ← candidates ∪ GenerateSecurityCases(endpoint, coverage)
        IF endpoint.response_constraints NOT EMPTY THEN candidates ← candidates ∪ GenerateSchemaCases(endpoint, coverage)
    END FOR
    FOR EACH test IN candidates DO
        test.id ← AllocateUniqueId(test, input.existing_inventory)
        test.oracle ← ClassifyOracle(test, facts)
        test.validation ← ValidateTestCase(test, facts, input.fixture_capability)
        IF test.validation.has_no_observable_assertion THEN test.oracle ← EXPLORATORY OR BLOCKED
    END FOR
    duplicates ← DetectDuplicates(candidates, input.existing_inventory)
    MarkDuplicateOrCrossMap(candidates, duplicates)
    gaps ← EvaluateCoverage(coverage, candidates, duplicates)
    RETURN {facts, coverage, candidates, duplicates, gaps, BuildHumanAuditQueue(candidates, gaps)}
END PROCEDURE

PROCEDURE AnalyzeSpecification(input)
    facts ← ExtractEndpointsMethodsParametersHeadersBodiesResponses(input.specification)
    facts.requirements ← LinkOnlyCitedRequirements(input.requirements, facts)
    facts.authentication ← ExtractAuthenticationAuthorization(input.specification, input.requirements)
    facts.constraints ← ExtractExplicitTypesRequirednessBoundsEnums(facts)
    facts.state_models ← ExtractExplicitStatesAndEdges(input.rules, input.requirements)
    facts.ambiguities ← RecordMissingOrConflictingContracts(facts)
    RETURN facts
END PROCEDURE

PROCEDURE GenerateEPBVACases(endpoint, coverage)
    cases ← ∅
    FOR EACH parameter IN endpoint.inputs DO
        FOR EACH partition IN ExplicitValidInvalidAndUndeterminedPartitions(parameter) DO
            cases ← cases ∪ CaseIsolating(partition, OtherInputsValidWhenPossible)
        END FOR
        IF parameter.has_explicit_numeric_or_length_bound THEN cases ← cases ∪ BoundaryCases(parameter.boundary_values)
    END FOR
    RETURN cases
END PROCEDURE

PROCEDURE ClassifyOracle(test, facts)
    IF all assertions are sourced AND observable THEN RETURN DEFINITIVE
    IF at least one assertion is sourced THEN RETURN PARTIAL
    IF fixture, authorization, or verification cannot be prepared THEN RETURN BLOCKED
    RETURN EXPLORATORY
END PROCEDURE

PROCEDURE ApplyHumanDecisions(package, decisions)
    FOR EACH decision IN decisions DO
        REQUIRE decision.was_confirmed_by_student
        PreserveOriginalAIRecord(decision.test_id)
        StoreCorrectionSeparately(decision)
    END FOR
END PROCEDURE

PROCEDURE RecordExecution(test, actual)
    REQUIRE actual.fixture AND actual.target_request AND actual.assertion AND actual.evidence_locator
    IF test.is_duplicate THEN RETURN DUPLICATE_CROSS_MAPPED
    IF test.oracle = EXPLORATORY THEN RETURN EXPLORATORY_OBSERVATION
    RETURN PASS OR FAIL based only on case-specific assertion
END PROCEDURE
```

**Termination:** Stop when remaining gaps need missing specification/fixture decisions or candidates are duplicates. Record the gap; never loop merely to reach a case count.
