from collections import deque
from statistics import mean


class RiskEngine:
    """
    Maintains a rolling history of AI-voice predictions
    and converts them into a stable call risk assessment.
    """

    def __init__(
        self,
        history_size: int = 5,
        low_threshold: float = 0.40,
        high_threshold: float = 0.70,
    ):
        if history_size <= 0:
            raise ValueError("history_size must be greater than 0.")

        if not 0 <= low_threshold <= 1:
            raise ValueError("low_threshold must be between 0 and 1.")

        if not 0 <= high_threshold <= 1:
            raise ValueError("high_threshold must be between 0 and 1.")

        if low_threshold >= high_threshold:
            raise ValueError(
                "low_threshold must be lower than high_threshold."
            )

        self.history_size = history_size
        self.low_threshold = low_threshold
        self.high_threshold = high_threshold

        self.ai_history = deque(maxlen=history_size)
        self.human_history = deque(maxlen=history_size)

    def add_prediction(
        self,
        ai_probability: float,
        human_probability: float,
    ) -> dict:
        """
        Add one model prediction to the rolling history.

        Args:
            ai_probability:
                Probability that the voice is AI-generated.

            human_probability:
                Probability that the voice is human.

        Returns:
            Current rolling risk assessment.
        """

        ai_probability = float(ai_probability)
        human_probability = float(human_probability)

        if not 0 <= ai_probability <= 1:
            raise ValueError(
                "ai_probability must be between 0 and 1."
            )

        if not 0 <= human_probability <= 1:
            raise ValueError(
                "human_probability must be between 0 and 1."
            )

        self.ai_history.append(ai_probability)
        self.human_history.append(human_probability)

        average_ai = mean(self.ai_history)
        average_human = mean(self.human_history)

        risk_level = self._get_risk_level(average_ai)
        verdict = self._get_verdict(average_ai)

        return {
            "ai_probability": round(average_ai, 4),
            "human_probability": round(average_human, 4),
            "ai_percentage": round(average_ai * 100, 2),
            "human_percentage": round(average_human * 100, 2),
            "risk_level": risk_level,
            "verdict": verdict,
            "samples_analyzed": len(self.ai_history),
        }

    def _get_risk_level(self, ai_probability: float) -> str:
        """
        Convert AI probability into a risk category.
        """

        if ai_probability < self.low_threshold:
            return "LOW"

        if ai_probability < self.high_threshold:
            return "MEDIUM"

        return "HIGH"

    def _get_verdict(self, ai_probability: float) -> str:
        """
        Generate a human-readable verdict.
        """

        if ai_probability >= self.high_threshold:
            return "LIKELY AI-GENERATED / SYNTHETIC"

        if ai_probability >= self.low_threshold:
            return "SUSPICIOUS / NEEDS FURTHER ANALYSIS"

        return "LIKELY HUMAN / GENUINE"

    def reset(self):
        """
        Clear all previous predictions.

        This should be called when a new call starts.
        """

        self.ai_history.clear()
        self.human_history.clear()

    def get_history(self) -> dict:
        """
        Return the current prediction history.
        """

        return {
            "ai_history": list(self.ai_history),
            "human_history": list(self.human_history),
            "samples_analyzed": len(self.ai_history),
        }