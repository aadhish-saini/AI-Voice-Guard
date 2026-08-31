import numpy as np
import pytest

from app.detector.predictor import predict_audio


class MockModelConfig:
    id2label = {0: "AIVoice", 1: "HumanVoice"}


class MockFeatureExtractor:
    sampling_rate = 16000


class MockPipeline:
    model = type("MockModel", (), {"config": MockModelConfig()})()
    feature_extractor = MockFeatureExtractor()

    def __call__(self, audio, sampling_rate=16000):
        # Return mock scores
        return [
            {"label": "AIVoice", "score": 0.12},
            {"label": "HumanVoice", "score": 0.88},
        ]


def test_predict_audio_with_mock():
    mock_detector = MockPipeline()
    audio = np.random.randn(16000).astype(np.float32)

    result = predict_audio(detector=mock_detector, audio=audio, sampling_rate=16000)
    assert "ai_probability" in result
    assert "human_probability" in result
    assert result["ai_probability"] == 0.12
    assert result["human_probability"] == 0.88
