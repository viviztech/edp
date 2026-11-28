import json
from types import SimpleNamespace
from unittest.mock import MagicMock
from uuid import uuid4

import pytest
from pydantic import ValidationError

from app.core.config import get_settings
from app.modules.identity.security import AuthError
from app.modules.knowledge import routes
from app.modules.knowledge import scheme_assistant as assistant


@pytest.fixture(autouse=True)
def reset_settings():
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


def request():
    return assistant.AssistantRequest(
        description="A food business in Tamil Nadu", locale="en", consent=True
    )


def test_disabled_by_default_and_requires_explicit_consent(monkeypatch):
    monkeypatch.delenv("SCHEME_AI_ENABLED", raising=False)
    monkeypatch.delenv("SCHEME_AI_OPENAI_API_KEY", raising=False)
    monkeypatch.setenv("OPENAI_API_KEY", "inherited-key-not-for-this-app")
    with pytest.raises(AuthError) as error:
        assistant.extract(request())
    assert error.value.status == 503
    with pytest.raises(ValidationError):
        assistant.AssistantRequest(description="hello", locale="en", consent=False)
    with pytest.raises(ValidationError):
        assistant.AssistantRequest(description="x" * 2001, locale="en", consent=True)
    monkeypatch.setenv("SCHEME_AI_ENABLED", "true")
    monkeypatch.setenv("SCHEME_AI_OPENAI_MODEL", "test-model")
    get_settings.cache_clear()
    assert not assistant.configured()


def test_route_checks_global_and_user_budgets_before_provider(monkeypatch):
    actor = SimpleNamespace(id=uuid4())
    db = object()
    calls = []
    monkeypatch.setattr(routes.scheme_assistant, "configured", lambda: True)
    monkeypatch.setattr(routes, "throttle", lambda *args: calls.append(args))
    sentinel = object()
    monkeypatch.setattr(routes.scheme_assistant, "extract", lambda data: sentinel)
    assert routes.suggest_business_fields(uuid4(), request(), db, (actor, object())) is sentinel
    assert calls == [
        (db, "scheme_ai:global", "all", 100),
        (db, "scheme_ai:user", str(actor.id), 5),
    ]
    monkeypatch.setattr(routes, "throttle", MagicMock(side_effect=AuthError("rate_limited", 429)))
    with pytest.raises(AuthError) as error:
        routes.suggest_business_fields(uuid4(), request(), db, (actor, object()))
    assert error.value.status == 429


def test_extract_uses_structured_output_and_validates_provider_response(monkeypatch):
    monkeypatch.setenv("SCHEME_AI_ENABLED", "true")
    monkeypatch.setenv("SCHEME_AI_OPENAI_API_KEY", "synthetic-key")
    monkeypatch.setenv("SCHEME_AI_OPENAI_MODEL", "test-model")
    get_settings.cache_clear()
    fields = {name: None for name in assistant._PROPERTIES}
    fields.update(state="Tamil Nadu", sector="food")
    response = MagicMock()
    response.iter_bytes.return_value = [
        json.dumps(
            {
                "status": "completed",
                "output": [
                    {
                        "type": "message",
                        "content": [{"type": "output_text", "text": json.dumps(fields)}],
                    }
                ],
            }
        ).encode()
    ]
    client = MagicMock()
    client.__enter__.return_value = client
    client.stream.return_value.__enter__.return_value = response
    monkeypatch.setattr(assistant.httpx, "Client", lambda **kwargs: client)
    result = assistant.extract(request())
    assert result.fields.state == "Tamil Nadu"
    kwargs = client.stream.call_args.kwargs
    assert kwargs["json"]["store"] is False
    assert kwargs["json"]["text"]["format"]["strict"] is True
    assert kwargs["json"]["input"] == request().description
    fields["age"] = 999
    response.iter_bytes.return_value = [
        json.dumps(
            {
                "status": "completed",
                "output": [
                    {
                        "type": "message",
                        "content": [{"type": "output_text", "text": json.dumps(fields)}],
                    }
                ],
            }
        ).encode()
    ]
    with pytest.raises(AuthError) as error:
        assistant.extract(request())
    assert error.value.status == 503
    get_settings.cache_clear()


def test_incomplete_or_refused_provider_response_is_unavailable(monkeypatch):
    monkeypatch.setenv("SCHEME_AI_ENABLED", "true")
    monkeypatch.setenv("SCHEME_AI_OPENAI_API_KEY", "synthetic-key")
    monkeypatch.setenv("SCHEME_AI_OPENAI_MODEL", "test-model")
    get_settings.cache_clear()
    response = MagicMock()
    response.iter_bytes.return_value = [b'{"status":"incomplete","output":[]}']
    client = MagicMock()
    client.__enter__.return_value = client
    client.stream.return_value.__enter__.return_value = response
    monkeypatch.setattr(assistant.httpx, "Client", lambda **kwargs: client)
    with pytest.raises(AuthError):
        assistant.extract(request())
    get_settings.cache_clear()
