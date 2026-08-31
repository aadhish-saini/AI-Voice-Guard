from collections import deque

import numpy as np


class AudioBuffer:
    """
    Collects incoming audio samples and produces fixed-size
    chunks for real-time analysis.
    """

    def __init__(
        self,
        sample_rate: int,
        chunk_duration: float = 2.0,
    ):
        if sample_rate <= 0:
            raise ValueError("sample_rate must be greater than 0.")

        if chunk_duration <= 0:
            raise ValueError("chunk_duration must be greater than 0.")

        self.sample_rate = int(sample_rate)
        self.chunk_duration = float(chunk_duration)

        self.chunk_size = int(
            self.sample_rate * self.chunk_duration
        )

        if self.chunk_size <= 0:
            raise ValueError("Calculated chunk size must be greater than 0.")

        self._buffer = deque()
        self._sample_count = 0

    def add(self, audio: np.ndarray) -> list[np.ndarray]:
        """
        Add audio samples to the buffer.

        Whenever enough samples are available, complete chunks
        are returned.

        Args:
            audio:
                NumPy array containing audio samples.

        Returns:
            List of complete audio chunks.
        """

        if audio is None:
            raise ValueError("Audio cannot be None.")

        audio = np.asarray(audio, dtype=np.float32)

        if audio.size == 0:
            return []

        # Convert multi-channel audio to mono.
        if audio.ndim > 1:
            audio = np.mean(audio, axis=0)

        audio = audio.flatten()

        if not np.isfinite(audio).all():
            raise ValueError(
                "Audio contains NaN or infinite values."
            )

        self._buffer.append(audio)
        self._sample_count += len(audio)

        return self._extract_complete_chunks()

    def _extract_complete_chunks(self) -> list[np.ndarray]:
        """
        Extract all complete chunks currently available.
        """

        if self._sample_count < self.chunk_size:
            return []

        combined = np.concatenate(tuple(self._buffer))

        chunks = []
        start = 0

        while start + self.chunk_size <= len(combined):
            end = start + self.chunk_size

            chunk = combined[start:end].copy()

            chunks.append(chunk)

            start = end

        remaining = combined[start:]

        self._buffer.clear()

        if remaining.size > 0:
            self._buffer.append(remaining)
            self._sample_count = len(remaining)
        else:
            self._sample_count = 0

        return chunks

    def flush(self) -> np.ndarray | None:
        """
        Return the remaining incomplete audio.

        This is useful when a call ends.
        """

        if self._sample_count == 0:
            return None

        combined = np.concatenate(tuple(self._buffer))

        self.clear()

        return combined

    def clear(self):
        """
        Remove all buffered audio.
        """

        self._buffer.clear()
        self._sample_count = 0

    def buffered_samples(self) -> int:
        """
        Return the number of samples currently waiting.
        """

        return self._sample_count

    def buffered_duration(self) -> float:
        """
        Return the amount of buffered audio in seconds.
        """

        return self._sample_count / self.sample_rate

    def get_chunk_size(self) -> int:
        """
        Return the number of samples required for one chunk.
        """

        return self.chunk_size