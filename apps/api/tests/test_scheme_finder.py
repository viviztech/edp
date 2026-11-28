from decimal import Decimal
from uuid import uuid4

import pytest
from pydantic import ValidationError

from app.modules.knowledge.routes import scheme_example
from app.modules.knowledge.schemas import SchemeFinderInput, SchemeRules
from app.modules.knowledge.service import match_scheme


def test_matching_boundaries_unknowns_and_case_insensitive_values():
    rules = SchemeRules(
        government_level="state",
        states=["Tamil Nadu"],
        sectors=["Manufacturing"],
        min_age=18,
        max_age=55,
        max_annual_family_income=Decimal("300000"),
        criteria_complete=False,
    )
    answers = SchemeFinderInput(
        state=" tamil nadu ", sector="manufacturing", age=18, annual_family_income=300000
    )
    status, reasons = match_scheme(rules, answers)
    assert status == "more_information_needed"
    assert {reason.field for reason in reasons if reason.outcome == "unknown"} == {
        "additional_eligibility"
    }
    status, reasons = match_scheme(rules, answers.model_copy(update={"age": 56}))
    assert status == "not_matched"
    assert any(reason.field == "age" and reason.outcome == "not_matched" for reason in reasons)
    status, reasons = match_scheme(rules, answers.model_copy(update={"annual_family_income": None}))
    assert status == "more_information_needed"
    assert any(
        reason.field == "annual_family_income" and reason.outcome == "unknown" for reason in reasons
    )
    complete = rules.model_copy(update={"criteria_complete": True})
    assert match_scheme(complete, answers)[0] == "potential_match"
    assert (
        match_scheme(complete, answers.model_copy(update={"state": "Kerala"}))[0]
        == "more_information_needed"
    )


def test_validate_invalid_rules_and_answers():
    with pytest.raises(ValidationError):
        SchemeRules(government_level="state")
    with pytest.raises(ValidationError):
        SchemeRules(government_level="central", min_age=56, max_age=18)
    with pytest.raises(ValidationError):
        SchemeFinderInput(annual_family_income=-1)
    with pytest.raises(ValidationError):
        SchemeFinderInput(state="x" * 121)


def test_charter_demo_uses_matcher_and_keeps_unchecked_criteria_unknown():
    result = scheme_example(uuid4())
    assert result.status == "more_information_needed"
    reasons = {reason.field: reason.outcome for reason in result.reasons}
    assert reasons == {
        "state": "matched",
        "age": "matched",
        "annual_family_income": "matched",
        "additional_eligibility": "unknown",
    }
