import pytest
from app.detector.risk_engine import RiskEngine


def test_risk_engine_low_risk():
    engine = RiskEngine(history_size=5, low_threshold=0.40, high_threshold=0.70)
    result = engine.add_prediction(ai_probability=0.10, human_probability=0.90)

    assert result["risk_level"] == "LOW"
    assert "HUMAN" in result["verdict"].upper()
    assert result["ai_probability"] == 0.10


def test_risk_engine_high_risk():
    engine = RiskEngine(history_size=3, low_threshold=0.40, high_threshold=0.70)
    engine.add_prediction(ai_probability=0.85, human_probability=0.15)
    engine.add_prediction(ai_probability=0.90, human_probability=0.10)
    result = engine.add_prediction(ai_probability=0.88, human_probability=0.12)

    assert result["risk_level"] == "HIGH"
    assert "AI" in result["verdict"].upper()
    assert result["samples_analyzed"] == 3


def test_risk_engine_rolling_window():
    engine = RiskEngine(history_size=2, low_threshold=0.40, high_threshold=0.70)
    # Start high
    engine.add_prediction(ai_probability=0.90, human_probability=0.10)
    engine.add_prediction(ai_probability=0.90, human_probability=0.10)
    assert list(engine.ai_history) == [0.90, 0.90]

    # Shift to low
    engine.add_prediction(ai_probability=0.10, human_probability=0.90)
    engine.add_prediction(ai_probability=0.10, human_probability=0.90)
    assert list(engine.ai_history) == [0.10, 0.10]
    
    result = engine.add_prediction(ai_probability=0.10, human_probability=0.90)
    assert result["risk_level"] == "LOW"
