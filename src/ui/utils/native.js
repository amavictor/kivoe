/**
 * Native macOS haptic feedback utilities
 */

/**
 * Triggers a machine gun-like haptic feedback pattern
 * Fires 6 rapid haptic clicks to simulate a machine gun effect
 */
export const triggerMachineGunHaptic = () => {
  // Check if we're on macOS and haptic feedback is supported
  if (!navigator?.vibrate) {
    console.log('[Haptic] Vibration API not supported on this platform');
    return;
  }

  console.log(navigator.vibrate, 'yes or no');

  // Create a machine gun pattern: 6 quick bursts
  // Pattern: [vibrate duration, pause, vibrate, pause, ...]
  const pattern = [
    50, 50, // First shot
    50, 50, // Second shot
    50, 50, // Third shot
    50, 50, // Fourth shot
    50, 50, // Fifth shot
    50, // Sixth shot
  ];

  try {
    navigator.vibrate(pattern);
    console.log('[Haptic] Machine gun haptic feedback triggered');
  } catch (error) {
    console.error('[Haptic] Error triggering haptic feedback:', error);
  }
};
