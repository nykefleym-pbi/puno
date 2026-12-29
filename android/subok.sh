#!/bin/bash
# Starts an Android phone on this computer, installs subok.apk and lets subok.mjs use it. Pictures and notes go to labas/subok/.
set -euo pipefail
IMAGE='system-images;android-36;google_apis;x86_64'
mkdir -p labas/subok "$HOME/.android/avd" # avdmanager goes elsewhere when the folder is not there yet
SDK=$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH ANDROID_AVD_HOME=$HOME/.android/avd
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules >/dev/null
sudo udevadm control --reload-rules && sudo udevadm trigger --name-match=kvm
"$SDK/sdkmanager" --install emulator platform-tools "$IMAGE" </dev/null >/dev/null
echo no | "$SDK/avdmanager" create avd -n subok -k "$IMAGE" -d pixel_6 --force >/dev/null
emulator -avd subok -no-window -no-snapshot -no-boot-anim -gpu swiftshader_indirect -camera-front emulated -memory 4096 -cores 4 >labas/subok/emulator.txt 2>&1 &
timeout 120 adb wait-for-device || { cat labas/subok/emulator.txt; exit 1; }
timeout 420 adb shell 'while [ "$(getprop sys.boot_completed)" != 1 ]; do sleep 2; done'
for i in 1 2 3 4 5 6; do adb root && break; sleep 5; done; sleep 3; timeout 60 adb wait-for-device # the phone may not take it at once
adb shell settings put global window_animation_scale 1
adb install subok.apk
node subok.mjs
