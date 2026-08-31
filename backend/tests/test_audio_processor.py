import numpy as np
import pytest

from app.audio.buffer import AudioBuffer
from app.audio.normalizer import normalize_audio
from app.audio.processor import AudioProcessor
from app.audio.resampler import resample_audio
from app.audio.vad import VoiceActivityDetector


def test_vad_silence_vs_tone():
    vad = VoiceActivityDetector(energy_threshold=0.01)
    
    # Silence
    silence = np.zeros(16000, dtype=np.float32)
    assert vad.is_voice_active(silence) is False

    # Pure tone with amplitude 0.5
    t = np.linspace(0, 1.0, 16000, endpoint=False)
    tone = (0.5 * np.sin(2 * np.pi * 440 * t)).astype(np.float32)
    assert vad.is_voice_active(tone) is True


def test_normalizer():
    # Signal with max amplitude 0.5 -> normalized should have max amplitude 1.0
    audio = np.array([0.1, -0.5, 0.3, -0.2], dtype=np.float32)
    normalized = normalize_audio(audio)
    assert np.isclose(np.max(np.abs(normalized)), 1.0)

    # All zeros
    zeros = np.zeros(100, dtype=np.float32)
    assert np.array_equal(normalize_audio(zeros), zeros)


def test_resampler():
    # 1 second of 44100 Hz signal resampled to 16000 Hz
    t = np.linspace(0, 1.0, 44100, endpoint=False)
    signal_44k = np.sin(2 * np.pi * 440 * t).astype(np.float32)
    resampled = resample_audio(signal_44k, original_sample_rate=44100, target_sample_rate=16000)
    assert len(resampled) == 16000


def test_audio_buffer():
    # 2 seconds at 16000 Hz = 32000 samples per chunk
    buffer = AudioBuffer(sample_rate=16000, chunk_duration=2.0)
    assert buffer.get_chunk_size() == 32000

    # Add 16000 samples (1 sec) -> no chunks returned
    half_sec = np.ones(16000, dtype=np.float32)
    chunks = buffer.add(half_sec)
    assert len(chunks) == 0
    assert buffer.buffered_samples() == 16000

    # Add another 20000 samples (total 36000) -> 1 chunk (32000 samples) returned, 4000 left
    more = np.ones(20000, dtype=np.float32)
    chunks = buffer.add(more)
    assert len(chunks) == 1
    assert len(chunks[0]) == 32000
    assert buffer.buffered_samples() == 4000


def test_audio_processor():
    processor = AudioProcessor(target_sample_rate=16000, energy_threshold=0.01)

    # Active audio @ 44.1kHz
    t = np.linspace(0, 1.0, 44100, endpoint=False)
    tone = (0.3 * np.sin(2 * np.pi * 440 * t)).astype(np.float32)

    result = processor.process(tone, original_sample_rate=44100)
    assert result["voice_active"] is True
    assert result["audio"] is not None
    assert len(result["audio"]) == 16000
