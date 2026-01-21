
export const triggerMachineGunHaptic = () => {
  if (!navigator?.vibrate) {
    console.log('[Haptic] Vibration API not supported on this platform');
    return;
  }

  console.log(navigator.vibrate, 'yes or no');

  const pattern = [
    50, 50,
    50, 50,
    50, 50,
    50, 50,
    50, 50,
    50,
  ];

  try {
    navigator.vibrate(pattern);
    console.log('[Haptic] Machine gun haptic feedback triggered');
  } catch (error) {
    console.error('[Haptic] Error triggering haptic feedback:', error);
  }
};
