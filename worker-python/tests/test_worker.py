import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from main import calculate_signal

def test_signal_low_for_high_incidents():
    guard = {"zone": "Main Gate", "incidents": 5}
    signal = calculate_signal(guard)
    assert signal < 70, f"Expected signal < 70, got {signal}"

def test_signal_high_for_clear_zone():
    guard = {"zone": "Main Gate", "incidents": 0}
    signal = calculate_signal(guard)
    assert signal >= 70, f"Expected signal >= 70, got {signal}"

def test_signal_within_bounds():
    guard = {"zone": "Admin Block", "incidents": 10}
    signal = calculate_signal(guard)
    assert 20 <= signal <= 99, f"Signal out of bounds: {signal}"

def test_unknown_zone_uses_default():
    guard = {"zone": "Unknown Zone", "incidents": 0}
    signal = calculate_signal(guard)
    assert 20 <= signal <= 99

if __name__ == "__main__":
    test_signal_low_for_high_incidents()
    test_signal_high_for_clear_zone()
    test_signal_within_bounds()
    test_unknown_zone_uses_default()
    print("All tests passed!")
