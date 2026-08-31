from collections.abc import Callable

import numpy as np

from .buffer import AudioBuffer


class AudioReceiver:
    """
    Receives incoming audio samples and converts them into
    fixed-size chunks using AudioBuffer.

    This class is intentionally independent of WebRTC or
    WebSocket. The communication layer can feed audio into
    this receiver later.
    """

    def __init__(
        self,
        sample_rate: int,
        chunk_duration: float = 2.0,
        on_chunk: Callable[[np.ndarray], None] | None = None,
    ):
        if sample_rate <= 0:
            raise ValueError(
                "sample_rate must be greater than 0."
            )

        self.sample_rate = int(sample_rate)

        self.buffer = AudioBuffer(
            sample_rate=self.sample_rate,
            chunk_duration=chunk_duration,
        )

        self.on_chunk = on_chunk

        self.total_samples_received = 0
        self.total_chunks_created = 0

    def receive(self, audio: np.ndarray) -> list[np.ndarray]:
        """
        Receive a new piece of audio.

        Args:
            audio:
                Incoming audio samples.

        Returns:
            List of complete audio chunks produced by the buffer.
        """

        if audio is None:
            raise ValueError("Audio cannot be None.")

        audio = np.asarray(audio, dtype=np.float32)

        if audio.size == 0:
            return []

        if audio.ndim > 1:
            audio = np.mean(audio, axis=0)

        audio = audio.flatten()

        if not np.isfinite(audio).all():
            raise ValueError(
                "Audio contains NaN or infinite values."
            )

        self.total_samples_received += len(audio)

        chunks = self.buffer.add(audio)

        if chunks:
            self.total_chunks_created += len(chunks)

            if self.on_chunk is not None:
                for chunk in chunks:
                    self.on_chunk(chunk)

        return chunks

    def flush(self) -> np.ndarray | None:
        """
        Return the remaining incomplete audio when the stream ends.
        """

        return self.buffer.flush()

    def reset(self):
        """
        Reset the receiver for a new call/session.
        """

        self.buffer.clear()
        self.total_samples_received = 0
        self.total_chunks_created = 0

    def get_statistics(self) -> dict:
        """
        Return receiver statistics.
        """

        return {
            "sample_rate": self.sample_rate,
            "total_samples_received": self.total_samples_received,
            "total_chunks_created": self.total_chunks_created,
            "buffered_samples": self.buffer.buffered_samples(),
            "buffered_duration": self.buffer.buffered_duration(),
        }